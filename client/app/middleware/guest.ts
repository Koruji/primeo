/** Pages restricted to logged-out visitors (login, register) */
export default defineNuxtRouteMiddleware(() => {
	const { isLoggedIn } = useAuth()
	if (isLoggedIn.value) return navigateTo('/account')
})
