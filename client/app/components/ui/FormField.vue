<script setup lang="ts">
const props = withDefaults(defineProps<{
	label: string
	type?: 'select' | 'text' | 'email' | 'tel' | 'password' | 'textarea' | 'number'
	/** Plain strings (value = label) or { value, label } pairs */
	options?: (string | { value: string, label: string })[]
	placeholder?: string
	required?: boolean
	autocomplete?: string
	/** Error message shown below the field */
	error?: string
	/** Help text shown below the field (hidden when there is an error) */
	hint?: string
	minlength?: number
	/** Number fields: bounds and step */
	min?: number
	max?: number
	step?: number | 'any'
	/** Unit shown inside the field, on the right (e.g. m², kWh) */
	suffix?: string
}>(), { type: 'text', options: () => [], required: false })

const model = defineModel<string>({ default: '' })
const id = useId()
const messageId = `${id}-message`
const passwordVisible = ref(false)

const inputType = computed(() => {
	if (props.type === 'password') return passwordVisible.value ? 'text' : 'password'
	return props.type === 'email' || props.type === 'tel' || props.type === 'number' ? props.type : 'text'
})

const normalizedOptions = computed(() => props.options.map(o => typeof o === 'string' ? { value: o, label: o } : o))

const fieldClass = computed(() => [
	'w-full rounded-field border bg-base-100 px-3.5 body text-base-content placeholder:text-ink-soft/70 outline-none transition focus:ring-2',
	props.error ? 'border-error focus:border-error focus:ring-error/15' : 'border-base-300 focus:border-primary focus:ring-primary/15',
])

const sharedAttrs = computed(() => ({
	'id': id,
	'required': props.required,
	'aria-invalid': props.error ? true : undefined,
	'aria-describedby': props.error || props.hint ? messageId : undefined,
}))
</script>

<template>
	<div class="flex flex-col gap-2">
		<label :for="id" class="body-sm-strong">{{ label }}</label>

		<div v-if="props.type === 'select'" class="relative">
			<select v-model="model" v-bind="sharedAttrs" :class="[fieldClass, 'h-[50px] appearance-none pr-10']">
				<option v-for="option in normalizedOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
			</select>
			<img src="/img/chevron.svg" width="16" height="16" alt="" class="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2" />
		</div>

		<textarea
			v-else-if="props.type === 'textarea'"
			v-model="model" v-bind="sharedAttrs" :placeholder="placeholder"
			:class="[fieldClass, 'h-[132px] resize-y py-3']"
		/>

		<div v-else class="relative">
			<input
				v-model="model" v-bind="sharedAttrs"
				:type="inputType" :placeholder="placeholder" :autocomplete="autocomplete" :minlength="minlength"
				:min="min" :max="max" :step="step" :inputmode="props.type === 'number' ? 'decimal' : undefined"
				:class="[
					fieldClass, 'h-[50px]', props.type === 'password' && 'pr-12', suffix && 'pr-16',
					// Hide the browser's number spinners: they overlap the unit and are useless for areas in m²
					props.type === 'number' && '[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
				]"
			/>
			<span v-if="suffix" class="body-sm pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-ink-soft" aria-hidden="true">{{ suffix }}</span>
			<button
				v-if="props.type === 'password'"
				type="button"
				class="absolute top-1/2 right-2 flex size-9 -translate-y-1/2 items-center justify-center rounded-field text-ink-soft transition hover:bg-base-200 hover:text-base-content"
				:aria-label="passwordVisible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'"
				:aria-pressed="passwordVisible"
				@click="passwordVisible = !passwordVisible"
			>
				<Icon :name="passwordVisible ? 'lucide:eye-off' : 'lucide:eye'" size="18" />
			</button>
		</div>

		<p v-if="error" :id="messageId" class="body-sm text-error">{{ error }}</p>
		<p v-else-if="hint" :id="messageId" class="body-sm text-ink-soft">{{ hint }}</p>
	</div>
</template>
