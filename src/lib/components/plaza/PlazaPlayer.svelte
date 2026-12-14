<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { createTallerLive } from '$lib/utils/tallerLive.svelte';
	import PlazaTimer from './PlazaTimer.svelte';
	import Situation from './Situation.svelte';
	import PathCard from './PathCard.svelte';
	import Sketch from './Sketch.svelte';
	import SplitBars from './SplitBars.svelte';
	import Board from './Board.svelte';
	import Emerged from './Emerged.svelte';
	import Lens from './Lens.svelte';
	import { SCORING_RULE } from '$lib/content/talleres/epcPlaza';

	// The player's phone: bet, choose, anticipate, then points, rank and lens.
	let { code, initialView }: { code: string; initialView: any } = $props();

	// svelte-ignore state_referenced_locally
	const live = createTallerLive<any>(code, initialView, 'participant');
	onMount(() => live.start());

	const view = $derived(live.view);
	const c = $derived(view.case);
	let busy = $state(false);

	async function send(body: Record<string, unknown>) {
		busy = true;
		try {
			return await live.post(body);
		} finally {
			busy = false;
		}
	}

	// ── Bet: 0–100 per path. They don't have to add up to 100. ──
	let bets = $state<Record<string, number>>({});
	let betKey = -1;
	let editingBet = $state(false);
	$effect(() => {
		if (view.stage === 'choose' && c && view.seq !== betKey) {
			betKey = view.seq;
			editingBet = false;
			bets = Object.fromEntries(
				c.paths.map((p: any, i: number) => [p.id, view.mine?.bet?.[i] ?? 25])
			);
		}
	});
	const betSent = $derived(!!view.mine?.bet);
	const total = $derived(Object.values(bets).reduce((a, b) => a + b, 0));
	let pathCard: HTMLElement | undefined = $state();
	async function sendBet() {
		if (await send({ type: 'bet', values: $state.snapshot(bets) })) {
			editingBet = false;
			await tick();
			pathCard?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}

	let pick = $state<number | null>(null);
	let pickKey = -1;
	$effect(() => {
		if (['choose', 'menuVote'].includes(view.stage) && view.seq !== pickKey) {
			pickKey = view.seq;
			pick = view.mine?.path ?? view.mine?.menu ?? null;
		}
	});

	let text = $state('');
	let textKey = -1;
	$effect(() => {
		if (view.stage === 'anticipate' && view.seq !== textKey) {
			textKey = view.seq;
			text = view.mine?.anticipate ?? '';
		}
	});

	let showPaths = $state(false);
	const myPath = $derived(c && view.mine?.path != null ? c.paths[view.mine.path] : null);

	function cheer(rank: number, n: number) {
		if (rank === 1) return 'You read this room like a game designer reads a playtest. 🏆';
		if (rank <= 3) return 'On the podium! The room had a hard time hiding from you.';
		if (rank <= Math.ceil(n / 2)) return 'Top half. Your read of the room is better than most.';
		return 'The room surprised you. Emergent behavior does that to all of us.';
	}
</script>

<div class="pz shell">
	<header class="top">
		<img src="/taller/plaza/bem-logo.png" alt="BEM" />
		<div class="who">
			<span class="pz-eyebrow">Behavior Is a Symptom</span>
			{#if view.me}<span class="name">{view.me.name}</span>{/if}
		</div>
		<PlazaTimer timer={view.timer} serverNow={view.serverNow} />
	</header>

	<main>
		{#if view.stage === 'lobby'}
			<section class="card center">
				<img class="biglogo pz-pop" src="/taller/plaza/bem-logo.png" alt="" />
				<h1>You're in</h1>
				<p class="pz-muted">The session starts soon. Keep this page open: it moves on its own.</p>
				<p class="pz-muted small">
					{view.participantCount}
					{view.participantCount === 1 ? 'player' : 'players'} in the room
				</p>
			</section>
		{:else if view.stage === 'intro' && view.intro}
			{@const s = view.intro.screen}
			<section class="card">
				<span class="pz-eyebrow">{s.eyebrow}</span>
				<h1>{s.title}</h1>
				{#if s.lead}<p>{s.lead}</p>{/if}
				<ul class="items">
					{#each s.items as it (it.title)}<li>
							<b>{it.title}</b><span class="pz-muted">{it.text}</span>
						</li>{/each}
				</ul>
				{#if s.footnote}<p class="note">{s.footnote}</p>{/if}
			</section>
		{:else if c && view.stage === 'situation'}
			<section class="card">
				<span class="pz-eyebrow">{c.tag} · {c.title}</span>
				<h1>{c.situation.headline}</h1>
				<Situation {c} compact />
			</section>
			<p class="hint">Read the case file. Betting opens next.</p>
		{:else if c && view.stage === 'choose'}
			<section class="card">
				<span class="pz-eyebrow">{c.tag} · {c.title}</span>
				<h2>{c.question}</h2>
				<button class="toggle" type="button" onclick={() => (showPaths = !showPaths)}
					>{showPaths ? 'Hide the paths' : 'Read the four paths'}</button
				>
				{#if showPaths}
					<div class="stack">
						{#each c.paths as p (p.id)}<PathCard {p} compact />{/each}
					</div>
				{/if}
			</section>

			<section class="card">
				<span class="pz-eyebrow">Step 1 · Bet on the room</span>
				<h2>What share of the room will choose each path?</h2>
				{#if !betSent || editingBet}
					<p class="pz-muted small">{SCORING_RULE}</p>
					<div class="sliders">
						{#each c.paths as p (p.id)}
							<label class="sl pz-path {p.id}">
								<span class="pz-hex">{p.id.toUpperCase()}</span>
								<span class="sname">{p.name}</span>
								<output>{bets[p.id] ?? 0}%</output>
								<input
									type="range"
									min="0"
									max="100"
									step="1"
									style="--v:{bets[p.id] ?? 0}%"
									value={bets[p.id] ?? 0}
									aria-label="Bet for path {p.id.toUpperCase()}"
									oninput={(e) =>
										(bets[p.id] = Number((e.currentTarget as HTMLInputElement).value))}
								/>
							</label>
						{/each}
					</div>
					<p class="pz-muted small">Your bets add up to {total}%. They don't need to make 100.</p>
					<button class="pz-btn wide" type="button" disabled={busy} onclick={sendBet}
						>{betSent ? 'Save my bet' : 'Lock my bet'}</button
					>
				{:else}
					<p class="ok pz-pop">✓ Bet locked</p>
					<div class="betsum">
						{#each c.paths as p, i (p.id)}
							<span class="pz-path {p.id}"
								><span class="pz-hex">{p.id.toUpperCase()}</span>{view.mine.bet[i]}%</span
							>
						{/each}
					</div>
					<button class="link" type="button" onclick={() => (editingBet = true)}
						>Change my bet</button
					>
				{/if}
			</section>

			{#if betSent && !editingBet}
				<section class="card" bind:this={pathCard}>
					<span class="pz-eyebrow">Step 2 · Your path</span>
					<h2>Which path would you take?</h2>
					<p class="pz-muted small">
						Not scored. Every path is defensible and every path has a cost.
					</p>
					<div class="choices">
						{#each c.paths as p, i (p.id)}
							<button
								type="button"
								class="choice pz-path {p.id}"
								class:on={pick === i}
								aria-pressed={pick === i}
								onclick={() => (pick = i)}
							>
								<span class="pz-hex">{p.id.toUpperCase()}</span>
								<span><b>{p.name}</b><br /><span class="pz-muted small">{p.mechanic}</span></span>
							</button>
						{/each}
					</div>
					<button
						class="pz-btn wide"
						type="button"
						disabled={busy || pick === null || pick === view.mine?.path}
						onclick={() => send({ type: 'path', choice: pick })}
						>{view.mine?.path != null ? 'Change my path' : 'Choose this path'}</button
					>
					{#if view.mine?.path != null}<p class="ok pz-pop">
							✓ Path chosen. You can change it until the vote closes.
						</p>{/if}
				</section>
			{/if}
		{:else if c && view.stage === 'anticipate'}
			<section class="card">
				<span class="pz-eyebrow">{c.tag} · Anticipate · not scored</span>
				<h2>{c.anticipate.question}</h2>
				<p class="pz-muted small">{c.anticipate.hint}</p>
				{#if myPath}
					<div class="mine pz-path {myPath.id}">
						<span class="pz-eyebrow">Your path</span>
						<Sketch lines={myPath.sketch} path={myPath.id} label={myPath.name} />
					</div>
				{/if}
				<textarea
					bind:value={text}
					maxlength="160"
					rows="3"
					placeholder="In eight weeks, people will…"
				></textarea>
				<p class="pz-muted small">{text.length}/160 · a few words go a long way in the cloud</p>
				<button
					class="pz-btn wide"
					type="button"
					disabled={busy || !text.trim() || text.trim() === view.mine?.anticipate}
					onclick={() => send({ type: 'anticipate', text })}
					>{view.mine?.anticipate ? 'Update my answer' : 'Send'}</button
				>
				{#if view.mine?.anticipate}<p class="ok pz-pop">
						✓ Sent. Watch for it in the word cloud.
					</p>{/if}
			</section>
		{:else if c && view.stage === 'room' && view.split}
			<section class="card">
				<span class="pz-eyebrow">{c.tag} · How you read the room</span>
				{#if view.mine?.points}
					<div class="earned pz-pop">
						<b>{view.mine.casePoints > 0 ? '+' : ''}{view.mine.casePoints}</b><span
							>points this case file</span
						>
					</div>
				{:else}
					<p class="pz-muted">You didn't bet on this case file, so no points this time.</p>
				{/if}
				<SplitBars
					paths={c.paths}
					split={view.split}
					mine={view.mine?.path ?? null}
					bets={view.mine?.bet ?? null}
				/>
				{#if view.mine?.points}
					<div class="perpath">
						{#each c.paths as p, i (p.id)}
							<span class="pz-path {p.id}"
								><span class="pz-hex">{p.id.toUpperCase()}</span>{view.mine.points[i] > 0
									? '+'
									: ''}{view.mine.points[i]}</span
							>
						{/each}
					</div>
				{/if}
			</section>
			{#if view.myStanding}
				<section class="card standing">
					<div class="rank">
						<span class="pz-eyebrow">Your rank</span>
						<b>#{view.myStanding.rank}</b>
						{#if view.myStanding.rankDelta > 0}<span class="up">▲ {view.myStanding.rankDelta}</span>
						{:else if view.myStanding.rankDelta < 0}<span class="down"
								>▼ {-view.myStanding.rankDelta}</span
							>{/if}
					</div>
					<div class="rank">
						<span class="pz-eyebrow">Score</span>
						<b>{view.myStanding.score}</b>
					</div>
				</section>
			{/if}
			{#if view.board?.length}<section class="card">
					<Board rows={view.board} me={view.me?.name} title="Top 3" />
				</section>{/if}
		{:else if c && view.stage === 'cloud'}
			<section class="card center">
				<h2>Look at the shared screen</h2>
				<p class="pz-muted">The room's answers are becoming a word cloud.</p>
				{#if view.mine?.anticipate}<p class="quote">“{view.mine.anticipate}”</p>{/if}
			</section>
		{:else if c && view.stage === 'emerged' && view.emerged}
			<section class="card">
				<span class="pz-eyebrow">{c.tag} · What emerged at 8 weeks (simulated)</span>
				<h2>{view.emerged.headline}</h2>
			</section>
			<Emerged paths={view.emerged.paths} mine={view.mine?.path ?? null} compact />
		{:else if c && view.stage === 'lens' && view.lens}
			<section class="card">
				<span class="pz-eyebrow">{c.tag} · The game designer's lens</span>
				<h2>{view.lens.headline}</h2>
			</section>
			<Lens lens={view.lens} compact />
		{:else if view.stage === 'menu'}
			<section class="card center">
				<h2>Next case file coming up</h2>
				<p class="pz-muted">Look at the shared screen.</p>
			</section>
		{:else if view.stage === 'menuVote' && view.menu}
			<section class="card">
				<span class="pz-eyebrow">Room vote</span>
				<h2>Which case file do we open next?</h2>
				<div class="choices">
					{#each view.menu as m (m.index)}
						<button
							type="button"
							class="choice"
							class:on={pick === m.index}
							aria-pressed={pick === m.index}
							onclick={() => (pick = m.index)}
						>
							<span
								><span class="pz-eyebrow">{m.tag}</span><br /><b>{m.title}</b><br /><span
									class="pz-muted small">{m.teaser}</span
								></span
							>
						</button>
					{/each}
				</div>
				<button
					class="pz-btn wide"
					type="button"
					disabled={busy || pick === null || pick === view.mine?.menu}
					onclick={() => send({ type: 'menu', choice: pick })}
					>{view.mine?.menu != null ? 'Change my vote' : 'Vote'}</button
				>
			</section>
		{:else if (view.stage === 'closing' || view.stage === 'end') && view.closing}
			{#if view.myStanding}
				<section class="card center final">
					<span class="pz-eyebrow">Final result</span>
					<b class="bigrank pz-pop">#{view.myStanding.rank}</b>
					<p><b>{view.myStanding.score} points</b> of {view.participantCount} players</p>
					<p class="pz-muted">{cheer(view.myStanding.rank, view.participantCount)}</p>
				</section>
			{/if}
			{#if view.board?.length}<section class="card">
					<Board rows={view.board} me={view.me?.name} title="Podium" />
				</section>{/if}
			{#if view.stage === 'end'}
				<section class="card">
					<span class="pz-eyebrow">For Monday</span>
					<h2>{view.closing.monday.title}</h2>
					<ul class="monday">
						{#each view.closing.monday.questions as q (q)}<li>{q}</li>{/each}
					</ul>
				</section>
			{/if}
			<section class="card">
				<span class="pz-eyebrow">Lenses</span>
				<div class="medals">
					{#each view.closing.medals as m (m.tag)}
						<div class="md" class:off={!m.played}>
							<img src={m.img} alt="" /><span>{m.title}</span>
						</div>
					{/each}
				</div>
			</section>
			<section class="card center">
				<span class="pz-eyebrow">Keep playing</span>
				<p>
					<b>{view.closing.contact.name}</b><br /><span class="pz-muted small"
						>{view.closing.contact.role}</span
					>
				</p>
				<a class="pz-btn wide" href={view.closing.contact.url} target="_blank" rel="noopener"
					>Connect on LinkedIn</a
				>
			</section>
		{:else}
			<section class="card center"><p class="pz-muted">Waiting for the facilitator…</p></section>
		{/if}

		{#if live.error}<p class="err" role="alert">{live.error}</p>{/if}
	</main>
</div>

<style>
	.shell {
		min-height: 100dvh;
		font-size: 16px;
	}
	.top {
		position: sticky;
		top: 0;
		z-index: 2;
		display: flex;
		align-items: center;
		gap: 0.6em;
		padding: 0.6em 1em;
		background: rgba(255, 255, 255, 0.92);
		backdrop-filter: blur(6px);
		border-bottom: 1px solid var(--line);
	}
	.top img {
		width: 2em;
	}
	.who {
		flex: 1;
		display: grid;
		line-height: 1.2;
	}
	.who .pz-eyebrow {
		font-size: 0.62em;
	}
	.name {
		font-weight: 600;
		font-size: 0.9em;
	}
	main {
		max-width: 560px;
		margin: 0 auto;
		padding: 0.9em 0.8em 3em;
		display: grid;
		gap: 0.8em;
	}
	.card {
		background: #fff;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		box-shadow: var(--shadow);
		padding: 1em;
		display: grid;
		gap: 0.7em;
	}
	.center {
		justify-items: center;
		text-align: center;
	}
	h1 {
		font-size: 1.5em;
	}
	h2 {
		font-size: 1.2em;
	}
	.small {
		font-size: 0.82em;
	}
	.biglogo {
		width: 5em;
	}
	.items {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.5em;
	}
	.items li {
		display: grid;
		padding: 0.5em 0.7em;
		border-left: 0.25em solid var(--violet);
		background: var(--bg);
		border-radius: 0.4em;
	}
	.note {
		font-size: 0.85em;
		background: var(--violet-tint);
		border-radius: 0.5em;
		padding: 0.6em 0.8em;
	}
	.hint {
		text-align: center;
		color: var(--grey);
		font-size: 0.9em;
	}
	.toggle,
	.link {
		background: none;
		border: 0;
		padding: 0;
		color: var(--violet);
		font-weight: 600;
		text-align: left;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.stack {
		display: grid;
		gap: 0.6em;
	}
	.sliders {
		display: grid;
		gap: 0.9em;
	}
	.sl {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 0.35em 0.6em;
	}
	.sl .pz-hex {
		--s: 1.7em;
		font-size: 0.85em;
	}
	.sname {
		font-weight: 600;
		font-size: 0.9em;
	}
	output {
		font-weight: 700;
		color: var(--ci);
		min-width: 3em;
		text-align: right;
	}
	input[type='range'] {
		grid-column: 1 / -1;
		width: 100%;
		height: 2em;
		margin: 0;
		appearance: none;
		-webkit-appearance: none;
		background: transparent;
	}
	input[type='range']::-webkit-slider-runnable-track {
		height: 0.6em;
		border-radius: 999px;
		background: linear-gradient(to right, var(--c) var(--v), var(--ct) var(--v));
	}
	input[type='range']::-moz-range-track {
		height: 0.6em;
		border-radius: 999px;
		background: linear-gradient(to right, var(--c) var(--v), var(--ct) var(--v));
	}
	input[type='range']::-webkit-slider-thumb {
		-webkit-appearance: none;
		width: 1.6em;
		height: 1.6em;
		margin-top: -0.5em;
		border-radius: 50%;
		background: #fff;
		border: 0.25em solid var(--c);
		box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
	}
	input[type='range']::-moz-range-thumb {
		width: 1.1em;
		height: 1.1em;
		border-radius: 50%;
		background: #fff;
		border: 0.25em solid var(--c);
	}
	.wide {
		width: 100%;
		display: block;
		padding: 0.95em;
	}
	.ok {
		color: var(--green-ink);
		font-weight: 600;
	}
	.betsum,
	.perpath {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6em;
	}
	.betsum > span,
	.perpath > span {
		display: inline-flex;
		align-items: center;
		gap: 0.35em;
		font-weight: 700;
		color: var(--ci);
	}
	.betsum .pz-hex,
	.perpath .pz-hex {
		--s: 1.5em;
		font-size: 0.8em;
	}
	.choices {
		display: grid;
		gap: 0.5em;
	}
	.choice {
		display: flex;
		align-items: center;
		gap: 0.7em;
		text-align: left;
		background: #fff;
		border: 1.5px solid var(--line);
		border-radius: 0.8em;
		padding: 0.7em 0.8em;
	}
	.choice .pz-hex {
		--s: 1.9em;
	}
	.choice.on {
		border-color: var(--c, var(--violet));
		background: var(--ct, var(--violet-tint));
		box-shadow: 0 0 0 2px var(--ct, var(--violet-tint));
	}
	textarea {
		width: 100%;
		font: inherit;
		font-size: 16px;
		padding: 0.7em;
		border-radius: 0.7em;
		border: 1.5px solid var(--line);
		resize: vertical;
	}
	textarea:focus {
		outline: none;
		border-color: var(--violet);
	}
	.mine {
		display: grid;
		gap: 0.3em;
	}
	.earned {
		display: flex;
		align-items: baseline;
		gap: 0.5em;
	}
	.earned b {
		font-size: 2.4em;
		color: var(--violet);
		line-height: 1;
	}
	.standing {
		grid-template-columns: 1fr 1fr;
	}
	.rank {
		display: grid;
		justify-items: center;
	}
	.rank b {
		font-size: 2em;
		line-height: 1.1;
	}
	.up {
		color: var(--green-ink);
		font-weight: 600;
	}
	.down {
		color: var(--red-ink);
		font-weight: 600;
	}
	.quote {
		font-style: italic;
		color: var(--violet);
	}
	.bigrank {
		font-size: 3.6em;
		line-height: 1;
		color: var(--violet);
	}
	.monday {
		margin: 0;
		padding-left: 1.1em;
		display: grid;
		gap: 0.3em;
	}
	.medals {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.6em;
	}
	.md {
		display: grid;
		justify-items: center;
		text-align: center;
		font-size: 0.72em;
		font-weight: 600;
		gap: 0.2em;
	}
	.md img {
		width: 3.4em;
	}
	.md.off {
		opacity: 0.3;
		filter: grayscale(1);
	}
	.err {
		color: var(--red-ink);
		background: var(--red-tint);
		border-radius: 0.6em;
		padding: 0.6em 0.8em;
	}
</style>
