<script setup lang="ts">
defineProps<{ number: string, title: string, text: string }>()
</script>

<template>
	<li class="flex flex-col gap-3.5">
		<span class="heading-3 text-accent">{{ number }}</span>
		<span class="h-px w-full bg-base-300" aria-hidden="true" />
		<h3 class="heading-3">{{ title }}</h3>
		<p class="body text-ink-soft">{{ text }}</p>
	</li>
</template>
