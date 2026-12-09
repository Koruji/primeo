<script setup lang="ts">
withDefaults(defineProps<{
	eyebrow: string
	title: string
	text?: string
	/** On a dark background (deep green section) */
	inverse?: boolean
	titleWidth?: string
	textWidth?: string
}>(), { inverse: false, titleWidth: 'max-w-[760px]', textWidth: 'max-w-[640px]' })
</script>

<template>
	<header class="flex flex-col gap-4">
		<p class="eyebrow" :class="inverse ? 'text-secondary-content/90' : 'text-primary'">{{ eyebrow }}</p>
		<h2 class="heading-2" :class="[titleWidth, inverse ? 'text-secondary-content' : 'text-base-content']">{{ title }}</h2>
		<p v-if="text" class="body-lg" :class="[textWidth, inverse ? 'text-secondary-content/90' : 'text-ink-soft']">{{ text }}</p>
	</header>
</template>
