<script setup lang="ts">
const props = withDefaults(defineProps<{
	libelle: string
	type?: 'liste' | 'texte' | 'email' | 'zone'
	options?: string[]
	placeholder?: string
	requis?: boolean
}>(), { type: 'texte', options: () => [], requis: false })

const modele = defineModel<string>({ default: '' })
const id = useId()

const classeChamp = 'w-full rounded-field border border-base-300 bg-base-100 px-3.5 texte text-base-content placeholder:text-encre-douce/70 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15'
</script>

<template>
	<div class="flex flex-col gap-2">
		<label :for="id" class="petit-fort">{{ libelle }}</label>

		<div v-if="props.type === 'liste'" class="relative">
			<select :id="id" v-model="modele" :required="requis" :class="[classeChamp, 'h-[50px] appearance-none pr-10']">
				<option v-for="option in options" :key="option" :value="option">{{ option }}</option>
			</select>
			<img src="/img/chevron.svg" width="16" height="16" alt="" class="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2" />
		</div>

		<textarea
			v-else-if="props.type === 'zone'"
			:id="id" v-model="modele" :required="requis" :placeholder="placeholder"
			:class="[classeChamp, 'h-[132px] resize-y py-3']"
		/>

		<input
			v-else
			:id="id" v-model="modele" :required="requis" :placeholder="placeholder"
			:type="props.type === 'email' ? 'email' : 'text'"
			:class="[classeChamp, 'h-[50px]']"
		/>
	</div>
</template>
