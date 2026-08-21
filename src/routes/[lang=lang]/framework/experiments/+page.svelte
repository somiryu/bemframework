<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import FrameworkArticle from '$lib/components/framework/FrameworkArticle.svelte';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as 'en' | 'es');

	const t = $derived(
		{
			en: {
				title: 'BEM Experiments: Testing Hypotheses Instead of Assuming Success',
				desc: 'How BEM treats gamification design as a testable hypothesis: heuristic audits, piloting, and failure as a learning signal.',
				eyebrow: 'Experiments',
				header: 'Design as a testable hypothesis',
				sub: 'A framework is only as good as its willingness to be wrong. This is how BEM tests itself against reality.',
				summary:
					'BEM treats every design as a hypothesis, not a certainty: heuristic audits on live systems, piloting with real users before scaling, and Fail Smart — the discipline of designing failure as information instead of punishment.',
				items: [
					{
						title: 'Design-for-success bias',
						desc: 'Most systems — and most education — assume learning only happens by rewarding success and punishing error. That bias trains people to avoid uncertainty at any cost, which is the opposite of what a game does well. BEM starts by naming this bias before designing around it.'
					},
					{
						title: 'Fail Smart',
						desc: 'When error gets punished or equated with the user’s deficiency, the brain triggers fight-flight-freeze responses that shut down learning — not sharpen it. BEM designs failure as a feedback signal: a discriminatory response that tells the user what to adjust, not a verdict on who they are.'
					},
					{
						title: 'Heuristic audits',
						desc: 'Before redesigning anything, BEM audits what already exists against the GFR grammar and the seven drivers: where are goals unclear, where does feedback go silent, and where is the system quietly training farming behaviour it never intended.'
					},
					{
						title: 'Piloting before scaling',
						desc: 'No design survives first contact with real users intact. A pilot with a small real group, followed by correction, catches the gap between what the system was supposed to communicate and what people actually understood — before it is expensive to fix.'
					}
				]
			},
			es: {
				title: 'Experimentos BEM: Probar Hipótesis en Vez de Asumir el Éxito',
				desc: 'Cómo BEM trata el diseño de gamificación como una hipótesis comprobable: auditorías heurísticas, pilotos y el fallo como señal de aprendizaje.',
				eyebrow: 'Experimentos',
				header: 'Diseñar como hipótesis comprobable',
				sub: 'Un framework vale lo que esté dispuesto a equivocarse. Así es como BEM se pone a prueba contra la realidad.',
				summary:
					'BEM trata cada diseño como una hipótesis, no como una certeza: auditorías heurísticas sobre sistemas reales, pilotos con usuarios antes de escalar, y Fail Smart — la disciplina de diseñar el fallo como información en vez de castigo.',
				items: [
					{
						title: 'El sesgo del diseño para el éxito',
						desc: 'La mayoría de sistemas — y la mayoría de la educación — asumen que el aprendizaje sólo ocurre premiando el acierto y castigando el error. Ese sesgo entrena a la gente para evitar la incertidumbre a toda costa, justo lo contrario de lo que un buen juego consigue. BEM empieza por nombrar este sesgo antes de diseñar en torno a él.'
					},
					{
						title: 'Fail Smart',
						desc: 'Cuando el error se castiga o se equipara a una deficiencia del usuario, el cerebro activa respuestas de lucha, huida o bloqueo que apagan el aprendizaje en vez de afinarlo. BEM diseña el fallo como una señal de feedback: una respuesta discriminatoria que indica qué ajustar, no un veredicto sobre quién es la persona.'
					},
					{
						title: 'Auditorías heurísticas',
						desc: 'Antes de rediseñar nada, BEM audita lo que ya existe contra la gramática GFR y los siete drivers: dónde las metas no son claras, dónde el feedback se queda en silencio, y dónde el sistema está entrenando sin querer un comportamiento de farming que nunca se propuso.'
					},
					{
						title: 'Pilotar antes de escalar',
						desc: 'Ningún diseño sobrevive intacto al primer contacto con usuarios reales. Un piloto con un grupo pequeño real, seguido de corrección, revela la distancia entre lo que el sistema quería comunicar y lo que la gente entendió de verdad — antes de que corregirlo salga caro.'
					}
				]
			}
		}[lang]
	);
</script>

<SEO title={t.title} description={t.desc} {lang} />

<FrameworkArticle {lang} eyebrow={t.eyebrow} title={t.header} lede={t.sub} summary={t.summary}>
	<div class="article-cards">
		{#each t.items as item}
			<article class="article-card">
				<h3 class="article-card__title">{item.title}</h3>
				<p class="article-card__desc">{item.desc}</p>
			</article>
		{/each}
	</div>
</FrameworkArticle>
