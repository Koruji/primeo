<script setup lang="ts">
const steps = [
	{ number: '01', title: 'Simulez', text: 'Décrivez votre local en quelques champs : surface, toiture, facture d’électricité.' },
	{ number: '02', title: 'Recevez votre analyse', text: 'Primes, rentabilité, amortissement et CO2 évité, réunis dans un rapport clair.' },
	{ number: '03', title: 'Rencontrez 3 installateurs', text: 'Votre projet est transmis aux professionnels RGE de votre département sous 48 h.' },
	{ number: '04', title: 'Comparez et choisissez', text: 'Échangez avec eux depuis votre espace et retenez la meilleure offre.' },
]
</script>

<template>
	<section id="how-it-works" class="section bg-base-200">
		<div class="wrapper flex flex-col gap-14">
			<UiSectionHeader
				eyebrow="Comment ça marche"
				title="De l'estimation au devis signé, en quatre étapes"
				text="Vous gardez la main à chaque étape. Rien ne vous engage avant la signature d’un devis."
			/>
			<ol class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
				<UiStep v-for="step in steps" :key="step.number" v-bind="step" />
			</ol>
		</div>
	</section>
</template>
