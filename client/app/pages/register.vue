<script setup lang="ts">
import { AuthError, type Profile } from '~/types/auth'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Créer un compte' })

const { register } = useAuth()
const route = useRoute()

const MIN_PASSWORD_LENGTH = 8
const profiles: { value: Profile, label: string, description: string }[] = [
	{ value: 'merchant', label: 'Commerçant', description: 'J’estime mes aides' },
	{ value: 'installer', label: 'Installateur RGE', description: 'Je reçois des projets' },
]

const form = reactive({
	profile: (route.query.profile === 'installer' ? 'installer' : 'merchant') as Profile,
	firstName: '',
	lastName: '',
	email: '',
	password: '',
	acceptTerms: false,
})
const error = ref('')
const emailTakenError = ref('')
const loading = ref(false)
const submitted = ref(false)

const fieldErrors = computed(() => ({
	firstName: submitted.value && !form.firstName.trim() ? 'Indiquez votre prénom.' : '',
	lastName: submitted.value && !form.lastName.trim() ? 'Indiquez votre nom.' : '',
	email: emailTakenError.value || (submitted.value && !/^\S+@\S+\.\S+$/.test(form.email) ? 'Indiquez une adresse e-mail valide.' : ''),
	password: submitted.value && form.password.length < MIN_PASSWORD_LENGTH ? `Au moins ${MIN_PASSWORD_LENGTH} caractères.` : '',
	acceptTerms: submitted.value && !form.acceptTerms ? 'Vous devez accepter les CGU pour continuer.' : '',
}))

watch(() => form.email, () => { emailTakenError.value = '' })

async function submit() {
	submitted.value = true
	error.value = ''
	if (Object.values(fieldErrors.value).some(Boolean)) return

	loading.value = true
	try {
		const { acceptTerms, ...payload } = form
		await register({ ...payload, firstName: payload.firstName.trim(), lastName: payload.lastName.trim() })
		await navigateTo(safeRedirect(route.query.redirect))
	}
	catch (e) {
		if (e instanceof AuthError && e.code === 'email_taken') emailTakenError.value = e.message
		else error.value = e instanceof AuthError ? e.message : UNKNOWN_AUTH_ERROR
	}
	finally {
		loading.value = false
	}
}
</script>

<template>
	<form class="surface-card flex w-full max-w-[520px] flex-col gap-5 p-6 shadow-[0_12px_32px_rgba(20,41,31,0.07)] sm:p-10" novalidate @submit.prevent="submit">
		<header class="flex flex-col gap-2">
			<h1 class="heading-2">Créer un compte</h1>
			<p class="body text-ink-soft">Gratuit, sans carte bancaire. Vos estimations restent accessibles à tout moment.</p>
		</header>

		<UiErrorAlert v-if="error" :message="error" />

		<fieldset class="flex flex-col gap-2">
			<legend class="body-sm-strong mb-2">Vous êtes</legend>
			<div class="grid grid-cols-2 gap-2">
				<label
					v-for="profile in profiles" :key="profile.value"
					class="flex cursor-pointer flex-col items-center gap-0.5 rounded-field px-3 py-3 text-center transition has-focus-visible:ring-2 has-focus-visible:ring-primary/30"
					:class="form.profile === profile.value
						? 'border-[1.5px] border-primary bg-green-pale text-primary'
						: 'border border-base-300 bg-base-100 hover:border-base-content/30'"
				>
					<input v-model="form.profile" type="radio" name="profile" :value="profile.value" class="sr-only" />
					<span class="body-strong">{{ profile.label }}</span>
					<span class="body-sm" :class="form.profile === profile.value ? 'text-primary/80' : 'text-ink-soft'">{{ profile.description }}</span>
				</label>
			</div>
		</fieldset>

		<div class="grid gap-4 sm:grid-cols-2">
			<UiFormField v-model="form.firstName" label="Prénom" autocomplete="given-name" required :error="fieldErrors.firstName" />
			<UiFormField v-model="form.lastName" label="Nom" autocomplete="family-name" required :error="fieldErrors.lastName" />
		</div>
		<UiFormField
			v-model="form.email" label="E-mail" type="email" autocomplete="email"
			placeholder="vous@commerce.fr" required :error="fieldErrors.email"
		/>
		<UiFormField
			v-model="form.password" label="Mot de passe" type="password" autocomplete="new-password"
			required :minlength="MIN_PASSWORD_LENGTH" :error="fieldErrors.password" :hint="`${MIN_PASSWORD_LENGTH} caractères minimum.`"
		/>

		<div class="flex flex-col gap-1.5">
			<label class="flex cursor-pointer items-start gap-2.5">
				<input v-model="form.acceptTerms" type="checkbox" class="checkbox checkbox-primary checkbox-sm mt-0.5 rounded-[5px]" :class="fieldErrors.acceptTerms && 'checkbox-error'" />
				<span class="body-sm text-ink-soft">
					J’accepte les <NuxtLink to="/legal#terms" target="_blank" class="text-primary underline underline-offset-2">conditions générales d’utilisation</NuxtLink>
					et la <NuxtLink to="/legal#privacy" target="_blank" class="text-primary underline underline-offset-2">politique de confidentialité</NuxtLink>.
				</span>
			</label>
			<p v-if="fieldErrors.acceptTerms" class="body-sm text-error">{{ fieldErrors.acceptTerms }}</p>
		</div>

		<button type="submit" class="btn btn-primary button w-full" :disabled="loading">
			<span v-if="loading" class="loading loading-spinner loading-sm" />
			{{ loading ? 'Création du compte…' : 'Créer mon compte' }}
		</button>

		<p class="body-sm text-ink-soft text-center">
			Déjà inscrit ?
			<NuxtLink :to="{ path: '/login', query: route.query }" class="font-medium text-primary hover:underline">Se connecter</NuxtLink>
		</p>
	</form>
</template>
