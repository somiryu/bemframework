<script lang="ts">
	import { onMount } from 'svelte';
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { domains, CREDENTIALS, type Lang } from '$lib/content/site';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	const lang = $derived(data.lang as Lang);

	let submitting = $state(false);

	/* Si viene del juego «Día 90», trae su hipótesis escrita. La persona la
	   ve, la edita y decide si la envía. */
	let draft = $state('');
	onMount(() => {
		try {
			draft = sessionStorage.getItem('bem-mensaje') ?? '';
			sessionStorage.removeItem('bem-mensaje');
		} catch {
			/* sin borrador */
		}
	});

	const t = $derived(
		{
			es: {
				seoTitle: 'Contacto | Diagnóstico de gamificación — Javier Velásquez',
				seoDesc:
					'Hablemos 45 minutos, sin costo. Me cuentas qué está pasando y te digo por dónde empezaría yo.',
				eyebrow: 'Contacto',
				title: 'Cuéntame qué está pasando',
				lede: 'Hablamos 45 minutos, sin costo y sin compromiso. Puedes venir con un proyecto andando, con uno que ya se cayó o apenas con una idea. Te digo qué veo y por dónde empezaría yo, aunque después lo hagas con otra persona.',
				expect: [
					'Leo y respondo yo mismo cada mensaje.',
					'Me demoro menos de 48 horas hábiles.',
					'Si creo que no soy la persona indicada, te lo digo y trato de orientarte.'
				],
				expectLabel: 'Qué pasa cuando escribes',
				directLabel: 'O búscame directamente',
				fName: 'Nombre',
				fEmail: 'Correo',
				fCompany: 'Empresa u organización',
				fCompanyHint: 'Opcional',
				fDomain: '¿En qué contexto?',
				fDomainAny: 'Todavía no lo tengo claro',
				fMessage: '¿Qué está pasando?',
				fMessageHint:
					'Cuéntame qué hicieron, qué esperaban que pasara y qué está pasando. Con dos líneas me alcanza para empezar.',
				fConsent:
					'Acepto que se guarde este mensaje y mis datos de contacto con el único fin de responderme.',
				submit: 'Enviar mensaje',
				submitting: 'Enviando…',
				okTitle: '¡Listo, me llegó!',
				okBody:
					'Te respondo en menos de 48 horas hábiles. Si es urgente, escríbeme directo al correo de abajo.',
				okAgain: 'Enviar otro mensaje'
			},
			en: {
				seoTitle: 'Contact | Gamification diagnosis — Javier Velásquez',
				seoDesc:
					'Let’s talk for 45 minutes, free of charge. You tell me what is going on and I tell you where I would start.',
				eyebrow: 'Contact',
				title: 'Tell me what is going on',
				lede: 'We talk for 45 minutes, free of charge and with no commitment. You can bring a project that is running, one that already fell over or just an idea. I tell you what I see and where I would start, even if you end up doing it with someone else.',
				expect: [
					'I read and answer every message myself.',
					'It takes me less than 48 working hours.',
					'If I think I am not the right person, I tell you and try to point you somewhere useful.'
				],
				expectLabel: 'What happens when you write',
				directLabel: 'Or find me directly',
				fName: 'Name',
				fEmail: 'Email',
				fCompany: 'Company or organisation',
				fCompanyHint: 'Optional',
				fDomain: 'In what context?',
				fDomainAny: 'Not sure yet',
				fMessage: 'What is happening?',
				fMessageHint:
					'Tell me what you did, what you expected to happen and what is happening. Two lines are enough to get started.',
				fConsent:
					'I agree to my message and contact details being stored for the sole purpose of replying to me.',
				submit: 'Send message',
				submitting: 'Sending…',
				okTitle: 'Got it, thank you!',
				okBody:
					'I will get back to you within 48 working hours. If it is urgent, write straight to the address below.',
				okAgain: 'Send another message'
			}
		}[lang]
	);

	const v = $derived(form?.values ?? { name: '', email: '', company: '', domain: '', message: '' });
	const errors = $derived((form as any)?.errors ?? {});
</script>

<SEO title={t.seoTitle} description={t.seoDesc} {lang} />

<section class="section contact">
	<div class="container contact__grid">
		<!-- Columna de contexto -->
		<div class="contact__aside">
			<p class="u-label u-label--ember">{t.eyebrow}</p>
			<img class="face" src="/Javier Velasquez.jpeg" alt="Javier Velásquez" width="682" height="480" />
			<h1 class="contact__title">{t.title}</h1>
			<p class="contact__lede">{t.lede}</p>

			<div class="expect">
				<p class="u-label">{t.expectLabel}</p>
				<ul>
					{#each t.expect as item}
						<li>{item}</li>
					{/each}
				</ul>
			</div>

			<div class="direct">
				<p class="u-label">{t.directLabel}</p>
				<a href={`mailto:${CREDENTIALS.email}`} class="direct__link">{CREDENTIALS.email}</a>
				<a href={CREDENTIALS.linkedin} target="_blank" rel="noopener noreferrer" class="direct__link"
					>LinkedIn</a
				>
			</div>
		</div>

		<!-- Formulario -->
		<div class="contact__form">
			{#if form?.success}
				<div class="done" role="status">
					<p class="u-label u-label--ember">✓</p>
					<h2 class="done__title">{t.okTitle}</h2>
					<p class="done__body">{t.okBody}</p>
					<a href={`mailto:${CREDENTIALS.email}`} class="done__mail">{CREDENTIALS.email}</a>
				</div>
			{:else}
				<form
					method="POST"
					use:enhance={() => {
						submitting = true;
						return async ({ update }) => {
							submitting = false;
							await update();
						};
					}}
					novalidate
				>
					{#if errors.form}
						<p class="alert" role="alert">{errors.form}</p>
					{/if}

					<!-- Trampa para bots: oculta visualmente y para lectores de pantalla -->
					<div class="hp" aria-hidden="true">
						<label for="website">Website</label>
						<input type="text" id="website" name="website" tabindex="-1" autocomplete="off" />
					</div>

					<div class="field">
						<label for="name">{t.fName}</label>
						<input
							type="text"
							id="name"
							name="name"
							value={v.name}
							autocomplete="name"
							aria-invalid={errors.name ? 'true' : undefined}
							aria-describedby={errors.name ? 'err-name' : undefined}
						/>
						{#if errors.name}<p class="err" id="err-name">{errors.name}</p>{/if}
					</div>

					<div class="field">
						<label for="email">{t.fEmail}</label>
						<input
							type="email"
							id="email"
							name="email"
							value={v.email}
							autocomplete="email"
							aria-invalid={errors.email ? 'true' : undefined}
							aria-describedby={errors.email ? 'err-email' : undefined}
						/>
						{#if errors.email}<p class="err" id="err-email">{errors.email}</p>{/if}
					</div>

					<div class="field">
						<label for="company">
							{t.fCompany}
							<span class="hint">{t.fCompanyHint}</span>
						</label>
						<input
							type="text"
							id="company"
							name="company"
							value={v.company}
							autocomplete="organization"
						/>
					</div>

					<div class="field">
						<label for="domain">{t.fDomain}</label>
						<select id="domain" name="domain">
							<option value="">{t.fDomainAny}</option>
							{#each domains[lang] as d}
								<option value={d.name} selected={v.domain === d.name}>{d.name}</option>
							{/each}
						</select>
					</div>

					<div class="field">
						<label for="message">{t.fMessage}</label>
						<p class="hint hint--block" id="hint-message">{t.fMessageHint}</p>
						<textarea
							id="message"
							name="message"
							rows="6"
							aria-invalid={errors.message ? 'true' : undefined}
							aria-describedby={errors.message ? 'err-message hint-message' : 'hint-message'}
							value={v.message || draft}
						></textarea>
						{#if errors.message}<p class="err" id="err-message">{errors.message}</p>{/if}
					</div>

					<div class="consent">
						<input
							type="checkbox"
							id="consent"
							name="consent"
							value="yes"
							aria-invalid={errors.consent ? 'true' : undefined}
							aria-describedby={errors.consent ? 'err-consent' : undefined}
						/>
						<label for="consent">{t.fConsent}</label>
					</div>
					{#if errors.consent}<p class="err" id="err-consent">{errors.consent}</p>{/if}

					<button type="submit" class="btn btn--primary btn--lg submit" disabled={submitting}>
						{submitting ? t.submitting : t.submit}
					</button>
				</form>
			{/if}
		</div>
	</div>
</section>

<style>
	.contact {
		padding-block: clamp(3rem, 7vw, 5.5rem);
	}

	.contact__grid {
		display: grid;
		grid-template-columns: minmax(0, 0.85fr) minmax(0, 1fr);
		gap: clamp(2.5rem, 6vw, 5rem);
		align-items: start;
	}

	@media (max-width: 880px) {
		.contact__grid {
			grid-template-columns: 1fr;
		}
	}

	/* ---------- Columna de contexto ---------- */
	.contact__aside {
		display: flex;
		flex-direction: column;
		gap: var(--s-md);
		position: sticky;
		top: 6rem;
	}

	@media (max-width: 880px) {
		.contact__aside {
			position: static;
		}
	}

	.contact__title {
		font-size: var(--t-3xl);
		max-width: 14ch;
	}

	.contact__lede {
		font-size: var(--t-md);
		line-height: 1.65;
		color: var(--c-ink-mid);
		max-width: 40ch;
	}

	.expect ul {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin-top: var(--s-2xs);
	}
	.expect li {
		position: relative;
		padding-left: 1.1rem;
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink-mid);
		max-width: 38ch;
	}
	.expect li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.6em;
		width: 5px;
		height: 5px;
		border-radius: 50%;
		background-color: var(--c-ember);
	}

	.direct {
		padding-top: var(--s-sm);
		border-top: 1px solid var(--c-rule);
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		align-items: flex-start;
	}

	.direct__link {
		font-family: var(--f-mono);
		font-size: var(--t-sm);
		color: var(--c-ember);
		border-bottom: 1px solid transparent;
		transition: border-color var(--d-fast) var(--e-out);
	}
	.direct__link:hover {
		border-bottom-color: var(--c-ember);
	}

	/* ---------- Formulario ---------- */
	.contact__form {
		background-color: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-md);
		padding: clamp(1.5rem, 3vw, 2.25rem);
	}

	form {
		display: flex;
		flex-direction: column;
		gap: var(--s-sm);
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	label {
		font-family: var(--f-display);
		font-size: 0.875rem;
		font-weight: 600;
		letter-spacing: -0.008em;
		color: var(--c-ink);
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
	}

	.hint {
		font-family: var(--f-mono);
		font-size: 0.68rem;
		font-weight: 400;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--c-ink-soft);
	}

	.hint--block {
		text-transform: none;
		letter-spacing: 0.01em;
		font-size: 0.75rem;
		line-height: 1.5;
		max-width: 46ch;
	}

	input[type='text'],
	input[type='email'],
	select,
	textarea {
		width: 100%;
		padding: 0.75rem 0.85rem;
		background-color: var(--c-paper);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-sm);
		font-family: var(--f-prose);
		font-size: var(--t-base);
		line-height: 1.5;
		color: var(--c-ink);
		transition:
			border-color var(--d-fast) var(--e-out),
			background-color var(--d-fast) var(--e-out);
	}

	input:focus,
	select:focus,
	textarea:focus {
		outline: none;
		border-color: var(--c-ember);
		background-color: var(--c-surface);
	}

	input[aria-invalid='true'],
	textarea[aria-invalid='true'] {
		border-color: var(--c-bad);
	}

	textarea {
		resize: vertical;
		min-height: 8rem;
	}

	select {
		appearance: none;
		background-image: linear-gradient(45deg, transparent 50%, var(--c-ink-mid) 50%),
			linear-gradient(135deg, var(--c-ink-mid) 50%, transparent 50%);
		background-position:
			calc(100% - 18px) calc(1em + 2px),
			calc(100% - 13px) calc(1em + 2px);
		background-size: 5px 5px, 5px 5px;
		background-repeat: no-repeat;
		padding-right: 2.5rem;
	}

	.consent {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: 0.6rem;
		align-items: start;
		margin-top: var(--s-2xs);
	}
	.consent input {
		width: 1rem;
		height: 1rem;
		margin-top: 0.25rem;
		accent-color: var(--c-ember);
	}
	.consent label {
		font-family: var(--f-prose);
		font-size: 0.85rem;
		font-weight: 400;
		line-height: 1.55;
		color: var(--c-ink-mid);
		display: block;
	}

	.err {
		font-family: var(--f-mono);
		font-size: 0.72rem;
		line-height: 1.5;
		color: var(--c-bad);
	}

	.alert {
		padding: 0.85rem 1rem;
		background-color: #fbeeed;
		border-left: 3px solid var(--c-bad);
		border-radius: var(--r-xs);
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-bad);
		max-width: none;
	}

	.submit {
		margin-top: var(--s-2xs);
		align-self: flex-start;
	}
	.submit:disabled {
		opacity: 0.55;
		cursor: progress;
	}

	/* Honeypot: fuera de la vista pero enfocable por bots que ignoran CSS */
	.hp {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	/* ---------- Confirmación ---------- */
	.done {
		display: flex;
		flex-direction: column;
		gap: var(--s-xs);
		align-items: flex-start;
		padding-block: var(--s-md);
	}
	.done__title {
		font-size: var(--t-2xl);
	}
	.done__body {
		font-size: var(--t-md);
		line-height: 1.65;
		color: var(--c-ink-mid);
		max-width: 40ch;
	}
	.done__mail {
		margin-top: var(--s-2xs);
		font-family: var(--f-mono);
		font-size: var(--t-sm);
		color: var(--c-ember);
		border-bottom: 1px solid var(--c-ember);
	}

	.face {
		width: 6.5rem;
		height: 6.5rem;
		margin-bottom: 1rem;
		border-radius: 50%;
		object-fit: cover;
		object-position: 46% 15%;
	}
</style>
