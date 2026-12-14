<script lang="ts">
	// The game designer's lens: four concepts with their hexagon badges, then the medal.
	let {
		lens,
		compact = false
	}: {
		lens: {
			headline: string;
			concepts: { title: string; how: string; source: string; badge: string }[];
			medal: { title: string; text: string; img: string };
		};
		compact?: boolean;
	} = $props();
</script>

<div class="lens" class:compact>
	<div class="concepts">
		{#each lens.concepts as k, i (k.title)}
			<article class="concept pz-rise" style="--d:{(0.1 + i * 0.15).toFixed(2)}s">
				<img src={k.badge} alt="" />
				<div>
					<h3>{k.title}</h3>
					<p>{k.how}</p>
					<span class="src">{k.source}</span>
				</div>
			</article>
		{/each}
	</div>
	<div class="medal pz-card">
		<img
			class="pz-pop"
			style="--d:{(0.3 + lens.concepts.length * 0.15).toFixed(2)}s"
			src={lens.medal.img}
			alt=""
		/>
		<div>
			<span class="pz-eyebrow">Lens collected</span>
			<h3>{lens.medal.title}</h3>
			<p class="pz-muted">{lens.medal.text}</p>
		</div>
	</div>
</div>

<style>
	.lens {
		display: grid;
		grid-template-columns: 1fr 15em;
		gap: 1em;
		align-items: stretch;
	}
	.lens.compact {
		grid-template-columns: 1fr;
	}
	.concepts {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.7em;
	}
	.compact .concepts {
		grid-template-columns: 1fr;
	}
	.concept {
		display: flex;
		gap: 0.7em;
		align-items: flex-start;
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 0.9em;
		padding: 0.75em 0.85em;
		font-size: 0.85em;
	}
	.concept img {
		width: 3em;
		flex: none;
	}
	h3 {
		font-size: 1.05em;
		margin-bottom: 0.2em;
	}
	.src {
		display: block;
		margin-top: 0.35em;
		font-size: 0.75em;
		color: var(--grey);
	}
	.medal {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 0.6em;
		padding: 1em;
	}
	.compact .medal {
		flex-direction: row;
		text-align: left;
	}
	.medal img {
		width: 6.5em;
	}
	.compact .medal img {
		width: 4.5em;
	}
</style>
