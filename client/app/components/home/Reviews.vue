<script setup lang="ts">
const reviews = [
	{ quote: 'En 3 minutes, j’avais une estimation crédible à montrer à mon bailleur. Le rapport a suffi à lancer une réunion avec mon expert-comptable.', name: 'Marie-Christine B.', role: 'Gérante, boulangerie · Hérault' },
	{ quote: 'Trois devis en moins d’une semaine. La sélection par département évite les installateurs qui ne connaissent pas le terrain.', name: 'Romain T.', role: 'Gérant, garage automobile · Pyrénées-Orientales' },
	{ quote: 'Je cherchais depuis des mois comment financer mes panneaux solaires. Primeo m’a donné les bons chiffres pour décider.', name: 'Sophie L.', role: 'Cabinet paramédical · Aude' },
]

const keyFigures = [
	{ value: '2 min', label: 'pour une simulation complète' },
	{ value: '4 164 €', label: 'd’aides sur un commerce type de 200 m²' },
	{ value: '3 à 4', label: 'installateurs proposés par projet' },
]
</script>

<template>
	<section id="reviews" class="section bg-base-200">
		<div class="wrapper flex flex-col gap-14">
			<UiSectionHeader eyebrow="Avis" title="Ce qu’en disent nos premiers utilisateurs" />
			<div class="grid items-start gap-6 lg:grid-cols-3">
				<UiReviewCard v-for="review in reviews" :key="review.name" v-bind="review" />
			</div>
			<dl class="surface-card grid gap-8 px-8 py-8 sm:grid-cols-3 sm:gap-6 lg:px-10">
				<div v-for="figure in keyFigures" :key="figure.value" class="flex flex-col-reverse gap-1">
					<dt class="body text-ink-soft">{{ figure.label }}</dt>
					<dd class="figure-lg text-primary">{{ figure.value }}</dd>
				</div>
			</dl>
		</div>
	</section>
</template>
