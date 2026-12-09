<script setup lang="ts">
const businessTypes = ['Boulangerie / pâtisserie', 'Restauration', 'Commerce de détail', 'Garage', 'Bureaux & services', 'Hôtellerie', 'Pharmacie', 'Salle de sport']
const departments = ['11 — Aude', '30 — Gard', '34 — Hérault', '66 — Pyrénées-Orientales']
const statuses = [
	{ value: 'owner', label: 'Propriétaire' },
	{ value: 'tenant', label: 'Locataire' },
] as const

const form = reactive({
	businessType: businessTypes[0]!,
	department: '66 — Pyrénées-Orientales',
	status: 'owner' as (typeof statuses)[number]['value'],
})

const step = ref(1)
const totalSteps = 4

function next() {
	// TODO: wire up the next simulator steps
	if (step.value < totalSteps) step.value++
}
</script>

<template>
	<section id="simulator" class="section bg-base-200">
		<div class="wrapper flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
			<div class="flex flex-1 flex-col gap-6">
				<UiSectionHeader
					eyebrow="Simulateur"
					title="Estimez vos aides maintenant"
					text="Un vrai calcul, basé sur les barèmes CEE en vigueur. Quatre étapes, trois minutes, sans carte bancaire."
					title-width="max-w-[520px]"
					text-width="max-w-[480px]"
				/>
				<ul class="flex flex-col gap-3">
					<UiCheckItem>Primes CEE et prime à l’autoconsommation</UiCheckItem>
					<UiCheckItem>Potentiel solaire de votre toiture</UiCheckItem>
					<UiCheckItem>Rentabilité et durée d’amortissement</UiCheckItem>
				</ul>
			</div>

			<form class="surface-card flex w-full flex-col gap-5 p-6 sm:p-8 lg:w-[520px] lg:shrink-0" @submit.prevent="next">
				<div class="flex items-center justify-between gap-4">
					<h3 class="heading-3">Votre commerce</h3>
					<p class="body-sm-strong text-ink-soft whitespace-nowrap">Étape {{ step }} sur {{ totalSteps }}</p>
				</div>
				<div class="flex gap-1.5" role="progressbar" :aria-valuenow="step" aria-valuemin="1" :aria-valuemax="totalSteps">
					<span
						v-for="n in totalSteps" :key="n"
						class="h-1 flex-1 rounded-sm transition-colors"
						:class="n <= step ? 'bg-primary' : 'bg-base-300'"
					/>
				</div>

				<UiFormField v-model="form.businessType" label="Type de commerce" type="select" :options="businessTypes" />
				<UiFormField v-model="form.department" label="Département" type="select" :options="departments" />

				<fieldset class="flex flex-col gap-2">
					<legend class="body-sm-strong mb-2">Vous êtes</legend>
					<div class="flex gap-2">
						<label
							v-for="option in statuses" :key="option.value"
							class="flex flex-1 cursor-pointer justify-center rounded-field px-3.5 py-[13px] body-strong transition has-focus-visible:ring-2 has-focus-visible:ring-primary/30"
							:class="form.status === option.value
								? 'border-[1.5px] border-primary bg-green-pale text-primary'
								: 'border border-base-300 bg-base-100 hover:border-base-content/30'"
						>
							<input v-model="form.status" type="radio" name="status" :value="option.value" class="sr-only" />
							{{ option.label }}
						</label>
					</div>
				</fieldset>

				<UiButton type="submit" arrow class="w-full">Continuer</UiButton>
			</form>
		</div>
	</section>
</template>
