<!--
	/framework/compare — BEM frente a siete modelos. Primero la decisión
	(«¿qué necesitas resolver?»), luego la tabla y el mismo encargo visto con
	cada lente. Contenido y fuentes en $lib/content/compare.ts.
-->
<script lang="ts">
	import ModelGlyph from '$lib/components/experience/ModelGlyph.svelte';
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { page } from '$app/state';
	import { ids } from '$lib/seo/schema';
	import { reveal } from '$lib/components/experience/reveal';
	import { compareOrder, compareEntries, needs, bemRow, briefText, compareFaq, COMPARE_REVIEWED_AT, type CompareSlug } from '$lib/content/compare';
	import type { Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const origin = $derived(page.url.origin);

	let need = $state(0);
	let lens = $state<CompareSlug | 'bem'>('octalysis');
	const chosen = $derived(needs[need]);
	const pick = $derived(chosen.pick === 'bem' ? null : compareEntries[chosen.pick]);

	const t = $derived(
		{
			es: {
				title: 'BEM frente a Octalysis, Hexad, 6D, MDA, SDT, Hook y ADDIE | Comparativa',
				desc: 'Comparamos siete modelos de gamificación, motivación y diseño: para qué sirve cada uno, qué evidencia tiene, qué deja abierto y cómo usarlo junto con BEM.',
				eyebrow: 'Comparar',
				h1: '¿Qué framework de gamificación necesitas?',
				answer: 'Cada uno sirve para algo distinto. Octalysis revisa motivaciones, Hexad describe audiencias, 6D ordena un proyecto, MDA analiza juegos, la SDT explica la motivación, Hook forma hábitos y ADDIE organiza cursos. BEM entra cuando hay que diseñar las metas y el feedback para que la gente siga ahí cuando se acaben los premios.',
				reviewed: 'Investigado, con fuentes citadas',
				needQ: '¿Qué necesitas resolver?',
				start: 'Empieza con',
				withBem: 'Y después, con BEM',
				full: 'Ver la comparación completa',
				bemGo: 'Ver el framework BEM',
				tableQ: '¿Qué responde cada modelo, y qué deja abierto?',
				cols: ['Modelo', 'Qué es', 'La pregunta que responde', 'Evidencia', 'Lo que deja abierto'],
				lensQ: 'Un mismo encargo, ocho lentes',
				lensNote: 'Es un encargo inventado para poder comparar.',
				faqQ: 'Lo que suelen preguntarnos',
				bias: 'Somos el equipo de BEM, así que tenemos un favorito. Para compensarlo citamos las fuentes en cada ficha, corregimos la crítica injusta que más se le hace al otro modelo y te avisamos cuando algo es lectura nuestra.'
			},
			en: {
				title: 'BEM vs. Octalysis, Hexad, 6D, MDA, SDT, Hook and ADDIE | Comparison',
				desc: 'We compare seven gamification, motivation and design models: what each one is for, its evidence, what it leaves open and how to use it together with BEM.',
				eyebrow: 'Compare',
				h1: 'Which gamification framework do you need?',
				answer: 'Each one is good for something different. Octalysis reviews motivations, Hexad describes audiences, 6D puts a project in order, MDA analyses games, SDT explains motivation, Hook builds habits and ADDIE organises courses. BEM comes in when you need to design the goals and the feedback so that people are still there once the prizes run out.',
				reviewed: 'Researched, with sources cited',
				needQ: 'What do you need to solve?',
				start: 'Start with',
				withBem: 'And then, with BEM',
				full: 'See the full comparison',
				bemGo: 'See the BEM framework',
				tableQ: 'What does each model answer, and what does it leave open?',
				cols: ['Model', 'What it is', 'The question it answers', 'Evidence', 'What it leaves open'],
				lensQ: 'One brief, eight lenses',
				lensNote: 'It is a made-up brief, so that we can compare.',
				faqQ: 'What people usually ask us',
				bias: 'We are the BEM team, so we have a favourite. To make up for it we cite the sources in every entry, correct the most common unfair criticism of the other model and tell you when something is our own reading.'
			}
		}[lang]
	);

	const schema = $derived([
		{
			'@type': 'Article',
			'@id': `${origin}/${lang}/framework/compare#article`,
			headline: t.h1,
			description: t.answer,
			inLanguage: lang,
			dateModified: COMPARE_REVIEWED_AT,
			author: { '@id': ids.person(origin) },
			publisher: { '@id': ids.org(origin) },
			about: { '@id': ids.framework(origin) }
		}
	]);
</script>

<SEO
	title={t.title}
	description={t.desc}
	{lang}
	ogType="article"
	modified={COMPARE_REVIEWED_AT}
	faq={compareFaq.map((f) => ({ question: f.q[lang], answer: f.a[lang] }))}
	{schema}
	breadcrumbs={[
		{ name: 'BEM', path: `/${lang}` },
		{ name: 'Framework', path: `/${lang}/framework` },
		{ name: t.eyebrow, path: `/${lang}/framework/compare` }
	]}
/>

<article>
	<header class="page-hero">
		<div class="container">
			<nav class="crumbs" aria-label="Breadcrumb"><a href={`/${lang}/framework`}>Framework</a><span aria-hidden="true">/</span><span>{t.eyebrow}</span></nav>
			<h1 class="page-hero__title">{t.h1}</h1>
			<p class="answer">{t.answer}</p>
			<p class="reviewed">{t.reviewed} · <time datetime={COMPARE_REVIEWED_AT}>{COMPARE_REVIEWED_AT}</time></p>
		</div>
	</header>

	<section class="section on-deep" id="elige">
		<div class="container">
			<h2>{t.needQ}</h2>
			<div class="chooser light">
				<div class="needs" role="group" aria-label={t.needQ}>
					{#each needs as n, i}
						<button type="button" class:is-on={i === need} aria-pressed={i === need} onclick={() => (need = i)}>{n.need[lang]}</button>
					{/each}
				</div>
				<div class="result" aria-live="polite">
					{#key need}
						<div class="result__in">
							<p>{t.start}</p>
							<h3>{pick ? pick.name[lang] : 'BEM'}</h3>
							<p class="why">{chosen.why[lang]}</p>
							{#if pick}
								<h4>{t.withBem}</h4>
								<ol>
									{#each pick.together as s}<li>{s[lang]}</li>{/each}
								</ol>
								<a class="u-arrow" href={`/${lang}/framework/compare/${pick.slug}`}>{t.full}</a>
							{:else}
								<p>{bemRow.brief[lang]}</p>
								<a class="u-arrow" href={`/${lang}/framework`}>{t.bemGo}</a>
							{/if}
						</div>
					{/key}
				</div>
			</div>
		</div>
	</section>

	<section class="section" id="tabla">
		<div class="container">
			<h2 class="q">{t.tableQ}</h2>
			<div class="tablewrap" use:reveal>
				<table>
					<thead><tr>{#each t.cols as c}<th scope="col">{c}</th>{/each}</tr></thead>
					<tbody>
						{#each compareOrder as slug}
							{@const e = compareEntries[slug]}
							<tr>
								<th scope="row"><span class="glyph"><ModelGlyph {slug} size={44} /></span><a href={`/${lang}/framework/compare/${slug}`}>{e.name[lang]}</a><small>{e.author}, {e.year}</small></th>
								<td data-l={t.cols[1]}>{e.kind[lang]}</td>
								<td data-l={t.cols[2]} class="ask">{e.question[lang]}</td>
								<td data-l={t.cols[3]}>{e.evidenceShort[lang]}</td>
								<td data-l={t.cols[4]}>{e.missing[lang]}</td>
							</tr>
						{/each}
						<tr class="bem">
							<th scope="row"><span class="glyph"><ModelGlyph slug="bem" size={44} /></span><a href={`/${lang}/framework`}>BEM</a><small>Javier Velásquez</small></th>
							<td data-l={t.cols[1]}>{bemRow.kind[lang]}</td>
							<td data-l={t.cols[2]} class="ask">{bemRow.question[lang]}</td>
							<td data-l={t.cols[3]}>{bemRow.evidenceShort[lang]}</td>
							<td data-l={t.cols[4]}>{bemRow.missing[lang]}</td>
						</tr>
					</tbody>
				</table>
			</div>
			<p class="bias">{t.bias}</p>
		</div>
	</section>

	<section class="section section--alt" id="lentes">
		<div class="container lens">
			<div>
				<h2 class="q">{t.lensQ}</h2>
				<p class="answer answer--plain">{briefText[lang]}</p>
				<p class="reviewed">{t.lensNote}</p>
			</div>
			<ul>
				{#each [...compareOrder, 'bem' as const] as s}
					<li class:is-on={lens === s} class:bem={s === 'bem'}>
						<button type="button" aria-expanded={lens === s} onclick={() => (lens = s)}>{s === 'bem' ? 'BEM' : compareEntries[s].short}</button>
						<div class="fold"><p>{(s === 'bem' ? bemRow.brief : compareEntries[s].brief)[lang]}</p></div>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="section" id="faq">
		<div class="container">
			<h2 class="q">{t.faqQ}</h2>
			<div class="faq">
				{#each compareFaq as f}
					<details><summary>{f.q[lang]}</summary><p>{f.a[lang]}</p></details>
				{/each}
			</div>
		</div>
	</section>
</article>

<style>
	.q {
		font-size: var(--t-2xl);
		max-width: 24ch;
		margin-bottom: var(--s-md);
	}
	.chooser {
		margin-top: var(--s-lg);
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		border-radius: var(--r-md);
		overflow: hidden;
		background: #fff;
		color: #2a2540;
	}
	.needs {
		display: grid;
		padding: 0.75rem;
		background: #efedf7;
	}
	.needs button {
		text-align: left;
		padding: 0.8rem 1rem;
		border: 0;
		border-radius: var(--r-sm);
		background: transparent;
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-base);
		line-height: 1.35;
		color: #4f4968;
		cursor: pointer;
	}
	.needs button:hover {
		color: #2a2540;
	}
	.needs button.is-on {
		background: #5e4e9d;
		color: #fff;
	}
	.result {
		padding: clamp(1.5rem, 4vw, 3rem);
		display: flex;
		align-items: center;
	}
	.result__in {
		animation: in 380ms var(--e-out);
	}
	@keyframes in {
		from {
			opacity: 0;
			transform: translateX(16px);
		}
	}
	.result p,
	.result li {
		line-height: 1.6;
		color: #4f4968;
	}
	.result h3 {
		font-size: var(--t-2xl);
		color: #2a2540;
	}
	.result .why {
		font-size: var(--t-md);
		margin-block: 0.5rem var(--s-md);
	}
	.result h4 {
		font-size: var(--t-base);
		color: #2a2540;
	}
	.result ol {
		list-style: decimal;
		margin: 0.5rem 0 var(--s-md);
		padding-left: 1.2rem;
		display: grid;
		gap: 0.35rem;
	}
	.result a {
		font-weight: 600;
		color: #5e4e9d;
	}
	table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--t-sm);
		line-height: 1.5;
	}
	thead th {
		text-align: left;
		padding: 0 1rem 0.75rem 0;
		font-family: var(--f-display);
		font-weight: 600;
		color: var(--c-ink-soft);
	}
	tbody tr {
		border-top: 1px solid var(--c-rule);
	}
	tbody th,
	td {
		text-align: left;
		vertical-align: top;
		padding: 1.1rem 1.25rem 1.1rem 0;
		color: var(--c-ink-mid);
	}
	tbody th {
		width: 19%;
	}
	tbody th a {
		font-family: var(--f-display);
		font-size: var(--t-md);
		font-weight: 700;
		line-height: 1.25;
		color: var(--c-ink);
	}
	tbody th a:hover {
		color: var(--c-lila);
	}
	small {
		display: block;
		margin-top: 0.25rem;
		font-weight: 400;
		color: var(--c-ink-soft);
	}
	.ask {
		width: 24%;
		font-family: var(--f-prose);
		font-size: var(--t-md);
		color: var(--c-ink);
	}
	tr.bem {
		background: var(--c-lila);
	}
	tr.bem th,
	tr.bem td,
	tr.bem a,
	tr.bem small {
		color: #fff;
	}
	tr.bem th {
		padding-left: 1.25rem;
	}
	.bias {
		margin-top: var(--s-md);
		max-width: 70ch;
		font-size: var(--t-sm);
		line-height: 1.6;
		color: var(--c-ink-mid);
	}
	.lens {
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
		gap: clamp(1.5rem, 5vw, 5rem);
	}
	.lens ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.lens li {
		border-bottom: 1px solid var(--c-rule);
	}
	.lens li button {
		width: 100%;
		text-align: left;
		padding: 0.75rem 0;
		border: 0;
		background: none;
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-lg);
		color: var(--c-ink-soft);
		cursor: pointer;
		transition: color var(--d-fast);
	}
	.lens li.is-on button,
	.lens li button:hover {
		color: var(--c-ink);
	}
	.lens li.bem button {
		color: var(--c-lila);
	}
	.fold {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows var(--d-slow) var(--e-out);
	}
	.is-on .fold {
		grid-template-rows: 1fr;
	}
	.fold p {
		overflow: hidden;
		font-size: var(--t-md);
		line-height: 1.6;
		color: var(--c-ink-mid);
		max-width: 56ch;
	}
	.fold p::after {
		content: '';
		display: block;
		height: 1rem;
	}
	@media (max-width: 860px) {
		.chooser,
		.lens {
			grid-template-columns: minmax(0, 1fr);
		}
		thead {
			position: absolute;
			clip-path: inset(50%);
		}
		table,
		tbody,
		tr,
		tbody th,
		td {
			display: block;
			width: auto;
		}
		tbody tr {
			padding-block: 1.25rem;
		}
		tbody th,
		td,
		.ask {
			width: auto;
			padding: 0 0 0.6rem;
		}
		td::before {
			content: attr(data-l);
			display: block;
			font-family: var(--f-display);
			font-weight: 600;
			font-size: var(--t-xs);
			opacity: 0.75;
		}
		tr.bem {
			padding: 1.25rem;
			border-radius: var(--r-md);
		}
		tr.bem th {
			padding-left: 0;
		}
	}

	.glyph {
		display: block;
		height: 44px;
		margin-bottom: 0.4rem;
		color: var(--c-ember);
	}
</style>
