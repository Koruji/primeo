<script setup lang="ts">
const secteurs = ['Restauration', 'Boulangerie', 'Commerce de détail', 'Garages', 'Bureaux & services', 'Hôtellerie', 'Pharmacies', 'Salles de sport']
</script>

<template>
	<section class="border-y border-base-300 bg-base-100 py-6 lg:py-7" aria-label="Secteurs">
		<div class="conteneur flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
			<p class="surtitre texte-doux whitespace-nowrap">Pensé pour</p>
			<ul class="flex flex-wrap gap-x-2.5 gap-y-2">
				<li v-for="secteur in secteurs" :key="secteur" class="puce-secteur">{{ secteur }}</li>
			</ul>
		</div>
	</section>
</template>
