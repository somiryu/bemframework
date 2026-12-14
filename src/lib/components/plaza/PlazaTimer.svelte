<script lang="ts">
	import { onMount } from 'svelte';

	// Countdown set by the facilitator. The server clock is the reference: `serverNow`
	// arrives with the view, so a phone with the wrong time still counts right.
	let { timer, serverNow }: { timer: { endsAt: number } | null; serverNow: number } = $props();

	let now = $state(Date.now());
	// svelte-ignore state_referenced_locally
	let skew = $state(serverNow - Date.now());
	$effect(() => {
		skew = serverNow - Date.now();
	});
	onMount(() => {
		const t = setInterval(() => (now = Date.now()), 250);
		return () => clearInterval(t);
	});
	const left = $derived(timer ? Math.max(0, Math.ceil((timer.endsAt - (now + skew)) / 1000)) : 0);
	const mm = $derived(`${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`);
</script>

{#if timer}
	<span class="timer" class:done={left === 0} class:soon={left > 0 && left <= 10}
		>⏱ {left === 0 ? "Time's up" : mm}</span
	>
{/if}

<style>
	.timer {
		font-weight: 600;
		font-variant-numeric: tabular-nums;
		padding: 0.25em 0.75em;
		border-radius: 999px;
		background: var(--violet-tint);
		color: var(--violet);
	}
	.timer.soon {
		background: var(--orange-tint);
		color: var(--orange-ink);
	}
	.timer.done {
		background: var(--red-tint);
		color: var(--red-ink);
	}
</style>
