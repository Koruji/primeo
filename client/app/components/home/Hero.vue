<script setup lang="ts">
const reassurances = ['Sans carte bancaire', 'Sans engagement', 'Barèmes officiels']
</script>

<template>
	<section class="bg-base-200 pt-10 pb-14 lg:pt-[88px] lg:pb-24">
		<div class="wrapper flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
			<div class="flex flex-1 flex-col items-start gap-7">
				<UiPill>Période CEE 2026 · barèmes à jour</UiPill>
				<h1 class="heading-display">Combien d'aides votre commerce peut-il toucher ?</h1>
				<p class="body-lg text-ink-soft">
					Primeo calcule en 2 minutes les primes CEE et solaires de votre local, puis vous met en relation avec 3 installateurs certifiés RGE de votre département.
				</p>
				<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
					<UiButton to="/#simulator" arrow>Estimer mes aides gratuitement</UiButton>
					<UiButton to="/#how-it-works" variant="secondary">Voir comment ça marche</UiButton>
				</div>
				<ul class="flex flex-wrap gap-x-5 gap-y-2">
					<li v-for="item in reassurances" :key="item" class="flex items-center gap-2 body-sm-strong text-ink-soft">
						<img src="/img/check.svg" width="18" height="18" alt="" />
						{{ item }}
					</li>
				</ul>
			</div>

			<aside class="surface-card flex w-full flex-col gap-5 p-6 shadow-[0_12px_32px_rgba(20,41,31,0.07)] sm:p-8 lg:w-[470px] lg:shrink-0" aria-label="Exemple d'estimation">
				<div class="flex items-center justify-between gap-4">
					<p class="eyebrow text-ink-soft">Exemple d'estimation</p>
					<span class="tag">Commerce type</span>
				</div>
				<div class="flex flex-col gap-1.5">
					<p class="figure-xl text-primary">4 164 €</p>
					<p class="body-sm text-ink-soft">d'aides mobilisables · prêt-à-porter, 200 m², Pyrénées-Orientales</p>
				</div>
				<hr class="border-base-300" />
				<dl class="flex flex-col gap-5">
					<div class="flex items-center gap-4">
						<dt class="body flex-1">Prime CEE (gestion technique du bâtiment)</dt>
						<dd class="body-strong whitespace-nowrap">294 €</dd>
					</div>
					<div class="flex items-center gap-4">
						<dt class="body flex-1">Prime à l'autoconsommation solaire</dt>
						<dd class="body-strong whitespace-nowrap">3 870 €</dd>
					</div>
				</dl>
				<hr class="border-base-300" />
				<div class="flex gap-3">
					<div class="flex flex-1 flex-col gap-0.5 rounded-xl bg-base-200 px-4 py-3.5">
						<p class="heading-3">5,4 ans</p>
						<p class="body-sm text-ink-soft">Amortissement estimé</p>
					</div>
					<div class="flex flex-1 flex-col gap-0.5 rounded-xl bg-base-200 px-4 py-3.5">
						<p class="heading-3">21,5 kWc</p>
						<p class="body-sm text-ink-soft">Puissance installable</p>
					</div>
				</div>
				<p class="text-xs leading-normal text-ink-soft">Estimation indicative, à confirmer par un installateur RGE.</p>
			</aside>
		</div>
	</section>
</template>
