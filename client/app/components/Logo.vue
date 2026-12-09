<script setup lang="ts">
withDefaults(defineProps<{ sombre?: boolean }>(), { sombre: false })
</script>

<template>
	<NuxtLink to="/" class="flex items-center gap-[9px]" aria-label="Primeo, accueil">
		<img src="/img/pictogramme.svg" width="30" height="30" alt="" />
		<span class="logo-texte" :class="sombre ? 'text-white' : 'text-base-content'">Primeo</span>
	</NuxtLink>
</template>
