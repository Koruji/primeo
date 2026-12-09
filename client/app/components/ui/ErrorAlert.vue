<script setup lang="ts">
defineProps<{ message: string }>()
</script>

<template>
	<div role="alert" class="flex items-start gap-3 rounded-xl border border-error/25 bg-error/8 px-4 py-3 text-error">
		<Icon name="lucide:circle-alert" size="18" class="mt-0.5 shrink-0" />
		<p class="body-sm">{{ message }}</p>
	</div>
</template>
