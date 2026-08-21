<!--
	Cabecera compartida de las páginas de /framework.

	Antes cada subpágina reimplementaba el mismo bloque (enlace de vuelta,
	hero, caja "🤖 resumen para IA") con su propio CSS duplicado. Este
	componente lo centraliza: la etiqueta de sección, el enlace de vuelta,
	el título, la entradilla y el resumen destacado —dirigido al lector,
	no enmarcado como contenido "para crawlers de IA" (auditoría INF-07).
-->
<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		lang,
		eyebrow,
		title,
		lede,
		summary,
		children
	}: {
		lang: 'es' | 'en';
		eyebrow: string;
		title: string;
		lede: string;
		summary?: string;
		children: Snippet;
	} = $props();
</script>

<article class="fw-article">
	<div class="container container--text">
		<a href={`/${lang}/framework`} class="article-back">
			{lang === 'es' ? 'Volver al framework' : 'Back to the framework'}
		</a>

		<header class="fw-article__head">
			<p class="u-label u-label--ember">{eyebrow}</p>
			<h1 class="fw-article__title">{title}</h1>
			<p class="u-lede">{lede}</p>
		</header>

		{#if summary}
			<div class="article-summary">
				<p class="u-label">{lang === 'es' ? 'En resumen' : 'In short'}</p>
				<p>{summary}</p>
			</div>
		{/if}

		{@render children()}
	</div>
</article>

<style>
	.fw-article {
		padding-block: clamp(2.5rem, 6vw, 4.5rem) clamp(4rem, 8vw, 7rem);
	}

	.fw-article__head {
		margin-top: var(--s-md);
		margin-bottom: var(--s-lg);
		display: flex;
		flex-direction: column;
		gap: var(--s-xs);
	}

	.fw-article__title {
		font-size: var(--t-3xl);
		max-width: 20ch;
	}
</style>
