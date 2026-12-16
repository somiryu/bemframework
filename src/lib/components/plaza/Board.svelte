<script lang="ts">
	// Leaderboard with its movements since the previous case file. Playful on purpose:
	// the top three get hexagon ranks in the BEM colors, and every move shows an arrow.
	type Row = { name: string; score: number; delta: number; rank: number; rankDelta: number };
	let {
		rows,
		me = null,
		title = 'Leaderboard'
	}: { rows: Row[]; me?: string | null; title?: string } = $props();

	const TOP = ['a', 'b', 'c'];
</script>

<div class="board">
	{#if title}<p class="pz-eyebrow">{title}</p>{/if}
	<ol>
		{#each rows as r, i (r.name + i)}
			<li class="pz-rise" class:me={me === r.name} style="--d:{(0.1 + i * 0.07).toFixed(2)}s">
				{#if r.rank <= 3}
					<span class="pz-hex pz-path {TOP[r.rank - 1]}">{r.rank}</span>
				{:else}
					<span class="rank">{r.rank}</span>
				{/if}
				<span class="name">{r.name}</span>
				{#if r.rankDelta > 0}
					<span class="move up" title="Moved up {r.rankDelta}">▲ {r.rankDelta}</span>
				{:else if r.rankDelta < 0}
					<span class="move down" title="Moved down {-r.rankDelta}">▼ {-r.rankDelta}</span>
				{:else}
					<span class="move same">·</span>
				{/if}
				{#if r.delta}<span class="delta" class:neg={r.delta < 0}
						>{r.delta > 0 ? '+' : ''}{r.delta}</span
					>{/if}
				<b class="score">{r.score}</b>
			</li>
		{/each}
	</ol>
</div>

<style>
	.board {
		display: grid;
		gap: 0.5em;
	}
	ol {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.35em;
	}
	li {
		display: flex;
		align-items: center;
		gap: 0.6em;
		padding: 0.4em 0.7em;
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 0.7em;
	}
	li.me {
		border-color: var(--violet);
		box-shadow: 0 0 0 2px var(--violet-tint);
	}
	.pz-hex {
		--s: 1.7em;
		font-size: 0.9em;
	}
	.rank {
		width: 1.55em;
		text-align: center;
		font-weight: 600;
		color: var(--grey);
	}
	.name {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-weight: 500;
	}
	.move {
		font-size: 0.75em;
		font-weight: 600;
		padding: 0.15em 0.5em;
		border-radius: 999px;
	}
	.move.up {
		color: var(--green-ink);
		background: var(--green-tint);
	}
	.move.down {
		color: var(--red-ink);
		background: var(--red-tint);
	}
	.move.same {
		color: var(--line);
	}
	.delta {
		font-size: 0.8em;
		color: var(--violet);
		font-weight: 600;
	}
	.delta.neg {
		color: var(--grey);
	}
	.score {
		min-width: 2.4em;
		text-align: right;
		font-size: 1.1em;
	}
</style>
