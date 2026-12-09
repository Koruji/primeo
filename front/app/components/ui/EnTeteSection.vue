<script setup lang="ts">
withDefaults(defineProps<{
	surtitre: string
	titre: string
	texte?: string
	/** Sur fond foncé (section vert profond) */
	inverse?: boolean
	largeurTitre?: string
	largeurTexte?: string
}>(), { inverse: false, largeurTitre: 'max-w-[760px]', largeurTexte: 'max-w-[640px]' })
</script>

<template>
	<header class="flex flex-col gap-4">
		<p class="surtitre" :class="inverse ? 'text-secondary-content/90' : 'text-primary'">{{ surtitre }}</p>
		<h2 class="titre-2" :class="[largeurTitre, inverse ? 'text-secondary-content' : 'text-base-content']">{{ titre }}</h2>
		<p v-if="texte" class="texte-l" :class="[largeurTexte, inverse ? 'text-secondary-content/90' : 'texte-doux']">{{ texte }}</p>
	</header>
</template>
