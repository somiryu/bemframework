<!--
	Laboratorio de feedback: para el cronómetro en 3 segundos sin verlo, con
	tres diseños de feedback. Los números del final son los del visitante,
	medidos en su navegador; no se envían ni se guardan.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { journey } from '$lib/journey.svelte';

	let { lang = 'es' }: { lang?: 'es' | 'en' } = $props();

	const TARGET = 3000;
	const TRIES = 3;
	let mode = $state(0);
	let running = $state(false);
	let runs = $state<number[][]>([[], [], []]);
	let t0 = 0;
	let guard: ReturnType<typeof setTimeout> | undefined;

	const cur = $derived(runs[mode]);
	const finished = $derived(runs.every((r) => r.length === TRIES));
	const modeDone = $derived(cur.length === TRIES);
	const last = $derived(cur.at(-1));
	const err = (r: number[]) => r.reduce((a, b) => a + Math.abs(b), 0) / r.length;

	const t = $derived(
		{
			es: {
				task: 'Cuenta tres segundos en tu cabeza, sin mirar el reloj.',
				start: 'Empezar',
				stop: 'Parar',
				again: 'Otra vez',
				modes: ['Sin feedback', 'Con puntos', 'Con información'],
				blurb: [
					'El sistema registra tu intento y no te dice nada.',
					'El sistema celebra cada intento con puntos.',
					'El sistema te dice cuánto te faltó y hacia dónde.'
				],
				silent: 'Intento registrado.',
				points: ['¡Bien! +100', '¡Genial! +100', '¡Imparable! +100'],
				early: 'Paraste {s} s antes. Cuenta más despacio.',
				late: 'Te pasaste {s} s. Cuenta más rápido.',
				hit: '¡Casi exacto! Sólo {s} s de diferencia. Quédate con ese ritmo.',
				next: 'Siguiente ronda',
				idle: 'Tres rondas de tres intentos',
				results: 'Tu error promedio, ronda por ronda',
				best: 'Con información fallaste menos. Los puntos te felicitaban aunque lo hicieras mal, así que no había mucho que aprender de ellos.',
				mixed: 'Esta vez la información no te dio tu mejor ronda. La suerte y la práctica también cuentan, y por eso en BEM probamos cada diseño antes de creerle.',
				reset: 'Volver a jugar',
				gfr: ['Meta', 'Parar en 3 segundos', 'Feedback', 'Recompensa', 'Lo que sentiste cuando casi lo logras. Eso pasó en tu cabeza, y ningún sistema te lo puede entregar.'],
				sec: 's',
				private: 'Tus tiempos se quedan en este navegador.'
			},
			en: {
				task: 'Count three seconds in your head, without looking at the clock.',
				start: 'Start',
				stop: 'Stop',
				again: 'Again',
				modes: ['No feedback', 'With points', 'With information'],
				blurb: [
					'The system records your attempt and tells you nothing.',
					'The system celebrates every attempt with points.',
					'The system tells you how far off you were, and which way.'
				],
				silent: 'Attempt recorded.',
				points: ['Nice! +100', 'Great! +100', 'Unstoppable! +100'],
				early: 'You stopped {s} s early. Count more slowly.',
				late: 'You went {s} s over. Count faster.',
				hit: 'Almost exact! Only {s} s off. Keep that rhythm.',
				next: 'Next round',
				idle: 'Three rounds of three attempts',
				results: 'Your average error, round by round',
				best: 'With information you missed by less. The points congratulated you even when you did badly, so there wasn’t much to learn from them.',
				mixed: 'This time information didn’t give you your best round. Luck and practice count too, which is why in BEM we test every design before believing in it.',
				reset: 'Play again',
				gfr: ['Goal', 'Stop at 3 seconds', 'Feedback', 'Reward', 'What you felt when you almost got it. That happened in your head, and no system can hand it to you.'],
				sec: 's',
				private: 'Your times stay in this browser.'
			}
		}[lang]
	);

	const fmt = (ms: number) => (Math.abs(ms) / 1000).toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

	const message = $derived.by(() => {
		if (last === undefined) return t.blurb[mode];
		if (mode === 0) return t.silent;
		if (mode === 1) return t.points[cur.length - 1];
		const m = Math.abs(last) < 150 ? t.hit : last < 0 ? t.early : t.late;
		return m.replace('{s}', fmt(last));
	});

	function press() {
		if (!running) {
			running = true;
			t0 = performance.now();
			guard = setTimeout(press, 9000);
			return;
		}
		clearTimeout(guard);
		running = false;
		runs[mode].push(performance.now() - t0 - TARGET);
		if (runs[2].length === TRIES && err(runs[2]) < err(runs[0])) journey.moved('mastery');
	}
	function reset() {
		runs = [[], [], []];
		mode = 0;
	}
	onMount(() => () => clearTimeout(guard));

	const worst = $derived(finished ? Math.max(...runs.map(err), 1) : 1);
	const infoBest = $derived(finished && err(runs[2]) <= err(runs[0]) && err(runs[2]) <= err(runs[1]));
</script>

<div class="lab">
	<ol class="rounds">
		{#each t.modes as m, i}
			<li class:is-on={mode === i && !finished} class:is-done={runs[i].length === TRIES}>
				<span>{m}</span>
				<i aria-hidden="true">{#each Array(TRIES) as _, k}<b class:full={runs[i].length > k}></b>{/each}</i>
			</li>
		{/each}
	</ol>

	{#if !finished}
		<div class="play">
			<p class="task">{t.task}</p>
			{#if modeDone}
				<button type="button" class="big" onclick={() => mode++}>{t.next}</button>
			{:else}
				<button type="button" class="big" class:running onclick={press}>{running ? t.stop : cur.length ? t.again : t.start}</button>
			{/if}
			{#key `${mode}-${cur.length}-${running}`}
				<p class="msg" class:msg--points={mode === 1 && last !== undefined && !running} aria-live="polite">{running ? '…' : message}</p>
			{/key}
			{#if mode === 2 && cur.length}
				<svg class="track" viewBox="0 0 300 34" aria-hidden="true">
					<line x1="10" x2="290" y1="17" y2="17" />
					<line class="goal" x1="150" x2="150" y1="4" y2="30" />
					{#each cur as v, i}
						<circle cx={150 + Math.max(-1, Math.min(1, v / 1800)) * 135} cy="17" r={i === cur.length - 1 ? 8 : 5} opacity={i === cur.length - 1 ? 1 : 0.4} />
					{/each}
				</svg>
			{/if}
		</div>
	{:else}
		<div class="end">
			<h3>{t.results}</h3>
			<ul>
				{#each runs as r, i}
					<li>
						<span>{t.modes[i]}</span>
						<i class="bar" class:bar--info={i === 2} style="--w:{Math.max(3, (err(r) / worst) * 100)}%"></i>
						<strong class="u-nums">{fmt(err(r))} {t.sec}</strong>
					</li>
				{/each}
			</ul>
			<p class="verdict">{infoBest ? t.best : t.mixed}</p>
			<dl>
				<div><dt>{t.gfr[0]}</dt><dd>{t.gfr[1]}</dd></div>
				<div><dt>{t.gfr[2]}</dt><dd>{t.blurb[2]}</dd></div>
				<div><dt>{t.gfr[3]}</dt><dd>{t.gfr[4]}</dd></div>
			</dl>
			<button type="button" class="btn btn--secondary" onclick={reset}>{t.reset}</button>
		</div>
	{/if}
	<p class="private">{t.private}</p>
</div>

<style>
	.lab {
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-md);
		box-shadow: var(--shadow-lg);
		padding: clamp(1.1rem, 3vw, 2rem);
		color: var(--c-ink);
	}
	.rounds {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.5rem;
	}
	.rounds li {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.4rem;
		padding-top: 0.5rem;
		border-top: 3px solid var(--c-rule);
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		line-height: 1.25;
		color: var(--c-ink-soft);
	}
	.rounds .is-on,
	.rounds .is-done {
		border-color: var(--c-ember);
		color: var(--c-ink);
	}
	.rounds i {
		display: flex;
		gap: 0.3rem;
	}
	.rounds b {
		width: 0.6rem;
		height: 0.6rem;
		border-radius: 50%;
		background: var(--c-rule);
	}
	.rounds .full {
		background: var(--c-ember);
	}
	.play {
		min-height: 24rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--s-sm);
		text-align: center;
	}
	.task {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-lg);
		line-height: 1.3;
		margin: 0;
		max-width: 20ch;
	}
	.big {
		width: 9.5rem;
		height: 9.5rem;
		padding: 1rem;
		border-radius: 50%;
		border: 0;
		background: var(--c-ember);
		color: #fff;
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-md);
		line-height: 1.2;
		cursor: pointer;
		box-shadow: 0 10px 0 #3a2f68;
		transition: transform 90ms, box-shadow 90ms;
		touch-action: manipulation;
	}
	.big:hover {
		background: #6a59ad;
	}
	.big:active,
	.big.running {
		transform: translateY(8px);
		box-shadow: 0 2px 0 #3a2f68;
	}
	.big.running {
		background: #2a2540;
	}
	.msg {
		min-height: 3em;
		margin: var(--s-xs) 0 0;
		max-width: 32ch;
		line-height: 1.5;
	}
	.msg--points {
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-xl);
		animation: pop 420ms var(--e-spring, ease-out);
	}
	@keyframes pop {
		from {
			transform: scale(0.4);
			opacity: 0;
		}
	}
	.track {
		width: min(100%, 20rem);
	}
	.track line {
		stroke: var(--c-rule);
		stroke-width: 3;
	}
	.track .goal {
		stroke: var(--c-ink);
	}
	.track circle {
		fill: var(--c-ember);
	}
	.end {
		padding-top: var(--s-md);
		min-height: 24rem;
	}
	.end h3 {
		font-size: var(--t-lg);
	}
	.end ul {
		list-style: none;
		padding: 0;
		margin: var(--s-sm) 0;
		display: grid;
		gap: 0.6rem;
	}
	.end li {
		display: grid;
		grid-template-columns: 9rem 1fr 4.5rem;
		align-items: center;
		gap: 0.7rem;
		font-size: var(--t-sm);
	}
	.bar {
		height: 1.3rem;
		width: var(--w);
		border-radius: 4px;
		background: var(--c-ink-soft);
		transform-origin: left;
		animation: grow 800ms var(--e-out);
	}
	.bar--info {
		background: var(--c-ember);
	}
	@keyframes grow {
		from {
			transform: scaleX(0);
		}
	}
	.verdict {
		font-size: var(--t-md);
		line-height: 1.55;
	}
	dl {
		display: grid;
		gap: 0.6rem;
		margin: var(--s-sm) 0 var(--s-md);
		font-size: var(--t-sm);
	}
	dl div {
		display: grid;
		grid-template-columns: 7rem 1fr;
		gap: 0.7rem;
	}
	dt {
		font-family: var(--f-display);
		font-weight: 700;
	}
	dd {
		margin: 0;
		color: var(--c-ink-mid);
		line-height: 1.5;
	}
	.private {
		margin: var(--s-sm) 0 0;
		font-size: var(--t-xs);
		color: var(--c-ink-soft);
		text-align: center;
	}
	@media (max-width: 480px) {
		.end li {
			grid-template-columns: 1fr auto;
		}
		.bar {
			grid-row: 2;
			grid-column: 1 / -1;
		}
	}
</style>
