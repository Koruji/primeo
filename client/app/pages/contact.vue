<script setup lang="ts">
useHead({ title: 'Contact' })

const subjects = ['Question sur une estimation', 'Paiement ou facturation', 'Problème technique', 'Données personnelles', 'Devenir installateur partenaire', 'Autre demande']

const form = reactive({ subject: subjects[0]!, name: '', email: '', message: '', consent: false })
const sent = ref(false)

function submit() {
	// TODO: wire up sending (API / server route)
	sent.value = true
}

const addresses = [
	{ icon: 'lucide:mail', label: 'Support général', email: 'contact@primeo.fr' },
	{ icon: 'lucide:shield-check', label: 'Données personnelles (DPO)', email: 'privacy@primeo.fr' },
	{ icon: 'lucide:life-buoy', label: 'Support technique', email: 'support@primeo.fr' },
	{ icon: 'lucide:handshake', label: 'Partenariats installateurs', email: 'partenaires@primeo.fr' },
]

const responseTimes = [
	{ label: 'Support standard', delay: '48 h ouvrées' },
	{ label: 'Incident de paiement', delay: '24 h ouvrées' },
	{ label: 'Partenaires Business', delay: '4 h ouvrées' },
]
</script>

<template>
	<div>
		<section class="bg-base-200 pt-10 pb-10 lg:pt-[88px] lg:pb-14">
			<div class="wrapper flex flex-col gap-4">
				<p class="eyebrow text-primary">Contact</p>
				<h1 class="heading-display max-w-[900px]">Une question ? Écrivez-nous.</h1>
				<p class="body-lg text-ink-soft max-w-[620px]">
					Notre équipe répond sous 48 h ouvrées. Précisez le sujet de votre demande pour être orienté plus vite.
				</p>
			</div>
		</section>

		<section class="bg-base-200 pb-16 lg:pb-28">
			<div class="wrapper flex flex-col items-start gap-8 lg:flex-row lg:gap-12">
				<form class="surface-card flex w-full flex-col gap-5 p-6 sm:p-10 lg:flex-1" @submit.prevent="submit">
					<h2 class="heading-3">Envoyer un message</h2>

					<div v-if="sent" role="status" class="flex items-start gap-3 rounded-xl bg-green-pale px-5 py-4 text-primary">
						<Icon name="lucide:check-circle" size="20" class="mt-0.5 shrink-0" />
						<p class="body">Merci, votre message est bien envoyé. Nous vous répondons sous 48 h ouvrées.</p>
					</div>

					<template v-else>
						<UiFormField v-model="form.subject" label="Sujet de votre demande" type="select" :options="subjects" />
						<div class="grid gap-4 sm:grid-cols-2">
							<UiFormField v-model="form.name" label="Nom et prénom" placeholder="Marie Dupont" autocomplete="name" required />
							<UiFormField v-model="form.email" label="E-mail" type="email" placeholder="marie@commerce.fr" autocomplete="email" required />
						</div>
						<UiFormField v-model="form.message" label="Message" type="textarea" placeholder="Décrivez votre demande…" required />

						<label class="flex cursor-pointer items-start gap-2.5">
							<input v-model="form.consent" type="checkbox" required class="checkbox checkbox-primary checkbox-sm mt-0.5 rounded-[5px]" />
							<span class="body-sm text-ink-soft">
								J’accepte que mes données soient utilisées pour traiter ma demande. Voir la
								<NuxtLink to="/legal#privacy" class="text-primary underline underline-offset-2">politique de confidentialité</NuxtLink>.
							</span>
						</label>

						<UiButton type="submit" arrow class="self-start">Envoyer le message</UiButton>
					</template>
				</form>

				<aside class="flex w-full flex-col gap-4 lg:w-[400px] lg:shrink-0">
					<div class="surface-card flex flex-col gap-[18px] rounded-2xl p-7">
						<h2 class="eyebrow text-ink-soft">Nos adresses</h2>
						<ul class="flex flex-col gap-[18px]">
							<li v-for="item in addresses" :key="item.email" class="flex items-start gap-3">
								<Icon :name="item.icon" size="20" class="mt-px shrink-0 text-primary" />
								<div class="flex flex-col body-sm">
									<span class="font-medium">{{ item.label }}</span>
									<a :href="`mailto:${item.email}`" class="text-primary hover:underline">{{ item.email }}</a>
								</div>
							</li>
						</ul>
					</div>

					<div class="surface-card flex flex-col gap-3.5 rounded-2xl p-7">
						<h2 class="eyebrow text-ink-soft">Délais de réponse</h2>
						<dl class="flex flex-col gap-3.5">
							<div v-for="item in responseTimes" :key="item.label" class="flex items-center gap-2.5 body-sm">
								<Icon name="lucide:clock" size="20" class="shrink-0 text-accent" />
								<dt class="flex-1">{{ item.label }}</dt>
								<dd class="font-medium whitespace-nowrap">{{ item.delay }}</dd>
							</div>
						</dl>
					</div>

					<UiButton to="/#faq" variant="link" arrow>Consulter les questions fréquentes</UiButton>
				</aside>
			</div>
		</section>
	</div>
</template>
