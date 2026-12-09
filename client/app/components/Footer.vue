<script setup lang="ts">
const columns = [
	{
		title: 'Produit',
		links: [
			{ label: 'Simulateur', to: '/#simulator' },
			{ label: 'Comment ça marche', to: '/#how-it-works' },
			{ label: 'Tarifs', to: '/#pricing' },
			{ label: 'FAQ', to: '/#faq' },
		],
	},
	{
		title: 'Professionnels',
		links: [
			{ label: 'Devenir partenaire', to: '/register?role=RENOVATION_PRO' },
			{ label: 'Espace installateur', to: '/login' },
		],
	},
	{
		title: 'Légal',
		links: [
			{ label: 'Mentions légales', to: '/legal#legal-notice' },
			{ label: 'Confidentialité', to: '/legal#privacy' },
			{ label: 'CGU', to: '/legal#terms' },
			{ label: 'Cookies', to: '/legal#cookies' },
			{ label: 'Contact', to: '/contact' },
		],
	},
]
</script>

<template>
	<footer class="bg-neutral text-neutral-content">
		<div class="wrapper flex flex-col gap-14 pt-16 pb-8 lg:pt-[72px]">
			<div class="flex flex-col gap-12 lg:flex-row lg:gap-20">
				<div class="flex max-w-[340px] flex-col gap-4">
					<Logo dark />
					<p class="body-sm text-neutral-content/65">
						La plateforme qui relie les commerçants aux installateurs certifiés RGE de leur département : aides CEE, solaire, mise en relation.
					</p>
				</div>

				<div class="grid flex-1 grid-cols-2 gap-10 sm:flex sm:justify-end sm:gap-[72px]">
					<nav v-for="column in columns" :key="column.title" class="flex flex-col gap-2.5" :aria-label="column.title">
						<p class="eyebrow text-neutral-content/90">{{ column.title }}</p>
						<NuxtLink
							v-for="link in column.links" :key="link.label" :to="link.to"
							class="body-sm whitespace-nowrap text-neutral-content/65 transition hover:text-neutral-content"
						>
							{{ link.label }}
						</NuxtLink>
					</nav>
				</div>
			</div>

			<div class="h-px w-full bg-neutral-content/12" />

			<div class="body-sm flex flex-col gap-2 text-neutral-content/50 md:flex-row md:justify-between">
				<p>© 2026 Primeo. Tous droits réservés.</p>
				<p>Estimations indicatives, à confirmer par un installateur RGE</p>
			</div>
		</div>
	</footer>
</template>
