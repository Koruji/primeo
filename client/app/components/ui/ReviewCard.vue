<script setup lang="ts">
const props = defineProps<{ quote: string, name: string, role: string }>()
const initial = computed(() => props.name.charAt(0))
</script>

<template>
	<figure class="surface-card flex flex-col gap-5 rounded-2xl p-7">
		<div class="flex gap-[3px]" role="img" aria-label="5 étoiles sur 5">
			<img v-for="n in 5" :key="n" src="/img/star.svg" width="14" height="14" alt="" />
		</div>
		<blockquote class="quote">« {{ quote }} »</blockquote>
		<figcaption class="flex items-center gap-3">
			<span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-pale body-strong text-primary" aria-hidden="true">{{ initial }}</span>
			<span class="flex flex-col">
				<span class="body-strong">{{ name }}</span>
				<span class="body-sm text-ink-soft">{{ role }}</span>
			</span>
		</figcaption>
	</figure>
</template>
