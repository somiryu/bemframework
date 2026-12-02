<script lang="ts">
	import { onMount } from 'svelte';

	// Temporizador informativo: se muestra en todas las pantallas y no bloquea nada.
	// `serverNow` corrige el reloj del dispositivo con el del servidor.
	let {
		timer,
		serverNow
	}: { timer: { endsAt: number } | null; serverNow: number } = $props();

	let now = $state(Date.now());
	let offset = $state(0);
	$effect(() => {
		offset = serverNow - Date.now();
	});
	onMount(() => {
		const id = setInterval(() => (now = Date.now()), 250);
		return () => clearInterval(id);
	});

	const left = $derived(timer ? Math.max(0, Math.ceil((timer.endsAt - (now + offset)) / 1000)) : 0);
	const text = $derived(`${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`);
</script>

{#if timer}
	<span class="timer" class:low={left > 0 && left <= 10} class:done={left === 0} role="timer" aria-live="off">{text}</span>
{/if}

<style>
	.timer {
		font-family: var(--f-mono);
		font-variant-numeric: tabular-nums;
		font-weight: 500;
		border: 1px solid var(--brass);
		color: var(--brass-hi);
		border-radius: 99px;
		padding: 0.1em 0.7em;
		white-space: nowrap;
	}
	.timer.low {
		border-color: var(--naranja);
		color: var(--naranja);
		animation: sala-glow 1s ease-in-out infinite;
	}
	.timer.done {
		border-color: var(--rojo);
		color: var(--rojo);
	}
</style>
