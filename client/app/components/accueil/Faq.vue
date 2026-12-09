<script setup lang="ts">
const questions = [
	{
		question: 'Qu’est-ce qu’une prime CEE ?',
		reponse: 'Les fournisseurs d’énergie doivent financer des travaux d’économies d’énergie. Pour vous, cela prend la forme d’une prime déduite directement du devis : vous n’avancez pas l’argent. Les travaux doivent être réalisés par un installateur RGE.',
	},
	// Réponses ci-dessous absentes de la maquette : à valider
	{
		question: 'L’estimation est-elle vraiment gratuite ?',
		reponse: 'Oui. La simulation et la mise en relation avec les installateurs sont gratuites et sans carte bancaire. Le Rapport Énergie et le Dossier de Subventions sont facultatifs.',
	},
	{
		question: 'Je suis locataire : puis-je bénéficier des aides ?',
		reponse: 'Oui, dans la plupart des cas. Selon les travaux, l’accord de votre bailleur peut être nécessaire : la simulation vous indique les aides accessibles en tant que locataire.',
	},
	{
		question: 'Combien de temps entre la simulation et les travaux ?',
		reponse: 'Votre projet est transmis aux installateurs sous 48 h. Le délai des travaux dépend ensuite de la nature du chantier et du planning de l’installateur retenu.',
	},
	{
		question: 'Le devis doit-il être signé avant les travaux ?',
		reponse: 'Oui. La demande de prime CEE doit être engagée avant la signature du devis, sans quoi les travaux ne sont plus éligibles.',
	},
]
</script>

<template>
	<section id="faq" class="section bg-base-100">
		<div class="conteneur flex flex-col gap-10 lg:flex-row lg:gap-20">
			<div class="flex flex-col items-start gap-5 lg:w-[380px] lg:shrink-0">
				<UiEnTeteSection
					surtitre="Questions fréquentes"
					titre="Ce qu’il faut savoir"
					texte="Vous ne trouvez pas votre réponse ? Notre équipe répond sous 48 h ouvrées."
					largeur-texte="max-w-[360px]"
				/>
				<UiBouton to="/contact" variante="lien" fleche>Nous contacter</UiBouton>
			</div>
			<div class="flex flex-1 flex-col">
				<UiQuestionFaq v-for="(item, index) in questions" :key="item.question" v-bind="item" :ouvert="index === 0" />
			</div>
		</div>
	</section>
</template>
