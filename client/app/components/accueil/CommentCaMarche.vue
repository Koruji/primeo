<script setup lang="ts">
const etapes = [
	{ numero: '01', titre: 'Simulez', texte: 'Décrivez votre local en quelques champs : surface, toiture, facture d’électricité.' },
	{ numero: '02', titre: 'Recevez votre analyse', texte: 'Primes, rentabilité, amortissement et CO2 évité, réunis dans un rapport clair.' },
	{ numero: '03', titre: 'Rencontrez 3 installateurs', texte: 'Votre projet est transmis aux professionnels RGE de votre département sous 48 h.' },
	{ numero: '04', titre: 'Comparez et choisissez', texte: 'Échangez avec eux depuis votre espace et retenez la meilleure offre.' },
]
</script>

<template>
	<section id="comment-ca-marche" class="section bg-base-200">
		<div class="conteneur flex flex-col gap-14">
			<UiEnTeteSection
				surtitre="Comment ça marche"
				titre="De l'estimation au devis signé, en quatre étapes"
				texte="Vous gardez la main à chaque étape. Rien ne vous engage avant la signature d’un devis."
			/>
			<ol class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
				<UiEtape v-for="etape in etapes" :key="etape.numero" v-bind="etape" />
			</ol>
		</div>
	</section>
</template>
