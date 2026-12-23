<!--
	/framework/glossary — glosario BEM.
	Los términos se generan desde el BEM Brain con scripts/sync-brain.mjs;
	no se editan aquí. Cada término tiene ancla propia (#id) y se publica como
	DefinedTermSet para que los motores de respuesta puedan citar la
	definición exacta.
-->
<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { glossary, GLOSSARY_SYNCED_AT } from '$lib/content/brain/glossary.generated';
	import { ids } from '$lib/seo/schema';
	import { page } from '$app/state';
	import type { Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const origin = $derived(page.url.origin);

	let query = $state('');

	const norm = (s: string) =>
		s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

	const filtered = $derived(
		query.trim()
			? glossary.filter((g) =>
					norm(`${g.term} ${g.alt} ${g.definition}`).includes(norm(query.trim()))
				)
			: glossary
	);

	const letters = $derived(
		[...new Set(glossary.map((g) => norm(g.term)[0].toUpperCase()))].sort()
	);

	const groups = $derived.by(() => {
		const map = new Map<string, typeof glossary>();
		for (const g of filtered) {
			const l = norm(g.term)[0].toUpperCase();
			if (!map.has(l)) map.set(l, []);
			map.get(l)!.push(g);
		}
		return [...map.entries()].sort(([a], [b]) => a.localeCompare(b));
	});

	const t = $derived(
		{
			es: {
				seoTitle: 'Glosario BEM: términos de gamificación y diseño motivacional',
				seoDesc: `Glosario del framework BEM: ${glossary.length} términos de gamificación, motivación y diseño de juegos (GFR, drivers, MCPFT, feedback, metas), explicados uno por uno.`,
				eyebrow: 'Framework · Glosario',
				title: 'Glosario BEM',
				answer: `Aquí están los ${glossary.length} términos que en BEM usamos con un significado propio: los siete drivers y sus subarquetipos, el modelo GFR (metas, feedback y recompensa neurológica), el espectro MCPFT, los tipos de bucles y varios conceptos de las ciencias del comportamiento. Si una palabra te suena rara en otra página, búscala aquí.`,
				synced: 'Actualizado',
				search: 'Buscar un término',
				none: 'No encontramos ese término. Prueba con otra palabra.',
				back: 'Volver a ¿Qué es BEM?'
			},
			en: {
				seoTitle: 'BEM glossary: gamification and motivational design terms',
				seoDesc: `Glossary of the BEM framework: ${glossary.length} terms on gamification, motivation and game design (GFR, drivers, MCPFT, feedback, goals), explained one by one.`,
				eyebrow: 'Framework · Glossary',
				title: 'BEM glossary',
				answer: `These are the ${glossary.length} terms we use in BEM with a meaning of their own: the seven drivers and their sub-archetypes, the GFR model (goals, feedback and neurological reward), the MCPFT spectrum, loop types and several behavioural-science concepts. If a word sounds odd on another page, look it up here. The definitions are written in Spanish.`,
				synced: 'Updated',
				search: 'Search a term',
				none: 'We couldn’t find that term. Try another word.',
				back: 'Back to What is BEM?'
			}
		}[lang]
	);

	const schema = $derived({
		'@type': 'DefinedTermSet',
		'@id': `${origin}/${lang}/framework/glossary#set`,
		name: t.title,
		description: t.answer,
		inLanguage: 'es',
		dateModified: GLOSSARY_SYNCED_AT,
		author: { '@id': ids.person(origin) },
		about: { '@id': ids.framework(origin) },
		hasDefinedTerm: glossary.map((g) => ({
			'@type': 'DefinedTerm',
			'@id': `${origin}/${lang}/framework/glossary#${g.id}`,
			name: g.term,
			...(g.alt ? { alternateName: g.alt } : {}),
			description: g.definition,
			inDefinedTermSet: { '@id': `${origin}/${lang}/framework/glossary#set` }
		}))
	});
</script>

<SEO
	title={t.seoTitle}
	description={t.seoDesc}
	{lang}
	modified={GLOSSARY_SYNCED_AT}
	{schema}
	breadcrumbs={[
		{ name: 'BEM', path: `/${lang}` },
		{ name: 'Framework', path: `/${lang}/framework` },
		{ name: t.title, path: `/${lang}/framework/glossary` }
	]}
/>

<header class="page-hero">
	<div class="container">
		<nav class="crumbs" aria-label="Breadcrumb">
			<a href={`/${lang}/framework`}>Framework</a><span aria-hidden="true">/</span><span>{t.title}</span>
		</nav>
		<p class="u-label u-label--ember">{t.eyebrow}</p>
		<h1 class="page-hero__title">{t.title}</h1>
		<p class="answer">{t.answer}</p>
		<p class="reviewed">
			{t.synced} · <time datetime={GLOSSARY_SYNCED_AT}>{GLOSSARY_SYNCED_AT}</time>
		</p>
	</div>
</header>

<section class="section--tight section--alt glossary">
	<div class="container">
		<div class="tools">
			<label class="u-sr" for="q">{t.search}</label>
			<input id="q" type="search" bind:value={query} placeholder={t.search} class="search" />
			<nav class="letters" aria-label="A–Z">
				{#each letters as l}
					<a href={`#letra-${l}`}>{l}</a>
				{/each}
			</nav>
		</div>

		{#if groups.length === 0}
			<p class="empty">{t.none}</p>
		{/if}

		{#each groups as [letter, items]}
			<section class="group" id={`letra-${letter}`}>
				<h2 class="group__letter">{letter}</h2>
				<dl class="terms">
					{#each items as g}
						<div class="term" id={g.id}>
							<dt>
								<a href={`#${g.id}`} class="term__name">{g.term}</a>
								{#if g.alt}<span class="term__alt">{g.alt}</span>{/if}
							</dt>
							<dd>{g.definition}</dd>
						</div>
					{/each}
				</dl>
			</section>
		{/each}

		<p class="back"><a href={`/${lang}/framework`} class="u-arrow">← {t.back}</a></p>
	</div>
</section>

<style>
	.tools {
		position: sticky;
		top: 4.25rem;
		z-index: 5;
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-sm);
		align-items: center;
		padding-block: var(--s-sm);
		background: var(--c-paper-alt);
	}
	.search {
		flex: 1 1 16rem;
		max-width: 24rem;
		padding: 0.7rem 1rem;
		border: 2px solid var(--c-rule);
		border-radius: var(--r-sm);
		background: var(--c-surface);
		font: inherit;
		color: var(--c-ink);
	}
	.search:focus {
		outline: none;
		border-color: var(--c-lila);
	}
	.letters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
	}
	.letters a {
		display: grid;
		place-items: center;
		width: 1.9rem;
		height: 1.9rem;
		border-radius: var(--r-xs);
		font-family: var(--f-mono);
		font-size: var(--t-sm);
		color: var(--c-lila-ink);
		background: var(--c-surface);
	}
	.letters a:hover {
		background: var(--c-lila);
		color: #fff;
	}
	.group {
		margin-top: var(--s-lg);
		scroll-margin-top: 9rem;
	}
	.group__letter {
		font-size: var(--t-xl);
		color: var(--c-lila);
		border-bottom: 2px solid var(--c-rule);
		padding-bottom: var(--s-2xs);
	}
	.terms {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 26rem), 1fr));
		gap: var(--s-sm);
		margin-top: var(--s-sm);
	}
	.term {
		min-width: 0;
		overflow-wrap: anywhere;
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-md);
		padding: var(--s-sm) var(--s-md);
		scroll-margin-top: 9rem;
	}
	.term:target {
		border-color: var(--c-lila);
		box-shadow: 0 0 0 3px var(--c-lila-tint);
	}
	.term dt {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.5rem;
	}
	.term__name {
		font-family: var(--f-display);
		font-weight: 700;
		color: var(--c-ink);
	}
	.term__alt {
		font-size: var(--t-sm);
		color: var(--c-ink-soft);
		font-style: italic;
	}
	.term dd {
		margin: var(--s-2xs) 0 0;
		line-height: 1.6;
		color: var(--c-ink-mid);
		font-size: var(--t-sm);
	}
	.empty {
		margin-top: var(--s-md);
		color: var(--c-ink-soft);
	}
	.back {
		margin-top: var(--s-lg);
	}
	.back a {
		color: var(--c-ember);
		font-weight: 600;
	}
</style>
