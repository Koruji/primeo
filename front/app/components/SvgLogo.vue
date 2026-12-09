<script setup lang="ts">
defineProps<{
	size: number
}>()
</script>

<template>
	<div class="flex items-center gap-2">
		<svg xmlns="http://www.w3.org/2000/svg" :width="size" :height="size" viewBox="0 0 30 30">
			<defs>
				<clipPath id="inner"><rect x="7" y="7" width="16" height="16" rx="3"/></clipPath>
			</defs>
			<rect width="30" height="30" rx="8" fill="#2F5D50"/>
			<polygon points="7,7 23,7 7,23" fill="#F2A541" clip-path="url(#inner)"/>
		</svg>

		<span class="text-xl">Primeo</span>
	</div>
</template>

<style scoped>

</style>