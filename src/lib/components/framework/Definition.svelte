<!--
	Definición de gamificación y contraste con las ciencias del comportamiento.
	La figura muestra la diferencia: a la izquierda el camino se estrecha hacia
	una puerta; a la derecha hay tres y la persona prueba, falla y vuelve.
-->
<script lang="ts">
	import { foundations } from '$lib/content/foundations';
	let { lang }: { lang: 'es' | 'en' } = $props();
	const t = $derived(foundations[lang].def);
</script>

{#snippet who()}<circle cy="-34" r="10" /><path d="M-17 0c0-13 7-19 17-19s17 6 17 19z" />{/snippet}

<h2 class="q">{t.q}</h2>
<p class="answer answer--plain">{t.answer}</p>
<h3 class="sub">{t.vs}</h3>
<p class="lead">{t.vsText}</p>
<div class="figs" aria-hidden="true">
	<svg viewBox="0 0 400 180">
		<rect width="400" height="180" rx="14" fill="#e9e6f0" />
		<path d="M0 26C150 30 210 74 316 78V134C210 138 150 158 0 162z" fill="#f8f6fd" />
		<rect x="316" y="66" width="44" height="78" rx="4" fill="#5e4e9d" /><circle cx="326" cy="106" r="3.5" fill="#fff" />
		<g class="one" fill="#b7b0cc">{@render who()}</g>
	</svg>
	<svg viewBox="0 0 400 180">
		<rect width="400" height="180" rx="14" fill="#e6e1f4" />
		<path d="M70 132C150 132 180 40 300 40M70 132C160 132 200 96 300 96M70 132C160 140 200 152 300 152" fill="none" stroke="#c6bce2" stroke-width="7" stroke-linecap="round" />
		{#each [14, 70, 126] as y, i}<rect x="316" {y} width="36" height="46" rx="4" fill={['#a99ccf', '#5e4e9d', '#7a6bbd'][i]} />{/each}
		<path class="no" d="M326 29l16 16M342 29l-16 16" stroke="#fff" stroke-width="5" stroke-linecap="round" />
		<g class="two" fill="#5fc06c">{@render who()}</g>
	</svg>
</div>
<div class="tbl">
	<table>
		<thead><tr><td></td>{#each t.cols as c}<th scope="col">{c}</th>{/each}</tr></thead>
		<tbody>{#each t.rows as r}<tr><th scope="row">{r[0]}</th><td data-h={t.cols[0]}>{r[1]}</td><td data-h={t.cols[1]}>{r[2]}</td></tr>{/each}</tbody>
	</table>
</div>
<p class="note">{t.vsNote}</p>

<style>
	.q {
		font-size: var(--t-2xl);
		max-width: 26ch;
		margin-bottom: var(--s-sm);
	}
	.sub {
		font-size: var(--t-xl);
		margin-top: var(--s-xl);
	}
	.lead {
		margin-top: 0.5rem;
		max-width: 58ch;
		color: var(--c-ink-mid);
	}
	.figs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(0.8rem, 2vw, 1.6rem);
		margin-top: var(--s-md);
	}
	svg {
		display: block;
		width: 100%;
	}
	.one {
		transform: translate(270px, 134px);
		animation: one 7s var(--e-out) infinite;
	}
	.two {
		transform: translate(290px, 118px);
		animation: two 9s ease-in-out infinite;
	}
	.no {
		animation: no 9s linear infinite;
	}
	@keyframes one {
		0% {
			transform: translate(40px, 122px);
		}
		60%,
		100% {
			transform: translate(284px, 134px);
		}
	}
	@keyframes two {
		0%,
		6% {
			transform: translate(60px, 146px);
		}
		24%,
		38% {
			transform: translate(284px, 62px);
		}
		56%,
		62% {
			transform: translate(120px, 142px);
		}
		82%,
		100% {
			transform: translate(284px, 118px);
		}
	}
	@keyframes no {
		0%,
		25% {
			opacity: 0;
		}
		28%,
		100% {
			opacity: 1;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.one,
		.two,
		.no {
			animation: none;
		}
	}
	table {
		width: 100%;
		margin-top: var(--s-sm);
		border-collapse: collapse;
		line-height: 1.5;
	}
	th,
	td {
		padding: 0.8rem 1.2rem 0.8rem 0;
		text-align: left;
		vertical-align: top;
		border-bottom: 1px solid var(--c-rule);
	}
	thead th {
		font-family: var(--f-display);
	}
	thead th,
	thead td {
		border-bottom: 2px solid var(--c-ember);
	}
	tbody th {
		width: 22%;
		font-weight: 600;
	}
	tbody td {
		width: 39%;
		color: var(--c-ink-mid);
	}
	.note {
		margin-top: var(--s-sm);
		font-size: var(--t-sm);
		color: var(--c-ink-soft);
	}
	@media (max-width: 620px) {
		.figs {
			grid-template-columns: minmax(0, 1fr);
		}
		thead {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
		}
		tr,
		tbody th,
		tbody td {
			display: block;
			width: auto;
			border: 0;
			padding: 0.2rem 0;
		}
		tbody tr {
			padding-block: 0.8rem;
			border-bottom: 1px solid var(--c-rule);
		}
		tbody th {
			font-family: var(--f-display);
		}
		tbody td::before {
			content: attr(data-h) ': ';
			font-weight: 600;
			color: var(--c-ink);
		}
	}
</style>
