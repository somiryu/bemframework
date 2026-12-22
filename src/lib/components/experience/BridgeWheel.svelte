<!--
	Traductor: toca un concepto de otro framework y la rueda enciende los
	drivers BEM con los que se corresponde. La lista completa vive en el HTML.
-->
<script lang="ts">
	import { driverDetails } from '$lib/content/experience';
	import { driverEntries } from '$lib/content/framework';
	import type { CompareEntry } from '$lib/content/compare';
	import { RING, arc, mid, R, r } from './wheel';

	let { lang = 'es', entry }: { lang?: 'es' | 'en'; entry: CompareEntry } = $props();
	let at = $state(0);
	const b = $derived(entry.bridge[Math.min(at, entry.bridge.length - 1)]);
	const lit = $derived(new Set(b.drivers ?? []));
	const covered = $derived(new Set(entry.bridge.flatMap((x) => x.drivers ?? [])));
	const fam = (s: string) => driverEntries.find((d) => d.slug === s)!.family;
</script>

<div class="bw">
	<div class="list" role="group" aria-label={lang === 'es' ? `Conceptos de ${entry.short}` : `${entry.short} concepts`}>
		{#each entry.bridge as x, i}
			<button type="button" class:is-on={i === at} aria-pressed={i === at} onclick={() => (at = i)} onpointerenter={(e) => e.pointerType === 'mouse' && (at = i)}>
				<strong>{x.theirs[lang]}</strong>
				<span>{x.bem[lang]}</span>
				<em>{(x.drivers ?? []).map((d) => driverDetails[d].short[lang]).join(' + ')}</em>
			</button>
		{/each}
	</div>
	<figure>
		<svg viewBox="-215 -215 430 430" aria-hidden="true">
			{#each RING as s, i}
				{@const m = mid(i, (R + r) / 2)}
				{@const o = mid(i, 12)}
				<g class="fam-{fam(s)}" class:lit={lit.has(s)} class:never={!covered.has(s)} style="--dx:{o.x}px;--dy:{o.y}px">
					<path d={arc(i)} />
					<text x={m.x} y={m.y} text-anchor="middle" dominant-baseline="middle">{driverDetails[s].short[lang]}</text>
				</g>
			{/each}
			<text class="hub" text-anchor="middle" dominant-baseline="middle">{entry.short}</text>
		</svg>
		{#if entry.bridgeNote}<figcaption>{entry.bridgeNote[lang]}</figcaption>{/if}
	</figure>
</div>

<style>
	.bw {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		gap: clamp(1.5rem, 4vw, 4rem);
		align-items: center;
	}
	.list {
		display: grid;
		gap: 0.4rem;
	}
	button {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 0.1rem 1rem;
		padding: 0.7rem 1rem;
		text-align: left;
		border: 1px solid transparent;
		border-radius: var(--r-sm);
		background: transparent;
		color: var(--c-ink);
		cursor: pointer;
		transition: background var(--d-fast);
	}
	button.is-on {
		background: var(--c-surface);
		border-color: var(--c-rule);
		box-shadow: var(--shadow-md);
	}
	strong {
		font-family: var(--f-display);
		font-weight: 600;
	}
	button span {
		grid-column: 1;
		font-size: var(--t-sm);
		line-height: 1.45;
		color: var(--c-ink-mid);
	}
	em {
		grid-row: 1;
		grid-column: 2;
		font-style: normal;
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		color: var(--c-lila);
		text-align: right;
	}
	figure {
		margin: 0;
	}
	svg {
		display: block;
		width: 100%;
		max-width: 27rem;
		margin-inline: auto;
		overflow: visible;
	}
	.fam-lila { --fam: var(--c-lila); --ink: #4a3d80; --tint: #dcd6ef; }
	.fam-verde { --fam: #3aab49; --ink: #237530; --tint: #d3eed7; }
	.fam-naranja { --fam: #f59928; --ink: #9a5606; --tint: #fde3c0; }
	.fam-rojo { --fam: #e9434b; --ink: #c22d35; --tint: #fbd3d5; }
	g {
		transition: transform var(--d-slow) var(--e-out);
	}
	path {
		fill: var(--tint);
		stroke: var(--fam);
		stroke-width: 2;
		transition: fill var(--d-base);
	}
	text {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: 14.5px;
		fill: var(--ink);
	}
	.never path {
		fill: transparent;
		stroke-dasharray: 5 5;
	}
	.lit {
		transform: translate(var(--dx), var(--dy));
	}
	.lit path {
		fill: var(--ink);
	}
	.lit text {
		fill: #fff;
	}
	.hub {
		font-size: 24px;
		font-weight: 700;
		fill: var(--c-ink);
	}
	figcaption {
		margin-top: var(--s-sm);
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink-mid);
	}
	@media (max-width: 820px) {
		.bw {
			grid-template-columns: minmax(0, 1fr);
		}
		figure {
			order: -1;
		}
	}
</style>
