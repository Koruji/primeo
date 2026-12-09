import type { ApiErrorBody } from '~/types/api'
import { ApiError, type ApiErrorCode } from '~/types/auth'

/** User-facing (French) messages, by error code */
const MESSAGES: Record<ApiErrorCode, string> = {
	validation: 'Certains champs sont invalides.',
	invalid_credentials: 'E-mail ou mot de passe incorrect.',
	unauthorized: 'Votre session a expiré. Reconnectez-vous.',
	forbidden: 'Vous n’avez pas accès à cette ressource.',
	not_found: 'Ressource introuvable.',
	conflict: 'Un compte existe déjà avec cet e-mail.',
	network: 'Impossible de joindre le serveur. Réessayez dans un instant.',
	unknown: 'Une erreur est survenue. Réessayez dans un instant.',
}

/** French messages for the fields the API can reject (fallback: the API message) */
const FIELD_MESSAGES: Record<string, string> = {
	email: 'Adresse e-mail invalide.',
	password: 'Au moins 8 caractères.',
	firstName: 'Prénom invalide.',
	lastName: 'Nom invalide.',
	phone: 'Numéro de téléphone invalide.',
	gdprAccepted: 'Vous devez accepter les CGU pour continuer.',
}

const CODE_BY_STATUS: Record<number, ApiErrorCode> = {
	400: 'validation',
	401: 'unauthorized',
	403: 'forbidden',
	404: 'not_found',
	409: 'conflict',
}

/**
 * Converts any $fetch error into an ApiError.
 * @param on401 code to use for a 401 (e.g. 'invalid_credentials' on login)
 */
export function toApiError(error: unknown, on401: ApiErrorCode = 'unauthorized'): ApiError {
	if (error instanceof ApiError) return error

	const e = error as { response?: { status?: number }, data?: ApiErrorBody }
	const status = e?.response?.status
	if (!status) return new ApiError(MESSAGES.network, 'network')

	const code = status === 401 ? on401 : CODE_BY_STATUS[status] ?? 'unknown'
	const fieldErrors: Record<string, string> = {}
	for (const { field, message } of e.data?.errors ?? []) {
		if (field) fieldErrors[field] = FIELD_MESSAGES[field] ?? message ?? MESSAGES.validation
	}
	return new ApiError(MESSAGES[code], code, status, fieldErrors)
}
