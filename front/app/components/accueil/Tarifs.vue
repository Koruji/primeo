<script setup lang="ts">
const offres = [
	{
		nom: 'Essentiel', prix: 'Gratuit', unite: '',
		description: 'Pour estimer vos aides et rencontrer des installateurs.',
		inclus: ['Simulation complète', 'Rapport PDF de base', 'Mise en relation avec 3 installateurs RGE', 'Messagerie avec les installateurs'],
		action: 'Commencer', miseEnAvant: false,
	},
	{
		nom: 'Mon Rapport Énergie', prix: '9 €', unite: 'paiement unique',
		description: 'Un document professionnel pour votre comptable, votre bailleur ou votre banque.',
		inclus: ['Tout l’Essentiel', 'Rapport PDF complet et mis en page', 'Rentabilité sur 25 ans', 'Liste des documents à préparer'],
		action: 'Obtenir le rapport', miseEnAvant: false,
	},
	{
		nom: 'Mon Dossier de Subventions', prix: '29 €', unite: 'paiement unique',
		description: 'Votre dossier CEE pré-rempli, prêt à déposer.',
		inclus: ['Tout le Rapport Énergie', 'Dossier CEE pré-rempli', 'Aides cumulables détectées', 'Guide de dépôt pas à pas'],
		action: 'Obtenir mon dossier', miseEnAvant: true,
	},
]
</script>

<template>
	<section id="tarifs" class="section bg-base-100">
		<div class="conteneur flex flex-col gap-14">
			<UiEnTeteSection
				surtitre="Tarifs"
				titre="Gratuit pour estimer. Vous payez seulement si vous allez plus loin."
				texte="Pas d’abonnement pour les commerçants : un paiement unique, uniquement si vous en avez besoin."
				largeur-titre="max-w-[820px]"
			/>

			<div class="grid items-start gap-6 lg:grid-cols-3">
				<article
					v-for="offre in offres" :key="offre.nom"
					class="flex flex-col gap-5 rounded-box bg-base-200 p-8"
					:class="offre.miseEnAvant ? 'border-2 border-primary' : 'border border-base-300'"
				>
					<div class="flex items-center justify-between gap-3">
						<h3 class="texte-fort">{{ offre.nom }}</h3>
						<span v-if="offre.miseEnAvant" class="rounded-full bg-ambre-pale px-2.5 py-1 petit-fort whitespace-nowrap">Le plus choisi</span>
					</div>
					<p class="flex items-baseline gap-2">
						<span class="prix">{{ offre.prix }}</span>
						<span v-if="offre.unite" class="petit texte-doux">{{ offre.unite }}</span>
					</p>
					<p class="texte texte-doux">{{ offre.description }}</p>
					<hr class="border-base-300" />
					<ul class="flex flex-col gap-3">
						<UiLigneCochee v-for="item in offre.inclus" :key="item">{{ item }}</UiLigneCochee>
					</ul>
					<UiBouton to="/#simulateur" :variante="offre.miseEnAvant ? 'primaire' : 'secondaire'" class="w-full">
						{{ offre.action }}
					</UiBouton>
				</article>
			</div>

			<div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
				<p class="petit texte-doux">Paiement sécurisé par Stripe · Rapport remboursé sous 14 jours s’il n’a pas été téléchargé.</p>
				<UiBouton to="/contact" variante="lien" fleche>Vous êtes installateur ? Voir les formules partenaires</UiBouton>
			</div>
		</div>
	</section>
</template>
