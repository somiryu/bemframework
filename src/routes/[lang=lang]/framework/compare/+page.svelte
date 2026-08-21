<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import FrameworkArticle from '$lib/components/framework/FrameworkArticle.svelte';
	import { compareOrder, compareEntries } from '$lib/content/compare';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as 'en' | 'es');

	const t = $derived(
		{
			en: {
				title: 'Gamification Frameworks Compared | BEM vs. Octalysis, Hexad, ADDIE, Hook, SDT',
				desc: 'Five direct comparisons: BEM against Octalysis, the Gamification Hexad, ADDIE, the Hook Model, and Self-Determination Theory.',
				eyebrow: 'Compare',
				header: 'BEM against the field',
				sub: 'None of these frameworks are wrong — most solve a different part of the problem than BEM does. Five direct comparisons, one framework at a time.',
				summary:
					'BEM is not a replacement for Octalysis, the Hexad, ADDIE, the Hook Model or Self-Determination Theory — it is what most of them are missing: a way to turn a motivational read into concrete architecture. Each comparison below covers what the other framework does well, where BEM’s critique applies, and how the two combine.'
			},
			es: {
				title: 'Comparativa de Frameworks de Gamificación | BEM vs. Octalysis, Hexad, ADDIE, Hook, SDT',
				desc: 'Cinco comparativas directas: BEM frente a Octalysis, el Hexad de Gamificación, ADDIE, el Modelo Hook y la Teoría de la Autodeterminación.',
				eyebrow: 'Comparar',
				header: 'BEM frente al campo',
				sub: 'Ninguno de estos frameworks está equivocado — la mayoría resuelve una parte distinta del problema a la que resuelve BEM. Cinco comparativas directas, un framework a la vez.',
				summary:
					'BEM no reemplaza a Octalysis, al Hexad, a ADDIE, al Modelo Hook ni a la Teoría de la Autodeterminación — es lo que a la mayoría le falta: una forma de convertir una lectura motivacional en arquitectura concreta. Cada comparativa cubre qué hace bien el otro framework, dónde aplica la crítica de BEM, y cómo se combinan ambos.'
			}
		}[lang]
	);
</script>

<SEO title={t.title} description={t.desc} {lang} />

<FrameworkArticle {lang} eyebrow={t.eyebrow} title={t.header} lede={t.sub} summary={t.summary}>
	<ol class="list">
		{#each compareOrder as slug, i}
			{@const entry = compareEntries[slug]}
			<li class="row">
				<a href={`/${lang}/framework/compare/${slug}`} class="row__link">
					<span class="row__num u-mono">{String(i + 1).padStart(2, '0')}</span>
					<span class="row__body">
						<span class="row__name">{entry.name[lang]}</span>
						<span class="row__core">{entry.core[lang]}</span>
					</span>
					<span class="row__go" aria-hidden="true">→</span>
				</a>
			</li>
		{/each}
	</ol>
</FrameworkArticle>

<style>
	.list {
		margin-top: var(--s-md);
		border-top: 1px solid var(--c-rule);
	}
	.row {
		border-bottom: 1px solid var(--c-rule);
	}
	.row__link {
		display: grid;
		grid-template-columns: 2.75rem minmax(0, 1fr) auto;
		align-items: baseline;
		gap: var(--s-sm);
		padding-block: var(--s-md);
		transition: gap var(--d-base) var(--e-out);
	}
	.row__link:hover {
		gap: var(--s-md);
	}
	.row__num {
		font-size: var(--t-xs);
		font-weight: 600;
		color: var(--c-ink-soft);
		transition: color var(--d-fast) var(--e-out);
	}
	.row__link:hover .row__num {
		color: var(--c-ember);
	}
	.row__body {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}
	.row__name {
		font-family: var(--f-display);
		font-size: var(--t-lg);
		font-weight: 700;
		letter-spacing: -0.02em;
		color: var(--c-ink);
	}
	.row__core {
		font-size: var(--t-sm);
		line-height: 1.5;
		color: var(--c-ink-mid);
		max-width: 58ch;
	}
	.row__go {
		align-self: center;
		color: var(--c-ember);
		opacity: 0;
		transform: translateX(-0.4em);
		transition: opacity var(--d-base) var(--e-out), transform var(--d-base) var(--e-out);
	}
	.row__link:hover .row__go {
		opacity: 1;
		transform: translateX(0);
	}
	@media (max-width: 560px) {
		.row__link {
			grid-template-columns: 2rem minmax(0, 1fr);
		}
		.row__go {
			display: none;
		}
	}
</style>
