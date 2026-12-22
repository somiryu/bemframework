<script lang="ts">
		import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { CREDENTIALS, type Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);

	const t = $derived(
		{
			en: {
				seoTitle: 'About | The Free to Play Team Behind BEM',
				seoDesc:
					'Meet the Free to Play team behind the BEM framework: Javier Velásquez, Natalia Bedoya, Lina Parra and Hernán Velásquez.',
				eyebrow: 'About',
				title: 'A lab that tests hypotheses, not a lab that predicts behaviour',
				lede: 'Most frameworks try to make hard predictions about what motivates people. We take the game designer’s approach instead: propose a system, test it against real users, and let the result correct the theory — not the other way around.',
				introTitle: 'Why hypotheses, not predictions',
				introText1:
					'What works in one context can fail spectacularly in another. A mechanic that drives a sales team can alienate a classroom; a loop that works for teenagers can insult a board of directors. Every design choice has to be an informed bet, not a template applied on faith.',
				introText2:
					'We have spent 12+ years studying and testing gamification designs across product, learning, culture and loyalty — learning as much from what failed as from what won 4 international awards.',
				introLink: 'What the BEM framework is',
				teamTitle: 'The team',
				team: [
					{
						name: 'Javier Velásquez',
						role: 'BEM Designer',
						desc: 'With 12+ years of experience and 4 Gamicon awards, Javier studies the nuances of human motivation and game design to build a flexible framework that solves real design problems.',
						badge: 'Founder / Lead Architect',
						colorVar: '--c-dr-identity'
					},
					{
						name: 'Natalia Bedoya',
						role: 'Art Director',
						desc: 'Her background in gameful interfaces for both digital and analogue products makes her the right ally for UX/UI challenges.',
						badge: 'Gamified UI',
						colorVar: '--c-dr-discovery'
					},
					{
						name: 'Lina Parra',
						role: 'Storyteller & Producer',
						desc: 'A heavy background in product and event management, with a sensible instinct for storytelling. Lina builds narrative frameworks and the logistics that hold them up.',
						badge: 'Narrative & Logistics',
						colorVar: '--c-dr-mastery'
					},
					{
						name: 'Hernán Velásquez',
						role: 'Senior Developer',
						desc: 'With 30+ years as a developer, he has worked with startups across Silicon Valley and Canadian companies.',
						badge: 'Prototype Architect',
						colorVar: '--c-system'
					}
				],
				ctaTitle: 'Talk to the person who designs, not an account manager',
				ctaLede: 'Javier runs the diagnosis conversation himself. No handoff to a sales team afterwards.',
				ctaButton: 'Book a diagnosis'
			},
			es: {
				seoTitle: 'Sobre mí | El Equipo de Free to Play Detrás de BEM',
				seoDesc:
					'Conoce al equipo de Free to Play detrás del marco BEM: Javier Velásquez, Natalia Bedoya, Lina Parra y Hernán Velásquez.',
				eyebrow: 'Sobre mí',
				title: 'Un laboratorio que prueba hipótesis, no que predice comportamiento',
				lede: 'La mayoría de los marcos intentan hacer predicciones rígidas sobre qué motiva a las personas. Nosotros adoptamos el enfoque del diseñador de juegos: proponer un sistema, probarlo contra usuarios reales, y dejar que el resultado corrija la teoría — no al revés.',
				introTitle: 'Por qué hipótesis, no predicciones',
				introText1:
					'Lo que funciona en un contexto puede fallar espectacularmente en otro. Una mecánica que impulsa a un equipo de ventas puede alienar a un aula; un bucle que funciona con adolescentes puede resultar insultante para una junta directiva. Cada decisión de diseño tiene que ser una apuesta informada, no una plantilla aplicada por fe.',
				introText2:
					'Llevamos más de 12 años estudiando y probando diseños de gamificación en producto, formación, cultura y lealtad — aprendiendo tanto de lo que falló como de lo que ganó 4 premios internacionales.',
				introLink: 'Qué es el framework BEM',
				teamTitle: 'El equipo',
				team: [
					{
						name: 'Javier Velásquez',
						role: 'Diseñador BEM',
						desc: 'Con más de 12 años de experiencia y 4 premios Gamicon, Javier estudia los matices de la motivación humana y el diseño de juegos para construir un marco flexible que resuelve problemas de diseño reales.',
						badge: 'Fundador / Arquitecto principal',
						colorVar: '--c-dr-identity'
					},
					{
						name: 'Natalia Bedoya',
						role: 'Directora de Arte',
						desc: 'Su experiencia en interfaces lúdicas, tanto en producto digital como analógico, la convierte en la aliada indicada para los retos de UX/UI.',
						badge: 'UI Lúdica',
						colorVar: '--c-dr-discovery'
					},
					{
						name: 'Lina Parra',
						role: 'Narrativa y Producción',
						desc: 'Una sólida trayectoria en gestión de producto y eventos, con un instinto sensible para la narrativa. Lina construye marcos narrativos y la logística que los sostiene.',
						badge: 'Narrativa y Logística',
						colorVar: '--c-dr-mastery'
					},
					{
						name: 'Hernán Velásquez',
						role: 'Desarrollador Senior',
						desc: 'Con más de 30 años de experiencia como desarrollador, ha trabajado con startups en Silicon Valley y empresas canadienses.',
						badge: 'Arquitecto de Prototipos',
						colorVar: '--c-system'
					}
				],
				ctaTitle: 'Habla con quien diseña, no con un ejecutivo de cuenta',
				ctaLede: 'Javier lleva él mismo la conversación de diagnóstico. Sin traspaso a un equipo comercial después.',
				ctaButton: 'Agenda un diagnóstico'
			}
		}[lang]
	);
</script>

<SEO title={t.seoTitle} description={t.seoDesc} {lang} />

<section class="hero">
	<div class="container hero__grid">
		<div>
			<p class="u-label u-label--ember">{t.eyebrow}</p>
			<h1 class="hero__title">{t.title}</h1>
			<p class="hero__lede">{t.lede}</p>
		</div>
		<img class="portrait" src="/Javier Velasquez.jpeg" alt={lang === 'es' ? 'Javier Velásquez frente a una biblioteca de juegos de mesa' : 'Javier Velásquez in front of a shelf of board games'} width="682" height="480" />
	</div>
</section>

<section class="section section--alt">
	<div class="container">
		<div class="split">
			<div class="split__aside">
				<figure class="board">
					<img src="/media/real/pizarra.webp" alt={lang === 'es' ? 'Pizarra con el heptágono de BEM dibujado a mano, con sus siete drivers' : 'Whiteboard with the BEM heptagon drawn by hand, its seven drivers labelled in Spanish'} loading="lazy" width="1200" height="900" />
					<figcaption>{lang === 'es' ? 'El heptágono de BEM en la pizarra de una sesión de trabajo, en 2019.' : 'The BEM heptagon on the whiteboard of a working session, in 2019.'}</figcaption>
				</figure>
			</div>
			<div class="split__main">
				<h2>{t.introTitle}</h2>
				<p class="u-prose__p">{t.introText1}</p>
				<p class="u-prose__p">{t.introText2}</p>
				<a href={`/${lang}/framework`} class="u-arrow">{t.introLink}</a>
			</div>
		</div>
	</div>
</section>

<section class="section">
	<div class="container">
		<h2 class="team-title">{t.teamTitle}</h2>
		<div class="team">
			{#each t.team as member}
				<article class="member" style={`--dot: var(${member.colorVar})`}>
					<span class="member__badge">{member.badge}</span>
					<h3 class="member__name">{member.name}</h3>
					<p class="member__role">{member.role}</p>
					<p class="member__desc">{member.desc}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="on-deep close">
	<div class="container close__inner">
		<h2 class="close__title">{t.ctaTitle}</h2>
		<p class="close__lede">{t.ctaLede}</p>
		<a href={`/${lang}/contact`} class="btn btn--primary btn--lg">{t.ctaButton}</a>
	</div>
</section>

<style>
	.board {
		margin: 0;
	}
	.board img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: var(--r-md);
	}
	.board figcaption {
		margin-top: 0.6rem;
		font-size: var(--t-sm);
		line-height: 1.5;
		color: var(--c-ink-soft);
	}
	.hero {
		padding-block: clamp(3rem, 7vw, 5.5rem) clamp(2.5rem, 5vw, 4rem);
	}
	.hero__title {
		font-size: var(--t-3xl);
		max-width: 20ch;
		margin-block: var(--s-xs) var(--s-sm);
	}
	.hero__lede {
		font-size: var(--t-lg);
		line-height: 1.55;
		color: var(--c-ink-mid);
		max-width: 50ch;
	}

	.split {
		display: grid;
		grid-template-columns: 11rem minmax(0, 1fr);
		gap: var(--s-md);
		align-items: start;
	}
	.split__main {
		display: flex;
		flex-direction: column;
		gap: var(--s-sm);
	}
	.split__main :global(.u-prose__p) {
		font-size: var(--t-md);
		line-height: 1.72;
		color: var(--c-ink-mid);
		max-width: var(--w-text);
	}
	@media (max-width: 640px) {
		.split {
			grid-template-columns: 1fr;
			gap: var(--s-xs);
		}
	}

	.team-title {
		font-size: var(--t-2xl);
		margin-bottom: var(--s-lg);
	}

	.team {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: 1px;
		background-color: var(--c-rule);
		border: 1px solid var(--c-rule);
	}

	.member {
		background-color: var(--c-surface);
		padding: var(--s-md);
		display: flex;
		flex-direction: column;
		gap: var(--s-2xs);
		border-top: 3px solid var(--dot);
	}

	.member__badge {
		align-self: flex-start;
		font-family: var(--f-mono);
		font-size: 0.65rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--dot);
		margin-bottom: var(--s-xs);
	}

	.member__name {
		font-size: var(--t-lg);
		letter-spacing: -0.02em;
	}

	.member__role {
		font-family: var(--f-mono);
		font-size: 0.75rem;
		color: var(--c-ink-soft);
	}

	.member__desc {
		margin-top: var(--s-2xs);
		font-size: var(--t-sm);
		line-height: 1.6;
		color: var(--c-ink-mid);
	}

	.close {
		padding-block: clamp(3.5rem, 7vw, 6rem);
	}
	.close__inner {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--s-sm);
	}
	.close__title {
		font-size: var(--t-2xl);
		max-width: 22ch;
	}
	.close__lede {
		font-size: var(--t-md);
		line-height: 1.6;
		color: var(--c-on-deep-mid);
		max-width: 46ch;
		margin-bottom: var(--s-2xs);
	}

	.hero__grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 21rem);
		gap: clamp(2rem, 5vw, 4.5rem);
		align-items: center;
	}
	.split {
		grid-template-columns: minmax(0, 24rem) minmax(0, 1fr);
		align-items: center;
	}
	@media (max-width: 820px) {
		.hero__grid,
		.split {
			grid-template-columns: minmax(0, 1fr);
		}
		.hero__grid .portrait {
			max-width: 16rem;
		}
	}
</style>
