<script lang="ts">
	import type { MeterMock } from '$lib/content/talleres/epcPlaza';

	// «Today» screen of a weekly meter (Momentum): what the team sees, then what the admin
	// sees. Drawn as a small app so the room reads it at a glance.
	let { m, label = '' }: { m: MeterMock; label?: string } = $props();

	const scale = $derived(
		Math.max(m.value, m.target, m.peers, ...m.areas.map((a) => a.value)) * 1.15
	);
	const pct = (v: number) => `${((v / scale) * 100).toFixed(1)}%`;
	const over = $derived(m.value - m.target);
</script>

<div class="mm">
	<div class="bar">
		<i></i><i></i><i></i>{#if label}<span>{label}</span>{/if}
	</div>

	<div class="team">
		<span class="who">{m.team} · {m.period}</span>
		<div class="kpi">
			<b>{m.value}</b>
			<span>{m.unit}</span>
			{#if over > 0}<em>+{over} over target</em>{/if}
		</div>
		<div class="meter" aria-hidden="true">
			<div class="fill" style="width:{pct(m.value)}"></div>
			<div class="mark target" style="left:{pct(m.target)}"><span>Target {m.target}</span></div>
			<div class="mark peers" style="left:{pct(m.peers)}"><span>Similar teams {m.peers}</span></div>
		</div>
	</div>

	<div class="admin">
		<span class="who"><span class="tag">Admin</span> {m.areasLabel}</span>
		{#each m.areas as a (a.name)}
			<div class="row" class:me={a.name === m.area}>
				<span class="nm">{a.name}</span>
				<span class="track"><span style="width:{pct(a.value)}"></span></span>
				<b>{a.value}</b>
			</div>
		{/each}
	</div>
</div>

<style>
	.mm {
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 0.8em;
		overflow: hidden;
		font-size: 0.85em;
	}
	.bar {
		display: flex;
		align-items: center;
		gap: 0.3em;
		padding: 0.45em 0.7em;
		background: var(--violet-tint);
		border-bottom: 1px solid var(--line);
	}
	.bar i {
		width: 0.5em;
		height: 0.5em;
		border-radius: 50%;
		background: color-mix(in srgb, var(--violet) 40%, #fff);
	}
	.bar span {
		margin-left: 0.5em;
		font-size: 0.72em;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--violet);
	}
	.team,
	.admin {
		padding: 0.75em 0.95em;
		display: grid;
		gap: 0.4em;
	}
	.admin {
		border-top: 1px dashed var(--line);
		background: var(--bg);
		gap: 0.35em;
	}
	.who {
		font-size: 0.85em;
		font-weight: 600;
		color: var(--grey);
	}
	.tag {
		display: inline-block;
		padding: 0.05em 0.45em;
		margin-right: 0.3em;
		border-radius: 0.35em;
		background: var(--ink);
		color: #fff;
		font-size: 0.85em;
		letter-spacing: 0.04em;
	}
	.kpi {
		display: flex;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 0.1em 0.45em;
	}
	.kpi b {
		font-size: 2.2em;
		line-height: 1;
		color: var(--violet);
	}
	.kpi span {
		font-size: 0.95em;
		color: var(--ink);
	}
	.kpi em {
		font-style: normal;
		font-size: 0.75em;
		font-weight: 700;
		color: #2e8a3b;
		background: color-mix(in srgb, var(--green) 15%, #fff);
		padding: 0.1em 0.5em;
		border-radius: 1em;
	}
	.meter {
		position: relative;
		height: 1.1em;
		margin: 0.2em 0 2.4em;
		border-radius: 1em;
		background: var(--violet-tint);
	}
	.fill {
		height: 100%;
		border-radius: 1em;
		background: var(--violet);
	}
	.mark {
		position: absolute;
		top: -0.3em;
		bottom: -0.3em;
		width: 0;
		border-left: 2.5px solid var(--ink);
		box-shadow: 1.5px 0 0 #fff;
	}
	.mark span {
		position: absolute;
		top: 1.6em;
		white-space: nowrap;
		font-size: 0.85em;
		font-weight: 700;
		color: var(--ink);
	}
	/* Target label to the right of its line, peers to the left: they sit close together. */
	.mark.target span {
		left: 0.35em;
	}
	.mark.peers {
		border-left: 2.5px dashed var(--grey);
	}
	.mark.peers span {
		right: 0.35em;
		top: 3em;
		color: var(--grey);
	}
	.meter:has(.peers) {
		margin-bottom: 3.9em;
	}
	.row {
		display: grid;
		grid-template-columns: 4.5em 1fr 2em;
		align-items: center;
		gap: 0.5em;
		font-size: 0.92em;
	}
	.nm {
		color: var(--ink);
	}
	.track {
		height: 0.65em;
		border-radius: 1em;
		background: #fff;
		border: 1px solid var(--line);
		overflow: hidden;
	}
	.track span {
		display: block;
		height: 100%;
		background: color-mix(in srgb, var(--violet) 35%, #fff);
	}
	.row.me .track span {
		background: var(--violet);
	}
	.row.me .nm {
		font-weight: 700;
	}
	.row b {
		text-align: right;
		color: var(--ink);
	}
</style>
