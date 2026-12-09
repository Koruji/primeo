<script setup lang="ts">
import type { BuildingType, BusinessType, HeatingEnergy, OccupancyStatus, Simulation, SimulationRequest } from '~/types/api'
import { ApiError } from '~/types/auth'

/** Form values as typed (number fields: "" when empty, a number otherwise) */
interface Draft {
	businessType: BusinessType
	department: string
	occupancyStatus: OccupancyStatus
	buildingType: BuildingType
	roofAreaM2: string | number
	heatedAreaM2: string | number
	heatingEnergy: HeatingEnergy
	hotWaterIncluded: 'yes' | 'no'
	annualConsumptionKwh: string | number
}

const STORAGE_KEY = 'primeo:simulator'
const steps = ['Votre commerce', 'Votre bâtiment', 'Votre énergie'] as const

/** Same bounds as the API contract (SimulationRequest) */
const BOUNDS = {
	roofAreaM2: { min: 10, max: 20_000 },
	heatedAreaM2: { min: 10, max: 50_000 },
	annualConsumptionKwh: { min: 1_000, max: 10_000_000 },
} as const

const emptyDraft = (): Draft => ({
	businessType: 'BAKERY',
	department: '',
	occupancyStatus: 'OWNER',
	buildingType: 'COMMERCIAL',
	roofAreaM2: '',
	heatedAreaM2: '',
	heatingEnergy: 'ELECTRICITY',
	hotWaterIncluded: 'yes',
	annualConsumptionKwh: '',
})

const form = reactive<Draft>(emptyDraft())
const step = ref(1)
const result = ref<Simulation | null>(null)
const loading = ref(false)
const errorMessage = ref('')
const fieldErrors = ref<Record<string, string>>({})

const yesNo = [{ value: 'yes', label: 'Oui' }, { value: 'no', label: 'Non' }] as const
const departmentOptions = [{ value: '', label: 'Choisissez…' }, ...DEPARTMENTS]

/* ---------- Resume where the visitor left off ---------- */

onMounted(() => {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
		if (!saved) return
		Object.assign(form, emptyDraft(), saved.form)
		step.value = Math.min(Math.max(Number(saved.step) || 1, 1), steps.length)
		result.value = saved.result ?? null
	}
	catch {}
})

watch([form, step, result], () => {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify({ form, step: step.value, result: result.value }))
	}
	catch {}
}, { deep: true })

/* ---------- Validation ---------- */

/** v-model on <input type="number"> yields a number (or '' when empty), restored drafts may hold either */
function parseNumber(value: string | number | null | undefined) {
	if (typeof value === 'number') return value
	const trimmed = (value ?? '').replace(/\s/g, '').replace(',', '.')
	return trimmed === '' ? null : Number(trimmed)
}

function checkRange(field: keyof typeof BOUNDS, required: boolean, errors: Record<string, string>) {
	const value = parseNumber(form[field])
	const { min, max } = BOUNDS[field]
	if (value === null) {
		if (required) errors[field] = 'Ce champ est obligatoire.'
		return
	}
	if (!Number.isFinite(value) || value < min || value > max) errors[field] = FIELD_MESSAGES_FR[field]
}

const FIELD_MESSAGES_FR: Record<keyof typeof BOUNDS, string> = {
	roofAreaM2: 'Indiquez une surface entre 10 et 20 000 m².',
	heatedAreaM2: 'Indiquez une surface entre 10 et 50 000 m², ou laissez vide.',
	annualConsumptionKwh: 'Indiquez une consommation entre 1 000 et 10 000 000 kWh, ou laissez vide.',
}

/** Fields shown on each step, to send the visitor back to the right step on a server error */
const FIELDS_BY_STEP: Record<number, string[]> = {
	1: ['businessType', 'department', 'occupancyStatus'],
	2: ['buildingType', 'roofAreaM2', 'heatedAreaM2'],
	3: ['heatingEnergy', 'hotWaterIncluded', 'annualConsumptionKwh'],
}

function validateStep(n: number) {
	const errors: Record<string, string> = {}
	if (n === 1 && !DEPARTMENTS.some(d => d.value === form.department)) errors.department = 'Choisissez votre département.'
	if (n === 2) {
		checkRange('roofAreaM2', true, errors)
		checkRange('heatedAreaM2', false, errors)
	}
	if (n === 3) checkRange('annualConsumptionKwh', false, errors)
	fieldErrors.value = errors
	return Object.keys(errors).length === 0
}

/* ---------- Navigation ---------- */

const formTitle = useTemplateRef<HTMLElement>('formTitle')
const resultRef = useTemplateRef<{ focusTitle: () => void }>('resultRef')

async function goTo(n: number) {
	step.value = n
	errorMessage.value = ''
	await nextTick()
	formTitle.value?.focus()
}

function next() {
	if (!validateStep(step.value)) return
	if (step.value < steps.length) goTo(step.value + 1)
	else submit()
}

function back() {
	fieldErrors.value = {}
	if (step.value > 1) goTo(step.value - 1)
}

/* ---------- Submission ---------- */

function toRequest(): SimulationRequest {
	return {
		department: form.department,
		businessType: form.businessType,
		buildingType: form.buildingType,
		roofAreaM2: parseNumber(form.roofAreaM2)!,
		heatedAreaM2: parseNumber(form.heatedAreaM2),
		annualConsumptionKwh: parseNumber(form.annualConsumptionKwh),
		heatingEnergy: form.heatingEnergy,
		hotWaterIncluded: form.hotWaterIncluded === 'yes',
		occupancyStatus: form.occupancyStatus,
	}
}

async function submit() {
	loading.value = true
	errorMessage.value = ''
	try {
		const simulation = await apiFetch<Simulation>('/simulations', { method: 'POST', body: toRequest() })
		savePendingSimulation(simulation)
		result.value = simulation
		await nextTick()
		document.getElementById('simulator')?.scrollIntoView({ block: 'start' })
		resultRef.value?.focusTitle()
	}
	catch (e) {
		const error = e instanceof ApiError ? e : toApiError(e)
		fieldErrors.value = error.fieldErrors
		errorMessage.value = error.code === 'validation' ? 'Certaines réponses sont à corriger.' : error.message
		// Go back to the first step holding an invalid field
		const firstStep = Object.entries(FIELDS_BY_STEP).find(([, fields]) => fields.some(f => f in error.fieldErrors))?.[0]
		if (firstStep && Number(firstStep) !== step.value) step.value = Number(firstStep)
	}
	finally {
		loading.value = false
	}
}

/* ---------- Result actions ---------- */

async function editAnswers() {
	result.value = null
	await goTo(steps.length)
}

async function restart() {
	result.value = null
	Object.assign(form, emptyDraft())
	fieldErrors.value = {}
	await goTo(1)
}
</script>

<template>
	<section id="simulator" class="section bg-base-200">
		<HomeSimulatorResult
			v-if="result"
			ref="resultRef"
			:simulation="result"
			@edit="editAnswers"
			@restart="restart"
		/>

		<div v-else class="wrapper flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
			<div class="flex flex-1 flex-col gap-6">
				<UiSectionHeader
					eyebrow="Simulateur"
					title="Estimez vos aides maintenant"
					text="Un calcul basé sur les barèmes CEE en vigueur. Trois étapes, trois minutes, sans carte bancaire et sans créer de compte."
					title-width="max-w-[520px]"
					text-width="max-w-[480px]"
				/>
				<ul class="flex flex-col gap-3">
					<UiCheckItem>Prime CEE pour la gestion technique de votre bâtiment</UiCheckItem>
					<UiCheckItem>Potentiel solaire de votre toiture</UiCheckItem>
					<UiCheckItem>Rentabilité, durée d’amortissement et Décret tertiaire</UiCheckItem>
				</ul>
			</div>

			<form
				class="surface-card flex w-full flex-col gap-5 p-6 sm:p-8 lg:w-[520px] lg:shrink-0"
				novalidate
				:aria-busy="loading"
				@submit.prevent="next"
			>
				<div class="flex items-center justify-between gap-4">
					<h3 ref="formTitle" tabindex="-1" class="heading-3 outline-none">{{ steps[step - 1] }}</h3>
					<p class="body-sm-strong text-ink-soft whitespace-nowrap">Étape {{ step }} sur {{ steps.length }}</p>
				</div>
				<div
					class="flex gap-1.5" role="progressbar"
					:aria-valuenow="step" aria-valuemin="1" :aria-valuemax="steps.length"
					:aria-valuetext="`Étape ${step} sur ${steps.length} : ${steps[step - 1]}`"
				>
					<span
						v-for="n in steps.length" :key="n"
						class="h-1 flex-1 rounded-sm transition-colors"
						:class="n <= step ? 'bg-primary' : 'bg-base-300'"
					/>
				</div>

				<UiErrorAlert v-if="errorMessage" :message="errorMessage" />

				<template v-if="step === 1">
					<UiFormField v-model="form.businessType" label="Type de commerce" type="select" :options="BUSINESS_TYPES" />
					<UiFormField
						v-model="form.department" label="Département" type="select" required
						:options="departmentOptions" :error="fieldErrors.department"
					/>
					<HomeSimulatorChoice v-model="form.occupancyStatus" legend="Vous êtes" name="occupancyStatus" :options="OCCUPANCY_STATUSES" />
				</template>

				<template v-else-if="step === 2">
					<UiFormField
						v-model="form.buildingType" label="Type de bâtiment" type="select"
						:options="BUILDING_TYPES" :error="fieldErrors.buildingType"
					/>
					<UiFormField
						v-model="form.roofAreaM2" label="Surface de toiture" type="number" suffix="m²" required
						:min="BOUNDS.roofAreaM2.min" :max="BOUNDS.roofAreaM2.max" step="any" placeholder="Ex. 180"
						:error="fieldErrors.roofAreaM2"
					/>
					<UiFormField
						v-model="form.heatedAreaM2" label="Surface chauffée (facultatif)" type="number" suffix="m²"
						:min="BOUNDS.heatedAreaM2.min" :max="BOUNDS.heatedAreaM2.max" step="any" placeholder="Ex. 140"
						hint="Si vous ne la connaissez pas, nous utilisons la surface de toiture."
						:error="fieldErrors.heatedAreaM2"
					/>
				</template>

				<template v-else>
					<UiFormField
						v-model="form.heatingEnergy" label="Énergie de chauffage" type="select"
						:options="HEATING_ENERGIES" :error="fieldErrors.heatingEnergy"
					/>
					<HomeSimulatorChoice
						v-model="form.hotWaterIncluded" legend="Le chauffage produit aussi l’eau chaude" name="hotWaterIncluded"
						:options="yesNo"
					/>
					<UiFormField
						v-model="form.annualConsumptionKwh" label="Consommation d’électricité annuelle (facultatif)" type="number" suffix="kWh"
						:min="BOUNDS.annualConsumptionKwh.min" :max="BOUNDS.annualConsumptionKwh.max" step="any" placeholder="Ex. 42 000"
						hint="Elle figure sur vos factures d’électricité. Laissez vide si vous ne la connaissez pas."
						:error="fieldErrors.annualConsumptionKwh"
					/>
				</template>

				<div class="flex flex-col-reverse gap-3 sm:flex-row">
					<UiButton v-if="step > 1" variant="secondary" class="sm:flex-1" :disabled="loading" @click="back">Retour</UiButton>
					<UiButton type="submit" :arrow="!loading" class="sm:flex-[2]" :disabled="loading">
						<span v-if="loading" class="loading loading-spinner loading-sm" aria-hidden="true" />
						{{ step < steps.length ? 'Continuer' : loading ? 'Calcul en cours…' : 'Calculer mes aides' }}
					</UiButton>
				</div>
			</form>
		</div>
	</section>
</template>
