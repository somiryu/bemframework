<!--
	Selector de situación de una página de dominio: la persona reconoce su caso y
	recibe la recomendación, tres decisiones concretas y el tema de la guía que
	la explica (con su ilustración).
-->
<script lang="ts">
	import '../../../styles/lab.css';
	import GuideGlyph from './GuideGlyph.svelte';
	import { guide } from '$lib/content/guide';
	import type { DomainPage } from '$lib/content/domain';

	let { lang, choice }: { lang: 'es' | 'en'; choice: DomainPage['choice'] } = $props();
	let i = $state(0);
	const o = $derived(choice.options[i]);
	const t = $derived(lang === 'es' ? { do: 'Decisiones para empezar', more: 'Para profundizar' } : { do: 'Decisions to start with', more: 'Go deeper' });
</script>

<div class="lb">
	<div class="opts" role="group" aria-label={choice.title}>
		{#each choice.options as op, k}<button type="button" class="lb-opt" aria-pressed={i === k} onclick={() => (i = k)}>{op.label}</button>{/each}
	</div>
	<div class="out" aria-live="polite">
		{#key i}
			<div class="lb-pop">
				<p class="head">{o.head}</p>
				<p class="txt">{o.text}</p>
				<p class="lb-small lab">{t.do}</p>
				<ol>{#each o.do as d}<li>{d}</li>{/each}</ol>
			</div>
		{/key}
		<a href={`/${lang}/framework/guide/${o.topic}`}>
			<GuideGlyph slug={o.topic} />
			<span class="lb-small">{t.more}</span>
			<strong>{guide[lang][o.topic].title}</strong>
		</a>
	</div>
	<!-- Todas las respuestas quedan en el HTML para quien lee sin interactuar. -->
	<div class="u-sr">
		{#each choice.options as op, k}{#if k !== i}<p>{op.label}: {op.head}. {op.text} {op.do.join('. ')}.</p>{/if}{/each}
	</div>
</div>

<style>
	.opts {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}
	.opts .lb-opt {
		flex: 1 1 11rem;
		min-height: 3.6rem;
		font-size: var(--t-base);
	}
	.out {
		display: grid;
		grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
		gap: clamp(1.2rem, 4vw, 3rem);
		align-items: start;
		margin-top: var(--s-md);
	}
	.out > div {
		min-height: 20rem;
	}
	.head {
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-xl);
		line-height: 1.25;
	}
	.txt {
		margin-top: 0.6rem;
		font-size: var(--t-md);
		max-width: 54ch;
	}
	.lab {
		margin-top: 1.2rem;
	}
	ol {
		margin: 0.3rem 0 0;
		padding: 0;
		list-style: none;
		counter-reset: d;
	}
	li {
		counter-increment: d;
		display: grid;
		grid-template-columns: 2rem minmax(0, 1fr);
		padding-block: 0.6rem;
		border-bottom: 1px solid var(--c-rule);
		line-height: 1.5;
	}
	li::before {
		content: counter(d);
		font-family: var(--f-display);
		font-weight: 700;
		color: var(--c-ember);
	}
	a {
		display: grid;
		gap: 0.2rem;
	}
	a .lb-small {
		margin-top: 0.6rem;
	}
	a strong {
		font-family: var(--f-display);
		line-height: 1.3;
	}
	a:hover strong {
		color: var(--c-ember);
	}
	@media (max-width: 760px) {
		.out {
			grid-template-columns: minmax(0, 1fr);
		}
		.out > div {
			min-height: 0;
		}
		.opts .lb-opt {
			flex-basis: 8.5rem;
		}
		a {
			max-width: 20rem;
		}
	}
</style>
