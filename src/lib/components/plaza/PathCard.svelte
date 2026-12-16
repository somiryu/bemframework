<script lang="ts">
	// One of the four paths: mechanic, what it does, and (when the view carries them) why
	// it convinces and its contradiction. The projector gets only name and description.
	let {
		p,
		open = true,
		compact = false,
		big = false
	}: { p: any; open?: boolean; compact?: boolean; big?: boolean } = $props();
</script>

<article class="path pz-path {p.id}" class:compact class:big>
	<header>
		<span class="pz-hex">{p.id.toUpperCase()}</span>
		<div>
			<h3>{p.name}</h3>
			<span class="mech">Mechanic: {p.mechanic}</span>
		</div>
	</header>
	{#if open}
		<p class="text">{p.text}</p>
		{#if p.why}<p class="why"><b>Why it convinces:</b> {p.why}</p>{/if}
		{#if p.contradiction}<p class="contra"><b>The contradiction:</b> {p.contradiction}</p>{/if}
	{/if}
</article>

<style>
	.path {
		background: #fff;
		border: 1px solid var(--line);
		border-left: 0.35em solid var(--c);
		border-radius: 0.9em;
		padding: 0.75em 0.9em;
		display: grid;
		gap: 0.45em;
		font-size: 0.85em;
	}
	header {
		display: flex;
		gap: 0.65em;
		align-items: center;
	}
	header .pz-hex {
		--s: 2em;
	}
	h3 {
		font-size: 1.1em;
	}
	.mech {
		font-size: 0.78em;
		font-weight: 600;
		color: var(--ci);
	}
	.why b {
		color: var(--green-ink);
	}
	.contra {
		background: var(--ct);
		border-radius: 0.5em;
		padding: 0.4em 0.6em;
	}
	.contra b {
		color: var(--ci);
	}
	.big {
		padding: 1em 1.2em;
		gap: 0.6em;
	}
	.big h3 {
		font-size: 1.25em;
	}
	.compact .text,
	.compact .why,
	.compact .contra {
		font-size: 0.95em;
	}
</style>
