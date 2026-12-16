<script lang="ts">
	// A path's dropdown on the phone: description and why it convinces. The contradiction
	// stays locked until the player spends BEM coins on it; the server only sends its
	// text once it is unlocked.
	import { UNLOCK_COST } from '$lib/content/talleres/epcPlaza';

	let {
		p,
		busy = false,
		coins = null,
		onunlock
	}: {
		p: any;
		busy?: boolean;
		coins?: number | null;
		onunlock?: (() => void) | null;
	} = $props();
	const broke = $derived(coins != null && coins < UNLOCK_COST);
	let asking = $state(false);
</script>

<details class="pd pz-path {p.id}">
	<summary>Details</summary>
	<p>{p.text}</p>
	<p class="why"><b>Why it convinces:</b> {p.why}</p>
	{#if p.contradiction}
		<p class="contra pz-pop"><b>The contradiction:</b> {p.contradiction}</p>
	{:else if onunlock}
		<div class="lock">
			{#if broke}
				<span class="broke"
					><span aria-hidden="true">🔒</span> The contradiction · {UNLOCK_COST} BEM coins. You have
					{coins}. Each case file pays coins for your bet and your path.</span
				>
			{:else if asking}
				<span>Spend {UNLOCK_COST} BEM coins to open it?</span>
				<span class="row">
					<button
						type="button"
						class="yes"
						disabled={busy}
						onclick={() => {
							asking = false;
							onunlock();
						}}>Open it</button
					>
					<button type="button" class="no" onclick={() => (asking = false)}>Not now</button>
				</span>
			{:else}
				<button type="button" class="open" onclick={() => (asking = true)}>
					<span aria-hidden="true">🔒</span> The contradiction · {UNLOCK_COST} BEM coins
				</button>
			{/if}
		</div>
	{:else}
		<p class="pz-muted locked">
			<span aria-hidden="true">🔒</span> The contradiction stayed locked.
		</p>
	{/if}
</details>

<style>
	.pd {
		font-size: 0.9em;
	}
	.broke {
		color: var(--grey);
		font-size: 0.92em;
	}
	summary {
		cursor: pointer;
		color: var(--ci);
		font-weight: 600;
		font-size: 0.9em;
		padding: 0.2em 0;
	}
	.pd[open] summary {
		margin-bottom: 0.4em;
	}
	.pd p {
		margin: 0 0 0.45em;
		color: var(--ink);
	}
	.why b {
		color: var(--green-ink);
	}
	.contra {
		background: var(--ct);
		border-radius: 0.5em;
		padding: 0.45em 0.6em;
	}
	.contra b {
		color: var(--ci);
	}
	.lock {
		display: grid;
		gap: 0.4em;
		background: var(--bg);
		border: 1px dashed var(--line);
		border-radius: 0.6em;
		padding: 0.5em 0.6em;
	}
	.lock .row {
		display: flex;
		gap: 0.5em;
	}
	.lock button {
		font: inherit;
		border-radius: 0.5em;
		padding: 0.45em 0.7em;
		border: 1px solid var(--line);
		background: #fff;
		cursor: pointer;
	}
	.lock .open {
		text-align: left;
		color: var(--ink);
		font-weight: 600;
		background: transparent;
		border: 0;
		padding: 0.1em 0;
	}
	.lock .yes {
		background: var(--c);
		border-color: var(--c);
		color: #fff;
		font-weight: 600;
	}
	.locked {
		font-size: 0.9em;
	}
</style>
