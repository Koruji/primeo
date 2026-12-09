<template>
	<div class="flex min-h-screen flex-col bg-base-200">
		<header class="wrapper flex h-16 items-center justify-between lg:h-[82px]">
			<Logo />
			<NuxtLink to="/" class="body-sm-strong text-ink-soft inline-flex items-center gap-1.5 hover:text-base-content">
				<Icon name="lucide:arrow-left" size="16" />
				Retour au site
			</NuxtLink>
		</header>
		<main class="flex flex-1 items-start justify-center px-5 pt-6 pb-16 sm:items-center sm:pt-0">
			<slot />
		</main>
		<p class="body-sm text-ink-soft pb-6 text-center">© 2026 Primeo · <NuxtLink to="/legal" class="hover:underline">Mentions légales</NuxtLink></p>
	</div>
</template>
