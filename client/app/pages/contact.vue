<script setup lang="ts">
useHead({ title: 'Contact' })

const sujets = ['Question sur une estimation', 'Paiement ou facturation', 'Problème technique', 'Données personnelles', 'Devenir installateur partenaire', 'Autre demande']

const formulaire = reactive({ sujet: sujets[0]!, nom: '', email: '', message: '', consentement: false })
const envoye = ref(false)

function envoyer() {
	// TODO : brancher l'envoi (API / server route)
	envoye.value = true
}

const adresses = [
	{ icone: 'lucide:mail', libelle: 'Support général', email: 'contact@primeo.fr' },
	{ icone: 'lucide:shield-check', libelle: 'Données personnelles (DPO)', email: 'privacy@primeo.fr' },
	{ icone: 'lucide:life-buoy', libelle: 'Support technique', email: 'support@primeo.fr' },
	{ icone: 'lucide:handshake', libelle: 'Partenariats installateurs', email: 'partenaires@primeo.fr' },
]

const delais = [
	{ libelle: 'Support standard', delai: '48 h ouvrées' },
	{ libelle: 'Incident de paiement', delai: '24 h ouvrées' },
	{ libelle: 'Partenaires Business', delai: '4 h ouvrées' },
]
</script>

<template>
	<div>
		<section class="bg-base-200 pt-10 pb-10 lg:pt-[88px] lg:pb-14">
			<div class="conteneur flex flex-col gap-4">
				<p class="surtitre text-primary">Contact</p>
				<h1 class="texte-display max-w-[900px]">Une question ? Écrivez-nous.</h1>
				<p class="texte-l texte-doux max-w-[620px]">
					Notre équipe répond sous 48 h ouvrées. Précisez le sujet de votre demande pour être orienté plus vite.
				</p>
			</div>
		</section>

		<section class="bg-base-200 pb-16 lg:pb-28">
			<div class="conteneur flex flex-col items-start gap-8 lg:flex-row lg:gap-12">
				<form class="carte flex w-full flex-col gap-5 p-6 sm:p-10 lg:flex-1" @submit.prevent="envoyer">
					<h2 class="titre-3">Envoyer un message</h2>

					<div v-if="envoye" role="status" class="flex items-start gap-3 rounded-xl bg-vert-pale px-5 py-4 text-primary">
						<Icon name="lucide:check-circle" size="20" class="mt-0.5 shrink-0" />
						<p class="texte">Merci, votre message est bien envoyé. Nous vous répondons sous 48 h ouvrées.</p>
					</div>

					<template v-else>
						<UiChampFormulaire v-model="formulaire.sujet" libelle="Sujet de votre demande" type="liste" :options="sujets" />
						<div class="grid gap-4 sm:grid-cols-2">
							<UiChampFormulaire v-model="formulaire.nom" libelle="Nom et prénom" placeholder="Marie Dupont" requis />
							<UiChampFormulaire v-model="formulaire.email" libelle="E-mail" type="email" placeholder="marie@commerce.fr" requis />
						</div>
						<UiChampFormulaire v-model="formulaire.message" libelle="Message" type="zone" placeholder="Décrivez votre demande…" requis />

						<label class="flex cursor-pointer items-start gap-2.5">
							<input v-model="formulaire.consentement" type="checkbox" required class="checkbox checkbox-primary checkbox-sm mt-0.5 rounded-[5px]" />
							<span class="petit texte-doux">
								J’accepte que mes données soient utilisées pour traiter ma demande. Voir la
								<NuxtLink to="/mentions-legales#confidentialite" class="text-primary underline underline-offset-2">politique de confidentialité</NuxtLink>.
							</span>
						</label>

						<UiBouton type="submit" fleche class="self-start">Envoyer le message</UiBouton>
					</template>
				</form>

				<aside class="flex w-full flex-col gap-4 lg:w-[400px] lg:shrink-0">
					<div class="carte flex flex-col gap-[18px] rounded-2xl p-7">
						<h2 class="surtitre texte-doux">Nos adresses</h2>
						<ul class="flex flex-col gap-[18px]">
							<li v-for="item in adresses" :key="item.email" class="flex items-start gap-3">
								<Icon :name="item.icone" size="20" class="mt-px shrink-0 text-primary" />
								<div class="flex flex-col petit">
									<span class="font-medium">{{ item.libelle }}</span>
									<a :href="`mailto:${item.email}`" class="text-primary hover:underline">{{ item.email }}</a>
								</div>
							</li>
						</ul>
					</div>

					<div class="carte flex flex-col gap-3.5 rounded-2xl p-7">
						<h2 class="surtitre texte-doux">Délais de réponse</h2>
						<dl class="flex flex-col gap-3.5">
							<div v-for="item in delais" :key="item.libelle" class="flex items-center gap-2.5 petit">
								<Icon name="lucide:clock" size="20" class="shrink-0 text-accent" />
								<dt class="flex-1">{{ item.libelle }}</dt>
								<dd class="font-medium whitespace-nowrap">{{ item.delai }}</dd>
							</div>
						</dl>
					</div>

					<UiBouton to="/#faq" variante="lien" fleche>Consulter les questions fréquentes</UiBouton>
				</aside>
			</div>
		</section>
	</div>
</template>
