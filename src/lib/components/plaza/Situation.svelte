<script lang="ts">
	import Sketch from './Sketch.svelte';

	// The case file's situation: context, what Plaza shows today and the symptoms.
	let { c, compact = false }: { c: any; compact?: boolean } = $props();
	const s = $derived(c.situation);
</script>

<div class="sit" class:compact>
	<div class="left">
		<p class="intro">{s.intro}</p>
		<Sketch
			dense
			lines={s.panel}
			label={s.panelLabel ? s.panelLabel.replace(/^TODAY:\s*/i, 'Today · ') : 'Today'}
		/>
	</div>
	<div class="symptoms">
		<span class="pz-eyebrow">The symptoms</span>
		{#each s.symptoms as sy, i (i)}
			<div class="sy pz-rise" style="--d:{(0.15 + i * 0.12).toFixed(2)}s">
				<b>{sy.figure}</b>
				<p>{sy.text}</p>
			</div>
		{/each}
	</div>
</div>
{#if c.studies}
	<div class="studies pz-card">
		<span class="pz-eyebrow">What the studies say</span>
		<h3>{c.studies.headline}</h3>
		<p class="pz-muted src">{c.studies.source}</p>
		<div class="items">
			{#each c.studies.items as it (it.title)}
				<div>
					<b>{it.title}</b>
					<p>{it.text}</p>
				</div>
			{/each}
		</div>
	</div>
{/if}

<style>
	.sit {
		display: grid;
		grid-template-columns: 1.15fr 1fr;
		gap: 1.2em;
		align-items: start;
	}
	.sit.compact {
		grid-template-columns: 1fr;
		gap: 0.9em;
	}
	.left {
		display: grid;
		gap: 0.9em;
	}
	.intro {
		font-size: 0.95em;
	}
	.symptoms {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.6em;
		align-content: start;
	}
	.symptoms .pz-eyebrow {
		grid-column: 1 / -1;
	}
	.sy {
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 0.8em;
		padding: 0.6em 0.75em;
	}
	.sy b {
		display: block;
		font-size: 1.55em;
		line-height: 1.1;
		color: var(--red);
		margin-bottom: 0.15em;
	}
	.sy p {
		font-size: 0.8em;
		color: var(--ink);
	}
	.studies {
		margin-top: 1em;
		padding: 0.9em 1em;
		display: grid;
		gap: 0.4em;
	}
	.src {
		font-size: 0.8em;
	}
	.items {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(12em, 1fr));
		gap: 0.6em;
		font-size: 0.85em;
	}
</style>
