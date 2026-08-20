<!--
	Diagrama conceptual del hero: la tesis del sitio en una imagen.

	Dos curvas sobre el mismo eje de tiempo:
	  · Extrínseca — pico alto y temprano, después decae hacia cero.
	  · Sistémica  — arranque más lento, se sostiene y compone.

	Es un diagrama CONCEPTUAL, no una gráfica de datos. No lleva números en
	el eje Y precisamente por eso: afirmar una forma es honesto, afirmar
	magnitudes sin medición no lo sería.
-->
<script lang="ts">
	import { onMount } from 'svelte';

	let { lang = 'es' }: { lang?: 'en' | 'es' } = $props();

	let visible = $state(false);
	let reduced = $state(false);

	onMount(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		// Un frame de margen para que la transición se registre.
		const id = requestAnimationFrame(() => (visible = true));
		return () => cancelAnimationFrame(id);
	});

	const t = $derived(
		{
			es: {
				extrinsic: 'Puntos y premios',
				systemic: 'Sistema BEM',
				peak: 'Novedad',
				collapse: 'Se apaga el incentivo',
				time: 'Tiempo',
				engagement: 'Interés sostenido',
				caption: 'Diagrama conceptual: forma de las curvas, no magnitudes medidas.'
			},
			en: {
				extrinsic: 'Points and prizes',
				systemic: 'BEM system',
				peak: 'Novelty',
				collapse: 'Incentive switched off',
				time: 'Time',
				engagement: 'Sustained interest',
				caption: 'Conceptual diagram: shape of the curves, not measured magnitudes.'
			}
		}[lang]
	);

	// Geometría del lienzo
	const W = 560;
	const H = 300;
	const PAD_L = 34;
	const PAD_R = 18;
	const PAD_T = 26;
	const PAD_B = 40;

	// Curva extrínseca: sube muy rápido, pico temprano, caída larga hacia el suelo.
	const extrinsicPath = `M ${PAD_L} ${H - PAD_B}
		C ${PAD_L + 40} ${H - PAD_B - 20}, ${PAD_L + 58} ${PAD_T + 4}, ${PAD_L + 96} ${PAD_T}
		C ${PAD_L + 140} ${PAD_T - 2}, ${PAD_L + 168} ${PAD_T + 78}, ${PAD_L + 220} ${H - PAD_B - 74}
		C ${PAD_L + 300} ${H - PAD_B - 30}, ${PAD_L + 380} ${H - PAD_B - 13}, ${W - PAD_R} ${H - PAD_B - 9}`;

	// Curva sistémica: arranque contenido, pendiente sostenida, sigue subiendo.
	const systemicPath = `M ${PAD_L} ${H - PAD_B}
		C ${PAD_L + 70} ${H - PAD_B - 8}, ${PAD_L + 120} ${H - PAD_B - 34}, ${PAD_L + 190} ${H - PAD_B - 78}
		C ${PAD_L + 270} ${H - PAD_B - 126}, ${PAD_L + 360} ${H - PAD_B - 168}, ${W - PAD_R} ${PAD_T + 22}`;
</script>

<figure class="curve" class:is-visible={visible} class:is-reduced={reduced}>
	<svg
		viewBox="0 0 {W} {H}"
		role="img"
		aria-label={lang === 'es'
			? 'Diagrama conceptual que compara dos curvas de interés en el tiempo: la de puntos y premios sube rápido y luego cae, la del sistema BEM sube más lento y se sostiene.'
			: 'Conceptual diagram comparing two interest curves over time: points and prizes rise fast then fall, the BEM system rises slower and sustains.'}
	>
		<!-- Retícula de plano técnico -->
		<g class="grid">
			{#each [0, 1, 2, 3] as i}
				<line
					x1={PAD_L}
					x2={W - PAD_R}
					y1={PAD_T + (i * (H - PAD_T - PAD_B)) / 3}
					y2={PAD_T + (i * (H - PAD_T - PAD_B)) / 3}
				/>
			{/each}
		</g>

		<!-- Ejes -->
		<line class="axis" x1={PAD_L} y1={PAD_T - 6} x2={PAD_L} y2={H - PAD_B} />
		<line class="axis" x1={PAD_L} y1={H - PAD_B} x2={W - PAD_R} y2={H - PAD_B} />

		<!-- Curva extrínseca -->
		<path class="line line--extrinsic" d={extrinsicPath} />
		<!-- Curva sistémica -->
		<path class="line line--systemic" d={systemicPath} />

		<!-- Punto de pico de la curva extrínseca -->
		<circle class="dot dot--extrinsic" cx={PAD_L + 96} cy={PAD_T} r="4" />
		<!-- Punto final de la curva sistémica -->
		<circle class="dot dot--systemic" cx={W - PAD_R} cy={PAD_T + 22} r="4" />

		<!-- Etiquetas de eje -->
		<text class="axis-label" x={PAD_L} y={H - 12} text-anchor="start">{t.time}</text>
		<text
			class="axis-label"
			x={-(PAD_T + 4)}
			y={13}
			transform="rotate(-90)"
			text-anchor="end">{t.engagement}</text
		>
	</svg>

	<!-- Leyenda en HTML: mejor control tipográfico y de reflow que <text> en SVG -->
	<figcaption>
		<ul class="legend">
			<li class="legend__item legend__item--extrinsic">
				<span class="legend__swatch" aria-hidden="true"></span>
				<span class="legend__name">{t.extrinsic}</span>
			</li>
			<li class="legend__item legend__item--systemic">
				<span class="legend__swatch" aria-hidden="true"></span>
				<span class="legend__name">{t.systemic}</span>
			</li>
		</ul>
		<p class="note">{t.caption}</p>
	</figcaption>
</figure>

<style>
	.curve {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: var(--s-sm);
		width: 100%;
	}

	svg {
		width: 100%;
		height: auto;
		overflow: visible;
	}

	.grid line {
		stroke: var(--c-rule);
		stroke-width: 1;
	}

	.axis {
		stroke: var(--c-ink-soft);
		stroke-width: 1;
	}

	.axis-label {
		font-family: var(--f-mono);
		font-size: 9px;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		fill: var(--c-ink-soft);
	}

	.line {
		fill: none;
		stroke-width: 2.5;
		stroke-linecap: round;
		/* 1400 supera con margen la longitud real de ambos trazos, así que
		   sirve como offset inicial para el efecto de dibujado. */
		stroke-dasharray: 1400;
		stroke-dashoffset: 1400;
	}

	.line--extrinsic {
		stroke: var(--c-ink-soft);
		stroke-dasharray: 5 5;
		stroke-dashoffset: 0;
		opacity: 0;
		transition: opacity var(--d-slow) var(--e-out) 120ms;
	}

	.line--systemic {
		stroke: var(--c-ember);
		stroke-width: 3;
		transition: stroke-dashoffset 1500ms var(--e-out) 340ms;
	}

	.dot {
		opacity: 0;
		transition: opacity var(--d-base) var(--e-out);
	}
	.dot--extrinsic {
		fill: var(--c-ink-soft);
		transition-delay: 760ms;
	}
	.dot--systemic {
		fill: var(--c-ember);
		transition-delay: 1700ms;
	}

	/* Estado revelado */
	.is-visible .line--extrinsic {
		opacity: 1;
	}
	.is-visible .line--systemic {
		stroke-dashoffset: 0;
	}
	.is-visible .dot {
		opacity: 1;
	}

	/* Sin animación: todo presente desde el primer frame */
	.is-reduced .line,
	.is-reduced .dot {
		transition: none;
		stroke-dashoffset: 0;
		opacity: 1;
	}

	figcaption {
		display: flex;
		flex-direction: column;
		gap: var(--s-2xs);
	}

	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-sm) var(--s-md);
	}

	.legend__item {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.legend__swatch {
		width: 18px;
		height: 3px;
		border-radius: 2px;
		flex: none;
	}

	.legend__item--extrinsic .legend__swatch {
		background: repeating-linear-gradient(
			to right,
			var(--c-ink-soft) 0 4px,
			transparent 4px 8px
		);
	}
	.legend__item--systemic .legend__swatch {
		background: var(--c-ember);
	}

	.legend__name {
		font-family: var(--f-mono);
		font-size: var(--t-xs);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--c-ink-mid);
	}

	.note {
		font-family: var(--f-mono);
		font-size: 0.68rem;
		line-height: 1.5;
		letter-spacing: 0.02em;
		color: var(--c-ink-soft);
		max-width: none;
	}
</style>
