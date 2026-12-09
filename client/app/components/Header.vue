<script setup lang="ts">
const links = [
	{ label: 'Comment ça marche', to: '/#how-it-works' },
	{ label: 'Obligations 2030', to: '/#regulations' },
	{ label: 'Tarifs', to: '/#pricing' },
	{ label: 'FAQ', to: '/#faq' },
]

const { isLoggedIn, user, logout } = useAuth()

const menuOpen = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { menuOpen.value = false })
</script>

<template>
	<header class="sticky top-0 z-40 border-b border-base-300 bg-base-200">
		<div class="wrapper flex h-16 items-center justify-between lg:h-[82px]">
			<Logo />

			<nav class="hidden lg:block" aria-label="Navigation principale">
				<ul class="flex items-center gap-9 body-sm-strong text-ink-soft">
					<li v-for="link in links" :key="link.to">
						<NuxtLink :to="link.to" class="transition hover:text-base-content">{{ link.label }}</NuxtLink>
					</li>
				</ul>
			</nav>

			<div class="hidden items-center gap-6 lg:flex">
				<template v-if="isLoggedIn">
					<NuxtLink to="/account" class="body-sm-strong inline-flex items-center gap-2 hover:text-primary">
						<span class="flex size-8 items-center justify-center rounded-full bg-green-pale font-semibold text-primary" aria-hidden="true">{{ user?.firstName.charAt(0) }}</span>
						Mon espace
					</NuxtLink>
					<button type="button" class="body-sm-strong text-ink-soft hover:text-base-content" @click="logout">Déconnexion</button>
				</template>
				<NuxtLink v-else to="/login" class="body-sm-strong hover:text-primary">Se connecter</NuxtLink>
				<UiButton to="/#simulator">Estimer mes aides</UiButton>
			</div>

			<button
				class="btn btn-ghost btn-square lg:hidden"
				:aria-expanded="menuOpen"
				aria-controls="mobile-menu"
				:aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
				@click="menuOpen = !menuOpen"
			>
				<Icon :name="menuOpen ? 'lucide:x' : 'lucide:menu'" size="24" />
			</button>
		</div>

		<div v-show="menuOpen" id="mobile-menu" class="border-t border-base-300 bg-base-200 lg:hidden">
			<nav class="wrapper flex flex-col gap-1 py-4" aria-label="Navigation mobile">
				<NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="rounded-field px-3 py-3 font-medium hover:bg-base-300/60">
					{{ link.label }}
				</NuxtLink>
				<template v-if="isLoggedIn">
					<NuxtLink to="/account" class="rounded-field px-3 py-3 font-medium hover:bg-base-300/60">Mon espace</NuxtLink>
					<button type="button" class="rounded-field px-3 py-3 text-left font-medium text-ink-soft hover:bg-base-300/60" @click="logout">Déconnexion</button>
				</template>
				<NuxtLink v-else to="/login" class="rounded-field px-3 py-3 font-medium hover:bg-base-300/60">Se connecter</NuxtLink>
				<UiButton to="/#simulator" class="mt-2 w-full">Estimer mes aides</UiButton>
			</nav>
		</div>
	</header>
</template>
