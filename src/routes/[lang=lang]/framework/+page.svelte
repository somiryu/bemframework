<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as 'en' | 'es');

	// El orden reproduce exactamente el submenú de Framework en la cabecera
	// (src/routes/+layout.svelte) — antes el hub mostraba 4 de las 7
	// subpáginas y el menú mostraba otras 4 distintas, dos conjuntos que no
	// se solapaban (auditoría NAV-01). Ahora hay una sola lista.
	const t = $derived(
		{
			en: {
				title: 'The BEM Framework | Behavior · Experience · Meaning',
				desc: 'The full BEM framework map: philosophy, foundations, mechanics, architecture, subframeworks, comparisons and experiments.',
				eyebrow: 'Framework',
				title_h1: 'Behavior · Experience · Meaning',
				lede: 'A systemic design discipline, mapped in seven parts. Start wherever your question is — each page stands on its own, and links to the ones it depends on.',
				sections: [
					{
						num: '01',
						title: 'Overview',
						desc: 'The three paradigms — Behavioral, Experiential, Meaningful — and why BEM evaluates systems across all three instead of optimising one.',
						href: 'overview'
					},
					{
						num: '02',
						title: 'Foundations',
						desc: 'The psychological ground BEM stands on: autotelic activity, psychological autonomy, cognitive scaffolding.',
						href: 'foundations'
					},
					{
						num: '03',
						title: 'Mechanics',
						desc: 'The 7 intrinsic drivers with their 14 sub-archetypes, and the GFR grammar that structures goals and feedback.',
						href: 'mechanics'
					},
					{
						num: '04',
						title: 'Structure',
						desc: 'The MCPFT action model and Organismic Integration Theory — how BEM classifies what a user is actually doing, and why.',
						href: 'structure'
					},
					{
						num: '05',
						title: 'Subframeworks',
						desc: 'The operational toolkit: goal design, game loops, feedback, points, challenge, incentives, competition and metrics.',
						href: 'subframeworks'
					},
					{
						num: '06',
						title: 'Compare',
						desc: 'BEM set against Octalysis, the Hexad, ADDIE, the Hook Model and Self-Determination Theory — what each gets right and where BEM picks up.',
						href: 'compare'
					},
					{
						num: '07',
						title: 'Experiments',
						desc: 'How the framework itself gets tested: heuristic audits and iteration loops on live systems.',
						href: 'experiments'
					}
				]
			},
			es: {
				title: 'El Marco BEM | Behavior · Experience · Meaning',
				desc: 'El mapa completo del marco BEM: filosofía, fundamentos, mecánicas, arquitectura, subframeworks, comparativas y experimentos.',
				eyebrow: 'Framework',
				title_h1: 'Behavior · Experience · Meaning',
				lede: 'Una disciplina de diseño sistémico, mapeada en siete partes. Entra por donde esté tu pregunta — cada página se sostiene sola, y enlaza a las que necesita.',
				sections: [
					{
						num: '01',
						title: 'Visión general',
						desc: 'Los tres paradigmas — Conductual, Experiencial, de Sentido — y por qué BEM evalúa un sistema en los tres a la vez, no optimizando sólo uno.',
						href: 'overview'
					},
					{
						num: '02',
						title: 'Fundamentos',
						desc: 'La base psicológica sobre la que se sostiene BEM: actividad autotélica, autonomía psicológica, andamiaje cognitivo.',
						href: 'foundations'
					},
					{
						num: '03',
						title: 'Mecánicas',
						desc: 'Los 7 motivadores intrínsecos con sus 14 subarquetipos, y la gramática GFR que estructura metas y feedback.',
						href: 'mechanics'
					},
					{
						num: '04',
						title: 'Estructura',
						desc: 'El modelo de acciones MCPFT y la Teoría de la Integración Organísmica — cómo clasifica BEM lo que un usuario está haciendo de verdad, y por qué.',
						href: 'structure'
					},
					{
						num: '05',
						title: 'Subframeworks',
						desc: 'La caja de herramientas operativa: diseño de metas, bucles de juego, feedback, puntos, retos, incentivos, competencia y métricas.',
						href: 'subframeworks'
					},
					{
						num: '06',
						title: 'Comparar',
						desc: 'BEM frente a Octalysis, el Hexad, ADDIE, el Hook Model y la Teoría de la Autodeterminación — qué acierta cada uno y dónde continúa BEM.',
						href: 'compare'
					},
					{
						num: '07',
						title: 'Experimentos',
						desc: 'Cómo se pone a prueba el propio marco: auditorías heurísticas y ciclos de iteración sobre sistemas reales.',
						href: 'experiments'
					}
				]
			}
		}[lang]
	);
</script>

<SEO title={t.title} description={t.desc} {lang} />

<section class="hub">
	<div class="container container--text">
		<p class="u-label u-label--ember">{t.eyebrow}</p>
		<h1 class="hub__title">{t.title_h1}</h1>
		<p class="u-lede">{t.lede}</p>
	</div>
</section>

<section class="section section--tight">
	<div class="container container--text">
		<ol class="map">
			{#each t.sections as s}
				<li class="map__item">
					<a href={`/${lang}/framework/${s.href}`} class="map__link">
						<span class="map__num u-mono">{s.num}</span>
						<span class="map__body">
							<span class="map__title">{s.title}</span>
							<span class="map__desc">{s.desc}</span>
						</span>
						<span class="map__go" aria-hidden="true">→</span>
					</a>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.hub {
		padding-block: clamp(3rem, 7vw, 5.5rem) clamp(1.5rem, 3vw, 2.5rem);
	}
	.hub__title {
		margin-block: var(--s-xs) var(--s-sm);
		font-size: var(--t-3xl);
	}

	.map {
		border-top: 1px solid var(--c-rule);
	}

	.map__item {
		border-bottom: 1px solid var(--c-rule);
	}

	.map__link {
		display: grid;
		grid-template-columns: 3rem minmax(0, 1fr) auto;
		align-items: baseline;
		gap: var(--s-sm);
		padding-block: var(--s-md);
		transition: gap var(--d-base) var(--e-out);
	}
	.map__link:hover {
		gap: var(--s-md);
	}

	.map__num {
		font-size: var(--t-xs);
		font-weight: 600;
		letter-spacing: 0.1em;
		color: var(--c-ink-soft);
		transition: color var(--d-fast) var(--e-out);
	}
	.map__link:hover .map__num {
		color: var(--c-ember);
	}

	.map__body {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.map__title {
		font-family: var(--f-display);
		font-size: var(--t-xl);
		font-weight: 700;
		letter-spacing: -0.024em;
		color: var(--c-ink);
	}

	.map__desc {
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink-mid);
		max-width: 56ch;
	}

	.map__go {
		align-self: center;
		font-family: var(--f-display);
		font-size: var(--t-lg);
		color: var(--c-ember);
		opacity: 0;
		transform: translateX(-0.4em);
		transition:
			opacity var(--d-base) var(--e-out),
			transform var(--d-base) var(--e-out);
	}
	.map__link:hover .map__go {
		opacity: 1;
		transform: translateX(0);
	}

	@media (max-width: 640px) {
		.map__link {
			grid-template-columns: 2.25rem minmax(0, 1fr);
		}
		.map__go {
			display: none;
		}
	}
</style>
