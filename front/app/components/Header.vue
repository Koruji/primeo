<script setup lang="ts">

import SvgLogo from "~/components/SvgLogo.vue";
</script>

<template>
	<header class="flex items-center h-20 px-50 border-b border-base-300 justify-between">
		<div>
			<SvgLogo :size="30" />
		</div>

		<div>
			<nav>
				<ul class="menu menu-horizontal px-1">
					<li>
						<a href="">Comment ça marche ?</a>
					</li>
					<li>
						<a href="">Obligations 2030</a>
					</li>
					<li>
						<a href="">Tarifs</a>
					</li>
					<li>
						<a href="">FAQ</a>
					</li>
				</ul>
			</nav>
		</div>

		<div class="flex gap-3">
			<button class="btn btn-ghost">Espace installeur</button>
			<button class="btn btn-primary">Estimer mes aides</button>
		</div>
	</header>
</template>

<style scoped>

</style>