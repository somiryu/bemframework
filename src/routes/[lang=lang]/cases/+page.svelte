<script lang="ts">
	import Idea from '$lib/components/experience/Idea.svelte';
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { cases } from '$lib/content/cases';
	import { clients, clientLabel, CREDENTIALS, type Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const list = $derived(cases[lang]);

	const t = $derived(
		{
			es: {
				seoTitle: 'Casos de diseño de gamificación | Free to Play — BEM',
				seoDesc:
					'Tres proyectos reales de diseño de gamificación: un misterio dentro de un congreso, un evento de empresa convertido en expedición y un plan de afiliados.',
				keywords:
					'casos de gamificación, casos de estudio engagement, gamificación eventos, gamificación corporativa, framework BEM',
				eyebrow: 'Casos',
				title: 'Tres proyectos y lo que aprendimos en cada uno',
				lede: 'Un misterio que se jugó en los pasillos de un congreso, un evento de empresa convertido en expedición y un plan de afiliados para gente cansada de las comisiones. No nombramos a los clientes porque así lo acordamos con ellos.',
				honesty:
					'De estos proyectos no publicamos cifras de resultados. Lo que te mostramos es cómo los pensamos: con qué limitaciones empezamos, qué decidimos y hasta dónde llegó cada uno.',
				clientsLabel: 'Equipos con los que he trabajado',
				contextLabel: 'Contexto',
				audienceLabel: 'Audiencia',
				insightLabel: 'Lo que aprendimos',
				statusLabel: 'Hasta dónde llegó',
				ctaTitle: '¿El tuyo se parece a alguno?',
				ctaLede:
					'Cuéntame en qué se parece y en qué no. Hablamos 45 minutos y te digo por dónde empezaría yo.',
				ctaButton: 'Agenda un diagnóstico'
			},
			en: {
				seoTitle: 'Gamification design cases | Free to Play — BEM',
				seoDesc:
					'Three real gamification design projects: a mystery inside a conference, a corporate event turned into an expedition and an affiliate plan.',
				keywords:
					'gamification case studies, engagement case studies, event gamification, corporate gamification, BEM framework',
				eyebrow: 'Cases',
				title: 'Three projects and what we learned from each',
				lede: 'A mystery played out in the hallways of a conference, a company event turned into an expedition and an affiliate plan for people tired of commissions. We don’t name the clients because that is what we agreed with them.',
				honesty:
					'We don’t publish result figures for these projects. What we show you is how we thought them through: the constraints we started with, what we decided and how far each one got.',
				clientsLabel: 'Teams I have worked with',
				contextLabel: 'Context',
				audienceLabel: 'Audience',
				insightLabel: 'What we learned',
				statusLabel: 'How far it got',
				ctaTitle: 'Does yours look like any of these?',
				ctaLede:
					'Tell me what is similar and what isn’t. We talk for 45 minutes and I tell you where I would start.',
				ctaButton: 'Book a diagnosis'
			}
		}[lang]
	);
</script>

<SEO title={t.seoTitle} description={t.seoDesc} keywords={t.keywords} {lang} ogType="article" />

<!-- ═══════════════ HERO ═══════════════ -->
<section class="hero">
	<div class="container">
		<p class="u-label u-label--ember">{t.eyebrow}</p>
		<h1 class="hero__title">{t.title}</h1>
		<p class="hero__lede">{t.lede}</p>
		<p class="honesty">{t.honesty}</p>
	</div>
</section>

<!-- ═══════════════ CLIENTES ═══════════════ -->
<section class="clients-band">
	<div class="container">
		<p class="u-label">{t.clientsLabel}</p>
		<ul class="clients">
			{#each clients as c}
				<li class="client">
					<span class="client__name">{clientLabel(c, lang)}</span>
					<span class="client__desc">{c.descriptor[lang]}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- ═══════════════ CASOS ═══════════════ -->
{#each list as c, i}
	<article class="case" class:case--alt={i % 2 === 1} id={c.slug}>
		<div class="container">
			<header class="case__head">
				<div>
					<p class="u-label case__domain">{c.domain}</p>
					<h2 class="case__title">{c.title}</h2>
				</div>
				<Idea id={c.slug} {lang} />
			</header>

			<div class="case__grid">
				<!-- Columna de encuadre -->
				<div class="case__frame">
					<div class="frame__block">
						<p class="u-label">{t.contextLabel}</p>
						<p class="frame__text">{c.detail.context}</p>
					</div>
					<div class="frame__block">
						<p class="u-label">{t.audienceLabel}</p>
						<p class="frame__text">{c.detail.audience}</p>
					</div>
					<div class="frame__status">
						<p class="u-label">{t.statusLabel}</p>
						<p class="frame__statusText">{c.status}</p>
					</div>
				</div>

				<!-- Columna de diseño -->
				<div class="case__detail">
					{#each c.detail.blocks as block}
						<section class="block">
							<h3 class="block__title">{block.label}</h3>
							<ul class="block__list">
								{#each block.items as item}
									<li>{item}</li>
								{/each}
							</ul>
						</section>
					{/each}

					<aside class="insight">
						<p class="u-label u-label--ember">{t.insightLabel}</p>
						<p class="insight__text">{c.insight}</p>
					</aside>
				</div>
			</div>
		</div>
	</article>
{/each}

<!-- ═══════════════ CIERRE ═══════════════ -->
<section class="on-deep close">
	<div class="container close__inner">
		<h2 class="close__title">{t.ctaTitle}</h2>
		<p class="close__lede">{t.ctaLede}</p>
		<div class="close__actions">
			<a href={`/${lang}/contact`} class="btn btn--primary btn--lg">{t.ctaButton}</a>
			<a href={`/${lang}/services`} class="btn btn--secondary btn--lg close__ghost">
				{lang === 'es' ? 'Ver servicios' : 'See services'}
			</a>
		</div>
		<p class="close__note">
			<a href={`mailto:${CREDENTIALS.email}`}>{CREDENTIALS.email}</a>
		</p>
	</div>
</section>

<style>
	/* ═══════════════ HERO ═══════════════ */
	.hero {
		padding-block: clamp(3rem, 7vw, 5.5rem) clamp(2rem, 4vw, 3rem);
	}
	.hero__title {
		font-size: var(--t-3xl);
		max-width: 18ch;
		margin-block: var(--s-xs) var(--s-sm);
	}
	.hero__lede {
		font-size: var(--t-lg);
		line-height: 1.55;
		color: var(--c-ink-mid);
		max-width: 46ch;
	}
	.honesty {
		margin-top: var(--s-md);
		padding-left: var(--s-sm);
		border-left: 3px solid var(--c-system);
		font-size: var(--t-base);
		line-height: 1.7;
		color: var(--c-ink);
		max-width: 54ch;
	}

	/* ═══════════════ CLIENTES ═══════════════ */
	.clients-band {
		padding-block: var(--s-md);
		border-block: 1px solid var(--c-rule);
	}
	.clients {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
		gap: var(--s-sm) var(--s-md);
		margin-top: var(--s-xs);
	}
	.client {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding-left: var(--s-xs);
		border-left: 2px solid var(--c-rule);
	}
	.client__name {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-base);
		letter-spacing: -0.012em;
		color: var(--c-ink);
	}
	.client__desc {
		font-size: var(--t-sm);
		color: var(--c-ink-soft);
	}

	/* ═══════════════ CASO ═══════════════ */
	.case {
		padding-block: var(--section-y);
		border-bottom: 1px solid var(--c-rule);
	}
	.case--alt {
		background-color: var(--c-paper-alt);
	}

	.case__head {
		margin-bottom: var(--s-lg);
	}
	.case__domain {
		color: var(--c-system);
	}
	.case__title {
		margin-top: var(--s-2xs);
		font-size: var(--t-2xl);
		max-width: 22ch;
	}

	.case__grid {
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
		gap: clamp(2rem, 5vw, 4rem);
		align-items: start;
	}

	@media (max-width: 880px) {
		.case__grid {
			grid-template-columns: 1fr;
		}
	}

	/* Columna de encuadre */
	.case__frame {
		display: flex;
		flex-direction: column;
		gap: var(--s-md);
	}
	.frame__block {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	.frame__text {
		font-size: var(--t-base);
		line-height: 1.7;
		color: var(--c-ink-mid);
	}
	.frame__status {
		padding-top: var(--s-sm);
		border-top: 1px solid var(--c-rule);
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	.frame__statusText {
		font-family: var(--f-mono);
		font-size: 0.78rem;
		line-height: 1.6;
		color: var(--c-ink);
	}

	/* Columna de diseño */
	.case__detail {
		display: flex;
		flex-direction: column;
		gap: var(--s-md);
	}

	.block__title {
		font-size: var(--t-base);
		font-weight: 700;
		letter-spacing: -0.014em;
		padding-bottom: var(--s-2xs);
		border-bottom: 1px solid var(--c-rule);
	}

	.block__list {
		margin-top: var(--s-xs);
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.block__list li {
		position: relative;
		padding-left: 1.1rem;
		font-size: var(--t-sm);
		line-height: 1.65;
		color: var(--c-ink-mid);
	}
	.block__list li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.66em;
		width: 5px;
		height: 5px;
		border-radius: 50%;
		background-color: var(--c-system);
	}

	.insight {
		margin-top: var(--s-2xs);
		padding: var(--s-sm) var(--s-md);
		background-color: var(--c-ember-wash);
		border-left: 3px solid var(--c-ember);
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	.insight__text {
		font-size: var(--t-base);
		line-height: 1.7;
		color: var(--c-ink);
		font-style: italic;
	}

	/* ═══════════════ CIERRE ═══════════════ */
	.close {
		padding-block: clamp(3.5rem, 7vw, 6rem);
	}
	.close__inner {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--s-sm);
	}
	.close__title {
		font-size: var(--t-2xl);
		max-width: 20ch;
	}
	.close__lede {
		font-size: var(--t-md);
		line-height: 1.6;
		color: var(--c-on-deep-mid);
		max-width: 46ch;
	}
	.close__actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-xs);
		margin-top: var(--s-2xs);
	}
	.close__ghost {
		color: var(--c-on-deep);
		border-color: var(--c-rule-deep);
	}
	.close__ghost:hover {
		border-color: var(--c-on-deep);
		background-color: rgba(255, 255, 255, 0.06);
	}
	.close__note a {
		font-family: var(--f-mono);
		font-size: var(--t-sm);
		color: var(--c-ember);
	}
	.close__note a:hover {
		border-bottom: 1px solid var(--c-ember);
	}

	.case__head {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		gap: clamp(1.5rem, 4vw, 3.5rem);
		align-items: center;
	}
	@media (max-width: 760px) {
		.case__head {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
