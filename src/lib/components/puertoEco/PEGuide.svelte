<script lang="ts">
	import Portrait from '$lib/components/sala/Portrait.svelte';
	import { MENTORS, type MentorKey } from '$lib/content/talleres/salaDeCrisis';

	// Mentor BEM que acompaña el caso: ilustración con anillo animado, nombre y especialidad.
	let { guide, size = '3.6em' }: { guide: MentorKey; size?: string } = $props();
	const m = $derived(MENTORS[guide]);
</script>

<div class="guide rise">
	<Portrait mentor={guide} {size} />
	<span class="who"><b>{m.name}</b><span class="muted">{m.role}</span></span>
</div>

<style>
	.guide {
		display: flex;
		align-items: center;
		gap: 0.8em;
	}
	.who {
		display: flex;
		flex-direction: column;
		line-height: 1.2;
		font-size: 0.85em;
	}
</style>
