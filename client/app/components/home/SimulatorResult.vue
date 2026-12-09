<script setup lang="ts">
import type { Simulation } from '~/types/api'

const props = defineProps<{ simulation: Simulation }>()
defineEmits<{ edit: [], restart: [] }>()

const { isLoggedIn } = useAuth()

const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
const eurosCents = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 })
const number = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
const percent = new Intl.NumberFormat('fr-FR', { style: 'percent', maximumFractionDigits: 0 })
const longDate = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const input = computed(() => props.simulation.input)
const cee = computed(() => props.simulation.cee)
const solar = computed(() => props.simulation.solar)
const decree = computed(() => TERTIARY_DECREE_MESSAGES[props.simulation.tertiaryDecree.status])
const ratesDate = computed(() => longDate.format(new Date(props.simulation.rateTable.effectiveDate)))

const summary = computed(() => [
	optionLabel(BUSINESS_TYPES, input.value.businessType),
	`${departmentName(input.value.department)} (${input.value.department})`,
	`zone climatique ${props.simulation.climateZone}`,
].join(' · '))

const solarRows = computed(() => {
	const s = solar.value
	const rows: [string, string][] = [
		['Puissance installable', `${number.format(s.peakPowerKwc)} kWc`],
		['Production estimée', `${number.format(s.annualProductionKwh)} kWh par an`],
		['Part consommée sur place', percent.format(s.selfConsumptionRate)],
		['Coût de l’installation', euros.format(s.installationCostEur)],
	]
	if (s.selfConsumptionBonusEur > 0) rows.push(['Prime à l’autoconsommation', euros.format(s.selfConsumptionBonusEur)])
	rows.push(
		['Amortissement', s.paybackYears === null ? 'Non rentable en l’état' : `${number.format(s.paybackYears)} ans`],
		['CO₂ évité sur 25 ans', `${number.format(s.co2AvoidedKg25Years / 1000)} tonnes`],
	)
	return rows
})

const title = useTemplateRef<HTMLElement>('title')
defineExpose({ focusTitle: () => title.value?.focus() })
</script>

<template>
	<div class="wrapper flex flex-col gap-10">
		<header class="flex flex-col gap-4">
			<p class="eyebrow text-primary">Votre estimation</p>
			<h2 ref="title" tabindex="-1" class="heading-2 max-w-[760px] outline-none">Voici les aides et économies possibles pour votre local</h2>
			<p class="body-lg text-ink-soft">{{ summary }}</p>
		</header>

		<div class="grid items-start gap-6 lg:grid-cols-2">
			<!-- CEE: building automation, a separate work from solar -->
			<article class="surface-card flex flex-col gap-5 p-6 sm:p-8">
				<div class="flex flex-col gap-2">
					<span class="tag self-start">Prime CEE · {{ cee.operationCode }}</span>
					<h3 class="heading-3">Gestion technique du bâtiment</h3>
					<p class="body text-ink-soft">
						Un système qui pilote automatiquement le chauffage{{ input.hotWaterIncluded ? ' et l’eau chaude' : '' }} de votre local.
					</p>
				</div>
				<template v-if="cee.eligible">
					<p class="flex flex-col gap-1">
						<span class="figure-lg text-primary">{{ eurosCents.format(cee.premiumEur) }}</span>
						<span class="body-sm text-ink-soft">de prime estimée, soit {{ number.format(cee.kwhCumac) }} kWh cumac</span>
					</p>
				</template>
				<p v-else class="body rounded-field bg-base-200 px-4 py-3">
					Ce type de bâtiment n’ouvre pas droit à cette prime. Elle concerne les locaux commerciaux, les bureaux et les bâtiments mixtes.
				</p>
			</article>

			<!-- Solar: its cost is never reduced by the CEE premium -->
			<article class="surface-card flex flex-col gap-5 p-6 sm:p-8">
				<div class="flex flex-col gap-2">
					<span class="tag self-start">Solaire</span>
					<h3 class="heading-3">Panneaux solaires en toiture</h3>
					<p class="body text-ink-soft">Produire une partie de votre électricité et revendre le surplus.</p>
				</div>
				<p class="flex flex-col gap-1">
					<span class="figure-lg text-primary">{{ euros.format(solar.annualSavingsEur) }}</span>
					<span class="body-sm text-ink-soft">d’économies estimées par an</span>
				</p>
				<dl class="flex flex-col divide-y divide-base-300 border-t border-base-300">
					<div v-for="[label, value] in solarRows" :key="label" class="flex items-baseline justify-between gap-4 py-2.5">
						<dt class="body-sm text-ink-soft">{{ label }}</dt>
						<dd class="body-strong text-right">{{ value }}</dd>
					</div>
				</dl>
			</article>
		</div>

		<aside class="flex flex-col gap-2 rounded-box border border-base-300 p-6 sm:p-8" :class="simulation.tertiaryDecree.status === 'NOT_SUBJECT' ? '' : 'bg-amber-pale'">
			<h3 class="heading-3">{{ decree.title }}</h3>
			<p class="body max-w-[760px]">{{ decree.text }}</p>
		</aside>

		<p class="body-sm max-w-[760px] text-ink-soft">
			Ces montants sont des estimations, calculées avec les barèmes en vigueur au {{ ratesDate }}.
			Les montants définitifs dépendent des devis des installateurs et de l’étude de votre local.
		</p>

		<div class="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
			<template v-if="isLoggedIn">
				<UiButton to="/account" arrow>Accéder à mon espace</UiButton>
			</template>
			<template v-else>
				<UiButton :to="{ path: '/register', query: { role: 'MERCHANT', redirect: '/#simulator' } }" arrow>
					Créer un compte pour garder cette estimation
				</UiButton>
				<UiButton :to="{ path: '/login', query: { redirect: '/#simulator' } }" variant="secondary">J’ai déjà un compte</UiButton>
			</template>
			<div class="flex gap-6 sm:ml-auto">
				<button type="button" class="body-sm-strong text-primary underline-offset-4 hover:underline" @click="$emit('edit')">Modifier mes réponses</button>
				<button type="button" class="body-sm-strong text-primary underline-offset-4 hover:underline" @click="$emit('restart')">Nouvelle estimation</button>
			</div>
		</div>
	</div>
</template>
