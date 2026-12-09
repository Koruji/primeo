<script setup lang="ts">
import type { Role } from '~/types/api'

definePageMeta({ middleware: 'auth' })
useHead({ title: 'Mon espace' })

const { user, fetchMe, logout } = useAuth()

const ROLE_LABELS: Record<Role, string> = {
	ADMIN: 'Administrateur',
	MERCHANT: 'Commerçant',
	RENOVATION_PRO: 'Installateur RGE',
}

// Refresh the profile from the API (GET /auth/me); the cached session is shown meanwhile
onMounted(() => fetchMe().catch(() => {}))
</script>

<template>
	<section v-if="user" class="section bg-base-200">
		<div class="wrapper flex flex-col gap-10">
			<header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
				<div class="flex flex-col gap-3">
					<span class="tag self-start">{{ ROLE_LABELS[user.role] }}</span>
					<h1 class="heading-2">Bonjour {{ user.firstName }}</h1>
					<p class="body-lg text-ink-soft">{{ user.email }}</p>
				</div>
				<button type="button" class="btn button border-base-content bg-transparent text-base-content hover:bg-base-content hover:text-base-100" @click="logout">
					<Icon name="lucide:log-out" size="16" />
					Se déconnecter
				</button>
			</header>

			<div class="grid gap-6 lg:grid-cols-2">
				<dl class="surface-card flex flex-col gap-4 p-8">
					<h2 class="heading-3">Vos informations</h2>
					<div class="flex flex-col gap-0.5">
						<dt class="body-sm text-ink-soft">Nom</dt>
						<dd class="body">{{ user.firstName }} {{ user.lastName }}</dd>
					</div>
					<div class="flex flex-col gap-0.5">
						<dt class="body-sm text-ink-soft">Téléphone</dt>
						<dd class="body">{{ user.phone || 'Non renseigné' }}</dd>
					</div>
					<div v-if="user.company" class="flex flex-col gap-0.5">
						<dt class="body-sm text-ink-soft">Entreprise</dt>
						<dd class="body">
							{{ user.company.name }} · département {{ user.company.department }}
							<span v-if="user.company.siret" class="text-ink-soft">· SIRET {{ user.company.siret }}</span>
						</dd>
					</div>
				</dl>

				<div class="surface-card flex flex-col items-start gap-4 p-8">
					<h2 class="heading-3">Votre espace arrive bientôt</h2>
					<p class="body text-ink-soft">
						Vous y retrouverez vos simulations, vos rapports et vos échanges avec les installateurs.
						En attendant, vous pouvez lancer une estimation.
					</p>
					<UiButton to="/#simulator" arrow>Estimer mes aides</UiButton>
				</div>
			</div>
		</div>
	</section>
</template>
