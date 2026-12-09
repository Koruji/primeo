<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

type Variant = 'primary' | 'secondary' | 'light' | 'link'

const props = withDefaults(defineProps<{
	variant?: Variant
	to?: RouteLocationRaw
	arrow?: boolean
	type?: 'button' | 'submit'
}>(), { variant: 'primary', arrow: false, type: 'button' })

const NuxtLink = resolveComponent('NuxtLink')

const classes: Record<Variant, string> = {
	primary: 'btn btn-primary button',
	secondary: 'btn button border-base-content bg-transparent text-base-content hover:bg-base-content hover:text-base-100',
	light: 'btn button border-0 bg-white text-secondary hover:bg-white/90',
	link: 'inline-flex items-center gap-2 text-[15px] leading-none font-semibold text-primary hover:underline underline-offset-4',
}

const arrowSrc = computed(() => props.variant === 'link' ? '/img/arrow-green.svg' : '/img/arrow.svg')
</script>

<template>
	<component
		:is="to ? NuxtLink : 'button'"
		:to="to"
		:type="to ? undefined : type"
		:class="classes[variant]"
	>
		<slot />
		<img v-if="arrow" :src="arrowSrc" width="16" height="16" alt="" />
	</component>
</template>
