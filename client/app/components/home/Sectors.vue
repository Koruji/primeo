<script setup lang="ts">
const sectors = ['Restauration', 'Boulangerie', 'Commerce de détail', 'Garages', 'Bureaux & services', 'Hôtellerie', 'Pharmacies', 'Salles de sport']
</script>

<template>
	<section class="border-y border-base-300 bg-base-100 py-6 lg:py-7" aria-label="Secteurs">
		<div class="wrapper flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
			<p class="eyebrow text-ink-soft whitespace-nowrap">Pensé pour</p>
			<ul class="flex flex-wrap gap-x-2.5 gap-y-2">
				<li v-for="sector in sectors" :key="sector" class="sector-chip">{{ sector }}</li>
			</ul>
		</div>
	</section>
</template>
