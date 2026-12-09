<script setup lang="ts">
withDefaults(defineProps<{ question: string, reponse: string, ouvert?: boolean }>(), { ouvert: false })
</script>

<template>
	<details name="faq" :open="ouvert" class="group border-b border-base-300 py-[22px]">
		<summary class="flex cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
			<span class="flex-1 text-[17px] leading-normal font-semibold">{{ question }}</span>
			<span class="titre-3 text-primary" aria-hidden="true">
				<span class="group-open:hidden">+</span>
				<span class="hidden group-open:inline">–</span>
			</span>
		</summary>
		<p class="texte texte-doux mt-3">{{ reponse }}</p>
	</details>
</template>
