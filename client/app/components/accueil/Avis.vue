<script setup lang="ts">
const avis = [
	{ citation: 'En 3 minutes, j’avais une estimation crédible à montrer à mon bailleur. Le rapport a suffi à lancer une réunion avec mon expert-comptable.', nom: 'Marie-Christine B.', role: 'Gérante, boulangerie · Hérault' },
	{ citation: 'Trois devis en moins d’une semaine. La sélection par département évite les installateurs qui ne connaissent pas le terrain.', nom: 'Romain T.', role: 'Gérant, garage automobile · Pyrénées-Orientales' },
	{ citation: 'Je cherchais depuis des mois comment financer mes panneaux solaires. Primeo m’a donné les bons chiffres pour décider.', nom: 'Sophie L.', role: 'Cabinet paramédical · Aude' },
]

const chiffres = [
	{ valeur: '2 min', libelle: 'pour une simulation complète' },
	{ valeur: '4 164 €', libelle: 'd’aides sur un commerce type de 200 m²' },
	{ valeur: '3 à 4', libelle: 'installateurs proposés par projet' },
]
</script>

<template>
	<section id="avis" class="section bg-base-200">
		<div class="conteneur flex flex-col gap-14">
			<UiEnTeteSection surtitre="Avis" titre="Ce qu’en disent nos premiers utilisateurs" />
			<div class="grid items-start gap-6 lg:grid-cols-3">
				<UiCarteAvis v-for="item in avis" :key="item.nom" v-bind="item" />
			</div>
			<dl class="carte grid gap-8 px-8 py-8 sm:grid-cols-3 sm:gap-6 lg:px-10">
				<div v-for="chiffre in chiffres" :key="chiffre.valeur" class="flex flex-col-reverse gap-1">
					<dt class="texte texte-doux">{{ chiffre.libelle }}</dt>
					<dd class="chiffre-cle text-primary">{{ chiffre.valeur }}</dd>
				</div>
			</dl>
		</div>
	</section>
</template>
