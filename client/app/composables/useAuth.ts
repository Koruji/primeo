import type { AuthResponse, LoginRequest, RegisterRequest, User } from '~/types/api'
import type { Session } from '~/types/auth'

/** Refresh the access token this long before it expires */
const REFRESH_MARGIN_MS = 30_000

/**
 * Shared authentication state, backed by the API (see openapi.yaml, tag Auth).
 * - the session is persisted in a cookie, so it is readable during SSR (header, middleware);
 * - a single useState is the source of truth, so every component stays in sync.
 *
 * Note: tokens live in a JS-readable cookie. Once the back end can set an httpOnly
 * cookie for the refresh token, move it there.
 */
export function useAuth() {
	const { apiBase } = useRuntimeConfig().public
	const cookie = useCookie<Session | null>('primeo_session', {
		default: () => null,
		maxAge: 60 * 60 * 24 * 7,
		sameSite: 'lax',
		secure: !import.meta.dev,
	})
	// Ignore cookies left by an older session format
	const session = useState<Session | null>('auth:session', () => cookie.value?.accessToken ? cookie.value : null)
	/** In-flight refresh, shared per app instance so concurrent requests trigger a single refresh */
	const nuxtApp = useNuxtApp() as ReturnType<typeof useNuxtApp> & { _authRefresh?: Promise<void> | null }

	function setSession(value: Session | null) {
		session.value = value
		cookie.value = value
	}

	function startSession({ accessToken, refreshToken, expiresIn, user }: AuthResponse) {
		setSession({ accessToken, refreshToken, expiresAt: Date.now() + expiresIn * 1000, user })
	}

	const user = computed(() => session.value?.user ?? null)
	const isLoggedIn = computed(() => !!session.value)

	function post<T>(path: string, body: object, headers?: Record<string, string>) {
		return $fetch<T>(path, { baseURL: apiBase, method: 'POST', body, headers })
	}

	async function login(credentials: LoginRequest) {
		try {
			startSession(await post<AuthResponse>('/auth/login', credentials))
		}
		catch (e) {
			throw toApiError(e, 'invalid_credentials')
		}
		await claimPendingSimulation()
	}

	async function register(payload: RegisterRequest) {
		try {
			startSession(await post<AuthResponse>('/auth/register', payload))
		}
		catch (e) {
			throw toApiError(e)
		}
		await claimPendingSimulation()
	}

	/** Renews the access token with the refresh token. Clears the session if it fails. */
	async function refresh() {
		if (nuxtApp._authRefresh) return nuxtApp._authRefresh
		const current = session.value
		if (!current) return

		nuxtApp._authRefresh = post<AuthResponse>('/auth/refresh', { refreshToken: current.refreshToken })
			.then(startSession)
			.catch((e) => {
				setSession(null)
				throw toApiError(e)
			})
			.finally(() => { nuxtApp._authRefresh = null })
		return nuxtApp._authRefresh
	}

	/** Returns a valid access token, refreshing it first if it is about to expire */
	async function getAccessToken() {
		if (session.value && session.value.expiresAt - REFRESH_MARGIN_MS < Date.now()) await refresh()
		return session.value?.accessToken ?? null
	}

	/** Reloads the current user's profile (GET /auth/me) */
	async function fetchMe() {
		const me = await apiFetch<User>('/auth/me')
		if (session.value) setSession({ ...session.value, user: me })
		return me
	}

	async function logout() {
		const current = session.value
		setSession(null)
		if (current) {
			// Revoke the refresh token; the local session is cleared even if this fails
			await post('/auth/logout', { refreshToken: current.refreshToken }, { Authorization: `Bearer ${current.accessToken}` })
				.catch(() => {})
		}
		await navigateTo('/login')
	}

	return { session: readonly(session), user, isLoggedIn, login, register, refresh, getAccessToken, fetchMe, logout }
}
