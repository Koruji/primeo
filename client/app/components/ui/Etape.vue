<script setup lang="ts">
defineProps<{ numero: string, titre: string, texte: string }>()
</script>

<template>
	<li class="flex flex-col gap-3.5">
		<span class="titre-3 text-accent">{{ numero }}</span>
		<span class="h-px w-full bg-base-300" aria-hidden="true" />
		<h3 class="titre-3">{{ titre }}</h3>
		<p class="texte texte-doux">{{ texte }}</p>
	</li>
</template>
