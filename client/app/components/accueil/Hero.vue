<script setup lang="ts">
const reassurances = ['Sans carte bancaire', 'Sans engagement', 'Barèmes officiels']
</script>

<template>
	<section class="bg-base-200 pt-10 pb-14 lg:pt-[88px] lg:pb-24">
		<div class="conteneur flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
			<div class="flex flex-1 flex-col items-start gap-7">
				<UiPastille>Période CEE 2026 · barèmes à jour</UiPastille>
				<h1 class="texte-display">Combien d'aides votre commerce peut-il toucher ?</h1>
				<p class="texte-l texte-doux">
					Primeo calcule en 2 minutes les primes CEE et solaires de votre local, puis vous met en relation avec 3 installateurs certifiés RGE de votre département.
				</p>
				<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
					<UiBouton to="/#simulateur" fleche>Estimer mes aides gratuitement</UiBouton>
					<UiBouton to="/#comment-ca-marche" variante="secondaire">Voir comment ça marche</UiBouton>
				</div>
				<ul class="flex flex-wrap gap-x-5 gap-y-2">
					<li v-for="item in reassurances" :key="item" class="flex items-center gap-2 petit-fort texte-doux">
						<img src="/img/coche.svg" width="18" height="18" alt="" />
						{{ item }}
					</li>
				</ul>
			</div>

			<aside class="carte flex w-full flex-col gap-5 p-6 shadow-[0_12px_32px_rgba(20,41,31,0.07)] sm:p-8 lg:w-[470px] lg:shrink-0" aria-label="Exemple d'estimation">
				<div class="flex items-center justify-between gap-4">
					<p class="surtitre texte-doux">Exemple d'estimation</p>
					<span class="etiquette">Commerce type</span>
				</div>
				<div class="flex flex-col gap-1.5">
					<p class="texte-chiffre text-primary">4 164 €</p>
					<p class="petit texte-doux">d'aides mobilisables · prêt-à-porter, 200 m², Pyrénées-Orientales</p>
				</div>
				<hr class="border-base-300" />
				<dl class="flex flex-col gap-5">
					<div class="flex items-center gap-4">
						<dt class="texte flex-1">Prime CEE (gestion technique du bâtiment)</dt>
						<dd class="texte-fort whitespace-nowrap">294 €</dd>
					</div>
					<div class="flex items-center gap-4">
						<dt class="texte flex-1">Prime à l'autoconsommation solaire</dt>
						<dd class="texte-fort whitespace-nowrap">3 870 €</dd>
					</div>
				</dl>
				<hr class="border-base-300" />
				<div class="flex gap-3">
					<div class="flex flex-1 flex-col gap-0.5 rounded-xl bg-base-200 px-4 py-3.5">
						<p class="titre-3">5,4 ans</p>
						<p class="petit texte-doux">Amortissement estimé</p>
					</div>
					<div class="flex flex-1 flex-col gap-0.5 rounded-xl bg-base-200 px-4 py-3.5">
						<p class="titre-3">21,5 kWc</p>
						<p class="petit texte-doux">Puissance installable</p>
					</div>
				</div>
				<p class="text-xs leading-normal texte-doux">Estimation indicative, à confirmer par un installateur RGE.</p>
			</aside>
		</div>
	</section>
</template>
