<script setup lang="ts">
const items = [
	{
		question: 'Qu’est-ce qu’une prime CEE ?',
		answer: 'Les fournisseurs d’énergie doivent financer des travaux d’économies d’énergie. Pour vous, cela prend la forme d’une prime déduite directement du devis : vous n’avancez pas l’argent. Les travaux doivent être réalisés par un installateur RGE.',
	},
	// The answers below are not in the mockup: to be validated
	{
		question: 'L’estimation est-elle vraiment gratuite ?',
		answer: 'Oui. La simulation et la mise en relation avec les installateurs sont gratuites et sans carte bancaire. Le Rapport Énergie et le Dossier de Subventions sont facultatifs.',
	},
	{
		question: 'Je suis locataire : puis-je bénéficier des aides ?',
		answer: 'Oui, dans la plupart des cas. Selon les travaux, l’accord de votre bailleur peut être nécessaire : la simulation vous indique les aides accessibles en tant que locataire.',
	},
	{
		question: 'Combien de temps entre la simulation et les travaux ?',
		answer: 'Votre projet est transmis aux installateurs sous 48 h. Le délai des travaux dépend ensuite de la nature du chantier et du planning de l’installateur retenu.',
	},
	{
		question: 'Le devis doit-il être signé avant les travaux ?',
		answer: 'Oui. La demande de prime CEE doit être engagée avant la signature du devis, sans quoi les travaux ne sont plus éligibles.',
	},
]
</script>

<template>
	<section id="faq" class="section bg-base-100">
		<div class="wrapper flex flex-col gap-10 lg:flex-row lg:gap-20">
			<div class="flex flex-col items-start gap-5 lg:w-[380px] lg:shrink-0">
				<UiSectionHeader
					eyebrow="Questions fréquentes"
					title="Ce qu’il faut savoir"
					text="Vous ne trouvez pas votre réponse ? Notre équipe répond sous 48 h ouvrées."
					text-width="max-w-[360px]"
				/>
				<UiButton to="/contact" variant="link" arrow>Nous contacter</UiButton>
			</div>
			<div class="flex flex-1 flex-col">
				<UiFaqItem v-for="(item, index) in items" :key="item.question" v-bind="item" :open="index === 0" />
			</div>
		</div>
	</section>
</template>
