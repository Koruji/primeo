<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Mon espace' })

const { user, logout } = useAuth()
const profileLabel = computed(() => user.value?.profile === 'installer' ? 'Installateur RGE' : 'Commerçant')
</script>

<template>
	<section v-if="user" class="section bg-base-200">
		<div class="wrapper flex flex-col gap-10">
			<header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
				<div class="flex flex-col gap-3">
					<span class="tag self-start">{{ profileLabel }}</span>
					<h1 class="heading-2">Bonjour {{ user.firstName }}</h1>
					<p class="body-lg text-ink-soft">{{ user.email }}</p>
				</div>
				<button type="button" class="btn button border-base-content bg-transparent text-base-content hover:bg-base-content hover:text-base-100" @click="logout">
					<Icon name="lucide:log-out" size="16" />
					Se déconnecter
				</button>
			</header>

			<div class="surface-card flex flex-col items-start gap-4 p-8">
				<h2 class="heading-3">Votre espace arrive bientôt</h2>
				<p class="body text-ink-soft max-w-[560px]">
					Vous y retrouverez vos simulations, vos rapports et vos échanges avec les installateurs.
					En attendant, vous pouvez lancer une estimation.
				</p>
				<UiButton to="/#simulator" arrow>Estimer mes aides</UiButton>
			</div>
		</div>
	</section>
</template>
