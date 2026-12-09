<script setup lang="ts">
withDefaults(defineProps<{ dark?: boolean }>(), { dark: false })
</script>

<template>
	<NuxtLink to="/" class="flex items-center gap-[9px]" aria-label="Primeo, accueil">
		<img src="/img/logo-mark.svg" width="30" height="30" alt="" />
		<span class="logo-text" :class="dark ? 'text-white' : 'text-base-content'">Primeo</span>
	</NuxtLink>
</template>
