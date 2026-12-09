<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Connexion' })

const { login } = useAuth()
const route = useRoute()
const isMockApi = useRuntimeConfig().public.apiBase.includes(':4010')

const form = reactive({ email: '', password: '' })
const error = ref('')
const fieldErrors = ref<Record<string, string>>({})
const loading = ref(false)

async function submit() {
	error.value = ''
	fieldErrors.value = {}
	loading.value = true
	try {
		await login({ email: form.email.trim(), password: form.password })
		await navigateTo(safeRedirect(route.query.redirect))
	}
	catch (e) {
		const apiError = toApiError(e)
		fieldErrors.value = apiError.fieldErrors
		if (!Object.keys(apiError.fieldErrors).length) error.value = apiError.message
	}
	finally {
		loading.value = false
	}
}
</script>

<template>
	<div class="flex w-full max-w-[440px] flex-col gap-6">
		<form class="surface-card flex flex-col gap-5 p-6 shadow-[0_12px_32px_rgba(20,41,31,0.07)] sm:p-10" novalidate @submit.prevent="submit">
			<header class="flex flex-col gap-2">
				<h1 class="heading-2">Connexion</h1>
				<p class="body text-ink-soft">Retrouvez vos simulations et vos échanges avec les installateurs.</p>
			</header>

			<UiErrorAlert v-if="error" :message="error" />

			<UiFormField v-model="form.email" label="E-mail" type="email" autocomplete="email" placeholder="vous@commerce.fr" required :error="fieldErrors.email" />
			<div class="flex flex-col gap-2">
				<UiFormField v-model="form.password" label="Mot de passe" type="password" autocomplete="current-password" required :error="fieldErrors.password" />
				<NuxtLink to="/contact" class="body-sm self-end text-primary hover:underline">Mot de passe oublié ?</NuxtLink>
			</div>

			<button type="submit" class="btn btn-primary button w-full" :disabled="loading || !form.email || !form.password">
				<span v-if="loading" class="loading loading-spinner loading-sm" />
				{{ loading ? 'Connexion…' : 'Se connecter' }}
			</button>

			<p class="body-sm text-ink-soft text-center">
				Pas encore de compte ?
				<NuxtLink :to="{ path: '/register', query: route.query }" class="font-medium text-primary hover:underline">Créer un compte</NuxtLink>
			</p>
		</form>

		<p v-if="isMockApi" class="rounded-xl bg-amber-pale px-4 py-3 body-sm">
			<strong class="font-semibold">API mockée (Prism)</strong> : tout e-mail valide avec un mot de passe de 8 caractères ou plus vous connecte en tant que Marie Dupont.
		</p>
	</div>
</template>
