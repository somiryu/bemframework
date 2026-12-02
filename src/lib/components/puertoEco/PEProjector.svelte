<script lang="ts">
	import PEScreen from './PEScreen.svelte';
	import PEReveal from './PEReveal.svelte';
	import PETimer from './PETimer.svelte';
	import { onMount, tick, untrack } from 'svelte';
	import PEGuide from './PEGuide.svelte';
	import PEWave from './PEWave.svelte';
	import CountUp from './CountUp.svelte';
	import Countdown from '$lib/components/sala/Countdown.svelte';
	import { createStageClock } from '$lib/components/sala/stage.svelte';
	import { MENTORS } from '$lib/content/talleres/salaDeCrisis';
	import { delayFrom } from './reveal';

	// Lo que ve la sala: se lee a distancia. Todo el tamaño sale de cqw, así que la
	// pantalla escala sola (el proyector la encaja en 16:9; el facilitador la ve en miniatura).
	// Una idea por lámina: el caso, la apuesta, el resultado y lo que significa van en láminas
	// distintas para que cada una respire.
	let {
		view,
		qrSvg,
		joinUrl,
		contactQr = ''
	}: { view: any; qrSvg: string; joinUrl: string; contactQr?: string } = $props();
	const c = $derived(view.case);
	const stage = $derived(view.stage);

	// Cuenta regresiva de 3 s antes de revelar; las animaciones de la revelación esperan a que termine.
	const clock = createStageClock(() => view);
	// svelte-ignore state_referenced_locally
	let revealBase = $state(delayFrom(clock.elapsed));
	$effect(() => {
		view.seq;
		untrack(() => (revealBase = delayFrom(clock.elapsed)));
	});
	const people = $derived(Math.min(view.participantCount ?? 0, 60));
	const pctOf = (n: number) =>
		view.participantCount ? Math.min(100, (100 * n) / view.participantCount) : 0;

	// Los textos de los casos son largos a propósito y no se recortan: si el contenido no
	// cabe en la pantalla 16:9, se reduce la tipografía hasta que quepa.
	const START: Record<string, number> = {
		intro: 1.6,
		ficha: 1.7,
		case: 1.4,
		table: 1.4,
		bet: 1.15,
		reveal: 1.1,
		points: 1.8,
		cta: 1.9,
		menu: 1.7,
		menuVote: 1.7,
		hyper: 1.3,
		hyperReveal: 1.2,
		closing: 1.3,
		closingWall: 1.2,
		end: 1.2
	};
	let root: HTMLElement;
	let body: HTMLElement;
	function fit() {
		if (!root || !body) return;
		// Las entradas animadas (`rise`, `popin`…) desplazan los elementos mientras corren, y
		// ese desplazamiento cuenta como desborde. Se mide con las animaciones en su estado
		// final y luego se devuelven a donde iban, sin reiniciarlas.
		const anims = typeof root.getAnimations === 'function' ? root.getAnimations({ subtree: true }) : [];
		const times = anims.map((a) => a.currentTime);
		for (const a of anims) {
			try {
				a.finish();
			} catch {
				// Animaciones infinitas no se pueden terminar: no desplazan el contenido.
			}
		}
		let s = START[stage] ?? 1;
		root.style.setProperty('--s', String(s));
		while (s > 0.5 && (body.scrollHeight > body.clientHeight + 1 || body.scrollWidth > body.clientWidth + 1)) {
			s = Math.round((s - 0.04) * 100) / 100;
			root.style.setProperty('--s', String(s));
		}
		anims.forEach((a, i) => {
			if (times[i] !== null) a.currentTime = times[i];
		});
	}
	$effect(() => {
		// Reajusta cada vez que cambia la vista (etapa, respuestas, revelación…).
		JSON.stringify(view);
		tick().then(fit);
	});
	onMount(() => {
		const ro = new ResizeObserver(() => fit());
		ro.observe(root);
		return () => ro.disconnect();
	});
</script>

<div class="pj" bind:this={root}>
	<PEWave />
	{#if stage === 'reveal'}<Countdown elapsed={clock.elapsed} label="Revelación" />{/if}
	<header>
		<span class="eyebrow">La Mesa de Puerto Eco{c ? ` · ${c.tag}` : ''}</span>
		<span class="right">
			{#if ['hyper', 'menuVote', 'closing'].includes(stage)}
				<span class="count"><b>{view.responseCount}</b> / {view.participantCount}</span>
			{/if}
			<PETimer timer={view.timer} serverNow={view.serverNow} />
		</span>
	</header>

	<section class="body" bind:this={body}>
		{#if stage === 'lobby'}
			<div class="row grow center">
				<div class="qr glow">{@html qrSvg}</div>
				<div class="col lobby-text">
					<h1 class="rise">La Mesa de Puerto Eco</h1>
					<p class="muted big rise" style="--d:.15s">Escanea el código o entra en</p>
					<p class="url rise" style="--d:.3s">{joinUrl.replace(/^https?:\/\//, '')}</p>
					<p class="people rise" style="--d:.45s">
						<b><CountUp value={view.participantCount} duration={500} /></b>
						{view.participantCount === 1 ? 'persona' : 'personas'} en la sala
					</p>
					<div class="dots" aria-hidden="true">
						{#each Array(people) as _, i (i)}<i class="popin" style="--d:{(i % 12) * 0.03}s"></i>{/each}
					</div>
					<div class="crew">
						{#each ['sara', 'wilkins', 'kira', 'emma'] as k, i}
							<span class="popin" style="--d:{0.5 + i * 0.12}s" title={MENTORS[k as 'sara'].name}>
								<img src={MENTORS[k as 'sara'].img} alt={MENTORS[k as 'sara'].name} />
							</span>
						{/each}
					</div>
				</div>
			</div>
		{:else if stage === 'intro' && view.intro}
			{#key view.intro.slide.id}
				{@const sl = view.intro.slide}
				<div class="col intro-head">
					<span class="eyebrow rise">{sl.section} · {view.intro.index + 1} de {view.intro.total}</span>
					<h1 class="rise" style="--d:.1s">{sl.title}</h1>
					{#if sl.lead}<p class="lead rise" style="--d:.2s">{sl.lead}</p>{/if}
				</div>
				<div class="icards n{sl.items.length}">
					{#each sl.items as it, i (it.id)}
						<div class="icard rise" style="--d:{0.35 + i * 0.12}s">
							<span class="it">{it.title}</span>
							<span class="is">{it.summary}</span>
							{#if it.children?.length}
								<span class="games">{it.children.map((g: any) => g.title).join(' · ')}</span>
							{/if}
						</div>
					{/each}
				</div>
				<div class="intro-foot rise" style="--d:.9s">
					<span class="phone">Exploren los detalles en su celular</span>
					{#if sl.footnote}<span class="fnote">{sl.footnote}</span>{/if}
				</div>
			{/key}
		{:else if stage === 'ficha'}
			<div class="row grow">
				<div class="col main">
					<h1 class="rise">Puerto Eco</h1>
					<div class="rise" style="--d:.2s"><PEScreen blocks={view.ficha} /></div>
				</div>
				<div class="col side center crewcol">
					{#each ['sara', 'wilkins', 'kira', 'emma'] as k, i}
						<div class="rise" style="--d:{0.4 + i * 0.15}s"><PEGuide guide={k as 'sara'} size="3.2em" /></div>
					{/each}
				</div>
			</div>
		{:else if c && (stage === 'case' || stage === 'table')}
			<div class="row grow">
				<div class="col intro">
					<h1 class="rise">{c.title}</h1>
					<PEGuide guide={c.guide} />
				</div>
				<div class="col main">
					<div class="rise" style="--d:.15s"><PEScreen blocks={c.screen} /></div>
					<p class="question rise" style="--d:.35s">{c.question}</p>
					{#if stage === 'table'}<p class="stagebox glow">Hablen en su mesa</p>{/if}
				</div>
			</div>
		{:else if c && stage === 'bet'}
			<div class="col grow">
				<p class="question rise">{c.question}</p>
				<ul class="options">
					{#each c.options as o, i}
						<li class="rise" style="--d:{0.1 + i * 0.1}s">
							<span class="letter">{o.id.toUpperCase()}</span>
							<span><b>{o.label}</b><span class="muted">{o.text}</span></span>
						</li>
					{/each}
				</ul>
				<div class="tally">
					<div class="meter">
						<span>Apuestas</span>
						<div class="bar"><i style="width:{pctOf(view.betCount)}%"></i></div>
						{#key view.betCount}<b class="popin">{view.betCount}</b>{/key}<span class="muted">de {view.participantCount}</span>
					</div>
					<div class="meter">
						<span>Respuestas</span>
						<div class="bar"><i style="width:{pctOf(view.answerCount)}%"></i></div>
						{#key view.answerCount}<b class="popin">{view.answerCount}</b>{/key}<span class="muted">de {view.participantCount}</span>
					</div>
				</div>
			</div>
		{:else if c && stage === 'reveal' && view.reveal}
			<div class="col grow">
				<h2>{c.title}</h2>
				<PEReveal reveal={view.reveal} histogram="all" delay={revealBase} />
			</div>
		{:else if c && stage === 'points' && view.reveal}
			<div class="col grow">
				<h2 class="rise">{c.title}</h2>
				<ol class="points">
					{#each view.reveal.revealPoints as p, i}
						<li class="rise" style="--d:{(0.15 + i * 0.45).toFixed(2)}s"><span class="n">{i + 1}</span><span>{p}</span></li>
					{/each}
				</ol>
			</div>
		{:else if c && stage === 'hyper'}
			<div class="col grow center">
				<span class="eyebrow">Una pregunta más · sin apuesta</span>
				<h1 class="rise">{view.hyper.question}</h1>
				<p class="stagebox">{view.responseCount} de {view.participantCount} han respondido</p>
			</div>
		{:else if c && stage === 'hyperReveal'}
			<div class="col grow center">
				<h2>{view.hyper.question}</h2>
				<div class="hy">
					{#each view.hyper.options as label, i}
						{@const n = i === 0 ? view.hyper.yes : view.hyper.no}
						{@const tot = view.hyper.yes + view.hyper.no}
						<div><b class="huge popin" style="--d:{i * 0.2}s"><CountUp value={tot ? Math.round((100 * n) / tot) : 0} suffix=" %" delay={i * 0.2} /></b><span>{label}</span></div>
					{/each}
				</div>
				<p class="lead">{view.hyper.revealText}</p>
			</div>
		{:else if c && stage === 'cta' && view.cta}
			<div class="col grow center cta">
				<span class="eyebrow">Llamado a la acción · bloque {view.cta.block} · {view.cta.minutes} min</span>
				<h1 class="rise">{view.cta.title}</h1>
				<p class="instruction rise" style="--d:.25s">{view.cta.instruction}</p>
				<PEGuide guide={c.guide} />
			</div>
		{:else if stage === 'menu'}
			<span class="eyebrow">Siguiente expediente</span>
			<div class="menu">
				{#each view.menu as m}
					<div class="mi" class:played={m.played}>
						<span class="tagl">{m.tag}{m.played ? ' · jugado' : ''}</span>
						<b>{m.title}</b>
						<span class="muted">{m.teaser}</span>
					</div>
				{/each}
			</div>
		{:else if stage === 'menuVote'}
			<span class="eyebrow">La sala vota · {view.responseCount} de {view.participantCount}</span>
			<div class="menu">
				{#each view.menu as m, i}
					<div class="mi">
						<span class="tagl">{m.tag}</span>
						<b>{m.title}</b>
						<span class="muted">{m.teaser}</span>
						<div class="bar"><i style="width:{view.responseCount ? (100 * (view.menuVotes?.[i] ?? 0)) / view.responseCount : 0}%"></i></div>
					</div>
				{/each}
			</div>
		{:else if stage === 'closing'}
			<div class="col grow center">
				<span class="eyebrow">Cierre · anónimo</span>
				<h1>{view.closing.prompt}</h1>
				<p class="stagebox">{view.responseCount} de {view.participantCount} han respondido</p>
			</div>
		{:else if stage === 'closingWall' || stage === 'end'}
			<div class="wall">
				{#each view.wall ?? [] as t, i}<blockquote class="flipin" style="--d:{i * 0.12}s">{t}</blockquote>{/each}
			</div>
			<p class="lead bridge">{view.closing.bridge}</p>
			<div class="contact rise">
				<p class="muted">{view.closing.canvasNote}</p>
				{#if contactQr && view.closing.contact}
					<div class="contact-card">
						<div class="qr small">{@html contactQr}</div>
						<div>
							<span class="eyebrow">{view.closing.contact.title}</span>
							<p class="cname">{view.closing.contact.name}</p>
							<p class="clink">{view.closing.contact.label}</p>
						</div>
					</div>
				{/if}
			</div>
		{/if}
	</section>
</div>

<style>
	.pj {
		container-type: inline-size;
		position: relative;
		width: 100%;
		aspect-ratio: 16 / 9;
		background:
			radial-gradient(ellipse at 85% -10%, color-mix(in srgb, var(--brass) 14%, transparent), transparent 55%),
			radial-gradient(ellipse at 0% 110%, color-mix(in srgb, var(--steel) 12%, transparent), transparent 50%),
			var(--stage);
		--s: 1;
		font-size: calc(1.5cqw * var(--s));
		line-height: 1.4;
		/* Márgenes amplios: la lámina tiene que respirar. */
		padding: 2.6cqw 5.5cqw 4.2cqw;
		display: flex;
		flex-direction: column;
		gap: 2cqw;
		overflow: hidden;
	}
	.pj :global(p),
	.pj :global(li),
	.pj :global(blockquote) {
		line-height: 1.4;
	}
	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.right {
		display: flex;
		gap: 1.2cqw;
		align-items: center;
	}
	.count b {
		color: var(--brass-hi);
	}
	.body {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		gap: 1.8cqw;
		overflow: hidden;
	}
	h1 {
		font-size: 2.5em;
	}
	h2 {
		font-size: 1.8em;
	}
	.row {
		display: flex;
		gap: 4cqw;
	}
	.col {
		display: flex;
		flex-direction: column;
		gap: 1.4cqw;
	}
	.grow {
		flex: 1;
		min-height: 0;
	}
	.center {
		align-items: center;
		justify-content: center;
		text-align: center;
	}
	.center .stagebox {
		align-self: center;
	}
	.intro {
		flex: 0 0 30%;
		justify-content: center;
		gap: 1.8cqw;
	}
	.main {
		flex: 1;
		min-width: 0;
		justify-content: center;
		gap: 2cqw;
	}
	.side {
		flex: 1;
		min-width: 0;
	}
	.lobby-text {
		min-width: 0;
	}
	.qr {
		width: 22cqw;
		flex: none;
		background: #ece6d6;
		padding: 1.2cqw;
		border-radius: 0.8cqw;
	}
	.qr :global(svg) {
		display: block;
		width: 100%;
		height: auto;
	}
	.url {
		max-width: 100%;
		overflow-wrap: anywhere;
		font-family: var(--f-mono);
		font-size: 1.5em;
		color: var(--brass-hi);
	}
	.big {
		font-size: 1.2em;
	}
	.people {
		font-size: 1.3em;
	}
	.question {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: 1.55em;
		line-height: 1.25;
		padding-left: 0.8em;
		border-left: 3px solid var(--brass);
	}
	.options {
		margin: 0;
		padding: 0;
		list-style: none;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.4cqw;
		flex: 1;
		align-content: start;
	}
	.options li {
		display: flex;
		gap: 1cqw;
		align-items: flex-start;
		padding: 1.3cqw 1.5cqw;
		border: 1px solid var(--line);
		border-radius: 0.8cqw;
		background: color-mix(in srgb, var(--panel) 80%, transparent);
	}
	.options li > span:last-child {
		display: flex;
		flex-direction: column;
		gap: 0.3em;
	}
	.intro-head {
		gap: 0.8cqw;
	}
	.icards {
		/* No se encoge por debajo de su contenido: si no cabe, el autoajuste baja la letra. */
		flex: 1 0 auto;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.6cqw;
		align-content: center;
	}
	.icards.n4 {
		grid-template-columns: repeat(2, 1fr);
	}
	.icard {
		display: flex;
		flex-direction: column;
		gap: 0.45em;
		background: var(--panel);
		border: 1px solid var(--line);
		border-top: 2px solid var(--brass);
		border-radius: 0.8cqw;
		padding: 1.4cqw 1.6cqw;
	}
	.icard .it {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: 1.2em;
		line-height: 1.2;
	}
	.icard .is {
		color: var(--muted);
		line-height: 1.35;
	}
	.icard .games {
		font-family: var(--f-mono);
		font-size: 0.72em;
		color: var(--brass-hi);
		line-height: 1.5;
	}
	.intro-foot {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 3cqw;
	}
	.intro-foot .phone {
		flex: none;
		color: var(--brass-hi);
		font-family: var(--f-mono);
		font-size: 0.8em;
		letter-spacing: 0.04em;
	}
	.intro-foot .fnote {
		color: var(--faint);
		font-size: 0.7em;
		text-align: right;
	}
	.points {
		margin: 0;
		padding: 0;
		list-style: none;
		display: grid;
		gap: 1.6cqw;
		align-content: center;
		flex: 1;
		font-size: 1.1em;
	}
	.points li {
		display: flex;
		gap: 1.4cqw;
		align-items: flex-start;
	}
	.points .n {
		flex: none;
		width: 1.9em;
		height: 1.9em;
		border-radius: 50%;
		border: 1px solid var(--brass);
		color: var(--brass-hi);
		font-family: var(--f-mono);
		display: grid;
		place-items: center;
		font-size: 0.85em;
		margin-top: 0.1em;
	}
	.instruction {
		font-family: var(--f-display);
		font-weight: 500;
		font-size: 1.5em;
		line-height: 1.3;
		max-width: 26em;
	}
	.cta {
		gap: 2.2cqw;
	}
	.stagebox {
		align-self: flex-start;
		border: 1px solid var(--brass);
		color: var(--brass-hi);
		border-radius: 99px;
		padding: 0.25em 1em;
		font-family: var(--f-mono);
	}
	.lead {
		font-size: 1.3em;
		max-width: 30em;
	}
	.menu {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 2cqw;
	}
	.mi {
		display: flex;
		flex-direction: column;
		gap: 0.6cqw;
		padding: 1.8cqw;
		border: 1px solid var(--line);
		border-radius: 0.8cqw;
		background: color-mix(in srgb, var(--panel) 80%, transparent);
		font-size: 1.05em;
	}
	.mi.played {
		opacity: 0.45;
	}
	.tagl {
		font-family: var(--f-mono);
		color: var(--brass);
		font-size: 0.8em;
	}
	.hy {
		display: flex;
		gap: 8cqw;
	}
	.hy div {
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.huge {
		font-family: var(--f-display);
		font-size: 4.5em;
		color: var(--brass-hi);
	}
	.wall {
		columns: 3;
		column-gap: 1.6cqw;
		flex: 1;
		min-height: 0;
		overflow: hidden;
	}
	blockquote {
		break-inside: avoid;
		margin: 0 0 1.4cqw;
		padding: 1.2cqw 1.5cqw;
		background: var(--panel);
		border-left: 3px solid var(--brass);
		border-radius: 0 0.5cqw 0.5cqw 0;
		font-size: 0.95em;
	}
	.contact {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 3cqw;
	}
	.contact > p {
		flex: 1;
		min-width: 0;
	}
	.contact-card {
		display: flex;
		align-items: center;
		gap: 1.4cqw;
		flex: none;
	}
	.qr.small {
		width: 13cqw;
		padding: 0.6cqw;
	}
	.cname {
		font-family: var(--f-display);
		font-size: 1.3em;
		margin: 0.2em 0 0;
	}
	.clink {
		font-family: var(--f-mono);
		color: var(--brass-hi);
		margin: 0;
	}
	.bridge {
		border-top: 1px solid var(--line);
		padding-top: 1.2cqw;
	}
	.dots {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35em;
		max-width: 30em;
	}
	.dots i {
		width: 0.7em;
		height: 0.7em;
		border-radius: 50%;
		background: var(--brass);
		opacity: 0.8;
	}
	.crew {
		display: flex;
		gap: 0.8em;
		margin-top: 0.4em;
	}
	.crew img {
		width: 3.4em;
		height: 3.4em;
		border-radius: 50%;
		object-fit: cover;
		object-position: center 18%;
		border: 2px solid var(--line);
	}
	.crewcol {
		align-items: flex-start;
		justify-content: center;
		gap: 1.8cqw;
	}
	.tally {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 3cqw;
		margin-top: auto;
	}
	.meter {
		display: grid;
		grid-template-columns: 6.5em 1fr 2em auto;
		align-items: center;
		gap: 0.7em;
	}
	.meter b {
		font-family: var(--f-mono);
		color: var(--brass-hi);
		text-align: right;
	}
</style>
