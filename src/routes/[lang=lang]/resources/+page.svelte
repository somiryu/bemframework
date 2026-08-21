<!--
	Antes esta página era el punto más fabricado del sitio: sobres de
	cartas aleatorios, un álbum de coleccionables sin backend real, y un
	"Salón de la Fama" con cuatro nombres escritos a mano en el código
	(auditoría COM-03). Los tres materiales "descargables" tampoco
	existían — el botón creaba un <a> y no lo pulsaba, sólo mostraba el
	premio visual (auditoría COM-02).

	No puedo fabricar los PDFs reales; eso es trabajo de contenido de
	Javier. Lo honesto mientras tanto es no fingir que el archivo existe:
	cada material dice "en producción" y ofrece avisar por correo cuando
	esté listo, usando el mismo endpoint real de /api/subscribe que ya
	usa el newsletter.
-->
<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { slide } from 'svelte/transition';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as 'en' | 'es');

	let email = $state('');
	let honeypot = $state('');
	let status = $state<'idle' | 'loading' | 'success' | 'error'>('idle');
	let responseMessage = $state('');

	const t = $derived(
		{
			en: {
				seoTitle: 'Strategic Resources | BEM Design Materials',
				seoDesc:
					'Design materials for BEM practitioners: a design canvas, a behavioural metrics calculator, and a quickstart guide — in production.',
				eyebrow: 'Resources',
				header: 'Design materials',
				lede: 'Three working materials from the BEM practice, being turned into a form other people can use. They are not ready yet — no point pretending otherwise.',
				statusLabel: 'In production',
				materials: [
					{
						title: 'BEM Design Canvas',
						desc: 'A spatial framework sheet to map product intent, player emotions, and scaffolding phases.'
					},
					{
						title: 'Behavioural Metrics Calculator',
						desc: 'A pre-formatted sheet to trace and compute KBIs, KEIs, and KLIs.'
					},
					{
						title: 'Invisible Gamification Quickstart',
						desc: 'An introductory guide to BEM’s invisible game architectures and feedback design.'
					}
				],
				formTitle: 'Get notified when they’re ready',
				formLede: 'One email, sent once, when the first material ships. No newsletter spam in between.',
				placeholder: 'Your professional email',
				submit: 'Notify me',
				submitting: 'Sending…',
				successTitle: 'Done.',
				successMsg: 'I’ll email you the moment the first one is ready.',
				readyTitle: 'Ready right now',
				readyLede: 'One tool that already works — no waiting list.',
				readyName: 'BEM Motivator Profiler',
				readyDesc: 'Score your project against the 7 drivers and get a structural read in real time.',
				readyCta: 'Open the profiler'
			},
			es: {
				seoTitle: 'Recursos Estratégicos | Materiales de Diseño BEM',
				seoDesc:
					'Materiales de diseño para practicantes de BEM: un lienzo de diseño, una calculadora de métricas conductuales y una guía de inicio — en producción.',
				eyebrow: 'Recursos',
				header: 'Materiales de diseño',
				lede: 'Tres materiales de trabajo de la práctica BEM, en proceso de convertirse en algo que otras personas puedan usar. Todavía no están listos — no tiene sentido fingir lo contrario.',
				statusLabel: 'En producción',
				materials: [
					{
						title: 'BEM Design Canvas',
						desc: 'Plantilla de mapeo para estructurar el propósito, las emociones y el andamiaje interactivo de un producto.'
					},
					{
						title: 'Calculadora de Métricas Conductuales',
						desc: 'Documento pre-diseñado para calcular KBIs, KEIs y KLIs.'
					},
					{
						title: 'Guía de Inicio: Gamificación Invisible',
						desc: 'Guía introductoria sobre arquitecturas de juego invisibles y diseño de feedback en BEM.'
					}
				],
				formTitle: 'Avísame cuando estén listos',
				formLede: 'Un correo, enviado una vez, cuando salga el primer material. Sin spam de newsletter entre medio.',
				placeholder: 'Tu correo electrónico profesional',
				submit: 'Avísame',
				submitting: 'Enviando…',
				successTitle: 'Listo.',
				successMsg: 'Te escribo en el momento en que el primero esté disponible.',
				readyTitle: 'Disponible ahora mismo',
				readyLede: 'Una herramienta que ya funciona — sin lista de espera.',
				readyName: 'Perfilador de Motivadores BEM',
				readyDesc: 'Puntúa tu proyecto en los 7 drivers y recibe una lectura estructural en tiempo real.',
				readyCta: 'Abrir el perfilador'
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
				responseMessage = data.message || 'Error';
			}
		} catch (err) {
			console.error('Resource notify submit error:', err);
			status = 'error';
			responseMessage =
				lang === 'es'
					? 'Error de conexión. Inténtalo de nuevo más tarde.'
					: 'Connection error. Please try again later.';
		}
	}
</script>

<SEO title={t.seoTitle} description={t.seoDesc} {lang} />

<section class="hero">
	<div class="container">
		<p class="u-label u-label--ember">{t.eyebrow}</p>
		<h1 class="hero__title">{t.header}</h1>
		<p class="hero__lede">{t.lede}</p>
	</div>
</section>

<section class="section section--tight">
	<div class="container">
		<ol class="materials">
			{#each t.materials as m, i}
				<li class="material">
					<span class="material__num u-mono">{String(i + 1).padStart(2, '0')}</span>
					<div class="material__body">
						<h3 class="material__title">{m.title}</h3>
						<p class="material__desc">{m.desc}</p>
					</div>
					<span class="material__status u-label">{t.statusLabel}</span>
				</li>
			{/each}
		</ol>

		<div class="notify">
			{#if status === 'success'}
				<div class="notify__success" transition:slide={{ duration: 250 }}>
					<p class="notify__successTitle">✓ {t.successTitle}</p>
					<p class="notify__successMsg">{responseMessage || t.successMsg}</p>
				</div>
			{:else}
				<h2 class="notify__title">{t.formTitle}</h2>
				<p class="notify__lede">{t.formLede}</p>
				<form onsubmit={handleSubmit} class="notify__form">
					<div class="hp" aria-hidden="true">
						<input type="text" bind:value={honeypot} tabindex="-1" autocomplete="off" />
					</div>
					<input
						type="email"
						bind:value={email}
						placeholder={t.placeholder}
						required
						disabled={status === 'loading'}
						class="notify__input"
					/>
					<button type="submit" class="btn btn--primary" disabled={status === 'loading'}>
						{status === 'loading' ? t.submitting : t.submit}
					</button>
				</form>
				{#if status === 'error'}
					<p class="notify__error" transition:slide={{ duration: 200 }}>{responseMessage}</p>
				{/if}
			{/if}
		</div>
	</div>
</section>

<section class="section section--alt">
	<div class="container">
		<div class="ready">
			<div class="ready__text">
				<p class="u-label u-label--ember">{t.readyTitle}</p>
				<h2 class="ready__name">{t.readyName}</h2>
				<p class="ready__desc">{t.readyDesc}</p>
			</div>
			<a href={`/${lang}/resources/tools`} class="btn btn--primary btn--lg">{t.readyCta}</a>
		</div>
	</div>
</section>

<style>
	.hero {
		padding-block: clamp(3rem, 7vw, 5.5rem) clamp(2rem, 4vw, 3rem);
	}
	.hero__title {
		font-size: var(--t-3xl);
		max-width: 16ch;
		margin-block: var(--s-xs) var(--s-sm);
	}
	.hero__lede {
		font-size: var(--t-lg);
		line-height: 1.55;
		color: var(--c-ink-mid);
		max-width: 50ch;
	}

	.materials {
		border-top: 1px solid var(--c-rule);
	}
	.material {
		display: grid;
		grid-template-columns: 2.5rem minmax(0, 1fr) auto;
		align-items: baseline;
		gap: var(--s-sm);
		padding-block: var(--s-md);
		border-bottom: 1px solid var(--c-rule);
	}
	.material__num {
		font-size: var(--t-xs);
		font-weight: 600;
		color: var(--c-ink-soft);
	}
	.material__title {
		font-size: var(--t-lg);
		letter-spacing: -0.02em;
	}
	.material__desc {
		margin-top: 0.3rem;
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink-mid);
		max-width: 52ch;
	}
	.material__status {
		white-space: nowrap;
		color: var(--c-system);
	}
	@media (max-width: 640px) {
		.material {
			grid-template-columns: 1.5rem minmax(0, 1fr);
		}
		.material__status {
			grid-column: 2;
		}
	}

	.notify {
		margin-top: var(--s-xl);
		padding: var(--s-lg);
		background-color: var(--c-paper-alt);
		border-left: 3px solid var(--c-ember);
	}
	.notify__title {
		font-size: var(--t-xl);
		letter-spacing: -0.024em;
	}
	.notify__lede {
		margin-top: 0.3rem;
		font-size: var(--t-base);
		line-height: 1.6;
		color: var(--c-ink-mid);
		max-width: 46ch;
	}
	.notify__form {
		margin-top: var(--s-md);
		display: flex;
		gap: var(--s-xs);
	}
	@media (max-width: 560px) {
		.notify__form {
			flex-direction: column;
		}
	}
	.notify__input {
		flex: 1;
		padding: 0.85rem 1rem;
		background-color: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-sm);
		font-family: var(--f-prose);
		font-size: var(--t-base);
		color: var(--c-ink);
	}
	.notify__input:focus {
		outline: none;
		border-color: var(--c-ember);
	}
	.notify__error {
		margin-top: var(--s-xs);
		font-size: var(--t-sm);
		color: var(--c-bad);
	}
	.notify__successTitle {
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-lg);
		color: var(--c-ok);
	}
	.notify__successMsg {
		margin-top: 0.3rem;
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
	}
	.hp {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	.ready {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--s-md);
	}
	.ready__text {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		max-width: 44ch;
	}
	.ready__name {
		font-size: var(--t-2xl);
	}
	.ready__desc {
		font-size: var(--t-base);
		line-height: 1.6;
		color: var(--c-ink-mid);
	}
</style>
