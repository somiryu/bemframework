<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import FrameworkArticle from '$lib/components/framework/FrameworkArticle.svelte';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as 'en' | 'es');

	// Los ocho subframeworks operativos, tomados de las notas type: Subframework
	// del BEM Brain (bem-mcp/bem-brain/wiki_brain/01_conceptos_core/). No se
	// repite MCPFT/OIT aquí — eso vive en Estructura; esta página es la caja
	// de herramientas de nivel más bajo que MCPFT organiza.
	const t = $derived(
		{
			en: {
				title: 'BEM Subframeworks: the Operational Toolkit',
				desc: 'The eight operational subframeworks of BEM: goal design, game loops, feedback, points, challenge, incentives, competition and metrics.',
				eyebrow: 'Subframeworks',
				header: 'The operational toolkit',
				sub: 'Where Structure classifies what a user is doing, subframeworks are the rulebooks for building each piece well.',
				summary:
					'Eight operational subframeworks, each with its own taxonomy and design rules: goals, game loops, feedback, points, challenge, incentives, competition and metrics.',
				items: [
					{
						name: 'Goal Design',
						desc: 'Structures interactive objectives beyond linear farming — three concentric rings of narrative, main and secondary goals, mapped to level design.'
					},
					{
						name: 'Game Loops',
						desc: 'The technical architecture of recursive interaction: how each action feeds the desire to keep going, instead of a one-shot reward.'
					},
					{
						name: 'Feedback Design',
						desc: 'The operative core of the GFR grammar — the signal that connects completing a goal to the player’s neurological response. Without it, progress is invisible.'
					},
					{
						name: 'Points & Scores Design',
						desc: 'A taxonomy for quantification systems: what a number should communicate, and when a score does more harm than silence.'
					},
					{
						name: 'Challenge Design',
						desc: 'Rules for structuring friction and cognitive progression — how difficulty should rise so it reads as fair, not arbitrary.'
					},
					{
						name: 'Incentives Design',
						desc: 'A method for conceptualising, evaluating and balancing incentives so they support intrinsic motivation instead of replacing it.'
					},
					{
						name: 'Competition Design',
						desc: 'A taxonomy of competition types and the design rules for each, so no system ends up in the wrong one by default.'
					},
					{
						name: 'Metrics Design',
						desc: 'Rules for choosing what a gamified system measures — the discipline behind avoiding Goodhart’s Law in practice.'
					}
				]
			},
			es: {
				title: 'Subframeworks BEM: la caja de herramientas operativa',
				desc: 'Los ocho subframeworks operativos de BEM: diseño de metas, bucles de juego, feedback, puntos, retos, incentivos, competencia y métricas.',
				eyebrow: 'Subframeworks',
				header: 'La caja de herramientas operativa',
				sub: 'Donde Estructura clasifica qué está haciendo un usuario, los subframeworks son el reglamento para construir bien cada pieza.',
				summary:
					'Ocho subframeworks operativos, cada uno con su propia taxonomía y reglas de diseño: metas, bucles de juego, feedback, puntos, retos, incentivos, competencia y métricas.',
				items: [
					{
						name: 'Diseño de Metas',
						desc: 'Estructura objetivos interactivos más allá del farming lineal — tres anillos concéntricos de metas narrativas, principales y secundarias, mapeados al level design.'
					},
					{
						name: 'Bucles de Juego',
						desc: 'La arquitectura técnica de la interacción recursiva: cómo cada acción alimenta el deseo de seguir, en vez de un premio de una sola vez.'
					},
					{
						name: 'Diseño de Feedback',
						desc: 'El núcleo operativo de la gramática GFR — la señal que conecta completar una meta con la respuesta neurológica del jugador. Sin ella, el progreso es invisible.'
					},
					{
						name: 'Diseño de Puntos y Marcadores',
						desc: 'Una taxonomía para sistemas de cuantificación: qué debe comunicar un número, y cuándo un marcador hace más daño que el silencio.'
					},
					{
						name: 'Diseño de Retos',
						desc: 'Reglas para estructurar la fricción y la progresión cognitiva — cómo debe subir la dificultad para que se lea como justa, no arbitraria.'
					},
					{
						name: 'Diseño de Incentivos',
						desc: 'Un método para conceptualizar, evaluar y equilibrar incentivos, para que apoyen la motivación intrínseca en lugar de sustituirla.'
					},
					{
						name: 'Diseño de Competencia',
						desc: 'Una taxonomía de los tipos de competencia y las reglas de diseño de cada uno, para que ningún sistema termine en el tipo equivocado por omisión.'
					},
					{
						name: 'Diseño de Métricas',
						desc: 'Reglas para elegir qué mide un sistema gamificado — la disciplina detrás de evitar la Ley de Goodhart en la práctica.'
					}
				]
			}
		}[lang]
	);
</script>

<SEO title={t.title} description={t.desc} {lang} />

<FrameworkArticle {lang} eyebrow={t.eyebrow} title={t.header} lede={t.sub} summary={t.summary}>
	<ol class="grid">
		{#each t.items as item, i}
			<li class="item">
				<span class="item__num u-mono">{String(i + 1).padStart(2, '0')}</span>
				<h3 class="item__name">{item.name}</h3>
				<p class="item__desc">{item.desc}</p>
			</li>
		{/each}
	</ol>
</FrameworkArticle>

<style>
	.grid {
		margin-top: var(--s-md);
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: 1px;
		background-color: var(--c-rule);
		border: 1px solid var(--c-rule);
	}

	.item {
		background-color: var(--c-surface);
		padding: var(--s-md);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.item__num {
		font-size: var(--t-xs);
		font-weight: 600;
		color: var(--c-ember);
		letter-spacing: 0.08em;
	}

	.item__name {
		font-size: var(--t-lg);
		letter-spacing: -0.02em;
	}

	.item__desc {
		font-size: var(--t-sm);
		line-height: 1.6;
		color: var(--c-ink-mid);
	}
</style>
