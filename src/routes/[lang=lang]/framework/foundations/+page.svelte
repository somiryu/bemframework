<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import FrameworkArticle from '$lib/components/framework/FrameworkArticle.svelte';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as 'en' | 'es');

	const t = $derived(
		{
			en: {
				title: 'BEM Foundations: Autotelic Play & Choice Architecture',
				desc: 'Study the psychological foundations of the BEM framework. Learn how choice architecture drives systemic engagement.',
				eyebrow: 'Foundations',
				header: 'What BEM stands on',
				sub: 'Three ideas from motivation psychology, before any mechanic gets chosen.',
				summary:
					'BEM is grounded in Self-Determination Theory and the psychology of autotelic play: it builds choice architectures that align voluntary action with systemic value, instead of manufacturing extrinsic urgency.',
				intro:
					'Games captivate people for reasons that have nothing to do with their point totals. BEM starts from the interactive architecture underneath — the part that still works once the badge stops being new.',
				elements: [
					{
						title: '1. Autotelic activity',
						desc: 'An autotelic activity is enjoyable for its own sake — the doing is the reward. BEM designs products, software and courses so the act of interacting carries its own payoff, instead of manufacturing one with points.'
					},
					{
						title: '2. Psychological autonomy',
						desc: 'Real engagement requires voluntary action. The moment users feel pushed or forced, intrinsic motivation collapses — even if the activity itself was interesting. BEM structures open choice architectures instead of funnels with one exit.'
					},
					{
						title: '3. Cognitive scaffolding',
						desc: 'Learning is dynamic, not a fixed curve. BEM paces the information a system reveals to match the user’s current skill, avoiding both the anxiety of too much too soon and the boredom of too little for too long.'
					}
				]
			},
			es: {
				title: 'Fundamentos BEM: Juego Autotélico y Arquitectura de Decisiones',
				desc: 'Estudia las bases psicológicas del marco BEM. Comprende cómo la arquitectura de decisiones impulsa el engagement.',
				eyebrow: 'Fundamentos',
				header: 'Sobre qué se sostiene BEM',
				sub: 'Tres ideas de la psicología de la motivación, antes de elegir cualquier mecánica.',
				summary:
					'BEM se basa en la Teoría de la Autodeterminación y en la psicología del juego autotélico: construye arquitecturas de decisión que alinean la acción voluntaria con el valor del sistema, en lugar de fabricar urgencia extrínseca.',
				intro:
					'Los juegos capturan la atención por razones que no tienen nada que ver con sus puntos. BEM parte de la arquitectura de interacción que hay debajo — la parte que sigue funcionando cuando la medalla deja de ser nueva.',
				elements: [
					{
						title: '1. Actividad autotélica',
						desc: 'Una actividad autotélica se disfruta por sí misma — el acto es el premio. BEM diseña productos, software y cursos para que interactuar traiga su propia recompensa, en lugar de fabricar una con puntos.'
					},
					{
						title: '2. Autonomía psicológica',
						desc: 'El compromiso real requiere acción voluntaria. En el momento en que el usuario se siente empujado u obligado, la motivación intrínseca colapsa — aunque la actividad en sí fuera interesante. BEM diseña arquitecturas de elección abiertas, no embudos con una sola salida.'
					},
					{
						title: '3. Andamiaje cognitivo',
						desc: 'El aprendizaje es dinámico, no una curva fija. BEM ritma la información que un sistema revela para que coincida con la habilidad actual del usuario, evitando tanto la ansiedad de mostrar demasiado pronto como el aburrimiento de mostrar demasiado poco durante demasiado tiempo.'
					}
				]
			}
		}[lang]
	);
</script>

<SEO title={t.title} description={t.desc} {lang} />

<FrameworkArticle {lang} eyebrow={t.eyebrow} title={t.header} lede={t.sub} summary={t.summary}>
	<p class="intro">{t.intro}</p>

	<div class="article-cards">
		{#each t.elements as el}
			<article class="article-card">
				<h3 class="article-card__title">{el.title}</h3>
				<p class="article-card__desc">{el.desc}</p>
			</article>
		{/each}
	</div>
</FrameworkArticle>

<style>
	.intro {
		font-size: var(--t-md);
		line-height: 1.7;
		color: var(--c-ink-mid);
		max-width: var(--w-text);
	}
</style>
