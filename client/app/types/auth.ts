export type Profile = 'merchant' | 'installer'

export interface User {
	id: string
	firstName: string
	lastName: string
	email: string
	profile: Profile
}

export interface Session {
	token: string
	user: User
}

export interface LoginCredentials {
	email: string
	password: string
}

export interface RegisterPayload extends LoginCredentials {
	firstName: string
	lastName: string
	profile: Profile
}

export type AuthErrorCode = 'invalid_credentials' | 'email_taken' | 'network' | 'unknown'

/** Business error returned by the API (or the mock). The message is user-facing (French). */
export class AuthError extends Error {
	constructor(message: string, public code: AuthErrorCode = 'unknown') {
		super(message)
		this.name = 'AuthError'
	}
}
