<script lang="ts">
	// Interface sketch: what Plaza shows (today, or with a path). The deck draws these
	// with shapes; here each line becomes a row of a small app window.
	let {
		lines,
		label = '',
		path = '',
		dense = false
	}: { lines: string[]; label?: string | null; path?: string; dense?: boolean } = $props();

	// Very short lines (initials, weekdays) read better as chips in one row.
	const rows = $derived.by(() => {
		const out: { chips?: string[]; text?: string; big?: boolean }[] = [];
		for (const l of lines) {
			if (l.length <= 3 && !/^\d/.test(l)) {
				const last = out[out.length - 1];
				if (last?.chips) last.chips.push(l);
				else out.push({ chips: [l] });
			} else out.push({ text: l, big: /^[\d−+×→%.,\s]+$/.test(l) || /^\d+[%×]?$/.test(l) });
		}
		return out;
	});

	// Dense (today's panel): long sketches read as a small table. Twelve or more lines in
	// threes, nine in threes, seven or more in pairs (e.g. Trigger | New form reply).
	const cols = $derived.by(() => {
		if (!dense) return 1;
		const n = rows.length;
		if ((n >= 12 && n % 3 === 0) || n === 9) return 3;
		if (n >= 7) return 2;
		return 1;
	});
</script>

<div class="sk pz-path {path}" class:tinted={!!path}>
	<div class="bar">
		<i></i><i></i><i></i>{#if label}<span>{label}</span>{/if}
	</div>
	<div class="body" class:grid={cols > 1} style="--cols:{cols}">
		{#each rows as r, i (i)}
			{#if r.chips}
				<div class="chips">
					{#each r.chips as ch, j (j)}<span>{ch}</span>{/each}
				</div>
			{:else}
				<p class:first={i === 0 && cols === 1} class:big={r.big}>{r.text}</p>
			{/if}
		{/each}
	</div>
</div>

<style>
	.sk {
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 0.8em;
		overflow: hidden;
		font-size: 0.85em;
	}
	.sk.tinted {
		border-color: color-mix(in srgb, var(--c) 45%, var(--line));
	}
	.bar {
		display: flex;
		align-items: center;
		gap: 0.3em;
		padding: 0.45em 0.7em;
		background: var(--ct, var(--violet-tint));
		border-bottom: 1px solid var(--line);
	}
	.bar i {
		width: 0.5em;
		height: 0.5em;
		border-radius: 50%;
		background: color-mix(in srgb, var(--c, var(--violet)) 40%, #fff);
	}
	.bar span {
		margin-left: 0.5em;
		font-size: 0.72em;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--ci, var(--violet));
	}
	.body {
		padding: 0.7em 0.85em 0.8em;
		display: grid;
		gap: 0.3em;
	}
	.body.grid {
		grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
		align-items: center;
	}
	.body.grid p.big {
		font-size: 1.3em;
	}
	p {
		font-size: 0.9em;
		color: var(--ink);
		padding: 0.25em 0.5em;
		border-radius: 0.4em;
		background: var(--bg);
	}
	p.first {
		background: none;
		padding-left: 0;
		font-weight: 600;
		font-size: 1em;
	}
	p.big {
		background: none;
		font-size: 1.6em;
		font-weight: 700;
		color: var(--ci, var(--violet));
		padding: 0;
	}
	.chips {
		display: flex;
		gap: 0.3em;
		flex-wrap: wrap;
	}
	.chips span {
		min-width: 1.9em;
		text-align: center;
		padding: 0.2em 0.35em;
		border-radius: 0.4em;
		background: var(--ct, var(--violet-tint));
		color: var(--ci, var(--violet));
		font-weight: 600;
		font-size: 0.8em;
	}
</style>
