<!-- Ficha de un framework frente a BEM. Contenido y fuentes en $lib/content/compare.ts. -->
<script lang="ts">
	import ModelGlyph from '$lib/components/experience/ModelGlyph.svelte';
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { page } from '$app/state';
	import { ids } from '$lib/seo/schema';
	import { reveal } from '$lib/components/experience/reveal';
	import BridgeWheel from '$lib/components/experience/BridgeWheel.svelte';
	import { compareOrder, compareEntries, bemRow, briefText, COMPARE_REVIEWED_AT } from '$lib/content/compare';
	import type { Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const e = $derived(data.entry);
	const n = $derived(e.name[lang]);
	const origin = $derived(page.url.origin);
	const hasDrivers = $derived(e.bridge.every((b) => b.drivers?.length));
	const others = $derived(compareOrder.filter((s) => s !== e.slug));

	const t = $derived(
		{
			es: {
				h1: `BEM y ${n}: diferencias y cómo combinarlos`,
				title: `BEM vs. ${n}: diferencias, evidencia y cómo combinarlos`,
				all: 'Comparar',
				reviewed: 'Investigado, con fuentes citadas',
				ask: 'La pregunta que responde',
				what: `¿Qué es ${n}?`,
				good: 'Lo que hace bien',
				limits: 'Sus límites',
				myth: 'Una crítica injusta',
				evidence: '¿Qué evidencia tiene?',
				bridge: `Cómo se traduce ${n} a BEM`,
				bridgeSub: hasDrivers ? 'Toca un concepto para ver qué drivers enciende. La correspondencia es una lectura nuestra, y el autor no la propone.' : 'La correspondencia es una lectura nuestra, y el autor no la propone.',
				their: 'En ' + e.short,
				ours: 'En BEM',
				when: '¿Cuál uso?',
				use: `Usa ${e.short} si…`,
				useBem: 'Usa BEM si…',
				both: 'Cómo usarlos juntos',
				brief: 'El mismo encargo, dos lentes',
				briefNote: 'Es un encargo inventado para poder comparar.',
				sources: 'Fuentes',
				others: 'Otras comparaciones'
			},
			en: {
				h1: `BEM and ${n}: differences and how to combine them`,
				title: `BEM vs. ${n}: differences, evidence and how to combine them`,
				all: 'Compare',
				reviewed: 'Researched, with sources cited',
				ask: 'The question it answers',
				what: `What is ${n}?`,
				good: 'What it does well',
				limits: 'Its limits',
				myth: 'An unfair criticism',
				evidence: 'What evidence does it have?',
				bridge: `How ${n} translates into BEM`,
				bridgeSub: hasDrivers ? 'Touch a concept to see which drivers light up. The mapping is our own reading, and the author doesn’t propose it.' : 'The mapping is our own reading, and the author doesn’t propose it.',
				their: 'In ' + e.short,
				ours: 'In BEM',
				when: 'Which one should I use?',
				use: `Use ${e.short} if…`,
				useBem: 'Use BEM if…',
				both: 'How to use them together',
				brief: 'One brief, two lenses',
				briefNote: 'It is a made-up brief, so that we can compare.',
				sources: 'Sources',
				others: 'Other comparisons'
			}
		}[lang]
	);
	const desc = $derived(
		lang === 'es'
			? `Qué es ${n}, qué hace bien, qué evidencia lo respalda, sus límites y cómo usarlo junto a BEM. Con fuentes.`
			: `What ${n} is, what it does well, the evidence behind it, its limits and how to use it with BEM. With sources.`
	);
	const url = $derived(`${origin}/${lang}/framework/compare/${e.slug}`);
	const schema = $derived([
		{
			'@type': 'Article',
			'@id': `${url}#article`,
			headline: t.h1,
			description: desc,
			inLanguage: lang,
			dateModified: COMPARE_REVIEWED_AT,
			author: { '@id': ids.person(origin) },
			publisher: { '@id': ids.org(origin) },
			about: [{ '@id': ids.framework(origin) }, { '@type': 'Thing', name: n }],
			citation: e.sources.map((s) => ({ '@type': 'CreativeWork', name: s.label, url: s.url }))
		}
	]);
</script>

<SEO
	title={t.title}
	description={desc}
	{lang}
	ogType="article"
	modified={COMPARE_REVIEWED_AT}
	{schema}
	breadcrumbs={[
		{ name: 'BEM', path: `/${lang}` },
		{ name: 'Framework', path: `/${lang}/framework` },
		{ name: t.all, path: `/${lang}/framework/compare` },
		{ name: e.short, path: `/${lang}/framework/compare/${e.slug}` }
	]}
/>

<article>
	<header class="page-hero">
		<div class="container">
			<nav class="crumbs" aria-label="Breadcrumb">
				<a href={`/${lang}/framework`}>Framework</a><span aria-hidden="true">/</span><a href={`/${lang}/framework/compare`}>{t.all}</a><span aria-hidden="true">/</span><span>{e.short}</span>
			</nav>
			<h1 class="page-hero__title">{t.h1}</h1>
			<p class="reviewed">{t.reviewed} · <time datetime={COMPARE_REVIEWED_AT}>{COMPARE_REVIEWED_AT}</time></p>
			<div class="versus">
				<div>
					<span class="glyph"><ModelGlyph slug={e.slug} size={84} /></span>
					<h2>{e.short}</h2>
					<p class="ask">{e.question[lang]}</p>
					<p>{e.kind[lang]}. {e.author}, {e.year}.</p>
				</div>
				<div class="versus__bem">
					<span class="glyph"><ModelGlyph slug="bem" size={84} /></span>
					<h2>BEM</h2>
					<p class="ask">{bemRow.question[lang]}</p>
					<p>{bemRow.kind[lang]}. Javier Velásquez.</p>
				</div>
			</div>
		</div>
	</header>

	<section class="section--tight">
		<div class="container">
			<h2 class="q">{t.what}</h2>
			<p class="answer">{e.core[lang]}</p>
			<div class="pair" use:reveal>
				<div>
					<h3>{t.good}</h3>
					<ul>{#each e.strengths as s}<li>{s[lang]}</li>{/each}</ul>
				</div>
				<div>
					<h3>{t.limits}</h3>
					<ul>{#each e.limits as s}<li>{s[lang]}</li>{/each}</ul>
				</div>
			</div>
		</div>
	</section>

	<section class="section section--alt" id="traduccion">
		<div class="container">
			<h2 class="q">{t.bridge}</h2>
			<p class="sub">{t.bridgeSub}</p>
			{#if hasDrivers}
				<BridgeWheel {lang} entry={e} />
			{:else}
				<ol class="steps">
					{#each e.bridge as b, i}
						<li use:reveal={i * 60}>
							<p><small>{t.their}</small><strong>{b.theirs[lang]}</strong></p>
							<span aria-hidden="true">→</span>
							<p><small>{t.ours}</small>{b.bem[lang]}</p>
						</li>
					{/each}
				</ol>
			{/if}
		</div>
	</section>

	<section class="section">
		<div class="container proof">
			<div>
				<h2 class="q">{t.evidence}</h2>
				<p class="body">{e.evidence[lang]}</p>
			</div>
			<div class="myth">
				<h2>{t.myth}</h2>
				<p class="claim">{e.myth.claim[lang]}</p>
				<p>{e.myth.fact[lang]}</p>
			</div>
		</div>
	</section>

	<section class="section on-deep">
		<div class="container">
			<h2 class="q">{t.when}</h2>
			<div class="pair pair--deep">
				<div><h3>{t.use}</h3><ul>{#each e.useWhen as s}<li>{s[lang]}</li>{/each}</ul></div>
				<div><h3>{t.useBem}</h3><ul>{#each e.bemWhen as s}<li>{s[lang]}</li>{/each}</ul></div>
			</div>
			<h3 class="both">{t.both}</h3>
			<ol class="flow">{#each e.together as s}<li>{s[lang]}</li>{/each}</ol>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<h2 class="q">{t.brief}</h2>
			<p class="answer answer--plain">{briefText[lang]}</p>
			<div class="pair" use:reveal>
				<div><h3>{e.short}</h3><p class="body">{e.brief[lang]}</p></div>
				<div><h3 class="lila">BEM</h3><p class="body">{bemRow.brief[lang]}</p></div>
			</div>
			<p class="reviewed">{t.briefNote}</p>
		</div>
	</section>

	<footer class="section--tight section--alt">
		<div class="container pair pair--foot">
			<div>
				<h2>{t.sources}</h2>
				<ul>{#each e.sources as s}<li><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>{/each}</ul>
			</div>
			<nav aria-label={t.others}>
				<h2>{t.others}</h2>
				<ul>{#each others as s}<li><a href={`/${lang}/framework/compare/${s}`}>{compareEntries[s].name[lang]}</a></li>{/each}</ul>
			</nav>
		</div>
	</footer>
</article>

<style>
	.q {
		font-size: var(--t-2xl);
		max-width: 24ch;
		margin-bottom: var(--s-sm);
	}
	.sub {
		color: var(--c-ink-mid);
		max-width: 60ch;
		margin-bottom: var(--s-lg);
	}
	.versus {
		margin-top: var(--s-lg);
		display: grid;
		grid-template-columns: 1fr 1fr;
		border-radius: var(--r-md);
		overflow: hidden;
		box-shadow: var(--shadow-lg);
	}
	.versus > div {
		padding: clamp(1.5rem, 4vw, 3rem);
		background: var(--c-surface);
	}
	.versus > .versus__bem {
		background: var(--c-lila);
		color: #fff;
	}
	.versus h2 {
		font-size: var(--t-2xl);
		color: inherit;
	}
	.versus p {
		color: var(--c-ink-mid);
		font-size: var(--t-sm);
	}
	.versus .ask {
		font-family: var(--f-prose);
		font-size: var(--t-xl);
		line-height: 1.35;
		color: var(--c-ink);
		margin-block: 0.6rem 1rem;
	}
	.versus__bem p,
	.versus__bem .ask {
		color: #fff;
	}
	.pair {
		margin-top: var(--s-lg);
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(1.5rem, 5vw, 5rem);
	}
	.pair h3 {
		font-size: var(--t-lg);
		margin-bottom: 0.75rem;
	}
	.lila {
		color: var(--c-lila);
	}
	.pair ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.pair li {
		padding-block: 0.8rem;
		border-top: 1px solid var(--c-rule);
		line-height: 1.6;
		color: var(--c-ink-mid);
	}
	.body {
		font-size: var(--t-md);
		line-height: 1.65;
		color: var(--c-ink-mid);
	}
	.steps {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.steps li {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 2rem minmax(0, 1.3fr);
		gap: 1.25rem;
		align-items: center;
		padding-block: 1.1rem;
		border-top: 1px solid var(--c-rule);
	}
	.steps p {
		line-height: 1.5;
	}
	.steps small {
		display: block;
		font-size: var(--t-xs);
		color: var(--c-ink-soft);
	}
	.steps strong {
		font-family: var(--f-display);
		font-size: var(--t-md);
	}
	.steps span {
		color: var(--c-lila);
		font-size: var(--t-lg);
	}
	.proof {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(1.5rem, 5vw, 5rem);
		align-items: start;
	}
	.myth {
		padding: clamp(1.5rem, 3vw, 2.25rem);
		border-radius: var(--r-md);
		background: var(--c-paper-alt);
	}
	.myth h2 {
		font-size: var(--t-lg);
	}
	.myth .claim {
		font-family: var(--f-prose);
		font-style: italic;
		font-size: var(--t-xl);
		line-height: 1.35;
		margin-block: 0.75rem;
		text-decoration: line-through;
		text-decoration-thickness: 1px;
		text-decoration-color: var(--c-ink-soft);
	}
	.myth p {
		line-height: 1.6;
	}
	.both {
		margin-top: var(--s-xl);
		font-size: var(--t-lg);
	}
	.flow {
		margin: var(--s-sm) 0 0;
		padding: 0;
		list-style: none;
		counter-reset: f;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--s-md);
	}
	.flow li {
		counter-increment: f;
		line-height: 1.55;
	}
	.flow li::before {
		content: counter(f);
		display: block;
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-2xl);
		opacity: 0.6;
	}
	.pair--foot {
		margin-top: 0;
	}
	.pair--foot h2 {
		font-size: var(--t-md);
		margin-bottom: 0.5rem;
	}
	.pair--foot li {
		border: 0;
		padding-block: 0.25rem;
	}
	.pair--foot a {
		text-decoration: underline;
		text-underline-offset: 0.2em;
		text-decoration-color: var(--c-rule);
	}
	@media (max-width: 820px) {
		.versus,
		.pair,
		.proof,
		.flow {
			grid-template-columns: minmax(0, 1fr);
		}
		.steps li {
			grid-template-columns: minmax(0, 1fr);
			gap: 0.4rem;
		}
		.steps span {
			display: none;
		}
	}

	.glyph {
		display: block;
		height: 84px;
		margin-bottom: 0.9rem;
		color: var(--c-ember);
	}
	.versus__bem .glyph {
		color: #fff;
	}
</style>
