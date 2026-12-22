<!--
	Rueda de los siete drivers, con las familias de color del logo. Los
	botones reales son los de la rueda (teclado incluido); el panel cuenta
	cada driver con el caso canónico del libro (mapeo_producto_drivers).
-->
<script lang="ts">
	import { driverEntries } from '$lib/content/framework';
	import { driverDetails } from '$lib/content/experience';
	import { inView } from './reveal';
	import { note } from './sound';
	import { journey } from '$lib/journey.svelte';
	import { RING, arc, mid, R, r } from './wheel';

	let { lang = 'es', link = true }: { lang?: 'es' | 'en'; link?: boolean } = $props();

	/* Orden de la infografía oficial («Framework Infografia.pdf»), en sentido
	   horario: a la derecha los drivers dependientes de otros o del entorno,
	   a la izquierda los de aprendizaje. */
	const ring = RING.map((slug) => driverEntries.find((e) => e.slug === slug)!);

	let at = $state(0);
	let auto = $state(true);
	let seen = $state(false);
	let sound = $state(false);
	const played = new Set<number>();
	const d = $derived(ring[at]);
	const x = $derived(driverDetails[d.slug]);

	/* Recorre la rueda sola hasta que alguien la toca. */
	$effect(() => {
		if (!auto || !seen || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const id = setInterval(() => (at = (at + 1) % 7), 4200);
		return () => clearInterval(id);
	});

	const t = $derived(
		{
			es: { book: 'Si fuera un libro', design: 'Se diseña con', arch: 'Subarquetipos', more: 'Ver los siete drivers a fondo', group: 'Los siete drivers', on: 'Oír la rueda', off: 'Silenciar la rueda', hint: 'Toca los siete.' },
			en: { book: 'If it were a book', design: 'You design for it with', arch: 'Sub-archetypes', more: 'See the seven drivers in depth', group: 'The seven drivers', on: 'Hear the wheel', off: 'Mute the wheel', hint: 'Play all seven.' }
		}[lang]
	);

	function choose(i: number) {
		at = i;
		auto = false;
		if (!sound) return;
		note(i);
		played.add(i);
		if (played.size >= 4) journey.moved('hedonism');
	}
	/* Encender el sonido toca la escala completa, como en el video. */
	function hear() {
		sound = !sound;
		auto = false;
		if (sound) RING.forEach((_, i) => note(i, i * 0.13));
	}
	function key(e: KeyboardEvent, i: number) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			choose(i);
		}
	}
</script>

<div class="wheel fam-{d.family}" use:inView={(v) => (seen = v)}>
	<div class="dial">
	<svg viewBox="-215 -215 430 430" role="group" aria-label={t.group}>
		{#each ring as e, i}
			{@const m = mid(i, (R + r) / 2)}
			{@const o = mid(i, 14)}
			<g
				class="seg fam-{e.family}"
				class:is-on={i === at}
				style="--dx:{o.x}px;--dy:{o.y}px"
				role="button"
				tabindex="0"
				aria-pressed={i === at}
				aria-label={e.name[lang]}
				onclick={() => choose(i)}
				onkeydown={(ev) => key(ev, i)}
			>
				<path d={arc(i)} />
				<text x={m.x} y={m.y} text-anchor="middle" dominant-baseline="middle">{driverDetails[e.slug].short[lang]}</text>
			</g>
		{/each}
		<image href="/bem-logo.png" x="-62" y="-62" width="124" height="124" />
	</svg>
	<p class="hear">
		<button type="button" aria-pressed={sound} onclick={hear}>
			<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" />{#if sound}<path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />{:else}<path d="m16 9 5 6m0-6-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />{/if}</svg>
			{sound ? t.off : t.on}
		</button>
		{#if sound}<span>{t.hint}</span>{/if}
	</p>
	</div>

	<div class="panel">
		{#key at}
			<div class="panel__in">
				<h3>{d.name[lang]}</h3>
				<p class="voice">{x.voice[lang]}</p>
				<p>{d.summary[lang]}</p>
				<dl>
					<div><dt>{t.book}</dt><dd>{x.book[lang]}</dd></div>
					<div><dt>{t.design}</dt><dd>{x.design[lang]}</dd></div>
				</dl>
				<p class="breaks">{x.breaks[lang]}</p>
			</div>
		{/key}
		{#if link}<a class="u-arrow panel__link" href={`/${lang}/framework#drivers`}>{t.more}</a>{/if}
	</div>
</div>

<style>
	.wheel {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
		gap: clamp(1.5rem, 4vw, 4rem);
		align-items: center;
	}
	.fam-lila {
		--fam: var(--c-lila);
		--ink: #4a3d80;
		--tint: #dcd6ef;
	}
	.fam-verde {
		--fam: #3aab49;
		--ink: #237530;
		--tint: #d3eed7;
	}
	.fam-naranja {
		--fam: #f59928;
		--ink: #9a5606;
		--tint: #fde3c0;
	}
	.fam-rojo {
		--fam: #e9434b;
		--ink: #c22d35;
		--tint: #fbd3d5;
	}
	.hear {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 0.8rem;
		margin: 0.5rem 0 0;
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
	}
	.hear button {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 44px;
		padding: 0 1.1rem;
		border: 1px solid var(--c-rule);
		border-radius: 999px;
		background: var(--c-surface);
		color: var(--c-ink);
		font: 600 var(--t-sm) var(--f-display);
		cursor: pointer;
	}
	.hear button:hover {
		border-color: var(--c-ember);
	}
	.dial > svg {
		display: block;
		width: 100%;
		max-width: 30rem;
		margin-inline: auto;
		overflow: visible;
	}
	.seg {
		cursor: pointer;
		outline: none;
		transition: transform var(--d-slow) var(--e-spring, var(--e-out));
	}
	.seg path {
		fill: var(--tint);
		stroke: var(--fam);
		stroke-width: 2;
		transition: fill var(--d-base);
	}
	.seg text {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: 14.5px;
		fill: var(--ink);
		pointer-events: none;
	}
	.seg:not(.is-on):hover path {
		fill: color-mix(in srgb, var(--fam) 45%, #fff);
	}
	.seg:focus-visible path {
		stroke-width: 5;
	}
	.seg.is-on {
		transform: translate(var(--dx), var(--dy));
	}
	.seg.is-on path {
		fill: var(--ink);
	}
	.seg.is-on text {
		fill: #fff;
	}
	.panel {
		min-height: 27rem;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
	.panel__in {
		animation: in 420ms var(--e-out);
	}
	@keyframes in {
		from {
			opacity: 0;
			transform: translateX(18px);
		}
	}
	h3 {
		font-size: var(--t-xl);
	}
	.voice {
		font-family: var(--f-prose);
		font-style: italic;
		font-size: var(--t-lg);
		color: var(--c-ink-mid);
		margin-block: 0.4rem var(--s-sm);
	}
	dl {
		margin: var(--s-sm) 0;
		display: grid;
		gap: 0.8rem;
	}
	dt {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
	}
	dd {
		margin: 0;
		color: var(--c-ink-mid);
		line-height: 1.55;
	}
	.breaks {
		padding: 0.7rem 1rem;
		border-radius: var(--r-sm);
		background: var(--tint);
		color: #2a2540;
		line-height: 1.5;
	}
	.panel__link {
		margin-top: var(--s-sm);
		font-weight: 600;
	}
	@media (max-width: 820px) {
		.wheel {
			grid-template-columns: 1fr;
		}
		.panel {
			justify-content: flex-start;
		}
	}
</style>
