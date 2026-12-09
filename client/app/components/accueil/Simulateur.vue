<script setup lang="ts">
const typesCommerce = ['Boulangerie / pâtisserie', 'Restauration', 'Commerce de détail', 'Garage', 'Bureaux & services', 'Hôtellerie', 'Pharmacie', 'Salle de sport']
const departements = ['11 — Aude', '30 — Gard', '34 — Hérault', '66 — Pyrénées-Orientales']

const formulaire = reactive({
	typeCommerce: typesCommerce[0]!,
	departement: '66 — Pyrénées-Orientales',
	statut: 'proprietaire' as 'proprietaire' | 'locataire',
})

const etape = ref(1)
const totalEtapes = 4

function continuer() {
	// TODO : brancher les étapes suivantes du simulateur
	if (etape.value < totalEtapes) etape.value++
}
</script>

<template>
	<section id="simulateur" class="section bg-base-200">
		<div class="conteneur flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
			<div class="flex flex-1 flex-col gap-6">
				<UiEnTeteSection
					surtitre="Simulateur"
					titre="Estimez vos aides maintenant"
					texte="Un vrai calcul, basé sur les barèmes CEE en vigueur. Quatre étapes, trois minutes, sans carte bancaire."
					largeur-titre="max-w-[520px]"
					largeur-texte="max-w-[480px]"
				/>
				<ul class="flex flex-col gap-3">
					<UiLigneCochee>Primes CEE et prime à l’autoconsommation</UiLigneCochee>
					<UiLigneCochee>Potentiel solaire de votre toiture</UiLigneCochee>
					<UiLigneCochee>Rentabilité et durée d’amortissement</UiLigneCochee>
				</ul>
			</div>

			<form class="carte flex w-full flex-col gap-5 p-6 sm:p-8 lg:w-[520px] lg:shrink-0" @submit.prevent="continuer">
				<div class="flex items-center justify-between gap-4">
					<h3 class="titre-3">Votre commerce</h3>
					<p class="petit-fort texte-doux whitespace-nowrap">Étape {{ etape }} sur {{ totalEtapes }}</p>
				</div>
				<div class="flex gap-1.5" role="progressbar" :aria-valuenow="etape" aria-valuemin="1" :aria-valuemax="totalEtapes">
					<span
						v-for="n in totalEtapes" :key="n"
						class="h-1 flex-1 rounded-sm transition-colors"
						:class="n <= etape ? 'bg-primary' : 'bg-base-300'"
					/>
				</div>

				<UiChampFormulaire v-model="formulaire.typeCommerce" libelle="Type de commerce" type="liste" :options="typesCommerce" />
				<UiChampFormulaire v-model="formulaire.departement" libelle="Département" type="liste" :options="departements" />

				<fieldset class="flex flex-col gap-2">
					<legend class="petit-fort mb-2">Vous êtes</legend>
					<div class="flex gap-2">
						<label
							v-for="choix in [{ v: 'proprietaire', l: 'Propriétaire' }, { v: 'locataire', l: 'Locataire' }]" :key="choix.v"
							class="flex flex-1 cursor-pointer justify-center rounded-field px-3.5 py-[13px] texte-fort transition has-focus-visible:ring-2 has-focus-visible:ring-primary/30"
							:class="formulaire.statut === choix.v
								? 'border-[1.5px] border-primary bg-vert-pale text-primary'
								: 'border border-base-300 bg-base-100 hover:border-base-content/30'"
						>
							<input v-model="formulaire.statut" type="radio" name="statut" :value="choix.v" class="sr-only" />
							{{ choix.l }}
						</label>
					</div>
				</fieldset>

				<UiBouton type="submit" fleche class="w-full">Continuer</UiBouton>
			</form>
		</div>
	</section>
</template>
