<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import FrameworkArticle from '$lib/components/framework/FrameworkArticle.svelte';
	import { mdInline } from '$lib/utils/markdown';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as 'en' | 'es');

	const t = $derived(
		{
			en: {
				title: 'BEM Overview: Behavioral, Experiential & Meaningful Gamification',
				desc: 'Learn the core philosophy and three essential paradigms of the BEM gamification framework. Discover systemic behavior design.',
				eyebrow: 'Overview',
				header: 'The Three Paradigms',
				sub: 'Evaluating a system across intent, flow and growth — not just the metric that is easiest to move.',
				summary:
					'BEM rejects lazy gamification (points, badges, leaderboards bolted onto a weak system) and evaluates every design across three pillars at once: Behavioral (why does the user act?), Experiential (how does the minute-to-minute feel?), and Meaningful (what do they leave with?).',
				pillars: [
					{
						title: '1. The Behavioral Paradigm — predict and align',
						question: 'What is the Behavioral Paradigm in BEM?',
						answer:
							'Rather than forcing or manipulating user actions with temporary badges, the Behavioral Paradigm focuses on **Choice Architecture**. We define key intent variables (KBIs) to understand *why users act*, and guide them through subtle, transparent informational signals. This ensures voluntary alignment with actual product value, avoiding deceptive "black hat" manipulation.',
						takeaways: [
							'Focuses on **Choice Architecture** instead of reward-coercion.',
							'Identifies **KBIs** (Key Behavioral Indicators) based on voluntary intent.',
							'Ensures alignment between user action and systemic value.'
						]
					},
					{
						title: '2. The Experiential Paradigm — optimising Flow',
						question: 'What is the Experiential Paradigm in BEM?',
						answer:
							'The Experiential Paradigm treats interaction as an **autotelic experience** — something enjoyable for its own sake. Rather than relying on addictiveness or monetisation pressure, BEM structures dynamic tension, feedback loops, and exploration milestones to trigger a constant state of Flow. Every feedback signal is calibrated to reduce user uncertainty and reward active agency.',
						takeaways: [
							'Treats interactions as **autotelic** (intrinsically enjoyable) systems.',
							'Balances tension, pacing and challenge to maintain **Flow**.',
							'Calibrates feedback loops to guide users seamlessly.'
						]
					},
					{
						title: '3. The Meaningful Paradigm — cognitive growth',
						question: 'What is the Meaningful Paradigm in BEM?',
						answer:
							'The Meaningful Paradigm guarantees that users leave the system **personally enriched**. BEM rejects purely transactional interaction, replacing it with playful learning cycles. We manage complexity, information and scaffolding so users undergo authentic cognitive growth, tracking progress through Key Learning Indicators (**KLIs**).',
						takeaways: [
							'Ensures the system delivers authentic personal value, not just activity.',
							'Replaces transactional clicks with continuous **learning loops**.',
							'Measures progressive growth and mastery using **KLI** metrics.'
						]
					}
				]
			},
			es: {
				title: 'Visión General de BEM: Gamificación Conductual, Experiencial y Con Sentido',
				desc: 'Aprende la filosofía central y los tres paradigmas esenciales del marco de gamificación BEM. Descubre el diseño conductual sistémico.',
				eyebrow: 'Visión general',
				header: 'Los tres paradigmas',
				sub: 'Evaluar un sistema a la vez en intención, flujo y crecimiento — no sólo en la métrica más fácil de mover.',
				summary:
					'BEM rechaza la gamificación perezosa (puntos, medallas y clasificaciones montadas sobre un sistema débil) y evalúa cada diseño en tres pilares a la vez: Conductual (¿por qué actúa el usuario?), Experiencial (¿cómo se siente el minuto a minuto?) y de Sentido (¿con qué se queda al terminar?).',
				pillars: [
					{
						title: '1. El Paradigma Conductual — predecir y alinear',
						question: '¿Qué es el Paradigma Conductual en BEM?',
						answer:
							'En lugar de forzar o manipular las acciones del usuario con recompensas cosméticas, el Paradigma Conductual se centra en la **Arquitectura de Decisiones**. Definimos los Indicadores Clave de Comportamiento (**KBIs**) para responder a *¿por qué actúan los usuarios?*, guiándolos mediante señales informativas transparentes para asegurar una alineación voluntaria con el valor real del producto.',
						takeaways: [
							'Centrado en la **Arquitectura de Decisiones**, no en la coerción.',
							'Identifica **KBIs** (Key Behavioral Indicators) basados en intención voluntaria.',
							'Asegura la alineación entre la acción del usuario y el valor del sistema.'
						]
					},
					{
						title: '2. El Paradigma Experiencial — optimizar el Flow',
						question: '¿Qué es el Paradigma Experiencial en BEM?',
						answer:
							'El Paradigma Experiencial trata la interacción como una **experiencia autotélica** — disfrutable por sí misma. En lugar de depender de la adicción o la presión de monetización, BEM estructura la tensión dinámica, los bucles de feedback y los hitos de exploración para mantener al usuario en un estado constante de Flow, calibrando cada señal para reducir la incertidumbre y fomentar la autonomía.',
						takeaways: [
							'Trata las interacciones como sistemas **autotélicos**.',
							'Equilibra la tensión, el ritmo y los retos para mantener el **Flow**.',
							'Calibra los bucles de feedback para guiar al usuario sin fricción.'
						]
					},
					{
						title: '3. El Paradigma de Sentido — crecimiento cognitivo',
						question: '¿Qué es el Paradigma de Sentido en BEM?',
						answer:
							'El Paradigma de Sentido garantiza que el usuario termine la experiencia **siendo una mejor versión de sí mismo**. BEM rechaza la interacción puramente transaccional y la sustituye por ciclos lúdicos de aprendizaje, gestionando la complejidad y el andamiaje para medir el crecimiento cognitivo real a través de Indicadores Clave de Aprendizaje (**KLIs**).',
						takeaways: [
							'Garantiza que el sistema aporte valor personal real, no sólo actividad.',
							'Sustituye clics transaccionales por **ciclos de aprendizaje** continuos.',
							'Mide la evolución progresiva del usuario con métricas **KLI**.'
						]
					}
				]
			}
		}[lang]
	);
</script>

<SEO title={t.title} description={t.desc} {lang} />

<FrameworkArticle {lang} eyebrow={t.eyebrow} title={t.header} lede={t.sub} summary={t.summary}>
	<figure class="board">
		<img src="/boardgame.png" alt="" width="1024" height="1024" loading="lazy" />
		<figcaption>
			{lang === 'es'
				? 'El diseño sistémico de BEM se inspira en la interacción voluntaria, la decisión compleja y el disfrute autotélico de los juegos de mesa modernos.'
				: "BEM's systemic design draws on the voluntary cooperation, strategic decisions and autotelic flow of modern board games."}
		</figcaption>
	</figure>

	{#each t.pillars as pillar}
		<section class="article-section">
			<h2 class="article-section__title">{pillar.title}</h2>
			<h3 class="article-section__q">{pillar.question}</h3>
			<p class="article-section__a">{@html mdInline(pillar.answer)}</p>
			<ul class="article-list">
				{#each pillar.takeaways as take}
					<li>{@html mdInline(take)}</li>
				{/each}
			</ul>
		</section>
	{/each}
</FrameworkArticle>

<style>
	.board {
		margin: 0 0 var(--s-xl);
	}
	.board img {
		width: 100%;
		border: 1px solid var(--c-rule);
	}
	.board figcaption {
		margin-top: var(--s-xs);
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink-soft);
	}
</style>
