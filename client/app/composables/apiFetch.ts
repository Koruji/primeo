import type { NitroFetchOptions } from 'nitropack'

type ApiOptions = NitroFetchOptions<string> & { method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' }

/**
 * Authenticated call to the API: adds the bearer token, refreshes it when needed,
 * retries once after a 401, and normalizes errors into ApiError.
 *
 *   const users = await apiFetch<UserPage>('/users', { query: { role: 'MERCHANT' } })
 */
export async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
	const { apiBase } = useRuntimeConfig().public
	const auth = useAuth()

	const call = async () => {
		const token = await auth.getAccessToken()
		return $fetch<T>(path, {
			...options,
			baseURL: apiBase,
			headers: { ...options.headers as Record<string, string>, ...(token && { Authorization: `Bearer ${token}` }) },
		} as any) as Promise<T>
	}

	try {
		return await call()
	}
	catch (e: any) {
		if (e?.response?.status === 401 && auth.isLoggedIn.value) {
			try {
				await auth.refresh()
				return await call()
			}
			catch (retryError) {
				throw toApiError(retryError)
			}
		}
		throw toApiError(e)
	}
}
