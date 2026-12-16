<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { createTallerLive } from '$lib/utils/tallerLive.svelte';
	import PlazaTimer from './PlazaTimer.svelte';
	import Situation from './Situation.svelte';
	import PathDetails from './PathDetails.svelte';
	import RoomBets from './RoomBets.svelte';
	import { flyCoins } from './coinFly';
	import Board from './Board.svelte';
	import Emerged from './Emerged.svelte';
	import Studies from './Studies.svelte';
	import Lens from './Lens.svelte';
	import { BET_COINS, COINS_RULE, PATH_COINS, SCORING_RULE } from '$lib/content/talleres/epcPlaza';

	// The player's phone: bet, choose (and unlock contradictions), then coins, rank and lens.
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

	// ── Bet: 0–100 per path, always adding up to 100. ──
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
	// Bets always add up to 100. Moving a slider balances the slider just before it (the
	// last one for the first slider): it goes down when you raise, up when you lower. If it
	// hits 0, the excess comes from the one before that, and so on.
	function setBet(i: number, v: number) {
		const ids: string[] = c.paths.map((p: any) => p.id);
		bets[ids[i]] = v;
		const prev = (k: number) => ids[(i - k + ids.length) % ids.length];
		let diff = ids.reduce((a, id) => a + (bets[id] ?? 0), 0) - 100;
		if (diff < 0) bets[prev(1)] = (bets[prev(1)] ?? 0) - diff;
		for (let k = 1; diff > 0 && k < ids.length; k++) {
			const take = Math.min(diff, bets[prev(k)] ?? 0);
			bets[prev(k)] = (bets[prev(k)] ?? 0) - take;
			diff -= take;
		}
	}
	let pathCard: HTMLElement | undefined = $state();
	// Coins earned fly into the counter, which counts them one by one as they land.
	let coinChip: HTMLElement | undefined = $state();
	let coinShown = $state<number | null>(null);
	function celebrate(from: number | null | undefined, n: number) {
		if (!coinChip || from == null) return;
		coinShown = from;
		flyCoins(coinChip, n, () => (coinShown = (coinShown ?? from) + 1)).then(
			() => (coinShown = null)
		);
	}

	async function sendBet() {
		const first = !betSent;
		const before = view.coins;
		if (await send({ type: 'bet', values: $state.snapshot(bets) })) {
			if (first) celebrate(before, BET_COINS);
			editingBet = false;
			await tick();
			pathCard?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}

	async function sendPath() {
		const first = view.mine?.path == null;
		const before = view.coins;
		if ((await send({ type: 'path', choice: pick })) && first) celebrate(before, PATH_COINS);
	}

	let pick = $state<number | null>(null);
	let pickKey = -1;
	$effect(() => {
		if (['choose', 'menuVote'].includes(view.stage) && view.seq !== pickKey) {
			pickKey = view.seq;
			pick = view.mine?.path ?? view.mine?.menu ?? null;
		}
	});

	const unlock = (i: number) => send({ type: 'unlock', path: i });
	const sign = (n: number) => (n > 0 ? `+${n}` : `${n}`);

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
		{#if view.points != null}
			<span class="pts" title="Your points on the leaderboard"><b>{view.points}</b> pts</span>
		{/if}
		{#if view.coins != null}
			<span class="coins" bind:this={coinChip} title="Your BEM coins"
				><span class="coin" aria-hidden="true">B</span>{coinShown ?? view.coins}</span
			>
		{/if}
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
				<p class="pz-muted small">{COINS_RULE}</p>
			</section>

			<section class="card">
				<span class="pz-eyebrow">Step 1 · Bet on the room</span>
				<h2>What share of the room will choose each path?</h2>
				{#if !betSent || editingBet}
					<p class="pz-muted small">{SCORING_RULE}</p>
					<div class="sliders">
						{#each c.paths as p, i (p.id)}
							<div class="sl pz-path {p.id}">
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
									oninput={(e) => setBet(i, Number((e.currentTarget as HTMLInputElement).value))}
								/>
								<div class="det">
									<PathDetails {p} {busy} coins={view.coins} onunlock={() => unlock(i)} />
								</div>
							</div>
						{/each}
					</div>
					<p class="total" class:full={total === 100}>
						{#if total === 100}✓ Your bets add up to 100%.
						{:else}Your bets add up to {total}%: place {100 - total}% more to lock them.{/if}
					</p>
					<button
						class="pz-btn wide"
						type="button"
						disabled={busy || total !== 100}
						onclick={sendBet}
						>{betSent ? 'Save my bet' : `Lock my bet · +${BET_COINS} BEM coins`}</button
					>
				{:else}
					<p class="ok pz-pop">✓ Bet locked · +{BET_COINS} BEM coins</p>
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
						Every path is defensible and every path has a cost. Choosing one earns +{PATH_COINS} BEM coins,
						whichever it is.
					</p>
					<div class="choices">
						{#each c.paths as p, i (p.id)}
							<div class="cbox pz-path {p.id}" class:on={pick === i}>
								<button
									type="button"
									class="choice"
									aria-pressed={pick === i}
									onclick={() => (pick = i)}
								>
									<span class="pz-hex">{p.id.toUpperCase()}</span>
									<span><b>{p.name}</b><br /><span class="pz-muted small">{p.mechanic}</span></span>
								</button>
								<div class="det">
									<PathDetails {p} {busy} coins={view.coins} onunlock={() => unlock(i)} />
								</div>
							</div>
						{/each}
					</div>
					<button
						class="pz-btn wide"
						type="button"
						disabled={busy || pick === null || pick === view.mine?.path}
						onclick={sendPath}
						>{view.mine?.path != null ? 'Change my path' : 'Choose this path'}</button
					>
					{#if view.mine?.path != null}<p class="ok pz-pop">
							✓ Path chosen · +{PATH_COINS} BEM coins. You can change it until the vote closes.
						</p>{/if}
				</section>
			{/if}
		{:else if c && view.stage === 'room' && view.split}
			<section class="card">
				<span class="pz-eyebrow">{c.tag} · How you read the room</span>
				{#if view.mine?.points}
					<div class="earned pz-pop">
						<b>{sign(view.mine.casePoints)}</b><span>points this case file</span>
					</div>
				{:else}
					<p class="pz-muted">You didn't bet on this case file, so no points this time.</p>
				{/if}
				<p class="pz-muted small">
					BEM coins this case file: {sign(view.mine?.caseCoins ?? 0)} (bet, path and unlocks)
				</p>
				<RoomBets
					paths={c.paths}
					split={view.split}
					bets={view.roomBets}
					mine={view.mine?.path ?? null}
					myBet={view.mine?.bet ?? null}
					myPoints={view.mine?.points ?? null}
					compact
				/>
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
						<span class="pz-eyebrow">Points</span>
						<b>{view.myStanding.score}</b>
					</div>
				</section>
			{/if}
			{#if view.board?.length}<section class="card">
					<Board rows={view.board} me={view.me?.name} title="Top 3" />
				</section>{/if}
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
			{#if c.studies}<Studies studies={c.studies} compact />{/if}
		{:else if view.stage === 'menu' && view.menu}
			<section class="card">
				<span class="pz-eyebrow">Up next</span>
				<h2>Which case file do we open?</h2>
				<p class="pz-muted small">
					The facilitator picks the next one or opens a room vote. If there is a vote, you will
					choose here.
				</p>
				<div class="choices folders">
					{#each view.menu as m (m.id)}
						<div class="folder closed" class:done={m.played}>
							<span class="ftab">{m.tag}{m.played ? ' · Played' : ''}</span>
							<span class="fbody"
								><b>{m.title}</b>{#if !m.played}<span class="pz-muted small">{m.teaser}</span
									>{/if}</span
							>
						</div>
					{/each}
				</div>
				<p class="wait pz-muted small"><span class="dot"></span> Waiting for the facilitator…</p>
			</section>
		{:else if view.stage === 'menuVote' && view.menu}
			<section class="card">
				<span class="pz-eyebrow">Room vote</span>
				<h2>Which case file do we open next?</h2>
				<div class="choices folders">
					{#each view.menu as m (m.index)}
						<button
							type="button"
							class="folder"
							class:on={pick === m.index}
							aria-pressed={pick === m.index}
							onclick={() => (pick = m.index)}
						>
							<span class="ftab">{m.tag}{pick === m.index ? ' · Your vote' : ''}</span>
							<span class="fbody"
								><b>{m.title}</b><span class="pz-muted small">{m.teaser}</span></span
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
					{#if view.coins != null}<p class="pz-muted small">
							And {view.coins} BEM coins left in your pocket.
						</p>{/if}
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
	.coins {
		display: inline-flex;
		align-items: center;
		gap: 0.35em;
		font-weight: 700;
		color: var(--ink);
		background: #fef3e5;
		border: 1px solid #f5992855;
		border-radius: 999px;
		padding: 0.2em 0.65em 0.2em 0.25em;
	}
	.pts {
		font-size: 0.85em;
		color: var(--violet);
		background: var(--violet-tint, #efedf6);
		border-radius: 999px;
		padding: 0.25em 0.65em;
		white-space: nowrap;
	}
	.coin {
		display: inline-grid;
		place-items: center;
		width: 1.4em;
		height: 1.4em;
		border-radius: 50%;
		background: #f59928;
		color: #fff;
		font-size: 0.75em;
		font-weight: 800;
	}
	.det {
		grid-column: 1 / -1;
	}
	.cbox {
		display: grid;
		gap: 0.3em;
	}
	.cbox .choice {
		width: 100%;
		font: inherit;
		color: inherit;
		cursor: pointer;
	}
	.cbox .det {
		padding: 0 0.4em;
	}
	.cbox.on .choice {
		border-color: var(--c);
		background: var(--ct);
		box-shadow: 0 0 0 2px var(--ct);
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
	.betsum {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6em;
	}
	.betsum > span {
		display: inline-flex;
		align-items: center;
		gap: 0.35em;
		font-weight: 700;
		color: var(--ci);
	}
	.betsum .pz-hex {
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
	.folders {
		gap: 0.85em;
	}
	.folder {
		--f: #f8e2bd;
		--fb: #e9c58c;
		display: block;
		width: 100%;
		padding: 0;
		border: 0;
		background: none;
		font: inherit;
		color: inherit;
		text-align: left;
		cursor: pointer;
		filter: drop-shadow(0 1px 1.5px rgb(0 0 0 / 0.08));
		transition: transform 0.12s;
	}
	.folder .ftab {
		display: inline-block;
		position: relative;
		z-index: 1;
		margin-bottom: -1.5px;
		padding: 0.3em 1.1em 0.25em 0.8em;
		font-size: 0.68em;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: #8a5a12;
		background: var(--f);
		border: 1.5px solid var(--fb);
		border-bottom: 0;
		border-radius: 0.6em 1.4em 0 0;
	}
	.folder .fbody {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.2em;
		padding: 0.9em 0.95em 0.8em;
		background: var(--f);
		border: 1.5px solid var(--fb);
		border-radius: 0 0.7em 0.7em 0.7em;
		/* the sheet peeking out of the folder */
		box-shadow: inset 0 0.42em 0 -0.18em #fffdf8;
	}
	.folder:not(.closed):hover {
		transform: translateY(-2px);
	}
	.folder.on {
		--f: var(--violet-tint, #ece9f5);
		--fb: var(--violet);
	}
	.folder.on .ftab {
		color: #fff;
		background: var(--violet);
	}
	.folder.on .fbody {
		box-shadow:
			inset 0 0.42em 0 -0.18em #fff,
			0 0 0 2px var(--violet-tint, #ece9f5);
	}
	.folder.closed {
		--f: #f1efe9;
		--fb: #d9d4c8;
		cursor: default;
	}
	.folder.closed .ftab {
		color: #7d7668;
	}
	.folder.done {
		opacity: 0.45;
	}
	.wait {
		display: flex;
		align-items: center;
		gap: 0.5em;
		margin: 0.9em 0 0;
	}
	.wait .dot {
		width: 0.55em;
		height: 0.55em;
		border-radius: 50%;
		background: var(--violet);
		animation: pzpulse 1.4s ease-in-out infinite;
	}
	@keyframes pzpulse {
		50% {
			opacity: 0.25;
		}
	}
	.choice .pz-hex {
		--s: 1.9em;
	}
	.choice.on {
		border-color: var(--c, var(--violet));
		background: var(--ct, var(--violet-tint));
		box-shadow: 0 0 0 2px var(--ct, var(--violet-tint));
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
	.total {
		font-size: 0.82em;
		font-weight: 600;
		color: var(--orange-ink, #b86a0b);
		margin: 0.2em 0 0.4em;
	}
	.total.full {
		color: #2e8a3b;
	}
	.err {
		color: var(--red-ink);
		background: var(--red-tint);
		border-radius: 0.6em;
		padding: 0.6em 0.8em;
	}
</style>
