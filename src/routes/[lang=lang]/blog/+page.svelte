<script lang="ts">
	import PostCover from '$lib/components/experience/PostCover.svelte';
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import NewsletterSubscription from '$lib/components/NewsletterSubscription.svelte';
	import { blogData } from '$lib/content/blogData';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as 'en' | 'es');

	let selectedCategory = $state<string>('All');
	let searchQuery = $state<string>('');

	const t = $derived(
		{
			en: {
				title: 'Articles on Systemic Gamification Design | BEM',
				desc: 'Long-form writing on behaviour design, feedback loops, and why lazy gamification fails, written by the creator of the BEM framework.',
				eyebrow: 'Writing',
				header: 'Articles',
				lede: 'I write here about what breaks in real projects, why the first fix that comes to mind is usually the wrong one, and how BEM came to be the way it is. I don’t follow a calendar, so I only publish when I have something to say.',
				searchPlaceholder: 'Search articles…',
				all: 'All',
				readTime: 'min read',
				by: 'By',
				noResults: 'We couldn’t find any articles for that search. Try another word.'
			},
			es: {
				title: 'Artículos sobre Diseño de Gamificación Sistémica | BEM',
				desc: 'Textos largos sobre diseño de comportamiento, bucles de feedback y por qué falla la gamificación perezosa, escritos por el creador del framework BEM.',
				eyebrow: 'Escritura',
				header: 'Artículos',
				lede: 'Aquí escribo sobre lo que se daña en los proyectos reales, por qué el primer arreglo que a uno se le ocurre suele ser el equivocado, y cómo BEM llegó a ser lo que es. No sigo un calendario, así que publico cuando tengo algo que decir.',
				searchPlaceholder: 'Buscar artículos…',
				all: 'Todos',
				readTime: 'min de lectura',
				by: 'Por',
				noResults: 'No encontramos artículos con esa búsqueda. Prueba con otra palabra.'
			}
		}[lang]
	);

	const articles = $derived(blogData[lang] || []);

	const categories = $derived([t.all, ...Array.from(new Set(articles.map((a) => a.category)))]);

	const filteredArticles = $derived(
		articles.filter((article) => {
			const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
			const q = searchQuery.toLowerCase();
			const matchesSearch =
				article.title.toLowerCase().includes(q) ||
				article.excerpt.toLowerCase().includes(q) ||
				article.category.toLowerCase().includes(q);
			return matchesCategory && matchesSearch;
		})
	);
</script>

<SEO title={t.title} description={t.desc} {lang} />

<section class="hero">
	<div class="container">
		<p class="u-label u-label--ember">{t.eyebrow}</p>
		<h1 class="hero__title">{t.header}</h1>
		<p class="hero__lede">{t.lede}</p>
	</div>
</section>

<section class="section section--tight">
	<div class="container">
		<div class="controls">
			<div class="tabs" role="tablist">
				{#each categories as category}
					<button
						class="tab"
						class:active={selectedCategory === category || (category === t.all && selectedCategory === 'All')}
						onclick={() => (selectedCategory = category === t.all ? 'All' : category)}
					>
						{category}
					</button>
				{/each}
			</div>

			<div class="search">
				<input type="search" placeholder={t.searchPlaceholder} bind:value={searchQuery} />
			</div>
		</div>

		{#if filteredArticles.length > 0}
			<ol class="list">
				{#each filteredArticles as article (article.slug)}
					<li class="row">
						<a href={`/${lang}/blog/${article.slug}`} class="row__link">
							<div class="row__cover"><PostCover slug={article.slug} category={article.category} /></div>
							<div class="row__meta">
								<span class="row__category u-label">{article.category}</span>
								<span class="row__time u-mono">{article.readTime} {t.readTime}</span>
							</div>
							<h2 class="row__title">{article.title}</h2>
							<p class="row__excerpt">{article.excerpt}</p>
							<p class="row__author">{t.by} {article.author}</p>
						</a>
					</li>
				{/each}
			</ol>
		{:else}
			<p class="empty">{t.noResults}</p>
		{/if}
	</div>
</section>

<div class="container">
	<NewsletterSubscription {lang} />
</div>

<style>
	.hero {
		padding-block: clamp(3rem, 7vw, 5.5rem) clamp(2rem, 4vw, 3rem);
	}
	.hero__title {
		font-size: var(--t-3xl);
		max-width: 14ch;
		margin-block: var(--s-xs) var(--s-sm);
	}
	.hero__lede {
		font-size: var(--t-lg);
		line-height: 1.55;
		color: var(--c-ink-mid);
		max-width: 50ch;
	}

	.controls {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--s-md);
		padding-bottom: var(--s-md);
		border-bottom: 1px solid var(--c-rule);
		margin-bottom: var(--s-md);
	}
	@media (max-width: 780px) {
		.controls {
			flex-direction: column;
			align-items: stretch;
		}
	}

	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.tab {
		font-family: var(--f-mono);
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--c-ink-mid);
		padding: 0.45rem 0.75rem;
		border: 1px solid var(--c-rule);
		border-radius: var(--r-pill);
		transition:
			background-color var(--d-fast) var(--e-out),
			color var(--d-fast) var(--e-out),
			border-color var(--d-fast) var(--e-out);
	}
	.tab:hover {
		border-color: var(--c-ink);
	}
	.tab.active {
		background-color: var(--c-ink);
		color: var(--c-paper);
		border-color: var(--c-ink);
	}

	.search input {
		width: 16rem;
		max-width: 100%;
		padding: 0.6rem 0.9rem;
		background-color: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-sm);
		font-family: var(--f-prose);
		font-size: var(--t-sm);
		color: var(--c-ink);
	}
	.search input:focus {
		outline: none;
		border-color: var(--c-ember);
	}

	.list {
		display: flex;
		flex-direction: column;
	}

	.row {
		border-bottom: 1px solid var(--c-rule);
	}
	.row__link {
		display: block;
		padding-block: var(--s-md);
	}

	.row__meta {
		display: flex;
		align-items: baseline;
		gap: var(--s-sm);
		margin-bottom: 0.5rem;
	}
	.row__category {
		color: var(--c-system);
	}
	.row__time {
		font-size: 0.7rem;
		color: var(--c-ink-soft);
	}

	.row__title {
		font-size: var(--t-xl);
		letter-spacing: -0.024em;
		transition: color var(--d-fast) var(--e-out);
	}
	.row__link:hover .row__title {
		color: var(--c-ember);
	}

	.row__excerpt {
		margin-top: 0.4rem;
		font-size: var(--t-base);
		line-height: 1.6;
		color: var(--c-ink-mid);
		max-width: 58ch;
	}

	.row__author {
		margin-top: 0.5rem;
		font-family: var(--f-mono);
		font-size: 0.7rem;
		letter-spacing: 0.04em;
		color: var(--c-ink-soft);
	}

	.empty {
		padding-block: var(--s-lg);
		font-size: var(--t-base);
		color: var(--c-ink-soft);
	}

	.list {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(1.6rem, 3vw, 2.6rem) clamp(1.2rem, 2.4vw, 2rem);
	}
	.row {
		border: 0;
		padding: 0;
		content-visibility: auto;
		contain-intrinsic-size: auto 26rem;
	}
	.row__link {
		display: block;
		padding: 0;
	}
	.row__cover {
		aspect-ratio: 12 / 7;
		border-radius: var(--r-md);
		overflow: hidden;
		margin-bottom: 0.9rem;
	}
	.row__cover :global(svg) {
		transition: scale 700ms var(--e-out);
	}
	.row__link:hover .row__cover :global(svg) {
		scale: 1.06;
	}
	.row:first-child {
		grid-column: 1 / -1;
	}
	.row:first-child .row__link {
		display: grid;
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
		column-gap: clamp(1.5rem, 4vw, 3rem);
		align-content: center;
	}
	.row:first-child .row__cover {
		grid-row: 1 / span 6;
		margin: 0;
	}
	@media (max-width: 960px) {
		.list {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 640px) {
		.list {
			grid-template-columns: minmax(0, 1fr);
		}
		.row:first-child .row__link {
			display: block;
		}
		.row:first-child .row__cover {
			margin-bottom: 0.9rem;
		}
	}
</style>
