<!--
	/framework — página pilar: ¿qué es BEM?
	Contenido en $lib/content/framework.ts, escrito desde el BEM Brain.
	Estructura AEO: H1 = la pregunta, respuesta citable arriba, una H2 por
	sub-pregunta con su propia respuesta, FAQ visible + FAQPage en JSON-LD.
-->
<script lang="ts">
	import Idea from '$lib/components/experience/Idea.svelte';
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { framework, driverEntries, families, FRAMEWORK_REVIEWED_AT } from '$lib/content/framework';
	import { ids } from '$lib/seo/schema';
	import { page } from '$app/state';
	import Explainer from '$lib/components/experience/Explainer.svelte';
	import FeedbackLab from '$lib/components/experience/FeedbackLab.svelte';
	import Spectrum from '$lib/components/experience/Spectrum.svelte';
	import Contrasts from '$lib/components/experience/Contrasts.svelte';
	import DriverWheel from '$lib/components/experience/DriverWheel.svelte';
	import CaseFiles from '$lib/components/experience/CaseFiles.svelte';
	import Definition from '$lib/components/framework/Definition.svelte';
	import Theories from '$lib/components/framework/Theories.svelte';
	import Limits from '$lib/components/framework/Limits.svelte';
	import Levels from '$lib/components/framework/Levels.svelte';
	import { foundations } from '$lib/content/foundations';
	import { reveal } from '$lib/components/experience/reveal';
	import { driverDetails } from '$lib/content/experience';
	import { guide, guideOrder } from '$lib/content/guide';
	import type { Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const t = $derived(framework[lang]);
	const f = $derived(foundations[lang]);
	const origin = $derived(page.url.origin);

	const familyOrder = ['lila', 'verde', 'naranja', 'rojo'] as const;

	const video = $derived({
		'@type': 'VideoObject',
		'@id': `${origin}/${lang}/framework#video`,
		name: lang === 'es' ? 'BEM explicado en 46 segundos' : 'BEM explained in 46 seconds',
		description: t.answer,
		thumbnailUrl: `${origin}/media/bem-explicado-${lang}.jpg`,
		contentUrl: `${origin}/media/bem-explicado-${lang}.mp4`,
		uploadDate: '2026-12-22T00:00:00-05:00',
		duration: 'PT46S',
		inLanguage: lang,
		publisher: { '@id': ids.org(origin) }
	});

	const article = $derived({
		'@type': 'Article',
		'@id': `${origin}/${lang}/framework#article`,
		headline: t.title,
		description: t.answer,
		inLanguage: lang,
		dateModified: FRAMEWORK_REVIEWED_AT,
		author: { '@id': ids.person(origin) },
		publisher: { '@id': ids.org(origin) },
		about: { '@id': ids.framework(origin) },
		mainEntityOfPage: { '@id': `${origin}/${lang}/framework#webpage` }
	});
</script>

<SEO
	title={t.seoTitle}
	description={t.seoDesc}
	{lang}
	ogType="article"
	modified={FRAMEWORK_REVIEWED_AT}
	faq={[f.def, f.theory, f.limits, f.levels].map((x) => ({ question: x.q, answer: x.answer })).concat(t.faq.map((x) => ({ question: x.q, answer: x.a })))}
	schema={[article, video]}
	breadcrumbs={[
		{ name: 'BEM', path: `/${lang}` },
		{ name: 'Framework', path: `/${lang}/framework` }
	]}
/>

<article>
	<header class="page-hero">
		<div class="container">
			<p class="u-label u-label--ember">{t.eyebrow}</p>
			<h1 class="page-hero__title">{t.title}</h1>
			<p class="answer">{t.answer}</p>
			<p class="reviewed">
				{t.reviewed} · <time datetime={FRAMEWORK_REVIEWED_AT}>{FRAMEWORK_REVIEWED_AT}</time>
			</p>

			<div class="film"><Explainer {lang} /></div>

			<nav class="toc" aria-label={lang === 'es' ? 'En esta página' : 'On this page'}>
				<a href="#gamificacion">{f.def.q}</a>
				{#each t.sections as s}
					<a href={`#${s.id}`}>{s.q}</a>
				{/each}
				<a href="#drivers">{t.driversTitle}</a>
				<a href="#teorias">{f.theory.q}</a>
				<a href="#limites">{f.limits.q}</a>
				<a href="#niveles">{f.levels.q}</a>
				<a href="#faq">{t.faqTitle}</a>
			</nav>
		</div>
	</header>

	<section class="section--tight" id="gamificacion"><div class="container"><Definition {lang} /></div></section>

	{#each t.sections as s, i}
		<section class="section--tight" class:section--alt={i % 2 === 0} id={s.id}>
			<div class="container">
				<h2 class="q">{s.q}</h2>
				<p class="answer answer--plain">{s.answer}</p>
				{#if s.points}
					<dl class="points" class:points--five={s.points.length === 5}>
						{#each s.points as p, i2}
							<div class="point">
								{#if s.points.length === 3 && /^(Behavior|Experience|Meaning|Comport|Experien|Sentido)/i.test(p.term)}<div class="point__pic"><Idea id={'BEM'[i2]} {lang} /></div>{/if}
								<dt>{p.term}</dt>
								<dd>{p.text}</dd>
							</div>
						{/each}
					</dl>
				{/if}
				{#if s.id === 'paradigmas'}
					<h3 class="try">{lang === 'es' ? 'El mismo encargo, diseñado de dos maneras' : 'The same brief, designed two ways'}</h3>
					<div use:reveal><Contrasts {lang} /></div>
				{:else if s.id === 'gfr'}
					<div class="labrow">
						<div>
							<h3 class="try">{lang === 'es' ? 'Pruébalo: para en tres segundos' : 'Try it: stop at three seconds'}</h3>
							<p>{lang === 'es'
								? 'Vas a jugar tres rondas con la misma meta y un feedback distinto en cada una. Fíjate en cuál te ayuda a mejorar, y en qué momento sientes satisfacción de verdad.'
								: 'You are going to play three rounds with the same goal and different feedback in each one. Notice which one helps you improve, and when you feel real satisfaction.'}</p>
						</div>
						<div use:reveal><FeedbackLab {lang} /></div>
					</div>
				{:else if s.id === 'mcpft'}
					<Spectrum {lang} />
				{:else if s.id === 'principios'}
					<h3 class="try">{lang === 'es' ? 'Tres casos reales en los que algo salió mal' : 'Three real cases where something went wrong'}</h3>
					<div use:reveal><CaseFiles {lang} /></div>
				{/if}
			</div>
		</section>
	{/each}

	<!-- ═══════════════ DRIVERS ═══════════════ -->
	<section class="section" id="drivers">
		<div class="container">
			<h2 class="q">{t.driversTitle}</h2>
			<p class="answer answer--plain">{t.driversAnswer}</p>
			<div class="wheelbox"><DriverWheel {lang} link={false} /></div>

			{#each familyOrder as fam}
				{@const list = driverEntries.filter((d) => d.family === fam)}
				<div class="family family--{fam}">
					<h3 class="family__head">
						<span class="family-dot family-dot--{fam}" aria-hidden="true"></span>
						{families[fam][lang]}
						<span class="family__tension">{families[fam].tension[lang]}</span>
					</h3>
					<div class="drivers">
						{#each list as d}
							<article class="driver" id={`driver-${d.slug}`}>
								<h4 class="driver__name">{d.name[lang]}</h4>
								<p class="driver__text">{d.summary[lang]}</p>
								<p class="driver__text">{driverDetails[d.slug].design[lang]} {driverDetails[d.slug].breaks[lang]}</p>
								<p class="driver__arch">
									<span class="u-label">{t.archetypesLabel}</span>
									{d.archetypes[lang]}
								</p>
							</article>
						{/each}
					</div>
				</div>
			{/each}
			<p class="note">{t.familiesNote}</p>
		</div>
	</section>

	<!-- ═══════════════ FUNDAMENTOS ═══════════════ -->
	<section class="section section--alt" id="teorias"><div class="container"><Theories {lang} /></div></section>
	<section class="section" id="limites"><div class="container"><Limits {lang} /></div></section>
	<section class="section section--alt" id="niveles"><div class="container"><Levels {lang} /></div></section>

	<!-- ═══════════════ GUÍA ═══════════════ -->
	<section class="section on-deep">
		<div class="container guide">
			<div>
				<h2 class="q">{f.guide.title}</h2>
				<p>{f.guide.text}</p>
				<a class="btn btn--primary btn--lg" href={`/${lang}/framework/guide`}>{f.guide.btn}</a>
			</div>
			<ul>
				{#each guideOrder as s}<li><a href={`/${lang}/framework/guide/${s}`}>{guide[lang][s].nav}</a></li>{/each}
			</ul>
		</div>
	</section>

	<!-- ═══════════════ FAQ ═══════════════ -->
	<section class="section section--alt" id="faq">
		<div class="container">
			<h2 class="q">{t.faqTitle}</h2>
			<div class="faq">
				{#each t.faq as f}
					<details>
						<summary>{f.q}</summary>
						<p>{f.a}</p>
					</details>
				{/each}
			</div>
		</div>
	</section>

	<!-- ═══════════════ SEGUIR ═══════════════ -->
	<section class="section--tight">
		<div class="container more">
			<a class="more__card" href={`/${lang}/framework/glossary`}>
				<span class="u-label">01</span>
				<strong>{t.more.glossary}</strong>
				<span class="u-arrow">→</span>
			</a>
			<a class="more__card" href={`/${lang}/framework/compare`}>
				<span class="u-label">02</span>
				<strong>{t.more.compare}</strong>
				<span class="u-arrow">→</span>
			</a>
			<a class="more__card" href={`/${lang}/games`}>
				<span class="u-label">03</span>
				<strong>{t.more.games}</strong>
				<span class="u-arrow">→</span>
			</a>
			<a class="more__card" href={`/${lang}/academy/manifesto`}>
				<span class="u-label">04</span>
				<strong
					>{lang === 'es'
						? 'Ensayo: más allá de puntos e insignias'
						: 'Essay: beyond points and badges'}</strong
				>
				<span class="u-arrow">→</span>
			</a>
		</div>
	</section>
</article>

<style>
	.toc {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: var(--s-md);
	}
	.toc a {
		font-size: var(--t-sm);
		padding: 0.4rem 0.8rem;
		border: 1px solid var(--c-rule);
		border-radius: var(--r-pill);
		background: var(--c-surface);
		color: var(--c-ink-mid);
		transition: border-color var(--d-fast), color var(--d-fast);
	}
	.toc a:hover {
		border-color: var(--c-lila);
		color: var(--c-lila-ink);
	}

	.guide {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
		gap: var(--s-lg) clamp(1.5rem, 6vw, 5rem);
		align-items: center;
	}
	.guide p {
		max-width: 44ch;
		margin-bottom: var(--s-md);
		line-height: 1.6;
		color: var(--c-on-deep-mid);
	}
	.guide ul {
		list-style: none;
		margin: 0;
		padding: 0;
		columns: 2 12rem;
		column-gap: 2.5rem;
	}
	.guide li {
		break-inside: avoid;
		border-bottom: 1px solid rgb(255 255 255 / 0.18);
	}
	.guide li a {
		display: block;
		padding-block: 0.75rem;
		font-family: var(--f-display);
		font-weight: 600;
		color: #fff;
	}
	.guide li a:hover {
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	@media (max-width: 860px) {
		.guide {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	.film {
		max-width: 56rem;
		margin-top: var(--s-lg);
	}
	.try {
		font-size: var(--t-xl);
		margin: var(--s-xl) 0 var(--s-sm);
	}
	.labrow {
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr);
		gap: clamp(1.5rem, 4vw, 4rem);
		align-items: center;
		margin-top: var(--s-lg);
	}
	.wheelbox {
		margin-block: var(--s-xl);
	}
	@media (max-width: 860px) {
		.labrow {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.q {
		font-size: var(--t-2xl);
		max-width: 26ch;
		margin-bottom: var(--s-sm);
	}

	.points {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: var(--s-sm);
		margin-top: var(--s-md);
	}
	.points--five {
		grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
	}
	.point {
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-md);
		padding: var(--s-md);
	}
	.point dt {
		font-family: var(--f-display);
		font-weight: 700;
		color: var(--c-lila-ink);
		margin-bottom: var(--s-2xs);
	}
	.point dd {
		margin: 0;
		color: var(--c-ink-mid);
		line-height: 1.6;
		font-size: var(--t-sm);
	}

	/* ── Drivers por familia ── */
	.family {
		margin-top: var(--s-lg);
	}
	.family__head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
		font-size: var(--t-md);
		margin-bottom: var(--s-sm);
	}
	.family__tension {
		font-family: var(--f-prose);
		font-weight: 400;
		font-style: italic;
		color: var(--c-ink-soft);
	}
	.drivers {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
		gap: var(--s-sm);
	}
	.driver {
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-top: 4px solid var(--fam);
		border-radius: var(--r-md);
		padding: var(--s-md);
		scroll-margin-top: 6rem;
	}
	.family--lila {
		--fam: var(--c-lila);
		--fam-ink: var(--c-lila-ink);
	}
	.family--verde {
		--fam: var(--c-verde);
		--fam-ink: var(--c-verde-ink);
	}
	.family--naranja {
		--fam: var(--c-naranja);
		--fam-ink: var(--c-naranja-ink);
	}
	.family--rojo {
		--fam: var(--c-rojo);
		--fam-ink: var(--c-rojo-ink);
	}
	.driver__name {
		font-size: var(--t-md);
		color: var(--fam-ink);
	}
	.driver__text {
		margin-block: var(--s-2xs) var(--s-sm);
		color: var(--c-ink-mid);
		line-height: 1.6;
	}
	.driver__arch {
		font-size: var(--t-sm);
		color: var(--c-ink);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}
	.note {
		margin-top: var(--s-md);
		max-width: 60ch;
		font-family: var(--f-prose);
		font-style: italic;
		color: var(--c-ink-soft);
	}

	.more {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		gap: var(--s-sm);
	}
	.more__card {
		display: flex;
		flex-direction: column;
		gap: var(--s-2xs);
		padding: var(--s-md);
		border-radius: var(--r-md);
		background: var(--c-lila-tint);
		color: var(--c-ink);
		transition: transform var(--d-base) var(--e-out);
	}
	.more__card:hover {
		transform: translateY(-3px);
	}
	.more__card strong {
		font-family: var(--f-display);
		font-size: var(--t-md);
	}
	.more__card .u-arrow {
		color: var(--c-ember);
		margin-top: auto;
	}

	/* Con ilustración, cada tarjeta necesita más ancho para leerse. */
	.points:has(.point__pic) {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
	@media (max-width: 1010px) {
		.points:has(.point__pic) {
			grid-template-columns: minmax(0, 1fr);
		}
		.points:has(.point__pic) .point {
			max-width: 34rem;
		}
	}
	.point__pic {
		margin-bottom: 0.9rem;
	}
</style>
