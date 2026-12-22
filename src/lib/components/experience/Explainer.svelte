<!--
	Video explicador (46 s, sin audio, texto en pantalla). Se genera con
	scripts/explainer/render.mjs. La transcripción visible sirve a quien no
	puede verlo y a los motores de respuesta.
-->
<script lang="ts">
	import { inView } from './reveal';

	let { lang = 'es' }: { lang?: 'es' | 'en' } = $props();
	let started = false;
	let video = $state<HTMLVideoElement>();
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
				tr: 'Leer la transcripción',
				text: 'Pones puntos y la gente llega. Pasa la novedad y la gente se va. El problema no eran los puntos: era lo que había debajo. BEM empieza por tres preguntas. Behavior: ¿por qué lo haría alguien por voluntad propia? Experience: ¿cómo se siente minuto a minuto? Meaning: ¿qué se lleva la persona al terminar? Después diseña el ciclo. La meta da dirección, el feedback dice qué ajustar y la recompensa ocurre dentro de la persona. Hay siete motivos distintos para moverse: propósito, control, vínculo, placer, eficiencia, maestría y descubrimiento. Diseña lo que queda cuando se apagan los premios.'
			},
			en: {
				label: 'BEM explained in 46 seconds',
				tr: 'Read the transcript',
				text: 'You add points and people show up. The novelty fades and people leave. The points were not the problem: what lay beneath them was. BEM starts with three questions. Behavior: why would anyone do this of their own free will? Experience: how does it feel, minute by minute? Meaning: what does the person take away at the end? Then it designs the cycle. The goal gives direction, feedback says what to adjust and the reward happens inside the person. There are seven different reasons to act: purpose, control, bonds, pleasure, efficiency, mastery and discovery. Design what remains when the prizes are switched off.'
			}
		}[lang]
	);
</script>

<figure use:inView={seen}>
	{#key lang}
		<!-- svelte-ignore a11y_media_has_caption -->
		<video bind:this={video} controls muted playsinline preload="none" poster={`/media/bem-explicado-${lang}.jpg`} aria-label={t.label} width="1920" height="1080">
			<source src={`/media/bem-explicado-${lang}.mp4`} type="video/mp4" />
		</video>
	{/key}
	<figcaption>
		<strong>{t.label}</strong>
		<details><summary>{t.tr}</summary><p>{t.text}</p></details>
	</figcaption>
</figure>

<style>
	figure {
		margin: 0;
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
