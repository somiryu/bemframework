<!--
	De la pizarra a la mesa: material real de talleres y proyectos, en el orden
	en que nace una pieza. No nombra clientes ni atribuye resultados.
-->
<script lang="ts">
	import { inView } from './reveal';

	let { lang = 'es' }: { lang?: 'es' | 'en' } = $props();
	const t = $derived(
		{
			es: {
				items: [
					['Primero, una pizarra', 'Los siete motivos dibujados a mano, en una sesión de trabajo de 2019.', 'Pizarra con el heptágono de BEM dibujado a mano: identidad épica, empoderamiento, vinculación, hedonismo, eficiencia, maestría y descubrimiento'],
					['Luego, un prototipo feo', 'Marcador sobre plástico. Se hace en un rato y a nadie le duele botarlo.', 'Fichas hexagonales blancas con pájaros, peces, barcos y casas dibujados con marcador'],
					['Después, algo que se usa', 'Cada robot tiene su carácter, y la persona escoge con cuál correr.', 'Pantalla de una app: se escoge un robot entre varios, cada uno con su descripción'],
					['Y al final, algo que se guarda', 'Las cartas de un evento, hechas para que la gente las coleccionara.', 'Tres cartas ilustradas: una runa flotante, una brújula y un reloj de bolsillo']
				],
				pause: 'Pausar el video',
				play: 'Reproducir el video'
			},
			en: {
				items: [
					['First, a whiteboard', 'The seven motives drawn by hand, in a 2019 working session.', 'Whiteboard with the BEM heptagon drawn by hand, its seven drivers labelled in Spanish'],
					['Then, an ugly prototype', 'Marker on plastic. It is quick to make and nobody minds throwing it away.', 'White hexagonal tiles with birds, fish, boats and houses drawn in marker'],
					['After that, something people use', 'Each robot has its own character, and the person picks which one to race.', 'App screen: choosing one robot among several, each with its own description'],
					['And finally, something people keep', 'Cards from an event, designed for people to collect.', 'Three illustrated cards: a floating rune, a compass and a pocket watch']
				],
				pause: 'Pause the video',
				play: 'Play the video'
			}
		}[lang]
	);
	let clip: HTMLVideoElement;
	let paused = $state(true);
	let stopped = false;
	function seen(v: boolean) {
		if (!v) return clip?.pause();
		if (stopped || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		clip?.play().catch(() => {});
	}
	function toggle() {
		if (clip.paused) {
			stopped = false;
			clip.play().catch(() => {});
		} else {
			stopped = true;
			clip.pause();
		}
	}
</script>

<div class="real" use:inView={seen}>
	{#each t.items as [name, text, alt], i}
		<figure class="f{i}">
			<div class="shot">
				{#if i === 0}<img src="/media/real/pizarra.webp" {alt} loading="lazy" width="1200" height="900" />
				{:else if i === 1}<img src="/media/real/fichas.webp" {alt} loading="lazy" width="1200" height="900" />
				{:else if i === 2}
					<!-- svelte-ignore a11y_media_has_caption -->
					<video bind:this={clip} bind:paused muted loop playsinline preload="none" poster="/media/real/robots.webp" aria-label={alt} width="450" height="660"><source src="/media/real/robots.mp4" type="video/mp4" /></video>
					<button type="button" onclick={toggle} aria-label={paused ? t.play : t.pause}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={paused ? 'M8 5v14l11-7Z' : 'M7 5h4v14H7ZM13 5h4v14h-4Z'} fill="currentColor" /></svg></button>
				{:else}
					<div class="fan" role="img" aria-label={alt}>{#each [1, 4, 5] as c, j}<img src={`/media/real/carta-${c}.webp`} alt="" loading="lazy" width="460" height="635" style="--j:{j - 1}" />{/each}</div>
				{/if}
			</div>
			<figcaption><strong>{name}</strong>{text}</figcaption>
		</figure>
	{/each}
</div>

<style>
	.real {
		display: grid;
		grid-template-columns: 1.6fr 1fr 0.88fr 1.02fr;
		gap: clamp(0.9rem, 1.8vw, 1.6rem);
	}
	figure {
		margin: 0;
		min-width: 0;
	}
	.shot {
		position: relative;
		height: clamp(14rem, 22vw, 17.5rem);
		overflow: hidden;
		border-radius: var(--r-md);
		background: #241d3f;
	}
	.shot > :is(img, video) {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.f0 .shot > img {
		object-position: 40% 40%;
	}
	.f2 .shot > video {
		object-position: 50% 40%;
	}
	button {
		position: absolute;
		right: 0.4rem;
		bottom: 0.4rem;
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border: 0;
		border-radius: 50%;
		background: rgb(36 29 63 / 0.82);
		color: #fff;
		cursor: pointer;
	}
	button:focus-visible {
		outline: 3px solid #fff;
		outline-offset: -5px;
	}
	.fan {
		position: absolute;
		inset: 0;
	}
	.fan img {
		position: absolute;
		left: 50%;
		top: 14%;
		width: auto;
		height: 70%;
		border-radius: 10px;
		box-shadow: 0 12px 28px rgb(0 0 0 / 0.5);
		transform: translate(calc(-50% + var(--j) * 38%), calc(var(--j) * var(--j) * 5%)) rotate(calc(var(--j) * 9deg));
		transform-origin: 50% 110%;
		transition: transform 500ms var(--e-spring);
	}
	.fan:hover img {
		transform: translate(calc(-50% + var(--j) * 52%), calc(var(--j) * var(--j) * 6%)) rotate(calc(var(--j) * 13deg));
	}
	figcaption {
		margin-top: 0.8rem;
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink-mid);
	}
	strong {
		display: block;
		margin-bottom: 0.15rem;
		font-family: var(--f-display);
		font-size: var(--t-base);
		line-height: 1.3;
		color: var(--c-ink);
	}
	@media (max-width: 960px) {
		.real {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (max-width: 560px) {
		.real {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.8rem;
		}
		.shot {
			height: 15rem;
		}
		.f2 .shot {
			height: 24rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.fan img {
			transition: none;
		}
	}
</style>
