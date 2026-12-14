<script lang="ts">
	// Word cloud of the room's open answers. Size follows how many answers used the word;
	// the biggest words sit in the middle and colors cycle through the BEM palette.
	let {
		words,
		onpick = null,
		hidden = []
	}: {
		words: { word: string; n: number }[];
		onpick?: ((word: string) => void) | null;
		hidden?: string[];
	} = $props();

	const COLORS = [
		'var(--violet)',
		'var(--green-ink)',
		'var(--orange-ink)',
		'var(--red)',
		'var(--ink)'
	];

	const laid = $derived.by(() => {
		if (!words.length) return [];
		const max = Math.max(...words.map((w) => w.n));
		const min = Math.min(...words.map((w) => w.n));
		const sized = words.map((w, i) => ({
			...w,
			size: max === min ? 1.6 : 0.9 + (2.6 * (w.n - min)) / (max - min),
			color: COLORS[i % COLORS.length],
			// Small, stable tilt so the cloud doesn't read as a list.
			rot: i % 7 === 3 ? -4 : i % 5 === 2 ? 3 : 0
		}));
		// Biggest in the middle: alternate left and right of the center.
		const out: typeof sized = [];
		sized.forEach((w, i) => (i % 2 ? out.push(w) : out.unshift(w)));
		return out;
	});
</script>

{#if laid.length}
	<div class="cloud">
		{#each laid as w, i (w.word)}
			{#if onpick}
				<button
					type="button"
					class="w pz-pop"
					style="--fs:{w.size}em; color:{w.color}; --r:{w.rot}deg; --d:{(i * 0.03).toFixed(2)}s"
					title="Ocultar «{w.word}» de la nube"
					onclick={() => onpick?.(w.word)}>{w.word}<sup>{w.n}</sup></button
				>
			{:else}
				<span
					class="w pz-pop"
					style="--fs:{w.size}em; color:{w.color}; --r:{w.rot}deg; --d:{(i * 0.04).toFixed(2)}s"
					>{w.word}</span
				>
			{/if}
		{/each}
	</div>
{:else}
	<p class="empty pz-muted">No answers yet.</p>
{/if}
{#if hidden.length && onpick}
	<p class="hidden pz-muted">Hidden: {hidden.join(', ')}</p>
{/if}

<style>
	.cloud {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		align-content: center;
		gap: 0.15em 0.6em;
		min-height: 6em;
	}
	.w {
		font-size: var(--fs);
		font-weight: 700;
		line-height: 1.1;
		letter-spacing: -0.01em;
		rotate: var(--r);
		background: none;
		border: 0;
		padding: 0;
	}
	button.w:hover {
		text-decoration: line-through;
		opacity: 0.6;
	}
	sup {
		font-size: 0.4em;
		font-weight: 500;
		color: var(--grey);
		margin-left: 0.1em;
	}
	.empty {
		text-align: center;
		padding: 2em 0;
	}
	.hidden {
		font-size: 0.8em;
		margin-top: 0.6em;
	}
</style>
