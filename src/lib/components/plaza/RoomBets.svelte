<script lang="ts">
	// How the room voted and bet, per path. The main bar is the real share of votes: that is
	// what bets are scored against. On the phone, the player's bet sits on that same bar as a
	// marker, the gap between the two is striped, and the points follow from the gap. Below,
	// smaller, how the whole room bet (10-point bands). No path is highlighted as better.

	let {
		paths,
		split,
		bets,
		mine = null,
		myBet = null,
		myPoints = null,
		compact = false
	}: {
		paths: any[];
		split: { n: number; pct: number[] };
		bets: { n: number; deciles: number[][]; mean: number[] };
		mine?: number | null;
		myBet?: number[] | null;
		myPoints?: number[] | null;
		compact?: boolean;
	} = $props();

	const band = (v: number) => Math.min(9, Math.floor(v / 10));
	// Color of the gap and the points: green for a close bet, orange for a middling one,
	// red for a far one (by points, so it follows whatever the scoring rule is).
	const tone = (pts: number) => (pts >= 27 ? 'near' : pts >= 23 ? 'mid' : 'far');
</script>

<div class="rb" class:compact>
	{#each paths as p, i (p.id)}
		{@const pct = split.pct[i] ?? 0}
		{@const dec = bets.deciles[i] ?? []}
		{@const top = Math.max(1, ...dec)}
		{@const bet = myBet ? myBet[i] : null}
		{@const off = bet == null ? 0 : Math.abs(pct - bet)}
		{@const t = myPoints ? tone(myPoints[i]) : 'mid'}
		<div class="card pz-path {p.id}">
			<div class="head">
				<span class="pz-hex">{p.id.toUpperCase()}</span>
				<b class="name"
					>{p.name}{#if mine === i}<span class="you">· your path</span>{/if}</b
				>
				<span class="real-pct"><small>Real</small> <b>{pct}%</b></span>
			</div>

			<!-- The real share, with the player's bet on the same scale. -->
			<div class="track" class:withbet={bet != null}>
				<div class="fill" style="width:{pct}%"></div>
				{#if bet != null}
					{#if off > 0}
						<div class="gap {t}" style="left:{Math.min(pct, bet)}%;width:{off}%"></div>
					{/if}
					<div class="bet" style="left:{bet}%">
						<span class="lbl" class:right={bet > 70} class:left={bet < 30}>You bet {bet}%</span>
					</div>
				{/if}
			</div>

			{#if bet != null && myPoints}
				<p class="score">
					<span
						>{off === 0 ? 'Exact!' : `Off by ${off}`}
						<span class="pz-muted">· max 30, min 20</span></span
					>
					<b class="pts {t}">+{myPoints[i]} pts</b>
				</p>
			{/if}

			<div class="room">
				<span class="cap">How the room bet</span>
				<div class="hist" aria-label="How the room bet on {p.name}">
					{#each dec as k, d (d)}
						<div
							class="bar"
							class:minebar={bet != null && band(bet) === d}
							style="height:{Math.max(6, (k / top) * 100)}%"
							title="{d * 10}–{d === 9 ? 100 : d * 10 + 9}%: {k} {k === 1 ? 'bet' : 'bets'}"
						>
							{#if k}<span>{k}</span>{/if}
						</div>
					{/each}
					<i class="real" style="left:{pct}%" title="Real share: {pct}%"></i>
				</div>
				<div class="axis"><span>0%</span><span>50%</span><span>100%</span></div>
			</div>
		</div>
	{/each}
</div>
<p class="key pz-muted">
	{split.n}
	{split.n === 1 ? 'vote' : 'votes'} · {bets.n}
	{bets.n === 1 ? 'bet' : 'bets'} · Big bar: the real share of votes, what bets are scored against{#if myBet}
		· striped: how far your bet was (green close, orange middling, red far){/if} · Small bars: how many
	people bet each range.
</p>

<style>
	.rb {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.7em;
	}
	.rb.compact {
		grid-template-columns: 1fr;
	}
	.card {
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 0.8em;
		padding: 0.65em 0.8em 0.55em;
		display: grid;
		gap: 0.45em;
	}
	.head {
		display: flex;
		align-items: center;
		gap: 0.5em;
	}
	.head .pz-hex {
		--s: 1.6em;
		font-size: 0.85em;
		flex: none;
	}
	.name {
		flex: 1;
		font-size: 0.9em;
		line-height: 1.2;
	}
	.you {
		margin-left: 0.4em;
		font-size: 0.75em;
		color: var(--ci);
		text-transform: uppercase;
		letter-spacing: 0.06em;
		white-space: nowrap;
	}
	.real-pct {
		white-space: nowrap;
		color: var(--ci);
	}
	.real-pct small {
		font-size: 0.7em;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}
	.real-pct b {
		font-size: 1.15em;
	}

	/* Real share bar, with the player's bet on the same 0–100 scale. */
	.track {
		position: relative;
		height: 0.9em;
		border-radius: 99px;
		background: var(--ct);
	}
	.track.withbet {
		margin-bottom: 2.15em;
	}
	.fill {
		height: 100%;
		border-radius: 99px;
		background: var(--c);
		transition: width 0.6s ease;
	}
	/* The gap runs in its own lane under the bar, so its color never blends with the path's. */
	.gap {
		position: absolute;
		top: calc(100% + 0.25em);
		height: 0.55em;
		--g: 233 67 75;
		background: repeating-linear-gradient(
			-45deg,
			rgb(var(--g) / 0.7) 0 3px,
			rgb(var(--g) / 0.15) 3px 7px
		);
		border-radius: 2px;
	}
	.gap.near {
		--g: 58 171 73;
	}
	.gap.mid {
		--g: 245 153 40;
	}
	.bet {
		position: absolute;
		top: -0.3em;
		bottom: -0.95em;
		width: 0;
		border-left: 3px solid var(--ink);
		margin-left: -1.5px;
	}
	.lbl {
		position: absolute;
		top: 100%;
		margin-top: 0.15em;
		left: 0;
		transform: translateX(-50%);
		white-space: nowrap;
		font-size: 0.72em;
		font-weight: 700;
		color: var(--ink);
	}
	.lbl.left {
		transform: translateX(-0.4em);
	}
	.lbl.right {
		transform: translateX(calc(-100% + 0.4em));
	}
	.score {
		margin: 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5em;
		font-size: 0.82em;
		font-weight: 600;
		color: var(--ink);
	}
	.score .pz-muted {
		font-weight: 400;
		font-size: 0.9em;
	}
	.pts {
		white-space: nowrap;
		padding: 0.1em 0.55em;
		border-radius: 99px;
	}
	.pts.near {
		background: #eaf6ec;
		color: #2c8a39;
	}
	.pts.mid {
		background: #fef3e5;
		color: #b8650c;
	}
	.pts.far {
		background: #fdeced;
		color: #d2343c;
	}

	/* How the room bet: secondary, smaller. */
	.room {
		border-top: 1px dashed var(--line);
		padding-top: 0.4em;
		display: grid;
		gap: 0.25em;
	}
	.cap {
		font-size: 0.62em;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--grey);
	}
	.hist {
		position: relative;
		height: 2.4em;
		margin-top: 0.7em;
		display: flex;
		align-items: flex-end;
		gap: 3%;
		padding: 0 0.1em;
		border-bottom: 1px solid var(--line);
	}
	.bar {
		flex: 1;
		background: color-mix(in srgb, var(--c) 28%, white);
		border-radius: 0.2em 0.2em 0 0;
		position: relative;
		transition: height 0.5s ease;
	}
	.bar.minebar {
		background: color-mix(in srgb, var(--c) 70%, white);
	}
	.bar span {
		position: absolute;
		top: -1.25em;
		left: 50%;
		transform: translateX(-50%);
		font-size: 0.62em;
		color: var(--grey);
	}
	.real {
		position: absolute;
		top: -0.2em;
		bottom: 0;
		width: 0;
		border-left: 2px dashed var(--c);
	}
	.axis {
		display: flex;
		justify-content: space-between;
		font-size: 0.6em;
		color: var(--grey);
	}
	.key {
		font-size: 0.7em;
		margin: 0.4em 0 0;
	}
</style>
