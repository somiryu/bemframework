<!--
	Límites de los modelos de motivación. La figura es el ejemplo del texto: el
	mismo reto atrae o espanta según cuánto se siente capaz la persona.
-->
<script lang="ts">
	import '../../../styles/lab.css';
	import { foundations } from '$lib/content/foundations';
	let { lang }: { lang: 'es' | 'en' } = $props();
	const t = $derived(foundations[lang].limits);
	let v = $state(20);
	const s = $derived(v < 38 ? 0 : v < 62 ? 1 : 2);
	const x = $derived(70 + v * 2.15);
</script>

<h2 class="q">{t.q}</h2>
<p class="answer answer--plain">{t.answer}</p>
<div class="row">
	<div class="lb">
		<p class="lb-title">{t.demo}</p>
		<p class="lb-small">{t.demoText}</p>
		<svg viewBox="0 0 400 190" aria-hidden="true">
			<rect width="400" height="190" rx="10" fill="#e6e1f4" />
			<path d="M20 160H290L318 74H400V190H20z" fill="#cdc4e6" /><path d="M0 160H292V190H0z" fill="#cdc4e6" />
			<path d="M352 74V24" stroke="#4a3d80" stroke-width="5" stroke-linecap="round" /><path d="M354 24l30 11-30 12z" fill="#5e4e9d" />
			<g class="p" style="transform:translate({x}px,160px)" fill="#5fc06c">
				<circle cy="-52" r="15" /><path d="M-26 0c0-20 11-29 26-29s26 9 26 29z" />
				<g fill="#241d3f"><circle cx={s === 0 ? -9 : 3} cy="-54" r="2.3" /><circle cx={s === 0 ? -2 : 10} cy="-54" r="2.3" /></g>
				<path d={s === 0 ? 'M-9 -45q4 -4 8 0' : s === 1 ? 'M3 -46h7' : 'M2 -47q5 5 9 0'} fill="none" stroke="#241d3f" stroke-width="2.2" stroke-linecap="round" />
			</g>
		</svg>
		<label><span class="lb-small">{t.slider}</span><input type="range" min="0" max="100" bind:value={v} aria-valuetext={t.states[s]} /></label>
		<p class="say" aria-live="polite">{t.states[s]}</p>
	</div>
	<dl>{#each t.points as p}<div><dt>{p.term}</dt><dd>{p.text}</dd></div>{/each}</dl>
</div>

<style>
	.q {
		font-size: var(--t-2xl);
		max-width: 26ch;
		margin-bottom: var(--s-sm);
	}
	.row {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		gap: clamp(1.5rem, 5vw, 4rem);
		align-items: center;
		margin-top: var(--s-lg);
	}
	svg {
		display: block;
		width: 100%;
		margin-block: 0.9rem;
	}
	.p {
		transition: transform 260ms var(--e-out);
	}
	label {
		display: grid;
	}
	input {
		width: 100%;
		height: 2.4rem;
		accent-color: var(--c-ember);
	}
	.say {
		min-height: 3.2em;
		font-weight: 600;
	}
	dl {
		margin: 0;
	}
	dl div {
		padding-block: 1.1rem;
		border-bottom: 1px solid var(--c-rule);
	}
	dt {
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-md);
	}
	dd {
		margin: 0.25rem 0 0;
		line-height: 1.6;
		color: var(--c-ink-mid);
	}
	@media (max-width: 860px) {
		.row {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
