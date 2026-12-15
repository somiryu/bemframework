<script lang="ts">
	import { onMount } from 'svelte';
	import SalaProjector from '$lib/components/sala/SalaProjector.svelte';
	import PEProjector from '$lib/components/puertoEco/PEProjector.svelte';
	import PlazaProjector from '$lib/components/plaza/PlazaProjector.svelte';
	import PlazaFonts from '$lib/components/plaza/PlazaFonts.svelte';
	import '$lib/components/plaza/plaza.css';
	import SalaFonts from '$lib/components/sala/SalaFonts.svelte';
	import { createTallerLive } from '$lib/utils/tallerLive.svelte';
	import '$lib/components/sala/sala.css';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	// svelte-ignore state_referenced_locally
	const live = createTallerLive<any>(
		data.code,
		data.view,
		data.isPE || data.isPlaza ? 'projector' : 'host'
	);
	onMount(() => live.start());

	let fs = $state(false);
	async function fullscreen() {
		try {
			if (document.fullscreenElement) await document.exitFullscreen();
			else await document.documentElement.requestFullscreen();
		} catch {
			// Sin pantalla completa disponible: la vista igual se ajusta a la ventana.
		}
	}
	onMount(() => {
		const on = () => (fs = !!document.fullscreenElement);
		document.addEventListener('fullscreenchange', on);
		return () => document.removeEventListener('fullscreenchange', on);
	});
</script>

<svelte:head>
	<title>Proyector · Sala {data.code}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<SalaFonts />
{#if data.isPlaza}<PlazaFonts />{/if}
<div class="screen" class:sala={!data.isPlaza} class:plazabg={data.isPlaza}>
	<div class="fit">
		{#if data.isPlaza}
			<PlazaProjector
				view={live.view}
				qrSvg={data.qr}
				joinUrl={data.joinUrl}
				contactQr={data.contactQr}
				onfullscreen={fs ? null : fullscreen}
			/>
		{:else if data.isPE}
			<PEProjector
				view={live.view}
				qrSvg={data.qr}
				joinUrl={data.joinUrl}
				contactQr={data.contactQr}
			/>
		{:else}
			<SalaProjector view={live.view} qrSvg={data.qr} joinUrl={data.joinUrl} />
		{/if}
	</div>
	{#if !fs && !data.isPlaza}<button class="fsbtn" type="button" onclick={fullscreen}
			>Pantalla completa</button
		>{/if}
</div>

<style>
	.screen {
		height: 100vh;
		height: 100dvh;
		display: grid;
		place-items: center;
		overflow: hidden;
		position: relative;
	}
	/* El proyector ocupa el mayor 16:9 que cabe en la ventana. */
	.fit {
		width: min(100vw, calc(100vh * 16 / 9));
		width: min(100vw, calc(100dvh * 16 / 9));
	}
	.plazabg {
		background: #f6f5fa;
	}
	.fsbtn {
		position: fixed;
		right: 12px;
		bottom: 12px;
		border: 1px solid var(--line);
		background: var(--panel);
		border-radius: 6px;
		padding: 6px 10px;
		font-size: 12px;
		opacity: 0.4;
	}
	.fsbtn:hover {
		opacity: 1;
	}
</style>
