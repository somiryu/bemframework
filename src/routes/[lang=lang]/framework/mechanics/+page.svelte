<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import FrameworkArticle from '$lib/components/framework/FrameworkArticle.svelte';
	import { mdInline } from '$lib/utils/markdown';
	import { drivers } from '$lib/content/drivers';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as 'en' | 'es');

	// Los subarquetipos son contenido propio de esta página (no viven en
	// drivers.ts): son una capa de detalle sobre cada driver, no el nombre
	// canónico del driver en sí.
	const archetypes = [
		{
			slug: 'identity',
			en: { text: 'Sub-archetypes: **Ideologist** (value-aligned) and **Reactionary** (systemic disruptor).' },
			es: { text: 'Subarquetipos: **Ideólogo** (alineado a valores) y **Reaccionario** (disruptor sistémico).' }
		},
		{
			slug: 'discovery',
			en: { text: 'Sub-archetypes: **Explorer** (hidden routes) and **Experimenter** (trial and error).' },
			es: { text: 'Subarquetipos: **Explorador** (rutas ocultas) y **Experimentador** (ensayo y error).' }
		},
		{
			slug: 'empowerment',
			en: { text: 'Sub-archetypes: **Competitor** (direct rivalry) and **Climber** (tool accumulation).' },
			es: { text: 'Subarquetipos: **Competidor** (rivalidad directa) y **Escalador** (acumulación de herramientas).' }
		},
		{
			slug: 'mastery',
			en: { text: 'Sub-archetypes: **Achiever** (perfect execution) and **Hacker** (shortcuts and loopholes).' },
			es: { text: 'Subarquetipos: **Realizador** (ejecución perfecta) y **Hacker** (atajos y resquicios del sistema).' }
		},
		{
			slug: 'relatedness',
			en: { text: 'Sub-archetypes: **Team Player** (cooperative loops) and **Nurturer** (support systems).' },
			es: { text: 'Subarquetipos: **Jugador de Equipo** (bucles cooperativos) y **Cuidador** (sistemas de apoyo).' }
		},
		{
			slug: 'efficiency',
			en: { text: 'Sub-archetypes: **Manager** (optimised assets) and **Spender** (rapid turnover).' },
			es: { text: 'Subarquetipos: **Gestor** (activos optimizados) y **Comprador** (rotación rápida).' }
		},
		{
			slug: 'hedonism',
			en: { text: 'Sub-archetypes: **Composer** (harmony) and **Cleaner** (decluttered spaces).' },
			es: { text: 'Subarquetipos: **Compositor** (armonía) y **Limpiador** (espacios despejados).' }
		}
	] as const;

	const t = $derived(
		{
			en: {
				title: 'BEM Mechanics: 7 Intrinsic Drivers, Archetypes & the GFR Grammar',
				desc: 'Learn the systemic engagement mechanics of BEM: the GFR grammar (Goals, Feedback, Reward) and the 7 intrinsic drivers.',
				eyebrow: 'Mechanics',
				header: 'Engagement mechanics',
				sub: 'The systemic rules, the seven human drives, and their fourteen behavioural sub-archetypes.',
				summary:
					'BEM mechanics rest on two pillars: the GFR grammar, which structures goals and feedback as conditional logic rather than a reward catalogue, and the 7 intrinsic drivers with their 14 sub-archetypes.',
				gfrTitle: '1. The GFR grammar',
				gfrQuestion: 'How does BEM structure goals, feedback and reward?',
				gfrAnswer:
					'Unlike systems that start from the prize, BEM maps interaction as **conditional logic** — "if this, then that." Three pillars, in order:',
				gfrList: [
					'**Goals**: generate anticipation. They can be Main, Micro or Secondary, and BEM distinguishes repetitive *Action* goals from strategic *State* goals.',
					'**Feedback**: the language of the interaction. A discriminatory signal — immediate, delayed, or scheduled — that reduces cognitive load and turns failure into an interactive learning loop.',
					'**Reward**: this is the part most frameworks get backwards. It is not a prize a designer hands out — points and badges are just deferred goals. The reward is the **neurological response** — relief, achievement, self-efficacy — triggered in the player’s mind when feedback confirms success. A designer cannot give a reward directly; they can only design the feedback that triggers one.'
				],
				driversTitle: '2. The 7 intrinsic drivers and their sub-archetypes',
				driversQuestion: 'What are the 7 intrinsic drivers in the BEM Framework?',
				driversIntro:
					'Each driver splits into two sub-archetypes — not a rigid personality label, but two different ways the same motivation shows up in behaviour.'
			},
			es: {
				title: 'Mecánicas BEM: 7 Motivadores Intrínsecos, Arquetipos y la Gramática GFR',
				desc: 'Aprende las mecánicas de engagement sistémicas de BEM: la gramática GFR (Metas, Feedback, Recompensa) y los 7 motivadores intrínsecos.',
				eyebrow: 'Mecánicas',
				header: 'Mecánicas de engagement',
				sub: 'Las reglas sistémicas, los siete impulsos humanos y sus catorce subarquetipos conductuales.',
				summary:
					'Las mecánicas BEM se sostienen en dos pilares: la gramática GFR, que estructura metas y feedback como lógica condicional en vez de un catálogo de premios, y los 7 motivadores intrínsecos con sus 14 subarquetipos.',
				gfrTitle: '1. La gramática GFR',
				gfrQuestion: '¿Cómo estructura BEM las metas, el feedback y la recompensa?',
				gfrAnswer:
					'A diferencia de los sistemas que parten del premio, BEM diseña la interacción como **lógica condicional** — "si pasa esto, ocurre aquello". Tres pilares, en este orden:',
				gfrList: [
					'**Metas**: generan anticipación. Pueden ser Principales, Micro o Secundarias, y BEM distingue las metas de Acción repetitivas de las metas de Estado, estratégicas.',
					'**Feedback**: el lenguaje de la interacción. Una señal discriminatoria — inmediata, diferida o programada — que reduce la carga cognitiva y convierte el fallo en un bucle de aprendizaje.',
					'**Recompensa**: aquí es donde la mayoría de frameworks se equivocan. No es un premio que el diseñador entrega — las medallas son sólo metas diferidas. La recompensa es la **respuesta neurológica** — alivio, logro, autoeficacia — que se activa en la mente del jugador cuando el feedback confirma un éxito. Un diseñador no puede entregar una recompensa directamente; sólo puede diseñar el feedback que la activa.'
				],
				driversTitle: '2. Los 7 motivadores intrínsecos y sus subarquetipos',
				driversQuestion: '¿Cuáles son los 7 motivadores intrínsecos del Marco BEM?',
				driversIntro:
					'Cada driver se divide en dos subarquetipos — no una etiqueta rígida de personalidad, sino dos formas distintas en que la misma motivación aparece en el comportamiento.'
			}
		}[lang]
	);
</script>

<SEO title={t.title} description={t.desc} {lang} />

<FrameworkArticle {lang} eyebrow={t.eyebrow} title={t.header} lede={t.sub} summary={t.summary}>
	<section class="article-section">
		<h2 class="article-section__title">{t.gfrTitle}</h2>
		<h3 class="article-section__q">{t.gfrQuestion}</h3>
		<p class="article-section__a">{@html mdInline(t.gfrAnswer)}</p>
		<ul class="article-list">
			{#each t.gfrList as item}
				<li>{@html mdInline(item)}</li>
			{/each}
		</ul>
	</section>

	<section class="article-section">
		<h2 class="article-section__title">{t.driversTitle}</h2>
		<h3 class="article-section__q">{t.driversQuestion}</h3>
		<p class="article-section__a">{t.driversIntro}</p>

		<ol class="drivers">
			{#each drivers as d, i}
				<li class="driver" style={`--dot: var(${d.colorVar})`}>
					<span class="driver__num u-mono">{String(i + 1).padStart(2, '0')}</span>
					<div class="driver__body">
						<h4 class="driver__name">{d.name[lang]}</h4>
						<p class="driver__archetypes">
							{@html mdInline(archetypes[i][lang].text)}
						</p>
					</div>
				</li>
			{/each}
		</ol>
	</section>
</FrameworkArticle>

<style>
	.drivers {
		margin-top: var(--s-lg);
		display: flex;
		flex-direction: column;
	}

	.driver {
		display: grid;
		grid-template-columns: 2.75rem minmax(0, 1fr);
		gap: var(--s-sm);
		padding-block: var(--s-sm);
		border-top: 1px solid var(--c-rule);
		position: relative;
	}
	.driver::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0;
		width: 3px;
		height: 100%;
		background-color: var(--dot);
		opacity: 0;
		transition: opacity var(--d-fast) var(--e-out);
	}
	.driver:hover::before {
		opacity: 1;
	}

	.driver__num {
		padding-top: 0.15rem;
		font-size: var(--t-xs);
		font-weight: 600;
		color: var(--c-ink-soft);
	}

	.driver__name {
		font-size: var(--t-lg);
		letter-spacing: -0.02em;
	}

	.driver__archetypes {
		margin-top: 0.3rem;
		font-size: var(--t-sm);
		line-height: 1.6;
		color: var(--c-ink-mid);
	}
	.driver__archetypes :global(strong) {
		color: var(--c-ink);
	}
</style>
