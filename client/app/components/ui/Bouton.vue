<script setup lang="ts">
type Variante = 'primaire' | 'secondaire' | 'clair' | 'lien'

const props = withDefaults(defineProps<{
	variante?: Variante
	to?: string
	fleche?: boolean
	type?: 'button' | 'submit'
}>(), { variante: 'primaire', fleche: false, type: 'button' })

const NuxtLink = resolveComponent('NuxtLink')

const classes: Record<Variante, string> = {
	primaire: 'btn btn-primary bouton',
	secondaire: 'btn bouton border-base-content bg-transparent text-base-content hover:bg-base-content hover:text-base-100',
	clair: 'btn bouton border-0 bg-white text-secondary hover:bg-white/90',
	lien: 'inline-flex items-center gap-2 text-[15px] leading-none font-semibold text-primary hover:underline underline-offset-4',
}

const imageFleche = computed(() => props.variante === 'lien' ? '/img/fleche-verte.svg' : '/img/fleche.svg')
</script>

<template>
	<component
		:is="to ? NuxtLink : 'button'"
		:to="to"
		:type="to ? undefined : type"
		:class="classes[variante]"
	>
		<slot />
		<img v-if="fleche" :src="imageFleche" width="16" height="16" alt="" />
	</component>
</template>
