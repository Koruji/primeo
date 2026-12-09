<script setup lang="ts">
const lois = [
	{
		titre: 'Décret tertiaire',
		texte: 'Les bâtiments tertiaires de plus de 1 000 m² doivent réduire leur consommation d’énergie. Propriétaires et locataires sont concernés.',
		echeances: [['2030', '-40 %'], ['2040', '-50 %'], ['2050', '-60 %']],
	},
	{
		titre: 'Loi Climat et Résilience',
		texte: 'Les bâtiments les plus énergivores (classes F et G) sortent progressivement du marché locatif.',
		echeances: [['2025', 'Gel des loyers G'], ['2028', 'Fin des F et G'], ['2050', 'Neutralité carbone']],
	},
	{
		titre: 'CSRD',
		texte: 'Publication annuelle des émissions de CO2 et de la consommation d’énergie de l’entreprise.',
		echeances: [['2025', '+500 salariés'], ['2026', '+250 salariés'], ['2029', 'Toutes les PME']],
	},
]
</script>

<template>
	<section id="obligations" class="section bg-secondary text-secondary-content">
		<div class="conteneur flex flex-col items-start gap-14">
			<UiEnTeteSection
				inverse
				surtitre="Obligations réglementaires"
				titre="Trois lois qui vous obligent à agir avant 2030"
				texte="Attendre coûte cher : les barèmes CEE sont revus à la baisse chaque trimestre, et des travaux faits dans l'urgence ne sont plus aidés."
				largeur-texte="max-w-[680px]"
			/>
			<div class="grid w-full items-start gap-6 lg:grid-cols-3">
				<article v-for="loi in lois" :key="loi.titre" class="flex flex-col gap-4 rounded-2xl bg-primary p-7 text-primary-content">
					<h3 class="titre-3">{{ loi.titre }}</h3>
					<p class="texte opacity-95">{{ loi.texte }}</p>
					<hr class="border-current opacity-15" />
					<dl class="grid grid-cols-3 gap-3 petit">
						<div v-for="[annee, cible] in loi.echeances" :key="annee" class="flex flex-col gap-0.5">
							<dt class="font-medium text-accent">{{ annee }}</dt>
							<dd>{{ cible }}</dd>
						</div>
					</dl>
				</article>
			</div>
			<UiBouton to="/#simulateur" variante="clair">Calculer mes aides</UiBouton>
		</div>
	</section>
</template>
