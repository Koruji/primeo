<script setup lang="ts" generic="T extends string">
/** Segmented radio group (e.g. Owner / Tenant) */
defineProps<{
	legend: string
	name: string
	options: readonly { value: T, label: string }[]
}>()

const model = defineModel<T>({ required: true })
</script>

<template>
	<fieldset class="flex flex-col gap-2">
		<legend class="body-sm-strong mb-2">{{ legend }}</legend>
		<div class="flex gap-2">
			<label
				v-for="option in options" :key="option.value"
				class="flex flex-1 cursor-pointer justify-center rounded-field px-3.5 py-[13px] body-strong transition has-focus-visible:ring-2 has-focus-visible:ring-primary/30"
				:class="model === option.value
					? 'border-[1.5px] border-primary bg-green-pale text-primary'
					: 'border border-base-300 bg-base-100 hover:border-base-content/30'"
			>
				<input v-model="model" type="radio" :name="name" :value="option.value" class="sr-only" />
				{{ option.label }}
			</label>
		</div>
	</fieldset>
</template>
