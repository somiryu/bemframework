<!--
	Expedientes jugables: decides primero, después ves qué pasó de verdad.
	Contenido y fuentes en $lib/content/experience.ts. Todo el texto de la
	resolución va en el HTML (dentro de <details>) para que se pueda citar.
-->
<script lang="ts">
	import { caseFiles } from '$lib/content/experience';
	import { slide } from 'svelte/transition';

	let { lang = 'es' }: { lang?: 'es' | 'en' } = $props();

	let at = $state(0);
	let picks = $state<Record<string, number>>({});
	const c = $derived(caseFiles[at]);
	const pick = $derived(picks[c.id]);
	const done = $derived(pick !== undefined);

	const t = $derived(
		{
			es: {
				file: 'Expediente',
				effect: 'Lo que suele provocar',
				happened: 'Lo que pasó',
				lens: 'La lectura BEM',
				alt: 'Otra forma de diseñarlo',
				sources: 'Fuentes',
				next: 'Siguiente expediente',
				change: 'Prueba otra opción: cada camino mueve algo distinto.',
				all: 'Leer los tres expedientes sin jugar'
			},
			en: {
				file: 'Case file',
				effect: 'What it tends to cause',
				happened: 'What happened',
				lens: 'The BEM reading',
				alt: 'Another way to design it',
				sources: 'Sources',
				next: 'Next case file',
				change: 'Try another option: each path moves something different.',
				all: 'Read all three case files without playing'
			}
		}[lang]
	);
</script>

<div class="files">
	<div class="tabs" role="group" aria-label={t.file}>
		{#each caseFiles as f, i}
			<button type="button" class:is-active={i === at} aria-pressed={i === at} onclick={() => (at = i)}>
				<span class="u-mono">{picks[f.id] !== undefined ? '✓' : String(i + 1).padStart(2, '0')}</span>
				{f.name}
			</button>
		{/each}
	</div>

	{#key c.id}
		<div class="file">
			<div class="file__left">
				<p class="u-label">{c.place[lang]}</p>
				<p class="situation">{c.situation[lang]}</p>
				<h3>{c.question[lang]}</h3>
				<div class="options">
					{#each c.options as o, i}
						<button type="button" class="option" class:is-picked={pick === i} aria-pressed={pick === i} onclick={() => (picks[c.id] = i)}>
							<span class="option__key">{'ABC'[i]}</span>
							<span>{o.label[lang]}</span>
						</button>
						{#if pick === i}
							<p class="effect" transition:slide={{ duration: 220 }}>{o.effect[lang]}</p>
						{/if}
					{/each}
				</div>
				{#if done}<p class="change">{t.change}</p>{/if}
			</div>

			<div class="file__right" class:is-open={done} aria-live="polite">
				{#if done}
					<div class="step" style="--i:0">
						<p class="u-label">{t.happened}</p>
						<p>{c.happened[lang]}</p>
					</div>
					<div class="step step--lens" style="--i:1">
						<p class="u-label">{t.lens} · {c.principle[lang]}</p>
						<p>{c.lens[lang]}</p>
					</div>
					<div class="step" style="--i:2">
						<p class="u-label">{t.alt}</p>
						<p>{c.alternative[lang]}</p>
					</div>
					<div class="foot step" style="--i:3">
						<p>
							{t.sources}:
							{#each c.sources as s, i}{i ? ' · ' : ''}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>{/each}
						</p>
						<button type="button" class="btn btn--primary" onclick={() => (at = (at + 1) % caseFiles.length)}>{t.next} →</button>
					</div>
				{:else}
					<div class="sealed" aria-hidden="true">
						<span>{c.name}</span>
						<i></i><i></i><i></i><i></i>
					</div>
					<p class="sealed__text">{lang === 'es' ? 'Elige un camino para abrir el expediente.' : 'Pick a path to open the case file.'}</p>
				{/if}
			</div>
		</div>
	{/key}

	<details class="all">
		<summary>{t.all}</summary>
		{#each caseFiles as f}
			<h4>{f.name} · {f.principle[lang]}</h4>
			<p>{f.situation[lang]} {f.happened[lang]} {f.lens[lang]} {f.alternative[lang]}</p>
		{/each}
	</details>
</div>

<style>
	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.tabs button {
		display: inline-flex;
		gap: 0.55rem;
		align-items: center;
		padding: 0.65rem 1.1rem;
		border: 1px solid var(--c-rule);
		border-bottom: 0;
		border-radius: var(--r-sm) var(--r-sm) 0 0;
		background: transparent;
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
		cursor: pointer;
	}
	.tabs button.is-active {
		background: var(--c-surface);
		color: var(--c-ink);
	}
	@media (max-width: 520px) {
		.tabs {
			flex-wrap: nowrap;
			gap: 0.25rem;
		}
		.tabs button {
			flex: 1;
			justify-content: center;
			gap: 0.35rem;
			padding-inline: 0.4rem;
		}
	}
	.tabs .u-mono {
		font-size: var(--t-xs);
	}
	.file {
		display: grid;
		grid-template-columns: 1.05fr 1fr;
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: 0 var(--r-md) var(--r-md) var(--r-md);
		box-shadow: var(--shadow-lg);
		overflow: hidden;
		color: var(--c-ink);
	}
	.file__left,
	.file__right {
		padding: clamp(1.25rem, 3vw, 2.25rem);
	}
	.situation {
		margin-block: 0.4rem var(--s-md);
		line-height: 1.6;
	}
	h3 {
		font-size: var(--t-lg);
		margin-bottom: var(--s-sm);
	}
	.options {
		display: grid;
		gap: 0.55rem;
	}
	.option {
		display: grid;
		grid-template-columns: 2.2rem 1fr;
		gap: 0.8rem;
		align-items: center;
		padding: 0.7rem 0.9rem 0.7rem 0.7rem;
		text-align: left;
		font: inherit;
		font-family: var(--f-display);
		font-weight: 500;
		font-size: var(--t-sm);
		line-height: 1.35;
		color: var(--c-ink);
		background: var(--c-paper);
		border: 2px solid var(--c-rule);
		border-radius: var(--r-sm);
		cursor: pointer;
		transition: border-color var(--d-fast), transform var(--d-base) var(--e-out);
	}
	.option:hover {
		border-color: var(--c-ember);
		transform: translateX(4px);
	}
	.option__key {
		display: grid;
		place-items: center;
		height: 2.2rem;
		border-radius: 50%;
		background: var(--c-rule);
		font-weight: 700;
	}
	.is-picked {
		border-color: var(--c-ember);
	}
	.is-picked .option__key {
		background: var(--c-ember);
		color: #fff;
	}
	.effect {
		margin: 0;
		padding: 0.2rem 0.4rem 0.6rem 3.75rem;
		line-height: 1.55;
		color: var(--c-ink-mid);
	}
	.change {
		margin-top: var(--s-sm);
		font-size: var(--t-sm);
		color: var(--c-ink-soft);
	}
	.file__right {
		background: var(--c-lila-tint);
		display: flex;
		flex-direction: column;
		gap: var(--s-md);
		justify-content: center;
		min-height: 24rem;
	}
	.file__right.is-open {
		justify-content: flex-start;
	}
	.step {
		animation: rise 520ms var(--e-out) both;
		animation-delay: calc(var(--i) * 160ms);
	}
	.step p {
		margin: 0;
		line-height: 1.6;
	}
	.step .u-label {
		margin-bottom: 0.3rem;
	}
	.step--lens {
		font-size: var(--t-lg);
		line-height: 1.5;
	}
	.foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--s-sm);
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
	}
	.foot a {
		text-decoration: underline;
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(16px);
		}
	}
	.sealed {
		width: min(15rem, 80%);
		margin-inline: auto;
		padding: 1.4rem;
		display: grid;
		gap: 0.7rem;
		background: var(--c-surface);
		border-radius: var(--r-sm);
		box-shadow: var(--shadow-md);
		transform: rotate(-3deg);
	}
	.sealed span {
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-lg);
	}
	.sealed i {
		height: 0.65rem;
		border-radius: 2px;
		background: var(--c-ink);
	}
	.sealed i:nth-of-type(2) {
		width: 82%;
	}
	.sealed i:nth-of-type(4) {
		width: 55%;
	}
	.sealed__text {
		text-align: center;
		color: var(--c-ink-mid);
		margin: 0;
	}
	.all {
		margin-top: var(--s-sm);
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
	}
	.all summary {
		cursor: pointer;
	}
	.all h4 {
		margin-top: var(--s-sm);
	}
	.all p {
		max-width: 75ch;
		line-height: 1.6;
	}
	@media (max-width: 820px) {
		.file {
			grid-template-columns: 1fr;
		}
		.file__right {
			min-height: 0;
		}
	}
</style>
