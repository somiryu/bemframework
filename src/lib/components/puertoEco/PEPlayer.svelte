<script lang="ts">
	import { onMount, tick, untrack } from 'svelte';
	import { createTallerLive } from '$lib/utils/tallerLive.svelte';
	import PEScreen from './PEScreen.svelte';
	import PEAccordion from './PEAccordion.svelte';
	import PEReveal from './PEReveal.svelte';
	import PETimer from './PETimer.svelte';
	import PEGuide from './PEGuide.svelte';
	import PEWave from './PEWave.svelte';
	import CountUp from './CountUp.svelte';
	import Countdown from '$lib/components/sala/Countdown.svelte';
	import { createStageClock } from '$lib/components/sala/stage.svelte';
	import { MENTORS } from '$lib/content/talleres/salaDeCrisis';
	import { delayFrom } from './reveal';
	import SalaFonts from '$lib/components/sala/SalaFonts.svelte';
	import '$lib/components/sala/sala.css';

	// Celular del participante: ficha, apuesta, respuesta, revelación, chequeo,
	// llamado a la acción, voto del menú y muro de cierre.
	let { code, initialView }: { code: string; initialView: any } = $props();

	// svelte-ignore state_referenced_locally
	const live = createTallerLive<any>(code, initialView, 'participant');
	onMount(() => live.start());

	const view = $derived(live.view);

	// Cuenta regresiva antes de la revelación; las animaciones de resultados esperan a que termine.
	const clock = createStageClock(() => view);
	// svelte-ignore state_referenced_locally
	let revealBase = $state(delayFrom(clock.elapsed));
	$effect(() => {
		view.seq;
		untrack(() => (revealBase = delayFrom(clock.elapsed)));
	});
	const c = $derived(view.case);
	let busy = $state(false);

	// ── Apuesta: un valor 0–100 por opción. La suma no tiene que dar 100. ──
	let bets = $state<Record<string, number>>({});
	let betKey = '';
	let dirty = $state(false);
	$effect(() => {
		// Al abrir un caso nuevo (o recuperar una apuesta ya enviada) se reinicia el formulario.
		const key = `${view.seq}`;
		if (view.stage === 'bet' && c && key !== betKey) {
			betKey = key;
			dirty = false;
			editingBet = false;
			bets = Object.fromEntries(
				c.options.map((o: any, i: number) => [o.id, view.mine?.bet?.[i] ?? 0])
			);
		}
	});
	const betSent = $derived(!!view.mine?.bet);
	// Con la apuesta enviada se pasa sola a la respuesta; «Editar apuesta» vuelve a los controles.
	let editingBet = $state(false);
	let answerCard: HTMLElement | undefined = $state();
	async function sendBet() {
		const ok = await send({ type: 'bet', values: bets });
		if (ok) {
			editingBet = false;
			dirty = false;
			await tick();
			answerCard?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}
	const total = $derived(Object.values(bets).reduce((a, b) => a + b, 0));

	let pick = $state<number | null>(null);
	let pickKey = '';
	$effect(() => {
		const key = `${view.seq}`;
		if (['bet', 'hyper', 'menuVote'].includes(view.stage) && key !== pickKey) {
			pickKey = key;
			pick = view.mine?.answer ?? view.mine?.hyper ?? view.mine?.menu ?? null;
		}
	});

	let wall = $state('');
	let wallKey = -1;
	$effect(() => {
		if (view.stage === 'closing' && view.seq !== wallKey) {
			wallKey = view.seq;
			wall = view.mine?.text ?? '';
		}
	});

	async function send(body: Record<string, unknown>) {
		busy = true;
		try {
			return await live.post(body);
		} finally {
			busy = false;
		}
	}

</script>

<SalaFonts />
<div class="sala bg">
	<PEWave />
	<main class="pe">
		<header>
			<span class="eyebrow">La Mesa de Puerto Eco · Sala {code}</span>
			<PETimer timer={view.timer} serverNow={view.serverNow} />
		</header>

		{#if view.stage === 'lobby'}
			<section class="card center">
				<div class="crew">
					{#each ['sara', 'wilkins', 'kira', 'emma'] as k, i}
						<img class="popin" style="--d:{i * 0.12}s" src={MENTORS[k as 'sara'].img} alt={MENTORS[k as 'sara'].name} />
					{/each}
				</div>
				<h1>Estás dentro</h1>
				<p class="muted">Espera: el facilitador abrirá la ficha de Puerto Eco en unos minutos.</p>
				<p class="faint small">{view.participantCount} {view.participantCount === 1 ? 'persona' : 'personas'} en la sala</p>
			</section>
		{:else if view.stage === 'intro' && view.intro}
			{#key view.intro.slide.id}
				<section class="card">
					<span class="eyebrow">{view.intro.slide.section} · {view.intro.index + 1} de {view.intro.total}</span>
					<h1>{view.intro.slide.title}</h1>
					{#if view.intro.slide.lead}<p class="muted">{view.intro.slide.lead}</p>{/if}
					<div class="accs">
						{#each view.intro.slide.items as item (item.id)}<PEAccordion {item} />{/each}
					</div>
					{#if view.intro.slide.footnote}<p class="faint small">{view.intro.slide.footnote}</p>{/if}
				</section>
			{/key}
		{:else if view.stage === 'ficha'}
			<section class="card">
				<span class="eyebrow">Ficha del mundo</span>
				<h1>Puerto Eco</h1>
				<PEScreen blocks={view.ficha} />
			</section>
		{:else if c && ['case', 'table', 'bet'].includes(view.stage)}
			<section class="card">
				<span class="eyebrow">{c.tag}</span>
				<h1>{c.title}</h1>
				<PEGuide guide={c.guide} size="3em" />
				<PEScreen blocks={c.screen} />
				<p class="question">{c.question}</p>
			</section>

			{#if view.stage === 'case'}
				<section class="card center">
					<h2>Lee el caso</h2>
					<p class="muted">Cuando el facilitador abra la apuesta, aquí aparecerán los controles.</p>
				</section>
			{:else if view.stage === 'table'}
				<section class="card center">
					<h2>Hablen en su mesa</h2>
					<p class="muted">Discutan la pregunta antes de apostar. Cuando el facilitador abra el caso, cada quien apuesta y responde por su cuenta.</p>
				</section>
			{:else}
				<section class="card">
					<span class="eyebrow">Paso 1 · Apuesta</span>
					<h2>{c.betPrompt}</h2>
					{#if !betSent || editingBet}
						<p class="muted small">Mueve cada control de 0 a 100. No tienen que sumar 100.</p>
						<div class="sliders">
							{#each c.options as o}
								<div class="opt">
									<div class="ohead">
										<span class="letter">{o.id.toUpperCase()}</span>
										<span class="olabel">{o.label}</span>
										<output>{bets[o.id] ?? 0} %</output>
									</div>
									<p class="otext">{o.text}</p>
									<input
										type="range"
										min="0"
										max="100"
										step="1"
										style="--v:{bets[o.id] ?? 0}%"
										value={bets[o.id] ?? 0}
										aria-label="Apuesta para la opción {o.id.toUpperCase()}"
										oninput={(e) => {
											bets[o.id] = Number((e.currentTarget as HTMLInputElement).value);
											dirty = true;
										}}
									/>
								</div>
							{/each}
						</div>
						<p class="faint small">Suma de tus apuestas: {total}</p>
						<button class="cta" type="button" disabled={busy} onclick={sendBet}
							>{betSent ? 'Guardar cambios en la apuesta' : 'Enviar apuesta y seguir'}</button
						>
					{:else}
						<p class="ok popin">✓ Apuesta enviada</p>
						<ul class="summary">
							{#each c.options as o, i}
								<li><span class="letter">{o.id.toUpperCase()}</span> {o.label}<b>{view.mine.bet[i]} %</b></li>
							{/each}
						</ul>
						<button class="link" type="button" onclick={() => (editingBet = true)}>Editar apuesta</button>
					{/if}
				</section>

				{#if betSent && !editingBet}
					<section class="card" bind:this={answerCard}>
						<span class="eyebrow">Paso 2 · Respuesta</span>
						<h2>{c.answerPrompt}</h2>
						<div class="choices">
							{#each c.options as o, i}
								<button
									type="button"
									class="choice"
									class:on={pick === i}
									onclick={() => (pick = i)}
									aria-pressed={pick === i}
								>
									<span class="letter">{o.id.toUpperCase()}</span>
									<span><b>{o.label}</b><br /><span class="muted">{o.text}</span></span>
								</button>
							{/each}
						</div>
						<button
							class="cta"
							type="button"
							disabled={busy || pick === null || pick === view.mine?.answer}
							onclick={() => send({ type: 'answer', choice: pick })}
							>{view.mine?.answer != null ? 'Cambiar respuesta' : 'Enviar respuesta'}</button
						>
						{#if view.mine?.answer != null}
							<p class="ok popin">✓ Respuesta enviada. Espera a que el facilitador revele el resultado; mientras tanto puedes cambiarla.</p>
						{/if}
					</section>
				{/if}
			{/if}
		{:else if c && view.stage === 'reveal' && view.reveal}
			<section class="card rel">
				<Countdown elapsed={clock.elapsed} label="Revelación" />
				<span class="eyebrow">{c.tag} · Revelación</span>
				<h1>{c.title}</h1>
				<PEReveal reveal={view.reveal} mineAnswer={view.mine?.answer ?? null} histogram="mine" delay={revealBase} />
				{#if view.mine?.distance}
					<p class="distance rise" style="--d:{(revealBase + 1.4).toFixed(2)}s">
						Tu apuesta quedó a <b><CountUp value={view.mine.distance.avg} delay={revealBase + 1.4} /></b> puntos del resultado.
					</p>
				{/if}
			</section>
		{:else if c && view.stage === 'points' && view.reveal}
			<section class="card">
				<span class="eyebrow">{c.tag} · Qué significa</span>
				<h1>{c.title}</h1>
				<ul class="points">
					{#each view.reveal.revealPoints as pt, i}<li class="rise" style="--d:{(0.1 + i * 0.3).toFixed(2)}s">{pt}</li>{/each}
				</ul>
			</section>
		{:else if c && view.stage === 'hyper'}
			<section class="card">
				<span class="eyebrow">Una pregunta más · sin apuesta</span>
				<h2>{view.hyper.question}</h2>
				<div class="choices">
					{#each view.hyper.options as label, i}
						<button type="button" class="choice" class:on={pick === i} onclick={() => (pick = i)} aria-pressed={pick === i}>
							<b>{label}</b>
						</button>
					{/each}
				</div>
				<button class="cta" type="button" disabled={busy || pick === null} onclick={() => send({ type: 'hyper', choice: pick })}
					>{view.mine?.hyper != null ? 'Cambiar respuesta' : 'Enviar'}</button
				>
			</section>
		{:else if c && view.stage === 'hyperReveal'}
			<section class="card">
				<span class="eyebrow">Resultado del chequeo</span>
				<h2>{view.hyper.question}</h2>
				{#each view.hyper.options as label, i}
					{@const n = i === 0 ? view.hyper.yes : view.hyper.no}
					{@const tot = view.hyper.yes + view.hyper.no}
					<div class="line">
						<span>{label}</span>
						<div class="bar"><i style="width:{tot ? Math.round((100 * n) / tot) : 0}%"></i></div>
						<b>{tot ? Math.round((100 * n) / tot) : 0} %</b>
					</div>
				{/each}
				<p>{view.hyper.revealText}</p>
			</section>
		{:else if c && view.stage === 'cta' && view.cta}
			<section class="card">
				<span class="eyebrow">Llamado a la acción · {view.cta.minutes} min</span>
				<h1>{view.cta.title}</h1>
				<PEGuide guide={c.guide} size="3em" />
				<p class="instruction">{view.cta.instruction}</p>
				<p class="canvas">Trabajen en el <b>bloque {view.cta.block}</b> de su canvas.</p>
			</section>
		{:else if view.stage === 'menu'}
			<section class="card center">
				<h2>El facilitador está escogiendo el siguiente expediente</h2>
				<p class="muted">Mira la pantalla.</p>
			</section>
		{:else if view.stage === 'menuVote'}
			<section class="card">
				<span class="eyebrow">Voto de la sala</span>
				<h2>¿Qué expediente abrimos ahora?</h2>
				<div class="choices">
					{#each view.menu as m}
						<button type="button" class="choice" class:on={pick === m.index} onclick={() => (pick = m.index)} aria-pressed={pick === m.index}>
							<span class="tagl">{m.tag}</span>
							<span><b>{m.title}</b><br /><span class="muted">{m.teaser}</span></span>
						</button>
					{/each}
				</div>
				<button class="cta" type="button" disabled={busy || pick === null} onclick={() => send({ type: 'menu', choice: pick })}
					>{view.mine?.menu != null ? 'Cambiar voto' : 'Votar'}</button
				>
			</section>
		{:else if view.stage === 'closing'}
			<section class="card">
				<span class="eyebrow">Cierre · anónimo</span>
				<h2>{view.closing.prompt}</h2>
				<textarea bind:value={wall} maxlength={view.closing.max} rows="4" placeholder="Escribe aquí"></textarea>
				<p class="faint small">{wall.length}/{view.closing.max}</p>
				<button class="cta" type="button" disabled={busy || !wall.trim()} onclick={() => send({ type: 'closing', text: wall })}
					>{view.mine?.text ? 'Actualizar' : 'Enviar'}</button
				>
			</section>
		{:else if view.stage === 'closingWall'}
			<section class="card center">
				<h2>Mira la pantalla</h2>
				<p class="muted">{view.closing.canvasNote}</p>
				{#if view.closing.contact}
					<a class="cta link" href={view.closing.contact.url} target="_blank" rel="noopener"
						>{view.closing.contact.title}: {view.closing.contact.name} en LinkedIn</a
					>
				{/if}
			</section>
		{:else if view.stage === 'end'}
			<section class="card center">
				<h2>Gracias por jugar en la Mesa</h2>
				<p class="muted">{view.closing.canvasNote}</p>
				{#if view.closing.contact}
					<a class="cta link" href={view.closing.contact.url} target="_blank" rel="noopener"
						>{view.closing.contact.title}: {view.closing.contact.name} en LinkedIn</a
					>
				{/if}
			</section>
		{:else}
			<section class="card center"><p class="muted">Esperando al facilitador…</p></section>
		{/if}

		{#if live.error}<p class="err" role="alert">{live.error}</p>{/if}
	</main>
</div>

<style>
	.bg {
		position: relative;
		overflow-x: hidden;
		background:
			radial-gradient(ellipse at 90% -5%, color-mix(in srgb, var(--brass) 12%, transparent), transparent 50%),
			var(--ink);
	}
	.pe {
		position: relative;
		z-index: 1;
		max-width: 560px;
		margin: 0 auto;
		padding: 16px 14px 48px;
		display: grid;
		gap: 12px;
		font-size: 16px;
	}
	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
	}
	.card {
		background: var(--stage);
		border: 1px solid var(--line);
		border-radius: 12px;
		padding: 16px;
		display: grid;
		gap: 12px;
	}
	.card.rel {
		position: relative;
		overflow: hidden;
	}
	.crew {
		display: flex;
		justify-content: center;
		gap: 10px;
	}
	.crew img {
		width: 52px;
		height: 52px;
		border-radius: 50%;
		object-fit: cover;
		object-position: center 18%;
		border: 2px solid var(--line);
	}
	.card {
		animation: sala-rise 0.5s ease both;
	}
	.card.center {
		text-align: center;
	}
	h1 {
		font-size: 24px;
	}
	h2 {
		font-size: 19px;
	}
	.question {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: 18px;
		border-top: 1px solid var(--line);
		padding-top: 12px;
	}
	.small {
		font-size: 13px;
	}
	.accs {
		display: grid;
		gap: 8px;
	}
	.sliders {
		display: grid;
		gap: 14px;
	}
	.opt {
		display: grid;
		gap: 6px;
	}
	.ohead {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.olabel {
		font-weight: 600;
		flex: 1;
	}
	output {
		font-family: var(--f-mono);
		min-width: 3.6em;
		text-align: right;
		color: var(--brass-hi);
	}
	.otext {
		font-size: 14px;
		color: var(--muted);
	}
	input[type='range'] {
		width: 100%;
		height: 44px; /* área táctil cómoda para el dedo */
		accent-color: var(--brass);
		touch-action: pan-y;
	}
	input[type='range'] {
		-webkit-appearance: none;
		appearance: none;
		background: transparent;
	}
	input[type='range']::-webkit-slider-runnable-track {
		height: 10px;
		border-radius: 99px;
		background: linear-gradient(to right, var(--brass) var(--v), var(--panel-2) var(--v));
	}
	input[type='range']::-webkit-slider-thumb {
		-webkit-appearance: none;
		width: 30px;
		height: 30px;
		margin-top: -10px;
		border-radius: 50%;
		background: var(--brass-hi);
		border: 3px solid var(--ink);
		box-shadow: 0 0 0 2px var(--brass);
	}
	input[type='range']::-moz-range-track {
		height: 10px;
		border-radius: 99px;
		background: var(--panel-2);
	}
	input[type='range']::-moz-range-progress {
		height: 10px;
		border-radius: 99px;
		background: var(--brass);
	}
	input[type='range']::-moz-range-thumb {
		width: 26px;
		height: 26px;
		border-radius: 50%;
		background: var(--brass-hi);
		border: 3px solid var(--ink);
		box-shadow: 0 0 0 2px var(--brass);
	}
	.choices {
		display: grid;
		gap: 8px;
	}
	.choice {
		display: flex;
		gap: 10px;
		align-items: flex-start;
		text-align: left;
		background: var(--panel);
		border: 1px solid var(--line);
		border-radius: 10px;
		padding: 12px;
		min-height: 48px;
	}
	.choice.on {
		border-color: var(--brass);
		background: color-mix(in srgb, var(--brass) 14%, var(--panel));
	}
	.tagl {
		font-family: var(--f-mono);
		font-size: 12px;
		color: var(--brass);
		flex: none;
	}
	.cta {
		border: 0;
		border-radius: 10px;
		padding: 14px;
		background: var(--brass);
		color: #1a1405;
		font-weight: 600;
		font-size: 16px;
	}
	.cta.link {
		display: block;
		text-decoration: none;
		text-align: center;
		margin-top: 8px;
	}
	.cta:disabled {
		opacity: 0.45;
	}
	.summary {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 6px;
	}
	.summary li {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.summary b {
		margin-left: auto;
		font-family: var(--f-mono);
		color: var(--brass-hi);
	}
	.link {
		background: none;
		border: 0;
		padding: 0;
		color: var(--brass-hi);
		text-decoration: underline;
		justify-self: start;
		min-height: 44px;
	}
	.ok {
		color: var(--verde);
	}
	.err {
		border-left: 3px solid var(--rojo);
		padding-left: 10px;
	}
	.distance {
		border-top: 1px solid var(--line);
		padding-top: 10px;
		font-size: 17px;
	}
	.distance b {
		color: var(--brass-hi);
		font-size: 1.3em;
	}
	.points {
		list-style: disc;
		margin: 0;
		padding-left: 1.2em;
		display: grid;
		gap: 8px;
	}
	.instruction {
		font-family: var(--f-display);
		font-weight: 500;
		font-size: 20px;
		line-height: 1.35;
	}
	.canvas {
		border: 1px dashed var(--brass);
		border-radius: 8px;
		padding: 10px;
		text-align: center;
	}
	.line {
		display: grid;
		grid-template-columns: 3em 1fr 3.4em;
		gap: 8px;
		align-items: center;
	}
	textarea {
		width: 100%;
		background: var(--panel);
		border: 1px solid var(--line);
		border-radius: 10px;
		padding: 12px;
		color: var(--paper);
		font: inherit;
		font-size: 16px;
		resize: vertical;
	}
</style>
