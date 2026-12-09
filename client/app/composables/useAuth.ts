import type { LoginCredentials, RegisterPayload, Session } from '~/types/auth'

/**
 * Shared authentication state.
 * - the session is persisted in a cookie, so it is readable during SSR (header, middleware);
 * - a single useState is the source of truth, so every component stays in sync.
 */
export function useAuth() {
	const cookie = useCookie<Session | null>('primeo_session', {
		default: () => null,
		maxAge: 60 * 60 * 24 * 7,
		sameSite: 'lax',
		secure: !import.meta.dev,
	})
	const session = useState<Session | null>('auth:session', () => cookie.value)

	function setSession(value: Session | null) {
		session.value = value
		cookie.value = value
	}

	const user = computed(() => session.value?.user ?? null)
	const isLoggedIn = computed(() => !!session.value)

	async function login(credentials: LoginCredentials) {
		setSession(await createAuthApi().login(credentials))
	}

	async function register(payload: RegisterPayload) {
		setSession(await createAuthApi().register(payload))
	}

	async function logout() {
		setSession(null)
		await navigateTo('/login')
	}

	return { session: readonly(session), user, isLoggedIn, login, register, logout }
}
