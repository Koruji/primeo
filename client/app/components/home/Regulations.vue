<script setup lang="ts">
const laws = [
	{
		title: 'Décret tertiaire',
		text: 'Les bâtiments tertiaires de plus de 1 000 m² doivent réduire leur consommation d’énergie. Propriétaires et locataires sont concernés.',
		deadlines: [['2030', '-40 %'], ['2040', '-50 %'], ['2050', '-60 %']],
	},
	{
		title: 'Loi Climat et Résilience',
		text: 'Les bâtiments les plus énergivores (classes F et G) sortent progressivement du marché locatif.',
		deadlines: [['2025', 'Gel des loyers G'], ['2028', 'Fin des F et G'], ['2050', 'Neutralité carbone']],
	},
	{
		title: 'CSRD',
		text: 'Publication annuelle des émissions de CO2 et de la consommation d’énergie de l’entreprise.',
		deadlines: [['2025', '+500 salariés'], ['2026', '+250 salariés'], ['2029', 'Toutes les PME']],
	},
]
</script>

<template>
	<section id="regulations" class="section bg-secondary text-secondary-content">
		<div class="wrapper flex flex-col items-start gap-14">
			<UiSectionHeader
				inverse
				eyebrow="Obligations réglementaires"
				title="Trois lois qui vous obligent à agir avant 2030"
				text="Attendre coûte cher : les barèmes CEE sont revus à la baisse chaque trimestre, et des travaux faits dans l'urgence ne sont plus aidés."
				text-width="max-w-[680px]"
			/>
			<div class="grid w-full items-start gap-6 lg:grid-cols-3">
				<article v-for="law in laws" :key="law.title" class="flex flex-col gap-4 rounded-2xl bg-primary p-7 text-primary-content">
					<h3 class="heading-3">{{ law.title }}</h3>
					<p class="body opacity-95">{{ law.text }}</p>
					<hr class="border-current opacity-15" />
					<dl class="grid grid-cols-3 gap-3 body-sm">
						<div v-for="[year, target] in law.deadlines" :key="year" class="flex flex-col gap-0.5">
							<dt class="font-medium text-accent">{{ year }}</dt>
							<dd>{{ target }}</dd>
						</div>
					</dl>
				</article>
			</div>
			<UiButton to="/#simulator" variant="light">Calculer mes aides</UiButton>
		</div>
	</section>
</template>
