<script setup lang="ts">
useHead({
	htmlAttrs: { lang: 'fr' },
	titleTemplate: (titre) => titre ? `${titre} · Primeo` : 'Primeo — Aides CEE et solaire pour les commerces',
})
</script>

<template>
	<NuxtLayout>
		<NuxtPage />
	</NuxtLayout>
</template>
