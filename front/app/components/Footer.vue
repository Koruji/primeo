<script setup lang="ts">
const colonnes = [
	{
		titre: 'Produit',
		liens: [
			{ libelle: 'Simulateur', to: '/#simulateur' },
			{ libelle: 'Comment ça marche', to: '/#comment-ca-marche' },
			{ libelle: 'Tarifs', to: '/#tarifs' },
			{ libelle: 'FAQ', to: '/#faq' },
		],
	},
	{
		titre: 'Professionnels',
		liens: [
			{ libelle: 'Devenir partenaire', to: '/contact' },
			{ libelle: 'Espace installateur', to: '#' },
		],
	},
	{
		titre: 'Légal',
		liens: [
			{ libelle: 'Mentions légales', to: '/mentions-legales#mentions' },
			{ libelle: 'Confidentialité', to: '/mentions-legales#confidentialite' },
			{ libelle: 'CGU', to: '/mentions-legales#cgu' },
			{ libelle: 'Cookies', to: '/mentions-legales#cookies' },
			{ libelle: 'Contact', to: '/contact' },
		],
	},
]
</script>

<template>
	<footer class="bg-neutral text-neutral-content">
		<div class="conteneur flex flex-col gap-14 pt-16 pb-8 lg:pt-[72px]">
			<div class="flex flex-col gap-12 lg:flex-row lg:gap-20">
				<div class="flex max-w-[340px] flex-col gap-4">
					<Logo sombre />
					<p class="petit text-neutral-content/65">
						La plateforme qui relie les commerçants aux installateurs certifiés RGE de leur département : aides CEE, solaire, mise en relation.
					</p>
				</div>

				<div class="grid flex-1 grid-cols-2 gap-10 sm:flex sm:justify-end sm:gap-[72px]">
					<nav v-for="colonne in colonnes" :key="colonne.titre" class="flex flex-col gap-2.5" :aria-label="colonne.titre">
						<p class="surtitre text-neutral-content/90">{{ colonne.titre }}</p>
						<NuxtLink
							v-for="lien in colonne.liens" :key="lien.libelle" :to="lien.to"
							class="petit whitespace-nowrap text-neutral-content/65 transition hover:text-neutral-content"
						>
							{{ lien.libelle }}
						</NuxtLink>
					</nav>
				</div>
			</div>

			<div class="h-px w-full bg-neutral-content/12" />

			<div class="petit flex flex-col gap-2 text-neutral-content/50 md:flex-row md:justify-between">
				<p>© 2026 Primeo. Tous droits réservés.</p>
				<p>Estimations indicatives, à confirmer par un installateur RGE</p>
			</div>
		</div>
	</footer>
</template>
