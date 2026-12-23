<!-- Treinta días de intentos: promedio histórico y promedio de los últimos cinco días.
     Datos ilustrativos. Dos gráficas con la misma escala; la línea vertical es el día elegido. -->
<script lang="ts">
	let { lang, ondone }: { lang: 'es' | 'en'; ondone?: () => void } = $props();
	const HITS = [2, 1, 3, 2, 2, 3, 2, 4, 3, 2, 3, 4, 3, 4, 3, 5, 4, 5, 6, 5, 7, 6, 8, 7, 8, 9, 8, 9, 9, 9];
	const avg = (a: number[]) => (a.reduce((x, y) => x + y, 0) / a.length) * 10;
	const all = HITS.map((_, i) => avg(HITS.slice(0, i + 1)));
	const win = HITS.map((_, i) => avg(HITS.slice(Math.max(0, i - 4), i + 1)));
	const t = $derived(
		{
			es: {
				names: ['Promedio desde el día 1', 'Últimos cinco días'],
				day: 'Día',
				hit: 'de aciertos',
				read: (d: number, a: number, w: number) =>
					d < 10
						? 'Por ahora las dos dicen lo mismo, porque la persona está empezando.'
						: w - a < 12
							? 'Empiezan a separarse, y la de la derecha se entera primero.'
							: w < 75
								? 'La persona ya mejoró, pero el promedio de siempre sigue cargando los errores de la primera semana.'
								: `Hoy acierta casi siempre. El promedio dice ${Math.round(a)} %, y con ese dato alguien le asignaría otra vez el curso básico.`,
				table: 'Ver los datos',
				th: ['Día', 'Aciertos de 10', 'Desde el día 1', 'Últimos cinco'],
				note: 'Datos ilustrativos, diez intentos por día.'
			},
			en: {
				names: ['Average since day 1', 'Last five days'],
				day: 'Day',
				hit: 'correct',
				read: (d: number, a: number, w: number) =>
					d < 10
						? 'For now both say the same, because the person is just starting.'
						: w - a < 12
							? 'They begin to separate, and the one on the right notices first.'
							: w < 75
								? 'The person has already improved, but the all-time average still carries the errors of the first week.'
								: `Today they are right almost every time. The average says ${Math.round(a)}%, and with that figure someone would send them back to the basic course.`,
				table: 'See the data',
				th: ['Day', 'Correct out of 10', 'Since day 1', 'Last five'],
				note: 'Illustrative data, ten attempts per day.'
			}
		}[lang]
	);
	let d = $state(8);
	const X = (i: number) => 34 + (i / 29) * 262;
	const Y = (v: number) => 128 - v * 1.12;
	const path = (s: number[], n: number) => s.slice(0, n).map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
	const pct = (v: number) => `${Math.round(v)}${lang === 'es' ? ' %' : '%'}`;
</script>

<div class="lb">
	<div class="lb-grid">
		{#each [all, win] as s, k}
			<figure>
				<figcaption class="lb-title">{t.names[k]}</figcaption>
				<p class="num"><strong class="u-nums">{pct(s[d - 1])}</strong> <span class="lb-small">{t.hit}</span></p>
				<svg viewBox="0 0 310 152" role="img" aria-label={`${t.names[k]}, ${t.day} ${d}: ${pct(s[d - 1])}`}>
					{#each [0, 50, 100] as g}<path d="M34 {Y(g)}H296" class="grid" /><text x="28" y={Y(g) + 4} text-anchor="end">{g}</text>{/each}
					{#each [1, 15, 30] as g}<text x={X(g - 1)} y="148" text-anchor="middle">{g}</text>{/each}
					<path d={path(s, 30)} class="ghost" />
					<path d={path(s, d)} class="line" />
					<path d="M{X(d - 1)} {Y(100)}V{Y(0)}" class="cur" />
					<circle cx={X(d - 1)} cy={Y(s[d - 1])} r="6" />
				</svg>
			</figure>
		{/each}
	</div>
	<label><span>{t.day} <b class="u-nums">{d}</b></span><input type="range" min="1" max="30" bind:value={d} oninput={() => d >= 27 && ondone?.()} /></label>
	<div class="lb-out" aria-live="polite"><p>{t.read(d, all[d - 1], win[d - 1])}</p></div>
	<details>
		<summary>{t.table}</summary>
		<div class="tbl">
			<table>
				<thead><tr>{#each t.th as h}<th scope="col">{h}</th>{/each}</tr></thead>
				<tbody>{#each HITS as h, i}<tr><td>{i + 1}</td><td>{h}</td><td>{pct(all[i])}</td><td>{pct(win[i])}</td></tr>{/each}</tbody>
			</table>
		</div>
	</details>
	<p class="lb-note">{t.note}</p>
</div>

<style>
	figure {
		margin: 0;
	}
	.num strong {
		font-family: var(--f-display);
		font-size: var(--t-2xl);
		line-height: 1.2;
	}
	svg {
		display: block;
		width: 100%;
		overflow: visible;
	}
	text {
		font-size: 11px;
		fill: var(--c-ink-soft);
	}
	path {
		fill: none;
	}
	.grid {
		stroke: var(--c-rule);
		stroke-width: 1;
	}
	.ghost {
		stroke: #ded8ee;
		stroke-width: 2;
	}
	.line {
		stroke: var(--c-ember);
		stroke-width: 2.5;
		stroke-linejoin: round;
	}
	.cur {
		stroke: var(--c-ink-soft);
		stroke-width: 1;
		stroke-dasharray: 3 4;
	}
	circle {
		fill: var(--c-ember);
		stroke: var(--c-surface);
		stroke-width: 2;
	}
	label {
		display: grid;
		gap: 0.3rem;
		margin-top: var(--s-md);
		font-size: var(--t-sm);
	}
	input {
		width: 100%;
		height: 2rem;
		accent-color: var(--c-ember);
	}
	.lb-out {
		min-height: 6rem;
		margin-top: 0.6rem;
	}
	details {
		margin-top: var(--s-sm);
		font-size: var(--t-sm);
	}
	summary {
		cursor: pointer;
		min-height: 2rem;
	}
	.tbl {
		max-height: 16rem;
		overflow: auto;
	}
	table {
		width: 100%;
		border-collapse: collapse;
		font-variant-numeric: tabular-nums;
	}
	th,
	td {
		padding: 0.35rem 0.5rem;
		text-align: left;
		border-bottom: 1px solid var(--c-rule);
	}
</style>
