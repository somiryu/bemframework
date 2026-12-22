<!-- Un tema de la guía. Contenido en $lib/content/guide; ejercicios en $lib/components/guide. -->
<script lang="ts">
	import '../../../../../styles/lab.css';
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import GuideGlyph from '$lib/components/guide/GuideGlyph.svelte';
	import { labs } from '$lib/components/guide';
	import { reveal } from '$lib/components/experience/reveal';
	import { journey } from '$lib/journey.svelte';
	import { page } from '$app/state';
	import { ids } from '$lib/seo/schema';
	import { guide, guideMeta, guideOrder, GUIDE_REVIEWED_AT } from '$lib/content/guide';
	import { blogData } from '$lib/content/blogData';
	import { glossary } from '$lib/content/brain/glossary.generated';
	import type { Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const slug = $derived(data.slug);
	const c = $derived(guide[lang][slug]);
	const m = $derived(guideMeta[slug]);
	const Lab = $derived(labs[slug]);
	const origin = $derived(page.url.origin);
	const base = $derived(`/${lang}/framework/guide`);
	const n = $derived(guideOrder.indexOf(slug));
	const posts = $derived(m.posts.flatMap((s) => blogData[lang].find((p) => p.slug === s) ?? []));
	const terms = $derived(m.terms.flatMap((id) => glossary.find((g) => g.id === id) ?? []));
	const follow = $derived(guideOrder[n + 1]);

	const t = $derived(
		{
			es: { guide: 'Guía de diseño', of: `Tema ${n + 1} de ${guideOrder.length}`, reviewed: 'Revisado contra el BEM Brain', check: 'Revisa tu diseño', checkLede: 'Si respondes que no a alguna, ahí hay algo que probar.', faq: 'Preguntas frecuentes', read: 'Lecturas académicas', blog: 'En el blog', terms: 'En el glosario', next: 'Sigue por aquí', help: '¿Quieres revisarlo con alguien?', cta: 'Contar mi proyecto', all: 'Ver los once temas' },
			en: { guide: 'Design guide', of: `Topic ${n + 1} of ${guideOrder.length}`, reviewed: 'Reviewed against the BEM Brain', check: 'Review your design', checkLede: 'If you answer no to any of these, there is something to test.', faq: 'Frequently asked questions', read: 'Academic reading', blog: 'On the blog', terms: 'In the glossary', next: 'Where to go next', help: 'Want to review it with someone?', cta: 'Tell me about my project', all: 'See the eleven topics' }
		}[lang]
	);
	const schema = $derived([
		{
			'@type': 'Article',
			'@id': `${origin}${base}/${slug}#article`,
			headline: c.title,
			description: c.answer,
			inLanguage: lang,
			dateModified: GUIDE_REVIEWED_AT,
			author: { '@id': ids.person(origin) },
			publisher: { '@id': ids.org(origin) },
			about: { '@id': ids.framework(origin) },
			isPartOf: { '@id': `${origin}${base}#article` },
			citation: m.reading.map((r) => ({ '@type': 'CreativeWork', name: r.label, url: r.url }))
		}
	]);
	let checked = $state<Record<string, boolean>>({});
	const count = $derived(c.check.filter((_, i) => checked[`${slug}${i}`]).length);
</script>

<SEO
	title={`${c.title} | BEM`}
	description={c.desc}
	{lang}
	ogType="article"
	modified={GUIDE_REVIEWED_AT}
	faq={[...c.sections.map((s) => ({ question: s.q, answer: s.body })), ...c.faq.map((f) => ({ question: f.q, answer: f.a }))]}
	{schema}
	breadcrumbs={[
		{ name: 'BEM', path: `/${lang}` },
		{ name: 'Framework', path: `/${lang}/framework` },
		{ name: t.guide, path: base },
		{ name: c.nav, path: `${base}/${slug}` }
	]}
/>

<article>
	<header class="page-hero">
		<div class="container hero">
			<div>
				<nav class="crumbs" aria-label="Breadcrumb">
					<a href={`/${lang}/framework`}>Framework</a><span aria-hidden="true">/</span><a href={base}>{t.guide}</a><span aria-hidden="true">/</span><span>{c.nav}</span>
				</nav>
				<h1 class="page-hero__title">{c.title}</h1>
				<p class="answer">{c.answer}</p>
				<p class="reviewed">{t.of} · {t.reviewed} · <time datetime={GUIDE_REVIEWED_AT}>{GUIDE_REVIEWED_AT}</time></p>
			</div>
			<div class="pic"><GuideGlyph {slug} /></div>
		</div>
	</header>

	<section class="section section--alt">
		<div class="container">
			<h2 class="q">{c.lab.title}</h2>
			<p class="intro">{c.lab.intro}</p>
			{#key slug + lang}<Lab {lang} ondone={() => journey.moved(m.driver, slug)} />{/key}
		</div>
	</section>

	<div class="container body">
		{#each c.sections as s}
			<section use:reveal>
				<h2 class="q">{s.q}</h2>
				<div>
					<p class="lead">{s.body}</p>
					{#if s.table}
						<div class="tbl">
							<table>
								<thead><tr>{#each s.table.head as h, i}{#if h || i}<th scope="col">{h}</th>{:else}<td></td>{/if}{/each}</tr></thead>
								<tbody>
									{#each s.table.rows as r}<tr>{#each r as cell, i}{#if i === 0}<th scope="row">{cell}</th>{:else}<td data-h={s.table.head[i]}>{cell}</td>{/if}{/each}</tr>{/each}
								</tbody>
							</table>
						</div>
					{/if}
					{#if s.points}
						<dl>{#each s.points as p}<div><dt>{p.term}</dt><dd>{p.text}</dd></div>{/each}</dl>
					{/if}
				</div>
			</section>
		{/each}
	</div>

	<section class="section on-deep">
		<div class="container check">
			<div>
				<h2 class="q">{t.check}</h2>
				<p class="lede">{t.checkLede}</p>
				<p class="count u-nums" aria-live="polite">{count}/{c.check.length}</p>
			</div>
			<ul>
				{#each c.check as q, i}
					<li><label><input type="checkbox" bind:checked={checked[`${slug}${i}`]} /><span>{q}</span></label></li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<h2 class="q">{t.faq}</h2>
			<div class="faq">
				{#each c.faq as f}<details><summary>{f.q}</summary><p>{f.a}</p></details>{/each}
			</div>
		</div>
	</section>

	<section class="section--tight section--alt">
		<div class="container refs">
			{#if m.reading.length}
				<div><h2>{t.read}</h2><ul>{#each m.reading as r}<li><a href={r.url} target="_blank" rel="noopener noreferrer">{r.label}</a></li>{/each}</ul></div>
			{/if}
			{#if posts.length}
				<div><h2>{t.blog}</h2><ul>{#each posts as p}<li><a href={`/${lang}/blog/${p.slug}`}>{p.title}</a></li>{/each}</ul></div>
			{/if}
			{#if terms.length}
				<div><h2>{t.terms}</h2><ul>{#each terms as g}<li><a href={`/${lang}/framework/glossary#${g.id}`}>{lang === 'es' && g.alt ? g.alt : g.term}</a></li>{/each}</ul></div>
			{/if}
		</div>
	</section>

	<section class="section">
		<div class="container">
			<h2 class="q">{t.next}</h2>
			<ul class="next">
				{#each [...new Set([...(follow ? [follow] : []), ...m.next])].slice(0, 3) as s}
					<li><a href={`${base}/${s}`}><GuideGlyph slug={s} /><strong>{guide[lang][s].title}</strong></a></li>
				{/each}
			</ul>
			<p class="end"><a class="btn btn--primary" href={`/${lang}/contact`}>{t.cta}</a><a class="btn btn--secondary" href={base}>{t.all}</a></p>
		</div>
	</section>
</article>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
		gap: clamp(1.5rem, 5vw, 4.5rem);
		align-items: center;
	}
	.q {
		font-size: var(--t-2xl);
		max-width: 24ch;
	}
	.intro {
		margin: 0.7rem 0 var(--s-md);
		max-width: 60ch;
		font-size: var(--t-md);
		line-height: 1.6;
		color: var(--c-ink-mid);
	}
	.body {
		padding-block: clamp(1rem, 3vw, 2rem);
	}
	.body section {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.9fr);
		gap: 1rem clamp(1.5rem, 5vw, 4.5rem);
		padding-block: clamp(2rem, 5vw, 3.6rem);
		border-top: 1px solid var(--c-rule);
	}
	.body section:first-child {
		border-top: 0;
	}
	.body .q {
		font-size: var(--t-xl);
		line-height: 1.25;
	}
	.lead {
		font-family: var(--f-prose);
		font-size: var(--t-lg);
		line-height: 1.6;
		max-width: 62ch;
	}
	dl {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 14.5rem), 1fr));
		gap: 1.3rem 2rem;
		margin: var(--s-md) 0 0;
	}
	dt {
		font-family: var(--f-display);
		font-weight: 700;
	}
	dd {
		margin: 0.2rem 0 0;
		font-size: var(--t-base);
		line-height: 1.55;
		color: var(--c-ink-mid);
	}
	.tbl {
		margin-top: var(--s-md);
	}
	table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--t-sm);
		line-height: 1.45;
	}
	th,
	td {
		padding: 0.8rem 1rem 0.8rem 0;
		text-align: left;
		vertical-align: top;
		border-bottom: 1px solid var(--c-rule);
	}
	thead th {
		font-family: var(--f-display);
		font-weight: 700;
		border-bottom: 2px solid var(--c-ember);
	}
	thead td {
		border-bottom: 2px solid var(--c-ember);
	}
	tbody th {
		font-weight: 600;
	}
	tbody td {
		color: var(--c-ink-mid);
	}
	.check {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.9fr);
		gap: 1.5rem clamp(1.5rem, 5vw, 4.5rem);
	}
	.lede {
		margin-top: 0.6rem;
		color: var(--c-on-deep-mid);
	}
	.count {
		margin-top: var(--s-sm);
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-3xl);
		line-height: 1;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.check label {
		display: flex;
		align-items: center;
		gap: 1rem;
		min-height: 3.4rem;
		padding-block: 0.6rem;
		border-bottom: 1px solid rgb(255 255 255 / 0.18);
		font-size: var(--t-md);
		line-height: 1.4;
		cursor: pointer;
	}
	.check input {
		flex: none;
		width: 1.5rem;
		height: 1.5rem;
		accent-color: #a99ccf;
	}
	.faq {
		margin-top: var(--s-md);
	}
	.refs {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
		gap: 1.5rem clamp(1.5rem, 4vw, 3.5rem);
	}
	.refs h2 {
		font-size: var(--t-md);
		margin-bottom: 0.4rem;
	}
	.refs li {
		padding-block: 0.3rem;
		font-size: var(--t-sm);
		line-height: 1.5;
	}
	.refs a {
		text-decoration: underline;
		text-decoration-color: var(--c-rule);
		text-underline-offset: 0.2em;
	}
	.refs a:hover {
		color: var(--c-ember);
	}
	.next {
		margin-top: var(--s-md);
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
		gap: clamp(1.2rem, 3vw, 2.2rem);
	}
	.next a {
		display: grid;
		gap: 0.8rem;
	}
	.next strong {
		font-family: var(--f-display);
		line-height: 1.3;
	}
	.next a:hover strong {
		color: var(--c-ember);
	}
	.end {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-top: var(--s-lg);
	}
	@media (max-width: 860px) {
		.hero,
		.check,
		.body section {
			grid-template-columns: minmax(0, 1fr);
		}
		.pic {
			max-width: 26rem;
		}
	}
	/* En pantallas angostas cada fila de la tabla se lee como una ficha. */
	@media (max-width: 620px) {
		thead {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
		}
		tr,
		tbody th,
		td {
			display: block;
			border: 0;
			padding: 0.2rem 0;
		}
		tbody tr {
			padding-block: 0.9rem;
			border-bottom: 1px solid var(--c-rule);
		}
		tbody th {
			font-family: var(--f-display);
			font-size: var(--t-base);
		}
		td::before {
			content: attr(data-h) ': ';
			font-weight: 600;
			color: var(--c-ink);
		}
		td[data-h='']::before {
			content: '';
		}
	}
</style>
