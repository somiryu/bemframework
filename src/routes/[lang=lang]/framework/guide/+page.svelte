<!--
	/framework/guide — guía de diseño BEM. Se entra por el síntoma (lo que le
	pasa a quien llega) o por el tema. Contenido en $lib/content/guide.
-->
<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import GuideGlyph from '$lib/components/guide/GuideGlyph.svelte';
	import { page } from '$app/state';
	import { ids } from '$lib/seo/schema';
	import { guide, guideGroups, guideIntro, guideMeta, guideOrder, GUIDE_REVIEWED_AT } from '$lib/content/guide';
	import type { Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const t = $derived(guideIntro[lang]);
	const g = $derived(guide[lang]);
	const origin = $derived(page.url.origin);
	const base = $derived(`/${lang}/framework/guide`);
	const schema = $derived([
		{
			'@type': 'ItemList',
			'@id': `${origin}${base}#temas`,
			name: t.title,
			itemListElement: guideOrder.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: g[s].title, url: `${origin}${base}/${s}` }))
		},
		{
			'@type': 'Article',
			'@id': `${origin}${base}#article`,
			headline: t.title,
			description: t.answer,
			inLanguage: lang,
			dateModified: GUIDE_REVIEWED_AT,
			author: { '@id': ids.person(origin) },
			publisher: { '@id': ids.org(origin) },
			about: { '@id': ids.framework(origin) }
		}
	]);
</script>

<SEO
	title={t.seoTitle}
	description={t.seoDesc}
	{lang}
	ogType="article"
	modified={GUIDE_REVIEWED_AT}
	{schema}
	breadcrumbs={[
		{ name: 'BEM', path: `/${lang}` },
		{ name: 'Framework', path: `/${lang}/framework` },
		{ name: lang === 'es' ? 'Guía de diseño' : 'Design guide', path: base }
	]}
/>

<header class="page-hero">
	<div class="container">
		<nav class="crumbs" aria-label="Breadcrumb">
			<a href={`/${lang}/framework`}>Framework</a><span aria-hidden="true">/</span><span>{lang === 'es' ? 'Guía de diseño' : 'Design guide'}</span>
		</nav>
		<h1 class="page-hero__title">{t.title}</h1>
		<p class="answer">{t.answer}</p>
		<p class="reviewed">{t.reviewed} · <time datetime={GUIDE_REVIEWED_AT}>{GUIDE_REVIEWED_AT}</time></p>
	</div>
</header>

<section class="section on-deep">
	<div class="container">
		<h2 class="q">{t.symptomTitle}</h2>
		<p class="lede">{t.symptomLede}</p>
		<ul class="sym">
			{#each guideOrder as s}
				<li><a href={`${base}/${s}`}><strong>{guideMeta[s].symptom[lang]}</strong><span>{g[s].nav} →</span></a></li>
			{/each}
		</ul>
	</div>
</section>

<section class="section">
	<div class="container">
		<h2 class="q">{t.allTitle}</h2>
		{#each guideGroups as grp}
			<h3 class="grp" id={grp.id}>{grp.name[lang]}</h3>
			<ul class="cards">
				{#each grp.topics as s}
					<li>
						<a href={`${base}/${s}`}>
							<GuideGlyph slug={s} />
							<strong>{g[s].title}</strong>
							<span>{g[s].desc}</span>
						</a>
					</li>
				{/each}
			</ul>
		{/each}
		<p class="answer answer--plain hyp">{t.hyp}</p>
	</div>
</section>

<style>
	.q {
		font-size: var(--t-2xl);
		max-width: 24ch;
	}
	.lede {
		margin-top: 0.6rem;
		max-width: 52ch;
		color: var(--c-on-deep-mid);
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.sym {
		margin-top: var(--s-lg);
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr));
		gap: 0 clamp(1.5rem, 4vw, 3.5rem);
	}
	.sym a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		min-height: 4.6rem;
		padding-block: 0.9rem;
		border-bottom: 1px solid rgb(255 255 255 / 0.2);
		color: #fff;
	}
	.sym strong {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-md);
		line-height: 1.3;
	}
	.sym span {
		flex: none;
		font-size: var(--t-sm);
		color: var(--c-on-deep-mid);
		transition: transform var(--d-fast);
	}
	.sym a:hover strong {
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	.sym a:hover span {
		transform: translateX(4px);
	}
	.grp {
		margin: var(--s-xl) 0 var(--s-sm);
		font-size: var(--t-lg);
	}
	.cards {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 17.5rem), 1fr));
		gap: clamp(1.5rem, 3vw, 2.5rem);
	}
	.cards a {
		display: grid;
		gap: 0.6rem;
	}
	.cards strong {
		margin-top: 0.4rem;
		font-family: var(--f-display);
		font-size: var(--t-md);
		line-height: 1.3;
		color: var(--c-ink);
	}
	.cards a:hover strong {
		color: var(--c-ember);
	}
	.cards span {
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink-mid);
	}
	.cards :global(.g) {
		transition: transform var(--d-base) var(--e-out);
	}
	.cards a:hover :global(.g) {
		transform: translateY(-4px);
	}
	.hyp {
		margin-top: var(--s-xl);
	}
</style>
