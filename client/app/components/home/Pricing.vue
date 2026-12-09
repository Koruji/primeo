<script setup lang="ts">
const plans = [
	{
		name: 'Essentiel', price: 'Gratuit', unit: '',
		description: 'Pour estimer vos aides et rencontrer des installateurs.',
		features: ['Simulation complète', 'Rapport PDF de base', 'Mise en relation avec 3 installateurs RGE', 'Messagerie avec les installateurs'],
		cta: 'Commencer', featured: false,
	},
	{
		name: 'Mon Rapport Énergie', price: '9 €', unit: 'paiement unique',
		description: 'Un document professionnel pour votre comptable, votre bailleur ou votre banque.',
		features: ['Tout l’Essentiel', 'Rapport PDF complet et mis en page', 'Rentabilité sur 25 ans', 'Liste des documents à préparer'],
		cta: 'Obtenir le rapport', featured: false,
	},
	{
		name: 'Mon Dossier de Subventions', price: '29 €', unit: 'paiement unique',
		description: 'Votre dossier CEE pré-rempli, prêt à déposer.',
		features: ['Tout le Rapport Énergie', 'Dossier CEE pré-rempli', 'Aides cumulables détectées', 'Guide de dépôt pas à pas'],
		cta: 'Obtenir mon dossier', featured: true,
	},
]
</script>

<template>
	<section id="pricing" class="section bg-base-100">
		<div class="wrapper flex flex-col gap-14">
			<UiSectionHeader
				eyebrow="Tarifs"
				title="Gratuit pour estimer. Vous payez seulement si vous allez plus loin."
				text="Pas d’abonnement pour les commerçants : un paiement unique, uniquement si vous en avez besoin."
				title-width="max-w-[820px]"
			/>

			<div class="grid items-start gap-6 lg:grid-cols-3">
				<article
					v-for="plan in plans" :key="plan.name"
					class="flex flex-col gap-5 rounded-box bg-base-200 p-8"
					:class="plan.featured ? 'border-2 border-primary' : 'border border-base-300'"
				>
					<div class="flex items-center justify-between gap-3">
						<h3 class="body-strong">{{ plan.name }}</h3>
						<span v-if="plan.featured" class="rounded-full bg-amber-pale px-2.5 py-1 body-sm-strong whitespace-nowrap">Le plus choisi</span>
					</div>
					<p class="flex items-baseline gap-2">
						<span class="price">{{ plan.price }}</span>
						<span v-if="plan.unit" class="body-sm text-ink-soft">{{ plan.unit }}</span>
					</p>
					<p class="body text-ink-soft">{{ plan.description }}</p>
					<hr class="border-base-300" />
					<ul class="flex flex-col gap-3">
						<UiCheckItem v-for="feature in plan.features" :key="feature">{{ feature }}</UiCheckItem>
					</ul>
					<UiButton to="/#simulator" :variant="plan.featured ? 'primary' : 'secondary'" class="w-full">
						{{ plan.cta }}
					</UiButton>
				</article>
			</div>

			<div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
				<p class="body-sm text-ink-soft">Paiement sécurisé par Stripe · Rapport remboursé sous 14 jours s’il n’a pas été téléchargé.</p>
				<UiButton to="/register?role=RENOVATION_PRO" variant="link" arrow>Vous êtes installateur ? Voir les formules partenaires</UiButton>
			</div>
		</div>
	</section>
</template>
