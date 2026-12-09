<script setup lang="ts">
const props = defineProps<{ citation: string, nom: string, role: string }>()
const initiale = computed(() => props.nom.charAt(0))
</script>

<template>
	<figure class="carte flex flex-col gap-5 rounded-2xl p-7">
		<div class="flex gap-[3px]" role="img" aria-label="5 étoiles sur 5">
			<img v-for="n in 5" :key="n" src="/img/etoile.svg" width="14" height="14" alt="" />
		</div>
		<blockquote class="citation">« {{ citation }} »</blockquote>
		<figcaption class="flex items-center gap-3">
			<span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-vert-pale texte-fort text-primary" aria-hidden="true">{{ initiale }}</span>
			<span class="flex flex-col">
				<span class="texte-fort">{{ nom }}</span>
				<span class="petit texte-doux">{{ role }}</span>
			</span>
		</figcaption>
	</figure>
</template>
