<script setup lang="ts">
useHead({
	htmlAttrs: { lang: 'fr' },
	titleTemplate: (title) => title ? `${title} · Primeo` : 'Primeo — Aides CEE et solaire pour les commerces',
})
</script>

<template>
	<NuxtLayout>
		<NuxtPage />
	</NuxtLayout>
</template>
