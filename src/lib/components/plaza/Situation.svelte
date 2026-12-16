<script lang="ts">
	import Sketch from './Sketch.svelte';
	import MeterMock from './MeterMock.svelte';
	import TodayMock from './TodayMock.svelte';

	// The case file's situation: context, what Plaza shows today and the symptoms.
	let { c, compact = false }: { c: any; compact?: boolean } = $props();
	const s = $derived(c.situation);
	const label = (l: string | null) => (l ? l.replace(/^TODAY:\s*/i, 'Today · ') : 'Today');
</script>

<div class="sit" class:compact>
	<div class="left">
		<p class="intro">{s.intro}</p>
		{#if s.mock?.kind === 'meter'}
			<MeterMock m={s.mock} label={label(s.panelLabel)} />
		{:else if s.mock}
			<TodayMock m={s.mock} label={label(s.panelLabel)} />
		{:else}
			<Sketch dense lines={s.panel} label={label(s.panelLabel)} />
		{/if}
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
</style>
