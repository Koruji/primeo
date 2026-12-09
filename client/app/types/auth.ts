import type { User } from './api'

/** Client-side session, persisted in a cookie */
export interface Session {
	accessToken: string
	refreshToken: string
	/** Access token expiry, as a timestamp in ms */
	expiresAt: number
	user: User
}

export type ApiErrorCode = 'validation' | 'invalid_credentials' | 'unauthorized' | 'forbidden' | 'not_found' | 'conflict' | 'too_many_requests' | 'network' | 'unknown'

/**
 * Normalized API error. `message` and `fieldErrors` are user-facing (French).
 */
export class ApiError extends Error {
	constructor(
		message: string,
		public code: ApiErrorCode = 'unknown',
		public status?: number,
		public fieldErrors: Record<string, string> = {},
	) {
		super(message)
		this.name = 'ApiError'
	}
}
