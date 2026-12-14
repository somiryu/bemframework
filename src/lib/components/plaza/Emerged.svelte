<script lang="ts">
	// What emerged at eight weeks (simulated): two gains, two costs and the lens per path.
	// Same layout for every path, so none reads as the winner.
	type Fig = { figure: string; text: string };
	let {
		paths,
		mine = null,
		compact = false
	}: {
		paths: {
			id: string;
			name: string;
			gained: Fig[];
			cost: Fig[];
			lens: { title: string; text: string };
		}[];
		mine?: number | null;
		compact?: boolean;
	} = $props();
</script>

<div class="grid" class:compact>
	{#each paths as p, i (p.id)}
		<article class="col pz-path {p.id} pz-rise" style="--d:{(0.1 + i * 0.12).toFixed(2)}s">
			<header>
				<span class="pz-hex">{p.id.toUpperCase()}</span>
				<h3>{p.name}</h3>
				{#if mine === i}<span class="you">yours</span>{/if}
			</header>
			<div class="block">
				<span class="lbl gain">Gained</span>
				{#each p.gained as g, j (j)}<p><b>{g.figure}</b> {g.text}</p>{/each}
			</div>
			<div class="block">
				<span class="lbl cost">Cost</span>
				{#each p.cost as g, j (j)}<p><b>{g.figure}</b> {g.text}</p>{/each}
			</div>
			<div class="lens">
				<span class="lbl">The lens · {p.lens.title}</span>
				<p>{p.lens.text}</p>
			</div>
		</article>
	{/each}
</div>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.8em;
	}
	.grid.compact {
		grid-template-columns: 1fr;
	}
	.col {
		background: #fff;
		border: 1px solid var(--line);
		border-top: 0.35em solid var(--c);
		border-radius: 0.9em;
		padding: 0.8em 0.9em 0.9em;
		display: flex;
		flex-direction: column;
		gap: 0.6em;
		font-size: 0.82em;
	}
	header {
		display: flex;
		align-items: center;
		gap: 0.55em;
	}
	header .pz-hex {
		--s: 1.8em;
	}
	h3 {
		font-size: 1.05em;
		flex: 1;
	}
	.you {
		font-size: 0.7em;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--ci);
	}
	.block {
		display: grid;
		gap: 0.3em;
	}
	.lbl {
		font-size: 0.72em;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--grey);
	}
	.lbl.gain {
		color: var(--green-ink);
	}
	.lbl.cost {
		color: var(--red-ink);
	}
	.block p b {
		color: var(--ci);
		font-size: 1.15em;
		margin-right: 0.15em;
	}
	.lens {
		margin-top: auto;
		background: var(--ct);
		border-radius: 0.6em;
		padding: 0.55em 0.7em;
		display: grid;
		gap: 0.2em;
	}
	.lens .lbl {
		color: var(--ci);
	}
</style>
