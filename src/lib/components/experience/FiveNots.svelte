<!--
	Video de Javier con sus cinco advertencias. Cada una es también un botón
	que salta a esa parte, y su resumen queda escrito para quien no puede ver
	el video y para los motores de respuesta.
-->
<script lang="ts">
	import { fiveNots } from '$lib/content/fiveNots';

	let { lang = 'es' }: { lang?: 'es' | 'en' } = $props();
	const t = $derived(fiveNots[lang]);
	let video: HTMLVideoElement;
	let now = $state(0);
	let playing = $state(false);
	const current = $derived(playing || now > 0 ? t.items.findLastIndex((i) => now >= i.at - 0.3) : -1);

	function go(at: number) {
		/* Sin metadatos aún, el salto se perdería. */
		const jump = () => {
			video.currentTime = at;
			video.play().catch(() => {});
		};
		if (video.readyState >= 1) jump();
		else {
			video.addEventListener('loadedmetadata', jump, { once: true });
			video.load();
		}
	}
</script>

<div class="nots">
	<figure>
		{#key lang}
			<video bind:this={video} bind:currentTime={now} onplay={() => (playing = true)} onpause={() => (playing = false)} controls playsinline preload="none" poster="/media/real/javier-cinco.webp" width="854" height="480" aria-label={t.title}>
				<source src="/media/real/javier-cinco.mp4" type="video/mp4" />
				<track kind="subtitles" srclang={lang} label={lang === 'es' ? 'Español' : 'English'} src={`/media/real/javier-cinco.${lang}.vtt`} default />
			</video>
		{/key}
		<figcaption>{t.by}</figcaption>
	</figure>
	<div>
		<p class="pick">{t.pick}</p>
		<ol>
			{#each t.items as item, i}
				<li>
					<button type="button" class:on={current === i} aria-current={current === i ? 'true' : undefined} onclick={() => go(item.at)}>
						<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" /></svg>
						<span><strong>{item.name}</strong>{item.text}</span>
					</button>
				</li>
			{/each}
		</ol>
	</div>
</div>

<style>
	.nots {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
		gap: clamp(1.2rem, 3vw, 2.6rem);
		align-items: start;
	}
	figure {
		position: sticky;
		top: 6rem;
		margin: 0;
	}
	video {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 9;
		border-radius: var(--r-md);
		background: #241d3f;
	}
	figcaption,
	.pick {
		margin: 0.7rem 0 0;
		font-size: var(--t-sm);
		color: var(--c-ink-soft);
	}
	.pick {
		margin: 0 0 0.5rem;
	}
	ol {
		display: grid;
		gap: 0.35rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	button {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.8rem;
		width: 100%;
		padding: 0.75rem 0.9rem;
		border: 0;
		border-radius: 12px;
		background: none;
		color: var(--c-ink-mid);
		font: 400 var(--t-sm) / 1.5 var(--f-body, inherit);
		text-align: left;
		cursor: pointer;
		transition: background 200ms;
	}
	button svg {
		margin-top: 0.1rem;
		color: var(--c-ember);
	}
	strong {
		display: block;
		font-family: var(--f-display);
		font-size: var(--t-base);
		color: var(--c-ink);
	}
	button:hover {
		background: var(--c-surface);
	}
	button.on {
		background: var(--c-ink-deep);
		color: var(--c-on-deep-mid);
	}
	button.on strong,
	button.on svg {
		color: #fff;
	}
	button:focus-visible {
		outline: 3px solid var(--c-ember);
		outline-offset: 2px;
	}
	@media (max-width: 860px) {
		.nots {
			grid-template-columns: minmax(0, 1fr);
		}
		figure {
			position: static;
		}
	}
</style>
