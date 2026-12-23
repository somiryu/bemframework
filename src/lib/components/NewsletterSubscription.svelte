<!--
	Antes premiaba la suscripción con "+50 XP" ligados a gameState — la
	misma capa de PBL que se retiró del widget flotante y de /blog/[slug].
	La captura de email en sí (fetch a /api/subscribe, honeypot, manejo de
	error) es real y se conserva intacta; sólo se quita el envoltorio de
	recompensa fabricada y se migra el CSS del sistema viejo al nuevo.
-->
<script lang="ts">
	import { slide } from 'svelte/transition';

	let { lang = 'en' }: { lang?: 'en' | 'es' } = $props();

	let email = $state('');
	let honeypot = $state(''); // Hidden field to trap spam bots
	let status = $state<'idle' | 'loading' | 'success' | 'error'>('idle');
	let responseMessage = $state('');

	const t = $derived(
		{
			en: {
				title: 'Join the newsletter',
				desc: 'Notes on gamification design. I only write when I have something worth telling, so your inbox can rest easy.',
				placeholder: 'Your professional email',
				btnSubscribe: 'Subscribe',
				btnLoading: 'Sending…',
				successTitle: 'You’re in.',
				errorTitle: 'Something went wrong'
			},
			es: {
				title: 'Únete al newsletter',
				desc: 'Notas sobre diseño de gamificación. Sólo escribo cuando tengo algo que valga la pena contar, así que tu bandeja puede estar tranquila.',
				placeholder: 'Tu correo electrónico profesional',
				btnSubscribe: 'Suscribirme',
				btnLoading: 'Enviando…',
				successTitle: 'Ya estás dentro.',
				errorTitle: 'Algo falló'
			}
		}[lang]
	);

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (!email.trim() || status === 'loading') return;

		status = 'loading';
		responseMessage = '';

		try {
			const res = await fetch('/api/subscribe', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email: email.trim(), honeypot: honeypot.trim() })
			});

			const data = await res.json();

			if (res.ok && data.success) {
				status = 'success';
				responseMessage = data.message;
				email = '';
			} else {
				status = 'error';
				responseMessage = data.message || t.errorTitle;
			}
		} catch (err) {
			console.error('Subscription form submit error:', err);
			status = 'error';
			responseMessage =
				lang === 'es'
					? 'Error de conexión. Inténtalo de nuevo más tarde.'
					: 'Connection error. Please try again later.';
		}
	}
</script>

<div class="newsletter-subscription-box" class:is-success={status === 'success'}>
	{#if status === 'success'}
		<div class="success" transition:slide={{ duration: 250 }}>
			<p class="success__title">✓ {t.successTitle}</p>
			<p class="success__msg">{responseMessage}</p>
		</div>
	{:else}
		<div class="head">
			<h3 class="title">{t.title}</h3>
			<p class="desc">{t.desc}</p>
		</div>

		<form onsubmit={handleSubmit} class="form">
			<!-- Trampa para bots: oculta visualmente y para lectores de pantalla -->
			<div class="hp" aria-hidden="true">
				<input
					type="text"
					name="b_username"
					bind:value={honeypot}
					tabindex="-1"
					autocomplete="off"
				/>
			</div>

			<div class="row">
				<input
					type="email"
					bind:value={email}
					placeholder={t.placeholder}
					required
					disabled={status === 'loading'}
					class="email"
				/>
				<button type="submit" disabled={status === 'loading'} class="btn btn--primary">
					{status === 'loading' ? t.btnLoading : t.btnSubscribe}
				</button>
			</div>

			{#if status === 'error'}
				<p class="error" transition:slide={{ duration: 200 }}>{responseMessage}</p>
			{/if}
		</form>
	{/if}
</div>

<style>
	.newsletter-subscription-box {
		padding: var(--s-lg);
		background-color: var(--c-paper-alt);
		border: 1px solid var(--c-rule);
		border-left: 3px solid var(--c-system);
	}
	.newsletter-subscription-box.is-success {
		border-left-color: var(--c-ok);
	}

	.head {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		margin-bottom: var(--s-md);
	}
	.title {
		font-size: var(--t-xl);
		letter-spacing: -0.024em;
	}
	.desc {
		font-size: var(--t-base);
		line-height: 1.6;
		color: var(--c-ink-mid);
		max-width: 46ch;
	}

	.hp {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	.row {
		display: flex;
		gap: var(--s-xs);
	}
	@media (max-width: 560px) {
		.row {
			flex-direction: column;
		}
	}

	.email {
		flex: 1;
		padding: 0.85rem 1rem;
		background-color: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-sm);
		font-family: var(--f-prose);
		font-size: var(--t-base);
		color: var(--c-ink);
	}
	.email:focus {
		outline: none;
		border-color: var(--c-ember);
	}
	.email:disabled {
		opacity: 0.6;
	}

	.form .btn {
		white-space: nowrap;
	}

	.error {
		margin-top: var(--s-xs);
		font-size: var(--t-sm);
		color: var(--c-bad);
	}

	.success__title {
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-lg);
		color: var(--c-ok);
	}
	.success__msg {
		margin-top: 0.3rem;
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
	}
</style>
