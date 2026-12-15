<script lang="ts">
	// «What the studies say»: real research behind a case file, shown with the game
	// designer's lens, once the room has voted and seen what emerged.
	let {
		studies,
		compact = false
	}: {
		studies: { headline: string; source: string; items: { title: string; text: string }[] };
		compact?: boolean;
	} = $props();
</script>

<div class="studies pz-card pz-rise" class:compact style="--d:1s">
	<span class="pz-eyebrow">What the studies say</span>
	<h3>{studies.headline}</h3>
	<p class="pz-muted src">{studies.source}</p>
	<div class="items">
		{#each studies.items as it (it.title)}
			<div>
				<b>{it.title}</b>
				<p>{it.text}</p>
			</div>
		{/each}
	</div>
</div>

<style>
	.studies {
		margin-top: 0.7em;
		padding: 0.65em 1em;
		display: grid;
		gap: 0.25em;
	}
	.src {
		font-size: 0.8em;
	}
	.items {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.8em;
		font-size: 0.76em;
		line-height: 1.4;
	}
	.compact .items {
		grid-template-columns: 1fr;
		gap: 0.5em;
		font-size: 0.9em;
	}
</style>
