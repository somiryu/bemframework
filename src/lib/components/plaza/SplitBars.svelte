<script lang="ts">
	// How the room split across paths A–D. Every bar has the same weight: no path is
	// marked as better, only the size of each choice.
	let {
		paths,
		split,
		mine = null,
		bets = null
	}: {
		paths: { id: string; name: string }[];
		split: { n: number; counts: number[]; pct: number[] };
		mine?: number | null;
		bets?: number[] | null;
	} = $props();
</script>

<div class="split">
	{#each paths as p, i (p.id)}
		<div class="row pz-path {p.id}">
			<span class="pz-hex">{p.id.toUpperCase()}</span>
			<div class="main">
				<div class="label">
					<span class="name"
						>{p.name}{#if mine === i}<span class="you">· your path</span>{/if}</span
					>
				</div>
				<div class="track">
					<i class="fill" style="width:{split.pct[i]}%; --d:{(0.2 + i * 0.15).toFixed(2)}s"></i>
					{#if bets}<i class="bet" style="left:{bets[i]}%" title="Your bet: {bets[i]}%"></i>{/if}
				</div>
			</div>
			<b class="pct">{split.pct[i]}%</b>
		</div>
	{/each}
	<p class="pz-muted n">
		{split.n}
		{split.n === 1 ? 'vote' : 'votes'}{#if bets}<span class="key"> · <i></i> your bet</span>{/if}
	</p>
</div>

<style>
	.split {
		display: grid;
		gap: 0.7em;
	}
	.row {
		display: flex;
		align-items: center;
		gap: 0.7em;
	}
	.main {
		flex: 1;
		min-width: 0;
		display: grid;
		gap: 0.3em;
	}
	.label {
		display: flex;
		gap: 0.5em;
		align-items: baseline;
	}
	.name {
		font-weight: 600;
		font-size: 0.95em;
	}
	.you {
		margin-left: 0.5em;
		white-space: nowrap;
		font-size: 0.7em;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--ci);
	}
	.track {
		position: relative;
		height: 0.9em;
		border-radius: 999px;
		background: var(--ct);
	}
	.fill {
		position: absolute;
		inset: 0 auto 0 0;
		border-radius: 999px;
		background: var(--c);
		transform-origin: left;
		animation: grow 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both;
		animation-delay: var(--d);
	}
	.bet {
		position: absolute;
		top: -0.25em;
		bottom: -0.25em;
		width: 0.2em;
		margin-left: -0.1em;
		border-radius: 2px;
		background: var(--ink);
	}
	.pct {
		width: 3em;
		text-align: right;
		font-size: 1.2em;
		color: var(--ci);
	}
	.n {
		font-size: 0.8em;
	}
	.key i {
		display: inline-block;
		width: 0.2em;
		height: 0.9em;
		background: var(--ink);
		vertical-align: middle;
	}
	@keyframes grow {
		from {
			transform: scaleX(0);
		}
	}
</style>
