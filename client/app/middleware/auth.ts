/** Pages restricted to logged-in users: definePageMeta({ middleware: 'auth' }) */
export default defineNuxtRouteMiddleware((to) => {
	const { isLoggedIn } = useAuth()
	if (!isLoggedIn.value) {
		return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
	}
})
