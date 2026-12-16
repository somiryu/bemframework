<script lang="ts">
	import type { ScreenBlock } from '$lib/content/talleres/puertoEco';

	// Pantalla del caso: bloques de texto en orden. Los textos son largos a propósito.
	let { blocks }: { blocks: ScreenBlock[] } = $props();
</script>

<div class="screen">
	{#each blocks as b}
		{#if b.type === 'p'}
			<p>{b.text}</p>
		{:else if b.type === 'list'}
			<ul>
				{#each b.items as it}<li>{it}</li>{/each}
			</ul>
		{:else}
			<blockquote>{b.text}</blockquote>
		{/if}
	{/each}
</div>

<style>
	.screen {
		display: flex;
		flex-direction: column;
		gap: 0.7em;
	}
	ul {
		margin: 0;
		padding-left: 1.2em;
		list-style: disc;
		display: grid;
		gap: 0.3em;
	}
	blockquote {
		margin: 0;
		padding: 0.5em 0.9em;
		border-left: 3px solid var(--brass);
		background: var(--panel);
		border-radius: 0 0.4em 0.4em 0;
		color: var(--paper);
		font-size: 0.95em;
	}
</style>
