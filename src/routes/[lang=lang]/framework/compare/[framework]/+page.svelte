<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { compareOrder, compareEntries } from '$lib/content/compare';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as 'en' | 'es');
	const entry = $derived(data.entry);

	const t = $derived(
		{
			en: {
				eyebrow: 'Compare',
				back: 'All comparisons',
				coreLabel: 'Core concept',
				praiseLabel: 'What it does well',
				critiqueLabel: 'The systemic critique',
				resolutionLabel: 'How BEM resolves it',
				integrationLabel: 'How to integrate BEM',
				synergyLabel: 'How they complement each other',
				otherLabel: 'Compare BEM against',
				title: (n: string) => `BEM vs. ${n}`,
				desc: (n: string) =>
					`How the BEM framework compares to ${n}: what it gets right, where BEM's systemic critique applies, and how to combine both in a real project.`
			},
			es: {
				eyebrow: 'Comparar',
				back: 'Todas las comparativas',
				coreLabel: 'Concepto central',
				praiseLabel: 'Lo que hace bien',
				critiqueLabel: 'La crítica sistémica',
				resolutionLabel: 'Cómo lo resuelve BEM',
				integrationLabel: 'Cómo integrar BEM',
				synergyLabel: 'Cómo se complementan',
				otherLabel: 'Comparar BEM contra',
				title: (n: string) => `BEM frente a ${n}`,
				desc: (n: string) =>
					`Cómo se compara el marco BEM con ${n}: qué acierta, dónde aplica la crítica sistémica de BEM, y cómo combinar ambos en un proyecto real.`
			}
		}[lang]
	);

	const others = $derived(compareOrder.filter((s) => s !== entry.slug));
</script>

<SEO title={t.title(entry.name[lang])} description={t.desc(entry.name[lang])} {lang} />

<article class="cmp">
	<div class="container container--text">
		<a href={`/${lang}/framework/compare`} class="article-back">{t.back}</a>

		<header class="cmp__head">
			<p class="u-label u-label--ember">{t.eyebrow}</p>
			<h1 class="cmp__title">{t.title(entry.name[lang])}</h1>
			<div class="cmp__core">
				<p class="u-label">{t.coreLabel}</p>
				<p class="cmp__coreText">{entry.core[lang]}</p>
			</div>
		</header>

		<div class="cmp__body">
			<section class="cmp__block cmp__block--praise">
				<h2>{t.praiseLabel}</h2>
				<p>{entry.praise[lang]}</p>
			</section>

			<section class="cmp__block cmp__block--critique">
				<h2>{t.critiqueLabel}</h2>
				<p>{entry.critique[lang]}</p>
			</section>

			<section class="cmp__block cmp__block--resolution">
				<h2>{t.resolutionLabel}</h2>
				<p>{entry.resolution[lang]}</p>
			</section>

			<section class="cmp__block">
				<h2>{t.integrationLabel}</h2>
				<p>{entry.integration[lang]}</p>
			</section>

			<section class="cmp__block">
				<h2>{t.synergyLabel}</h2>
				<p>{entry.synergy[lang]}</p>
			</section>
		</div>

		<footer class="cmp__others">
			<p class="u-label">{t.otherLabel}</p>
			<ul>
				{#each others as slug}
					<li>
						<a href={`/${lang}/framework/compare/${slug}`}>{compareEntries[slug].name[lang]}</a>
					</li>
				{/each}
			</ul>
		</footer>
	</div>
</article>

<style>
	.cmp {
		padding-block: clamp(2.5rem, 6vw, 4.5rem) clamp(4rem, 8vw, 7rem);
	}

	.cmp__head {
		margin-top: var(--s-md);
		margin-bottom: var(--s-xl);
		display: flex;
		flex-direction: column;
		gap: var(--s-sm);
	}

	.cmp__title {
		font-size: var(--t-3xl);
		max-width: 22ch;
	}

	.cmp__core {
		margin-top: var(--s-xs);
		padding: var(--s-sm) var(--s-md);
		background-color: var(--c-paper-alt);
		border-left: 3px solid var(--c-system);
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}
	.cmp__coreText {
		font-size: var(--t-base);
		line-height: 1.6;
		color: var(--c-ink);
	}

	.cmp__body {
		display: flex;
		flex-direction: column;
		gap: var(--s-lg);
	}

	.cmp__block {
		padding-top: var(--s-lg);
		border-top: 1px solid var(--c-rule);
	}
	.cmp__block h2 {
		font-size: var(--t-xl);
		letter-spacing: -0.024em;
		max-width: 26ch;
	}
	.cmp__block p {
		margin-top: var(--s-sm);
		font-size: var(--t-md);
		line-height: 1.75;
		color: var(--c-ink-mid);
		max-width: var(--w-text);
	}

	.cmp__block--praise h2 {
		color: var(--c-ok);
	}
	.cmp__block--critique h2 {
		color: var(--c-bad);
	}
	.cmp__block--resolution {
		padding: var(--s-md);
		background-color: var(--c-ember-wash);
		border-top: none;
		border-left: 3px solid var(--c-ember);
	}
	.cmp__block--resolution h2 {
		color: var(--c-ember);
	}

	.cmp__others {
		margin-top: var(--s-2xl);
		padding-top: var(--s-md);
		border-top: 1px solid var(--c-rule);
	}
	.cmp__others ul {
		margin-top: var(--s-sm);
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-xs) var(--s-md);
	}
	.cmp__others a {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-base);
		color: var(--c-ink);
		border-bottom: 1px solid var(--c-rule);
		transition: border-color var(--d-fast) var(--e-out), color var(--d-fast) var(--e-out);
	}
	.cmp__others a:hover {
		color: var(--c-ember);
		border-color: var(--c-ember);
	}
</style>
