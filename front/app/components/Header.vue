<script setup lang="ts">
const liens = [
	{ libelle: 'Comment ça marche', to: '/#comment-ca-marche' },
	{ libelle: 'Obligations 2030', to: '/#obligations' },
	{ libelle: 'Tarifs', to: '/#tarifs' },
	{ libelle: 'FAQ', to: '/#faq' },
]

const menuOuvert = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { menuOuvert.value = false })
</script>

<template>
	<header class="sticky top-0 z-40 border-b border-base-300 bg-base-200">
		<div class="conteneur flex h-16 items-center justify-between lg:h-[82px]">
			<Logo />

			<nav class="hidden lg:block" aria-label="Navigation principale">
				<ul class="flex items-center gap-9 petit-fort texte-doux">
					<li v-for="lien in liens" :key="lien.to">
						<NuxtLink :to="lien.to" class="transition hover:text-base-content">{{ lien.libelle }}</NuxtLink>
					</li>
				</ul>
			</nav>

			<div class="hidden items-center gap-6 lg:flex">
				<NuxtLink to="#" class="petit-fort hover:text-primary">Espace installateur</NuxtLink>
				<UiBouton to="/#simulateur">Estimer mes aides</UiBouton>
			</div>

			<button
				class="btn btn-ghost btn-square lg:hidden"
				:aria-expanded="menuOuvert"
				aria-controls="menu-mobile"
				:aria-label="menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'"
				@click="menuOuvert = !menuOuvert"
			>
				<Icon :name="menuOuvert ? 'lucide:x' : 'lucide:menu'" size="24" />
			</button>
		</div>

		<div v-show="menuOuvert" id="menu-mobile" class="border-t border-base-300 bg-base-200 lg:hidden">
			<nav class="conteneur flex flex-col gap-1 py-4" aria-label="Navigation mobile">
				<NuxtLink v-for="lien in liens" :key="lien.to" :to="lien.to" class="rounded-field px-3 py-3 font-medium hover:bg-base-300/60">
					{{ lien.libelle }}
				</NuxtLink>
				<NuxtLink to="#" class="rounded-field px-3 py-3 font-medium hover:bg-base-300/60">Espace installateur</NuxtLink>
				<UiBouton to="/#simulateur" class="mt-2 w-full">Estimer mes aides</UiBouton>
			</nav>
		</div>
	</header>
</template>
