/**
 * Authentication API layer.
 *
 * Until the back end (api/, Spring Boot) exposes the routes, a mock backed by the
 * browser's localStorage is used. To plug in the real back end:
 *   NUXT_PUBLIC_AUTH_MOCK=false
 *   NUXT_PUBLIC_API_BASE=http://localhost:8080/api
 *
 * Expected back-end contract:
 *   POST {apiBase}/auth/login     body: { email, password }                                -> Session
 *   POST {apiBase}/auth/register  body: { firstName, lastName, email, password, profile }  -> Session
 *   401 = invalid credentials, 409 = email already in use
 */
import { AuthError, type LoginCredentials, type RegisterPayload, type Session, type User } from '~/types/auth'

export interface AuthApi {
	login(credentials: LoginCredentials): Promise<Session>
	register(payload: RegisterPayload): Promise<Session>
}

const MESSAGES = {
	invalidCredentials: 'E-mail ou mot de passe incorrect.',
	emailTaken: 'Un compte existe déjà avec cet e-mail.',
	network: 'Impossible de joindre le serveur. Réessayez dans un instant.',
	unknown: 'Une erreur est survenue. Réessayez dans un instant.',
}

/* ---------- HTTP implementation (real back end) ---------- */

function httpApi(apiBase: string): AuthApi {
	async function post(path: string, body: object): Promise<Session> {
		try {
			return await $fetch<Session>(`${apiBase}${path}`, { method: 'POST', body })
		}
		catch (e: any) {
			const status = e?.response?.status
			if (status === 401) throw new AuthError(MESSAGES.invalidCredentials, 'invalid_credentials')
			if (status === 409) throw new AuthError(MESSAGES.emailTaken, 'email_taken')
			if (!status) throw new AuthError(MESSAGES.network, 'network')
			throw new AuthError(MESSAGES.unknown)
		}
	}
	return {
		login: credentials => post('/auth/login', credentials),
		register: payload => post('/auth/register', payload),
	}
}

/* ---------- Mock implementation (until the back end is ready) ---------- */

const ACCOUNTS_KEY = 'primeo_mock_accounts'

interface MockAccount extends User { passwordHash: string }

export const DEMO_ACCOUNT = { firstName: 'Camille', lastName: 'Martin', email: 'demo@primeo.fr', password: 'primeo2026', profile: 'merchant' as const }

async function hash(password: string) {
	const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password))
	return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('')
}

function readAccounts(): MockAccount[] {
	try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? '[]') }
	catch { return [] }
}

function writeAccounts(accounts: MockAccount[]) {
	try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts)) }
	catch { /* storage unavailable (private browsing): the account won't survive a reload */ }
}

function toSession({ passwordHash: _, ...user }: MockAccount): Session {
	return { token: `mock.${crypto.randomUUID()}`, user }
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

function mockApi(): AuthApi {
	async function accounts() {
		const list = readAccounts()
		if (!list.some(a => a.email === DEMO_ACCOUNT.email)) {
			const { password, ...demo } = DEMO_ACCOUNT
			list.push({ ...demo, id: 'demo', passwordHash: await hash(password) })
			writeAccounts(list)
		}
		return list
	}

	return {
		async login({ email, password }) {
			await delay(500)
			const account = (await accounts()).find(a => a.email === email.trim().toLowerCase())
			if (!account || account.passwordHash !== await hash(password)) {
				throw new AuthError(MESSAGES.invalidCredentials, 'invalid_credentials')
			}
			return toSession(account)
		},

		async register({ password, ...payload }) {
			await delay(500)
			const list = await accounts()
			const email = payload.email.trim().toLowerCase()
			if (list.some(a => a.email === email)) {
				throw new AuthError(MESSAGES.emailTaken, 'email_taken')
			}
			const account: MockAccount = { ...payload, email, id: crypto.randomUUID(), passwordHash: await hash(password) }
			writeAccounts([...list, account])
			return toSession(account)
		},
	}
}

export function createAuthApi(): AuthApi {
	const { authMock, apiBase } = useRuntimeConfig().public
	return authMock ? mockApi() : httpApi(apiBase)
}

/** Generic user-facing message for unexpected errors */
export const UNKNOWN_AUTH_ERROR = MESSAGES.unknown
