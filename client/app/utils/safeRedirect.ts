/** Returns the `redirect` query param if it is an internal path, otherwise the fallback (prevents open redirects). */
export function safeRedirect(redirect: unknown, fallback = '/account') {
	return typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//') ? redirect : fallback
}
