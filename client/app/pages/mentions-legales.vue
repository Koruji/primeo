<script setup lang="ts">
useHead({ title: 'Mentions légales, CGU et confidentialité' })

const sommaire = [
	{ id: 'mentions', libelle: '1. Mentions légales' },
	{ id: 'cgu', libelle: '2. Conditions générales d’utilisation' },
	{ id: 'confidentialite', libelle: '3. Confidentialité (RGPD)' },
	{ id: 'cookies', libelle: '4. Cookies' },
	{ id: 'contact-dpo', libelle: '5. Contact et DPO' },
]

const actif = ref('mentions')

onMounted(() => {
	const observer = new IntersectionObserver((entrees) => {
		const visible = entrees.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
		if (visible) actif.value = visible.target.id
	}, { rootMargin: '-90px 0px -60% 0px' })
	sommaire.forEach(({ id }) => {
		const el = document.getElementById(id)
		if (el) observer.observe(el)
	})
	onBeforeUnmount(() => observer.disconnect())
})
</script>

<template>
	<div class="bg-base-200">
		<section class="pt-10 pb-10 lg:pt-[88px] lg:pb-14">
			<div class="conteneur flex flex-col gap-4">
				<p class="surtitre text-primary">Informations légales</p>
				<h1 class="texte-display max-w-[820px]">Mentions légales, CGU et confidentialité</h1>
				<p class="texte-l texte-doux max-w-[620px]">
					Dernière mise à jour : mai 2025. Ces documents encadrent l’utilisation de la plateforme Primeo.
				</p>
			</div>
		</section>

		<div class="conteneur flex flex-col items-start gap-10 pb-16 lg:flex-row lg:gap-20 lg:pb-28">
			<nav class="carte flex w-full flex-col gap-1 rounded-2xl p-4 lg:sticky lg:top-[106px] lg:w-[280px] lg:shrink-0" aria-label="Sommaire">
				<p class="surtitre texte-doux px-3 pt-1 pb-2.5">Sommaire</p>
				<a
					v-for="item in sommaire" :key="item.id" :href="`#${item.id}`"
					class="rounded-field px-3 py-2.5 petit transition"
					:class="actif === item.id ? 'bg-vert-pale font-medium text-primary' : 'hover:bg-base-200'"
					:aria-current="actif === item.id ? 'true' : undefined"
				>
					{{ item.libelle }}
				</a>
			</nav>

			<article class="flex flex-1 flex-col gap-10">
				<section id="mentions" class="flex flex-col gap-6">
					<h2 class="titre-3">1. Mentions légales</h2>
					<div class="flex flex-col gap-2">
						<h3 class="texte-fort">Éditeur du site</h3>
						<p class="texte texte-doux">Primeo SAS (en cours d’immatriculation)</p>
						<p class="texte texte-doux">Capital social : [à compléter]</p>
						<p class="texte texte-doux">Siège social : [à compléter]</p>
						<p class="texte texte-doux">RCS : [à compléter après immatriculation]</p>
						<p class="texte texte-doux">Directeur de la publication : [à compléter]</p>
					</div>
					<div class="flex flex-col gap-2">
						<h3 class="texte-fort">Hébergement</h3>
						<p class="texte texte-doux">Vercel Inc. — 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis</p>
						<p class="texte texte-doux">Firebase (Google LLC) — 1600 Amphitheatre Parkway, Mountain View, CA 94043, États-Unis</p>
					</div>
					<div class="flex flex-col gap-2">
						<h3 class="texte-fort">Propriété intellectuelle</h3>
						<p class="texte texte-doux">
							L’ensemble du contenu de ce site (textes, graphiques, code, algorithmes de calcul) est protégé par le droit d’auteur et appartient à Primeo SAS. Toute reproduction, même partielle, est interdite sans autorisation écrite préalable.
						</p>
					</div>
					<p class="rounded-xl bg-ambre-pale px-5 py-4 petit">
						Les estimations d’aides fournies par Primeo sont indicatives. Elles ne constituent pas un engagement contractuel : les montants réels dépendent de l’éligibilité du projet et des barèmes en vigueur au dépôt du dossier.
					</p>
				</section>

				<hr class="border-base-300" />

				<section id="cgu" class="flex flex-col gap-6">
					<h2 class="titre-3">2. Conditions générales d’utilisation</h2>
					<div class="flex flex-col gap-2">
						<h3 class="texte-fort">2.1 Objet</h3>
						<p class="texte texte-doux">
							Primeo est une plateforme qui met en relation des commerçants et entreprises souhaitant bénéficier d’aides énergétiques (CEE, prime à l’autoconsommation) avec des professionnels certifiés RGE. L’utilisation de la plateforme implique l’acceptation des présentes CGU.
						</p>
					</div>
					<div class="flex flex-col gap-2">
						<h3 class="texte-fort">2.2 Inscription et compte</h3>
						<p class="texte texte-doux">L’inscription est gratuite pour les commerçants (simulation et rapport de base).</p>
						<p class="texte texte-doux">Les informations d’inscription doivent être exactes.</p>
						<p class="texte texte-doux">L’utilisateur est responsable de la confidentialité de ses identifiants.</p>
					</div>
					<div class="flex flex-col gap-2">
						<h3 class="texte-fort">2.3 Services payants</h3>
						<p class="texte texte-doux">Mon Rapport Énergie — 9 €, paiement unique</p>
						<p class="texte texte-doux">Mon Dossier de Subventions — 29 €, paiement unique</p>
						<p class="texte texte-doux">Partenaire Pro — 149 € par mois, sans engagement</p>
						<p class="texte texte-doux">Partenaire Business — 399 € par mois, sans engagement</p>
					</div>
				</section>

				<hr class="border-base-300" />

				<section id="confidentialite" class="flex flex-col gap-3">
					<h2 class="titre-3">3. Politique de confidentialité (RGPD)</h2>
					<p class="texte texte-doux">[Contenu repris de la page actuelle]</p>
				</section>

				<section id="cookies" class="flex flex-col gap-3">
					<h2 class="titre-3">4. Politique de cookies</h2>
					<p class="texte texte-doux">[Contenu repris de la page actuelle]</p>
				</section>

				<section id="contact-dpo" class="flex flex-col gap-3">
					<h2 class="titre-3">5. Contact et DPO</h2>
					<p class="texte texte-doux">[Contenu repris de la page actuelle]</p>
				</section>
			</article>
		</div>
	</div>
</template>
