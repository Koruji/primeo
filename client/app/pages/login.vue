<script setup lang="ts">
import { AuthError } from '~/types/auth'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Connexion' })

const { login } = useAuth()
const route = useRoute()
const { authMock } = useRuntimeConfig().public

const form = reactive({ email: '', password: '' })
const error = ref('')
const loading = ref(false)

async function submit() {
	error.value = ''
	loading.value = true
	try {
		await login(form)
		await navigateTo(safeRedirect(route.query.redirect))
	}
	catch (e) {
		error.value = e instanceof AuthError ? e.message : UNKNOWN_AUTH_ERROR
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

			<UiFormField v-model="form.email" label="E-mail" type="email" autocomplete="email" placeholder="vous@commerce.fr" required />
			<div class="flex flex-col gap-2">
				<UiFormField v-model="form.password" label="Mot de passe" type="password" autocomplete="current-password" required />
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

		<p v-if="authMock" class="rounded-xl bg-amber-pale px-4 py-3 body-sm">
			<strong class="font-semibold">Mode démo</strong> (back non branché) : <code>{{ DEMO_ACCOUNT.email }}</code> / <code>{{ DEMO_ACCOUNT.password }}</code>, ou créez un compte.
		</p>
	</div>
</template>
