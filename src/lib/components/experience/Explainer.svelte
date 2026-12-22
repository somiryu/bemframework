<!--
	Video explicador (46 s, música y efectos, sin voz, texto en pantalla). Se
	genera con scripts/explainer/render.mjs y sound.mjs. Arranca en silencio
	porque los navegadores bloquean el sonido automático. La transcripción visible sirve a quien no
	puede verlo y a los motores de respuesta.
-->
<script lang="ts">
	import { inView } from './reveal';

	let { lang = 'es' }: { lang?: 'es' | 'en' } = $props();
	let started = false;
	let video = $state<HTMLVideoElement>();
	let muted = $state(true);
	/* Con sonido se ve desde el principio. */
	function soundOn() {
		if (!video) return;
		started = true;
		muted = video.muted = false;
		video.volume = 1;
		video.currentTime = 0;
		video.play().catch(() => {});
	}
	/* Arranca solo la primera vez que se ve, y se detiene al salir. */
	function seen(v: boolean) {
		if (!v) return video?.pause();
		if (started || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		started = true;
		video?.play().catch(() => {});
	}

	const t = $derived(
		{
			es: {
				label: 'BEM explicado en 46 segundos',
				sound: 'Activar sonido',
				tr: 'Leer la transcripción',
				text: 'Pones puntos y la gente llega. Pasa la novedad y la gente se va. El problema no eran los puntos: era lo que había debajo. BEM empieza por tres preguntas. Behavior: ¿por qué lo haría alguien por voluntad propia? Experience: ¿cómo se siente minuto a minuto? Meaning: ¿qué se lleva la persona al terminar? Después diseña el ciclo. La meta da dirección, el feedback dice qué ajustar y la recompensa ocurre dentro de la persona. Hay siete motivos distintos para moverse: propósito, control, vínculo, placer, eficiencia, maestría y descubrimiento. Diseña lo que queda cuando se apagan los premios.'
			},
			en: {
				label: 'BEM explained in 46 seconds',
				sound: 'Turn sound on',
				tr: 'Read the transcript',
				text: 'You add points and people show up. The novelty fades and people leave. The points were not the problem: what lay beneath them was. BEM starts with three questions. Behavior: why would anyone do this of their own free will? Experience: how does it feel, minute by minute? Meaning: what does the person take away at the end? Then it designs the cycle. The goal gives direction, feedback says what to adjust and the reward happens inside the person. There are seven different reasons to act: purpose, control, bonds, pleasure, efficiency, mastery and discovery. Design what remains when the prizes are switched off.'
			}
		}[lang]
	);
</script>

<figure use:inView={seen}>
	<div class="screen">
	{#key lang}
		<!-- svelte-ignore a11y_media_has_caption -->
		<video bind:this={video} bind:muted controls playsinline preload="none" poster={`/media/bem-explicado-${lang}.jpg`} aria-label={t.label} width="1920" height="1080">
			<source src={`/media/bem-explicado-${lang}.mp4`} type="video/mp4" />
		</video>
	{/key}
	{#if muted}
		<button type="button" onclick={soundOn}>
			<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" /><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
			{t.sound}
		</button>
	{/if}
	</div>
	<figcaption>
		<strong>{t.label}</strong>
		<details><summary>{t.tr}</summary><p>{t.text}</p></details>
	</figcaption>
</figure>

<style>
	figure {
		margin: 0;
	}
	.screen {
		position: relative;
	}
	button {
		position: absolute;
		top: clamp(0.5rem, 2vw, 1rem);
		/* A la izquierda: la rueda y las personas ocupan la derecha. */
		left: clamp(0.5rem, 2vw, 1rem);
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-height: 44px;
		padding: 0 1rem;
		border: 0;
		border-radius: 999px;
		background: #231d3b;
		color: #fff;
		font: 600 var(--t-sm) var(--f-display);
		cursor: pointer;
	}
	button:hover {
		background: #5b4e96;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: -6px;
	}
	video {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 9;
		border-radius: var(--r-md);
		box-shadow: var(--shadow-lg);
		background: #f7f6fb;
	}
	figcaption {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem var(--s-md);
		margin-top: var(--s-sm);
		font-size: var(--t-sm);
	}
	strong {
		font-family: var(--f-display);
	}
	summary {
		cursor: pointer;
		color: var(--c-ink-mid);
	}
	details[open] {
		flex-basis: 100%;
	}
	details p {
		max-width: 70ch;
		line-height: 1.6;
		margin-top: 0.5rem;
	}
</style>
