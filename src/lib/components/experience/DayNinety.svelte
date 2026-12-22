<!--
	Día 90: con presupuesto para tres piezas, arma un sistema y mira quién
	sigue ahí cuando se apagan los premios. Reglas y textos en
	$lib/content/dayNinety.ts. Todo ocurre en el navegador.
-->
<script lang="ts">
	import { onDestroy, onMount, tick } from 'svelte';
	import { inView } from './reveal';
	import { gameCases, pieces, simulate, voice, reading, hint, people, BUDGET, DAYS, GOAL, PEOPLE, PRIZES_OFF, type PieceId, type Run, type Fate } from '$lib/content/dayNinety';
	import { driverDetails } from '$lib/content/experience';
	import type { DriverSlug } from '$lib/content/drivers';
	import { journey } from '$lib/journey.svelte';
	import PieceIcon from './PieceIcon.svelte';
	import Idea from './Idea.svelte';

	let { lang = 'es', level = 3 }: { lang?: 'es' | 'en'; level?: 2 | 3 } = $props();

	type Step = 'case' | 'build' | 'run' | 'end';
	let step = $state<Step>('case');
	let caseId = $state('');
	let picks = $state<PieceId[]>([]);
	let run = $state<Run | null>(null);
	let before = $state<Run | null>(null);
	let tries = $state(0);
	let day = $state(0);
	let shown = $state<Fate | null>(null);
	let tip = $state(false);
	let sheet = $state(false);
	let who = $state('');
	let copied = $state<'' | 'sheet' | 'link'>('');
	let invited = $state(false);
	let canvas = $state<HTMLCanvasElement>();
	let root: HTMLElement;
	let raf = 0;

	const kase = $derived(gameCases.find((c) => c.id === caseId));
	const FAM: Record<DriverSlug, string> = { identity: '#5e4e9d', empowerment: '#3aab49', discovery: '#3aab49', relatedness: '#f59928', mastery: '#f59928', efficiency: '#e9434b', hedonism: '#e9434b' };
	const H = $derived(`h${level}`);

	const t = $derived(
		{
			es: {
				steps: ['El caso', 'Tu sistema', 'Noventa días'],
				pick: '¿A quién vas a ayudar?',
				take: 'Tomar este caso',
				build: 'Tu presupuesto alcanza para tres piezas',
				goal: `Meta: que ${GOAL} de ${PEOPLE} personas sigan ahí el día 90. El día 60 se apagan los premios.`,
				left: (n: number) => (n === 0 ? 'Sistema listo' : n === 1 ? 'Te queda una pieza' : `Te quedan ${n} piezas`),
				go: 'Que pasen 90 días',
				other: 'Cambiar de caso',
				day: 'Día',
				here: (n: number) => (n === 1 ? 'sigue aquí' : 'siguen aquí'),
				goalS: `Meta: ${GOAL}`,
				d60: ': se apagan los premios',
				skip: 'Ir al día 90',
				off: 'Se apagan los premios',
				won: 'Tu sistema llegó al día 90',
				lost: 'Tu sistema no llegó',
				of: `de ${PEOPLE} personas`,
				vs: (d: number) => (d > 0 ? `${d} más que en tu intento anterior.` : d < 0 ? `${-d} menos que en tu intento anterior.` : 'Igual que en tu intento anterior.'),
				ghost: 'Intento anterior',
				now: 'Este intento',
				crowd: 'Las 60 personas, según lo que buscan',
				tap: 'Toca a alguien y escucha qué pasó.',
				left1: 'se fue el día',
				never: 'no llegó a entrar',
				stayed: 'sigue ahí el día 90',
				change: 'Cambiar una pieza',
				tip: 'Dame una pista',
				make: 'Llevarme este diseño',
				dares: 'Si quieres más difícil',
				dare2: 'Llega a la meta con sólo dos piezas.',
				dareP: 'Llega a la meta con los puntos puestos.',
				done: 'Logrado',
				sheetT: 'Tu hipótesis de diseño',
				if: 'Si',
				entonces: 'entonces es más probable que',
				first: 'Lo primero que probaría esta semana',
				watch: 'Lo que vigilaría',
				watchT: 'Quién deja de venir y qué dice. Pregúntales antes de cambiar el diseño.',
				whoL: '¿Con quién lo vas a probar? (opcional)',
				whoP: 'Ej.: con las doce personas de mi equipo de soporte',
				copy: 'Copiar',
				copied: 'Copiado',
				link: 'Retar a alguien',
				linked: 'Enlace copiado',
				talk: 'Hablarlo con Javier',
				invited: 'Alguien te compartió este diseño. Hazlo pasar los 90 días y mejóralo.',
				you: 'Y a ti, mientras jugabas, te movió:',
				youB: 'Ver cómo está diseñado',
				note: 'Simulación ilustrativa: las personas son ficticias y las reglas vienen de los principios de BEM, no de datos medidos. Con gente real, tu diseño es una hipótesis.',
				canvas: 'Sesenta personas alrededor de tu sistema. Cada color es el driver que más busca cada una.',
				chart: 'Personas activas del día 0 al día 90'
			},
			en: {
				steps: ['The case', 'Your system', 'Ninety days'],
				pick: 'Who are you going to help?',
				take: 'Take this case',
				build: 'Your budget covers three pieces',
				goal: `Goal: ${GOAL} of ${PEOPLE} people still there on day 90. On day 60 the prizes are switched off.`,
				left: (n: number) => (n === 0 ? 'System ready' : n === 1 ? 'One piece left' : `${n} pieces left`),
				go: 'Let 90 days pass',
				other: 'Change the case',
				day: 'Day',
				here: () => 'still here',
				goalS: `Goal: ${GOAL}`,
				d60: ': prizes switched off',
				skip: 'Go to day 90',
				off: 'Prizes switched off',
				won: 'Your system made it to day 90',
				lost: 'Your system did not make it',
				of: `of ${PEOPLE} people`,
				vs: (d: number) => (d > 0 ? `${d} more than in your last attempt.` : d < 0 ? `${-d} fewer than in your last attempt.` : 'Same as your last attempt.'),
				ghost: 'Last attempt',
				now: 'This attempt',
				crowd: 'The 60 people, by what they look for',
				tap: 'Tap someone and hear what happened.',
				left1: 'left on day',
				never: 'never joined',
				stayed: 'still there on day 90',
				change: 'Change a piece',
				tip: 'Give me a hint',
				make: 'Take this design with me',
				dares: 'If you want it harder',
				dare2: 'Reach the goal with only two pieces.',
				dareP: 'Reach the goal with points on the table.',
				done: 'Done',
				sheetT: 'Your design hypothesis',
				if: 'If',
				entonces: 'then it is more likely that they',
				first: 'What I would test first this week',
				watch: 'What I would keep an eye on',
				watchT: 'Who stops coming and what they say. Ask them before you change the design.',
				whoL: 'Who will you test it with? (optional)',
				whoP: 'E.g. the twelve people on my support team',
				copy: 'Copy',
				copied: 'Copied',
				link: 'Challenge someone',
				linked: 'Link copied',
				talk: 'Talk it over with Javier',
				invited: 'Someone shared this design with you. Run it through the 90 days and improve it.',
				you: 'And you, while playing, were moved by:',
				youB: 'See how it is designed',
				note: 'Illustrative simulation: the people are fictional and the rules come from BEM principles, not measured data. With real people, your design is a hypothesis.',
				canvas: 'Sixty people around your system. Each colour is the driver each person looks for most.',
				chart: 'Active people from day 0 to day 90'
			}
		}[lang]
	);

	/* Retos opcionales: se recuerdan mientras dura la visita. */
	let dares = $state({ two: false, points: false });

	async function go(s: Step) {
		step = s;
		await tick();
		root.querySelector<HTMLElement>('[data-focus]')?.focus({ preventScroll: true });
		const top = root.getBoundingClientRect().top;
		if (top < 0 || top > innerHeight * 0.5) root.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
	}
	function take(id: string) {
		if (id !== caseId) {
			before = run = null;
			tries = 0;
		}
		caseId = id;
		journey.moved('identity');
		go('build');
	}
	function toggle(id: PieceId) {
		if (picks.includes(id)) picks = picks.filter((p) => p !== id);
		else if (picks.length < BUDGET) picks = [...picks, id];
	}

	async function play() {
		before = run;
		run = simulate(caseId, picks);
		tries++;
		shown = null;
		tip = sheet = false;
		day = 0;
		await go('run');
		if (tries === 1) journey.moved('efficiency');
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
		start();
	}
	function finish() {
		cancelAnimationFrame(raf);
		day = DAYS;
		const r = run!;
		if (r.stay >= GOAL) {
			if (r.picks.length === 2) dares.two = true;
			if (r.picks.includes('points')) dares.points = true;
		}
		if (before && r.stay > before.stay) journey.moved('mastery');
		step = 'end';
		tick().then(() => paint(DAYS + 8, performance.now()));
	}

	/* ---------- La sala, vista desde arriba ---------- */
	const spots = people.map((p) => ({ a: p.i * 2.39996, r: 0.3 + 0.7 * Math.sqrt((p.i + 0.5) / PEOPLE), out: p.i * 2.39996 + (p.rank - 0.5) }));
	const ease = (x: number) => ((x = Math.max(0, Math.min(1, x))), x * x * (3 - 2 * x));

	function paint(d: number, now: number) {
		const cv = canvas;
		if (!cv || !run) return;
		const dpr = Math.min(devicePixelRatio || 1, 2);
		const W = cv.clientWidth;
		const h = cv.clientHeight;
		if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(h * dpr)) {
			cv.width = Math.round(W * dpr);
			cv.height = Math.round(h * dpr);
		}
		const c = cv.getContext('2d')!;
		c.setTransform(dpr, 0, 0, dpr, 0, 0);
		c.clearRect(0, 0, W, h);
		const cx = W / 2;
		const cy = h / 2;
		const hub = Math.min(W, h) * 0.13;
		const rx = Math.min(W * 0.43, h * 0.95);
		const ry = h * 0.42;
		const lit = d < PRIZES_OFF && run.picks.some((p) => pieces.find((x) => x.id === p)!.pull);

		/* La mesa heptagonal */
		c.beginPath();
		for (let i = 0; i < 7; i++) {
			const a = -Math.PI / 2 + (i * 2 * Math.PI) / 7;
			c[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * hub * 1.25, cy + Math.sin(a) * hub * 1.25);
		}
		c.closePath();
		c.fillStyle = '#241d3f';
		c.fill();
		c.fillStyle = '#fff';
		c.textAlign = 'center';
		c.textBaseline = 'middle';
		c.font = `600 ${hub * 0.34}px Poppins, sans-serif`;
		c.fillText(t.day, cx, cy - hub * 0.42);
		c.font = `700 ${hub * 0.82}px Poppins, sans-serif`;
		c.fillText(String(Math.min(DAYS, Math.floor(d))), cx, cy + hub * 0.22);

		const s = Math.max(4.6, Math.min(W, 900) * 0.0095);
		for (const f of run.fates) {
			const p = spots[f.person.i];
			if (f.enter < 0) continue;
			const inn = ease((d - f.enter) / 5 + 0.05);
			const out = f.leave === null ? 0 : ease((d - f.leave) / 7);
			if (inn <= 0 || out >= 1) continue;
			const wob = Math.sin(now / 900 + p.a * 3) * 0.035 + d * 0.004 * (f.person.i % 2 ? 1 : -1);
			const a = p.a + wob;
			const R = (k: number, o: number) => hub * 1.75 + (k - hub * 1.75) * p.r + o;
			let x = cx + Math.cos(a) * R(rx, 0);
			let y = cy + Math.sin(a) * R(ry, 0);
			const fx = cx + Math.cos(p.out) * W * 0.75;
			const fy = cy + Math.sin(p.out) * h * 0.95;
			x += (fx - x) * (1 - inn) + (fx - x) * out;
			y += (fy - y) * (1 - inn) + (fy - y) * out;
			const face = out > 0 ? Math.atan2(fy - cy, fx - cx) : Math.atan2(cy - y, cx - x);
			c.save();
			c.translate(x, y);
			c.rotate(face);
			c.globalAlpha = 1 - out;
			c.fillStyle = FAM[f.person.d1];
			c.globalAlpha *= 0.45;
			c.beginPath();
			c.ellipse(-s * 0.15, 0, s * 0.95, s * 1.7, 0, 0, 6.283);
			c.fill();
			c.globalAlpha = 1 - out;
			c.beginPath();
			c.arc(0, 0, s, 0, 6.283);
			c.fill();
			c.restore();
			c.globalAlpha = 1;
			if (lit && out === 0) {
				const k = (now / 1000 + f.person.i * 1.7) % 6;
				if (k < 0.8) {
					c.globalAlpha = 1 - k / 0.8;
					c.fillStyle = '#2a2540';
					c.font = '600 11px Poppins, sans-serif';
					c.fillText('+10', x, y - s * 2 - k * 14);
					c.globalAlpha = 1;
				}
			}
		}
	}
	function start() {
		cancelAnimationFrame(raf);
		const t0 = performance.now();
		const LEN = 11000;
		const loop = (now: number) => {
			day = Math.min(DAYS, ((now - t0) / LEN) * DAYS);
			paint(day, now);
			if (day >= DAYS) return void setTimeout(finish, 500);
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
	}

	/* Mientras la partida está a la vista, los avisos flotantes esperan: aquí
	   lo que movió a quien juega se cuenta dentro del resultado. */
	let visible = $state(false);
	const mine = $derived((['identity', 'efficiency', 'relatedness', 'mastery'] as DriverSlug[]).filter((d) => journey.seen.includes(d)));
	$effect(() => {
		journey.hold(visible && step !== 'case');
	});
	onDestroy(() => journey.hold(false));

	const active = $derived(run ? run.curve[Math.floor(day)] : 0);

	/* ---------- Curva ---------- */
	const line = (r: Run, to = DAYS) =>
		r.curve
			.slice(0, Math.floor(to) + 1)
			.map((v, d) => `${d ? 'L' : 'M'}${((d / DAYS) * 600).toFixed(1)} ${(150 - (v / PEOPLE) * 140).toFixed(1)}`)
			.join('');

	function listen(f: Fate) {
		shown = f;
		journey.moved('relatedness');
	}

	/* ---------- La hoja que se lleva ---------- */
	const chosen = $derived(pieces.filter((p) => run?.picks.includes(p.id)));
	const lead = $derived.by(() => {
		if (!run) return chosen[0];
		const n = new Map<PieceId, number>();
		for (const f of run.fates) if (f.leave === null && f.best) n.set(f.best, (n.get(f.best) ?? 0) + 1);
		const id = [...n.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
		return chosen.find((p) => p.id === id) ?? chosen[0];
	});
	const joined = $derived.by(() => {
		const l = chosen.map((p) => p.then[lang]);
		const and = lang === 'es' ? ' y ' : ' and ';
		return l.length > 1 ? l.slice(0, -1).join(', ') + and + l.at(-1) : (l[0] ?? '');
	});
	const text = $derived(
		kase && lead
			? `${t.sheetT}: ${kase.name[lang]}\n\n${t.if} ${kase.people[lang]} ${joined}, ${t.entonces} ${kase.act[lang]}.\n\n${t.first}: ${lead.test[lang]}\n${t.watch}: ${t.watchT[0].toLowerCase()}${t.watchT.slice(1)}${who.trim() ? `\n${lang === 'es' ? 'Lo voy a probar' : 'I will test it'}: ${who.trim()}` : ''}`
			: ''
	);
	async function copy(kind: 'sheet' | 'link') {
		const v = kind === 'sheet' ? text : `${location.origin}/${lang}/games/day-90#d=${[caseId, ...(run?.picks ?? picks)].join('.')}`;
		try {
			await navigator.clipboard.writeText(v);
			copied = kind;
			setTimeout(() => (copied = ''), 2200);
		} catch {
			prompt(lang === 'es' ? 'Copia el texto:' : 'Copy the text:', v);
		}
	}
	function talk() {
		try {
			sessionStorage.setItem('bem-mensaje', text);
		} catch {
			/* el formulario se abre vacío */
		}
	}

	onMount(() => {
		journey.load();
		const m = location.hash.match(/^#d=([\w.]+)$/);
		if (m) {
			const [c, ...ps] = m[1].split('.');
			const ok = ps.filter((p): p is PieceId => pieces.some((x) => x.id === p)).slice(0, BUDGET);
			if (gameCases.some((x) => x.id === c) && ok.length) {
				caseId = c;
				picks = [...new Set(ok)];
				invited = true;
				step = 'build';
			}
		}
		const ro = new ResizeObserver(() => step === 'end' && paint(DAYS + 8, 0));
		ro.observe(root);
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
		};
	});
</script>

<div class="game" bind:this={root} use:inView={(v) => (visible = v)}>
	<ol class="path">
		{#each t.steps as s, i}
			{@const at = step === 'case' ? 0 : step === 'build' ? 1 : 2}
			<li class:is-on={i === at} class:is-done={i < at} aria-current={i === at ? 'step' : undefined}>{s}</li>
		{/each}
	</ol>

	{#if step === 'case'}
		<svelte:element this={H} class="ask" tabindex="-1" data-focus>{t.pick}</svelte:element>
		<ul class="cases">
			{#each gameCases as c}
				<li>
					<button type="button" onclick={() => take(c.id)}>
						<Idea id={c.scene} {lang} caption={false} replay={false} />
						<span class="cases__who">{c.who[lang]}</span>
						<strong>{c.name[lang]}</strong>
						<span class="cases__p">{c.problem[lang]}</span>
						<span class="cases__go">{t.take} →</span>
					</button>
				</li>
			{/each}
		</ul>
	{:else if step === 'build' && kase}
		{#if invited}<p class="invited">{t.invited}</p>{/if}
		<div class="brief">
			<div class="brief__art"><Idea id={kase.scene} {lang} caption={false} replay={false} /></div>
			<div>
				<svelte:element this={H} class="ask" tabindex="-1" data-focus>{t.build}</svelte:element>
				<p><strong>{kase.name[lang]}.</strong> {kase.problem[lang]}</p>
				<p class="goal">{t.goal}</p>
			</div>
		</div>
		<ul class="hand">
			{#each pieces as p}
				{@const on = picks.includes(p.id)}
				<li>
					<button type="button" class="card" class:is-on={on} aria-pressed={on} disabled={!on && picks.length >= BUDGET} onclick={() => toggle(p.id)}>
						<PieceIcon id={p.id} />
						<strong>{p.name[lang]}</strong>
						<span>{p.text[lang]}</span>
					</button>
				</li>
			{/each}
		</ul>
		<div class="tray">
			<div class="slots" aria-hidden="true">
				{#each Array(BUDGET) as _, i}
					<span class:full={picks[i]}>{#if picks[i]}{#key picks[i]}<i><PieceIcon id={picks[i]} size={24} /></i>{/key}{/if}</span>
				{/each}
			</div>
			<p aria-live="polite">{t.left(BUDGET - picks.length)}</p>
			<button type="button" class="btn btn--primary" disabled={picks.length < 1} onclick={play}>{t.go}</button>
			<button type="button" class="quiet" onclick={() => go('case')}>{t.other}</button>
		</div>
	{:else if run && kase}
		<div class="view" class:is-end={step === 'end'}>
		<div class="stage">
			<canvas bind:this={canvas} role="img" aria-label={t.canvas}></canvas>
			<div class="hud">
				<span class="hud__pieces">{#each run.picks as p}<i class:dead={day >= PRIZES_OFF && pieces.find((x) => x.id === p)?.pull && !(p === 'points' && run.picks.includes('info'))}><PieceIcon id={p} size={22} /></i>{/each}</span>
				<span><b class="u-nums">{active}</b> {t.here(active)}</span>
			</div>
			{#if step === 'run'}
				{#if day >= PRIZES_OFF && day < PRIZES_OFF + 14}<p class="event">{t.off}</p>{/if}
				<button type="button" class="skip" onclick={finish}>{t.skip}</button>
			{/if}
		</div>

		<div class="graph">
		<svg class="chart" viewBox="0 0 600 176" role="img" aria-label={t.chart}>
			<line x1="0" x2="600" y1="150" y2="150" />
			<line class="goalline" x1="0" x2="600" y1={150 - (GOAL / PEOPLE) * 140} y2={150 - (GOAL / PEOPLE) * 140} />
			<line class="offline" x1="400" x2="400" y1="6" y2="150" />
			{#if before}<path class="ghost" d={line(before)} />{/if}
			<path class="curve" d={line(run, day)} />
			<text x="0" y="170">{t.day} 0</text><text x="400" y="170" text-anchor="middle">{t.day} 60<tspan class="wide">{t.d60}</tspan></text><text x="600" text-anchor="end" y={150 - (GOAL / PEOPLE) * 140 + 14}>{t.goalS}</text><text x="600" y="170" text-anchor="end">{t.day} 90</text>
		</svg>
		{#if before}<p class="legend"><span></span>{t.now} <span class="g"></span>{t.ghost}</p>{/if}
		</div>
		</div>

		{#if step === 'end'}
			<div class="result">
				<div class="result__main">
					<svelte:element this={H} class="ask" tabindex="-1" data-focus>{run.stay >= GOAL ? t.won : t.lost}</svelte:element>
					<p class="big"><b class="u-nums">{run.stay}</b> {t.of}</p>
					{#if before}<p class="vs">{t.vs(run.stay - before.stay)}</p>{/if}
					<p class="reading">{reading(run)[lang]}</p>
					{#if tip}<p class="tip">{hint(run)[lang]}</p>{/if}
					<div class="acts">
						<button type="button" class="btn btn--primary" onclick={() => go('build')}>{t.change}</button>
						{#if !tip}<button type="button" class="btn btn--secondary" onclick={() => (tip = true)}>{t.tip}</button>{/if}
						{#if !sheet}<button type="button" class="btn btn--secondary" onclick={() => (sheet = true)}>{t.make}</button>{/if}
					</div>
					{#if tries > 1 || run.stay >= GOAL}
						<div class="dares">
							<p>{t.dares}</p>
							<ul>
								<li class:ok={dares.two}>{t.dare2}{#if dares.two} <em>{t.done}</em>{/if}</li>
								<li class:ok={dares.points}>{t.dareP}{#if dares.points} <em>{t.done}</em>{/if}</li>
							</ul>
						</div>
					{/if}
				</div>

				<div class="crowd">
					<p class="crowd__t">{t.crowd}</p>
					<p class="crowd__s">{t.tap}</p>
					{#each run.byDriver as g}
						<div class="row" style="--fam:{FAM[g.d]}">
							<span class="row__n">{driverDetails[g.d].short[lang]}</span>
							<span class="row__p">
								{#each run.fates.filter((f) => f.person.d1 === g.d) as f}
									<button type="button" class:gone={f.leave !== null} class:sel={shown === f} aria-label={`${f.person.name}: ${f.leave === null ? t.stayed : f.enter < 0 ? t.never : `${t.left1} ${f.leave}`}`} onclick={() => listen(f)}></button>
								{/each}
							</span>
							<span class="row__c u-nums">{g.stay}/{g.total}</span>
						</div>
					{/each}
					<div class="says" aria-live="polite">
						{#if shown}
							{#key shown}
								<blockquote style="--fam:{FAM[shown.person.d1]}">
									<p>«{voice(run, shown)[lang]}»</p>
									<footer>{shown.person.name}, {shown.leave === null ? t.stayed : shown.enter < 0 ? t.never : `${t.left1} ${shown.leave}`}</footer>
								</blockquote>
							{/key}
						{/if}
					</div>
				</div>
			</div>

			{#if mine.length && !journey.off}
				<p class="you">
					<span>{t.you}</span>
					{#each mine as d}<b style="--fam:{FAM[d]}">{driverDetails[d].short[lang]}</b>{/each}
					<button type="button" onclick={() => (journey.open = true)}>{t.youB}</button>
				</p>
			{/if}

			{#if sheet && lead}
				<section class="sheet" aria-label={t.sheetT}>
					<h4>{t.sheetT}</h4>
					<p class="hyp">{t.if} {kase.people[lang]} <b>{joined}</b>, {t.entonces} <b>{kase.act[lang]}</b>.</p>
					<dl>
						<div><dt>{t.first}</dt><dd>{lead.test[lang]}</dd></div>
						<div><dt>{t.watch}</dt><dd>{t.watchT}</dd></div>
					</dl>
					<label>{t.whoL}<input type="text" bind:value={who} placeholder={t.whoP} maxlength="160" /></label>
					<div class="acts">
						<button type="button" class="btn btn--primary" onclick={() => copy('sheet')}>{copied === 'sheet' ? t.copied : t.copy}</button>
						<button type="button" class="btn btn--secondary" onclick={() => copy('link')}>{copied === 'link' ? t.linked : t.link}</button>
						<a class="u-arrow" href={`/${lang}/contact`} onclick={talk}>{t.talk}</a>
					</div>
				</section>
			{/if}
		{/if}
	{/if}
	<p class="note">{t.note}</p>
</div>

<style>
	.game {
		--c-ink: #2a2540;
		--c-ink-mid: #4f4968;
		--c-ink-soft: #6b6680;
		scroll-margin-top: 5.5rem;
		background: #fff;
		color: #2a2540;
		border-radius: 22px;
		padding: clamp(1.1rem, 3vw, 2.4rem);
		box-shadow: var(--shadow-lg);
	}
	:where(button:not(.btn)) {
		font: inherit;
		color: inherit;
		cursor: pointer;
	}
	.path {
		list-style: none;
		margin: 0 0 var(--s-md);
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.5rem;
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		color: #6b6680;
	}
	.path li {
		border-top: 4px solid #e0dcec;
		padding-top: 0.45rem;
	}
	.path .is-on,
	.path .is-done {
		border-color: #5e4e9d;
		color: #2a2540;
	}
	.ask {
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-xl);
		line-height: 1.15;
		letter-spacing: -0.02em;
		color: #2a2540;
		margin: 0 0 var(--s-sm);
		outline: none;
	}
	.cases,
	.hand {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 1rem;
	}
	.cases {
		grid-template-columns: repeat(4, minmax(0, 1fr));
	}
	.cases li {
		display: flex;
	}
	.cases button {
		display: flex;
		flex-direction: column;
		width: 100%;
		text-align: left;
		background: #f7f6fb;
		border: 2px solid transparent;
		border-radius: 16px;
		padding: 0 0 1rem;
		overflow: hidden;
		transition: transform var(--d-base) var(--e-out), border-color var(--d-base);
	}
	.cases button > :global(*) {
		margin-inline: 1rem;
	}
	.cases button > :global(.idea) {
		margin: 0;
	}
	.cases button > :global(.idea .stage) {
		border-radius: 0;
	}
	.cases button:hover,
	.cases button:focus-visible {
		transform: translateY(-4px);
		border-color: #5e4e9d;
	}
	.cases__who {
		margin-top: 0.9rem !important;
		font-size: var(--t-sm);
		color: #6b6680;
	}
	.cases strong {
		font-family: var(--f-display);
		font-size: var(--t-md);
		line-height: 1.25;
	}
	.cases__p {
		margin-block: 0.5rem 0.9rem;
		font-size: var(--t-sm);
		line-height: 1.5;
		color: #4f4968;
	}
	.cases__go {
		margin-top: auto;
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		color: #5e4e9d;
	}
	.invited {
		background: #efedf6;
		border-radius: 10px;
		padding: 0.8rem 1rem;
		font-family: var(--f-display);
		font-weight: 600;
		margin: 0 0 var(--s-sm);
	}
	.brief {
		display: grid;
		grid-template-columns: minmax(0, 15rem) minmax(0, 1fr);
		gap: var(--s-md);
		align-items: center;
		margin-bottom: var(--s-md);
	}
	.brief__art {
		border-radius: 14px;
		overflow: hidden;
	}
	.brief p {
		margin: 0 0 0.5rem;
		line-height: 1.55;
		max-width: 62ch;
	}
	.goal {
		font-family: var(--f-display);
		font-weight: 600;
		color: #4a3d80;
	}
	.hand {
		grid-template-columns: repeat(auto-fill, minmax(11.5rem, 1fr));
		gap: 0.75rem;
	}
	.hand li {
		display: flex;
	}
	.card {
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		text-align: left;
		padding: 1rem;
		border-radius: 14px;
		border: 2px solid #e0dcec;
		background: #fff;
		transition: transform var(--d-base) var(--e-spring), border-color var(--d-fast), background var(--d-fast);
	}
	.card :global(svg) {
		color: #5e4e9d;
	}
	.card strong {
		font-family: var(--f-display);
		font-size: var(--t-base);
		line-height: 1.2;
	}
	.card span {
		font-size: var(--t-sm);
		line-height: 1.4;
		color: #4f4968;
	}
	.card:hover:not(:disabled) {
		border-color: #5e4e9d;
		transform: translateY(-3px);
	}
	.card.is-on {
		background: #5e4e9d;
		border-color: #5e4e9d;
		color: #fff;
		transform: translateY(-6px) rotate(-1deg);
		box-shadow: 0 10px 22px -8px rgba(74, 61, 128, 0.6);
	}
	.card.is-on strong,
	.card.is-on span,
	.card.is-on :global(svg) {
		color: #fff;
	}
	.card:disabled {
		opacity: 0.45;
		cursor: not-allowed;
	}
	button:focus-visible {
		outline: 3px solid #5e4e9d;
		outline-offset: 2px;
	}
	.tray {
		position: sticky;
		bottom: 0.75rem;
		z-index: 2;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem 1rem;
		margin-top: var(--s-md);
		padding: 0.75rem 1rem;
		background: #241d3f;
		color: #fff;
		border-radius: 16px;
	}
	.tray p {
		margin: 0;
		flex: 1;
		min-width: 9rem;
		font-family: var(--f-display);
		font-weight: 600;
		color: #fff;
	}
	.tray .btn:disabled {
		opacity: 0.4;
		cursor: not-allowed;
	}
	.slots {
		display: flex;
		gap: 0.4rem;
	}
	.slots span {
		width: 2.8rem;
		height: 2.8rem;
		border-radius: 10px;
		border: 2px dashed #7466a8;
		display: grid;
		place-items: center;
	}
	.slots .full {
		border: 0;
		background: #fff;
		color: #4a3d80;
	}
	.slots i {
		display: grid;
		animation: drop 380ms var(--e-spring);
	}
	@keyframes drop {
		from {
			transform: translateY(-1.4rem) scale(1.3);
			opacity: 0;
		}
	}
	.quiet {
		background: none;
		border: 0;
		padding: 0.5rem;
		text-decoration: underline;
		text-underline-offset: 3px;
		color: #d2cbf7;
		font-size: var(--t-sm);
	}
	.stage {
		position: relative;
		border-radius: 16px;
		background: #f3f1fa;
		overflow: hidden;
	}
	canvas {
		display: block;
		width: 100%;
		height: clamp(17rem, 40vw, 27rem);
	}
	.is-end canvas {
		height: clamp(13rem, 26vw, 18rem);
	}
	.hud {
		position: absolute;
		inset: 0.8rem 1rem auto;
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		font-size: var(--t-sm);
		pointer-events: none;
	}
	.hud b {
		font-family: var(--f-display);
		font-size: var(--t-xl);
		line-height: 1;
	}
	.hud__pieces {
		display: flex;
		gap: 0.35rem;
	}
	.hud__pieces i {
		display: grid;
		place-items: center;
		width: 2.3rem;
		height: 2.3rem;
		border-radius: 9px;
		background: #5e4e9d;
		color: #fff;
		transition: all 600ms;
	}
	.hud__pieces .dead {
		background: transparent;
		color: #6b6680;
		box-shadow: inset 0 0 0 2px #c9c3de;
	}
	.event {
		position: absolute;
		left: 50%;
		bottom: 4rem;
		translate: -50% 0;
		margin: 0;
		padding: 0.55rem 1.1rem;
		border-radius: 999px;
		background: #241d3f;
		color: #fff;
		font-family: var(--f-display);
		font-weight: 600;
		white-space: nowrap;
		animation: drop 400ms var(--e-spring);
	}
	.skip {
		position: absolute;
		right: 0.8rem;
		bottom: 0.8rem;
		min-height: 2.6rem;
		padding: 0 1rem;
		border: 0;
		border-radius: 10px;
		background: #fff;
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
	}
	.chart {
		display: block;
		width: 100%;
		height: auto;
		margin-top: 1rem;
		overflow: visible;
	}
	.chart line {
		stroke: #e0dcec;
		stroke-width: 2;
	}
	.chart .goalline {
		stroke: #5e4e9d;
		stroke-width: 1.5;
		stroke-dasharray: 5 5;
		opacity: 0.6;
	}
	.chart .offline {
		stroke: #a79fc4;
		stroke-dasharray: 2 4;
	}
	.chart path {
		fill: none;
		stroke-linejoin: round;
		stroke-linecap: round;
	}
	.curve {
		stroke: #5e4e9d;
		stroke-width: 5;
	}
	.ghost {
		stroke: #b5aecb;
		stroke-width: 3;
		stroke-dasharray: 3 7;
	}
	.chart text {
		font-family: var(--f-display);
		font-size: 13px;
		fill: #6b6680;
	}
	.legend {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin: 0.4rem 0 0;
		font-size: var(--t-sm);
		color: #4f4968;
	}
	.legend span {
		width: 1.6rem;
		border-top: 4px solid #5e4e9d;
	}
	.legend .g {
		margin-left: 0.8rem;
		border-top: 3px dotted #a79fc4;
	}
	.result {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: clamp(1.5rem, 4vw, 3rem);
		margin-top: var(--s-md);
	}
	.big {
		margin: 0;
		font-size: var(--t-md);
	}
	.big b {
		font-family: var(--f-display);
		font-size: clamp(3.4rem, 8vw, 5.4rem);
		line-height: 1;
		letter-spacing: -0.04em;
		color: #4a3d80;
	}
	.vs {
		font-family: var(--f-display);
		font-weight: 600;
		margin: 0.2rem 0 0;
	}
	.reading {
		font-size: var(--t-md);
		line-height: 1.55;
		margin: 0.9rem 0;
	}
	.tip {
		padding: 0.9rem 1.1rem;
		border-radius: 12px;
		background: #efedf6;
		line-height: 1.5;
		margin: 0 0 1rem;
	}
	.acts {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem 0.8rem;
	}
	.dares {
		margin-top: var(--s-md);
		font-size: var(--t-sm);
	}
	.dares p {
		font-family: var(--f-display);
		font-weight: 600;
		margin: 0 0 0.3rem;
	}
	.dares ul {
		margin: 0;
		padding-left: 1.1rem;
		list-style: disc;
		line-height: 1.6;
	}
	.dares em {
		font-style: normal;
		font-weight: 700;
		color: #4a3d80;
	}
	.crowd__t {
		font-family: var(--f-display);
		font-weight: 600;
		margin: 0;
	}
	.crowd__s {
		margin: 0 0 0.6rem;
		font-size: var(--t-sm);
		color: #4f4968;
	}
	.row {
		display: grid;
		grid-template-columns: 5.6rem 1fr 2.4rem;
		align-items: center;
		gap: 0.4rem;
		font-size: var(--t-sm);
	}
	.row__p {
		display: flex;
		flex-wrap: wrap;
	}
	.row__p button {
		width: clamp(1.75rem, 2.5vw, 2rem);
		height: 2rem;
		border: 0;
		background: radial-gradient(circle, var(--fam) 0 38%, transparent 41%);
		padding: 0;
		border-radius: 50%;
		transition: scale var(--d-fast);
	}
	.row__p .gone {
		background: radial-gradient(circle, #fff 0 26%, color-mix(in srgb, var(--fam) 55%, #fff) 29% 38%, transparent 41%);
	}
	.row__p button:hover,
	.row__p .sel {
		scale: 1.35;
	}
	.row__c {
		text-align: right;
		color: #4f4968;
	}
	.says {
		min-height: 6.4rem;
		margin-top: 0.6rem;
	}
	blockquote {
		margin: 0;
		padding: 0.8rem 1rem;
		border-radius: 4px 16px 16px 16px;
		background: color-mix(in srgb, var(--fam) 13%, #fff);
		animation: says 300ms var(--e-out);
	}
	@keyframes says {
		from {
			opacity: 0;
			transform: translateY(8px);
		}
	}
	blockquote p {
		margin: 0;
		font-family: var(--f-prose);
		font-size: var(--t-lg);
		line-height: 1.35;
	}
	blockquote footer {
		margin-top: 0.3rem;
		font-size: var(--t-sm);
		color: #4f4968;
	}
	.sheet {
		margin-top: var(--s-md);
		padding: clamp(1.2rem, 3vw, 2.2rem);
		border-radius: 16px;
		background: #efedf6;
		animation: says 400ms var(--e-out);
	}
	.sheet h4 {
		margin: 0;
		font-size: var(--t-md);
	}
	.hyp {
		font-family: var(--f-prose);
		font-size: clamp(1.3rem, 2.4vw, 1.75rem);
		line-height: 1.4;
		margin: 0.6rem 0 1.2rem;
		max-width: 44ch;
	}
	.hyp b {
		font-weight: 600;
		color: #4a3d80;
	}
	.sheet dl {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		gap: 1rem 2rem;
		margin: 0 0 1.2rem;
	}
	.sheet dt {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
	}
	.sheet dd {
		margin: 0.2rem 0 0;
		line-height: 1.5;
	}
	.sheet label {
		display: block;
		font-size: var(--t-sm);
		margin-bottom: 1.1rem;
	}
	.sheet input {
		display: block;
		width: 100%;
		max-width: 34rem;
		margin-top: 0.35rem;
		padding: 0.75rem 0.9rem;
		border: 1px solid #a79fc4;
		border-radius: 10px;
		background: #fff;
		font: inherit;
		font-size: 1rem;
		color: #2a2540;
	}
	.note {
		margin: var(--s-md) 0 0;
		font-size: var(--t-sm);
		line-height: 1.5;
		color: #6b6680;
		max-width: 75ch;
	}
	@media (max-width: 980px) {
		.cases {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.result {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 600px) {
		.cases {
			grid-template-columns: minmax(0, 1fr);
		}
		.brief {
			grid-template-columns: minmax(0, 1fr);
		}
		.brief__art {
			display: none;
		}
		.hand {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.5rem;
		}
		.card {
			padding: 0.75rem;
		}
		.tray .btn {
			flex: 1 1 100%;
			order: 5;
		}
		.quiet {
			order: 4;
		}
	}

	.graph {
		margin-top: 0.8rem;
	}
	.view.is-end canvas {
		height: clamp(13rem, 26vw, 17rem);
	}
	@media (min-width: 860px) {
		.view.is-end {
			display: grid;
			grid-template-columns: 1fr 1fr;
			gap: 1.6rem;
			align-items: center;
		}
		.view:not(.is-end) .chart {
			max-width: 44rem;
			margin-inline: auto;
		}
		.view.is-end .graph {
			margin: 0;
		}
	}

	.you {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem 1rem;
		margin: 1.6rem 0 0;
		padding-top: 1rem;
		border-top: 1px solid #e0dcec;
	}
	.you b {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-family: var(--f-display);
		font-weight: 600;
	}
	.you b::before {
		content: '';
		width: 0.8rem;
		height: 0.8rem;
		border-radius: 50%;
		background: var(--fam);
	}
	.you button {
		min-height: 2.75rem;
		border: 0;
		background: none;
		padding: 0;
		color: #5e4e9d;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.dares em {
		margin-left: 0.4em;
	}

	.hud > span:last-child {
		padding: 0.2rem 0.6rem;
		border-radius: 10px;
		background: rgba(243, 241, 250, 0.88);
	}
	@media (max-width: 640px) {
		.chart text {
			font-size: 22px;
		}
		.chart .wide {
			display: none;
		}
		.tray {
			padding: 0.6rem 0.75rem 0.75rem;
		}
		.tray p {
			min-width: 6rem;
			font-size: var(--t-sm);
		}
		.tray .btn {
			order: 3;
			width: 100%;
		}
		.tray .quiet {
			order: 2;
		}
		.slots span {
			width: 2.3rem;
			height: 2.3rem;
		}
	}
</style>
