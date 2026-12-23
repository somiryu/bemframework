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
				title: 'We design games to understand why people do what they do',
				lede: 'I come from game design, and there you learn early on that nobody plays the way you imagined. So at Free to Play we work the way you make a game: we propose something, put it in front of real people and fix whatever didn’t work, including the parts of BEM that needed fixing.',
				introTitle: 'Every design is a bet',
				introText1:
					'The same mechanic that gets a sales team going can empty a classroom, and what a group of teenagers loves could make a board of directors feel they are being treated like children. That is why we distrust recipes. BEM helps us place better bets, and then we have to go and see what happens.',
				introText2:
					'We have been doing this for more than 12 years, with products, courses, company culture and loyalty programmes. Some of those designs won awards (four international ones) and others didn’t work out, and we probably learned more from the second group.',
				introLink: 'See what BEM is',
				teamTitle: 'The team',
				team: [
					{
						name: 'Javier Velásquez',
						role: 'BEM Designer',
						desc: 'Created BEM. Has spent more than 12 years between game design and behavioural science, with 4 Gamicon awards along the way.',
						badge: 'Founder / Lead Architect',
						colorVar: '--c-dr-identity'
					},
					{
						name: 'Natalia Bedoya',
						role: 'Art Director',
						desc: 'Gives the games their look, on screen and on the table. If an interface is clear and also a pleasure to use, Natalia probably had something to do with it.',
						badge: 'Gamified UI',
						colorVar: '--c-dr-discovery'
					},
					{
						name: 'Lina Parra',
						role: 'Storyteller & Producer',
						desc: 'Writes the stories and then makes sure everything arrives on time and in the right place, which at a live event is almost the harder part.',
						badge: 'Narrative & Logistics',
						colorVar: '--c-dr-mastery'
					},
					{
						name: 'Hernán Velásquez',
						role: 'Senior Developer',
						desc: 'More than 30 years writing software, with startups in Silicon Valley and companies in Canada. Turns the prototypes into something that works.',
						badge: 'Prototype Architect',
						colorVar: '--c-system'
					}
				],
				ctaTitle: 'Shall we talk?',
				ctaLede: 'The first conversation is with me, without going through a sales team.',
				ctaButton: 'Book a diagnosis'
			},
			es: {
				seoTitle: 'Sobre mí | El Equipo de Free to Play Detrás de BEM',
				seoDesc:
					'Conoce al equipo de Free to Play detrás del marco BEM: Javier Velásquez, Natalia Bedoya, Lina Parra y Hernán Velásquez.',
				eyebrow: 'Sobre mí',
				title: 'Diseñamos juegos para entender por qué la gente hace lo que hace',
				lede: 'Vengo del diseño de juegos, y ahí uno aprende muy pronto que nadie juega como uno se lo imaginó. Por eso en Free to Play trabajamos como se hace un juego: proponemos algo, se lo ponemos al frente a gente real y corregimos lo que no funcionó, incluidas las partes de BEM que tocó corregir.',
				introTitle: 'Cada diseño es una apuesta',
				introText1:
					'La misma mecánica que prende a un equipo de ventas puede desocupar un salón de clases, y lo que a un grupo de adolescentes le encanta podría hacer sentir a una junta directiva que la están tratando como a niños. Por eso desconfiamos de las recetas. BEM nos ayuda a apostar mejor, y después toca ir a ver qué pasa.',
				introText2:
					'Llevamos más de 12 años en esto, con productos, cursos, cultura de empresa y programas de lealtad. Algunos de esos diseños ganaron premios (cuatro internacionales) y otros no salieron bien, y probablemente aprendimos más de los segundos.',
				introLink: 'Ver qué es BEM',
				teamTitle: 'El equipo',
				team: [
					{
						name: 'Javier Velásquez',
						role: 'Diseñador BEM',
						desc: 'Creó BEM. Lleva más de 12 años entre el diseño de juegos y las ciencias del comportamiento, con 4 premios Gamicon por el camino.',
						badge: 'Fundador / Arquitecto principal',
						colorVar: '--c-dr-identity'
					},
					{
						name: 'Natalia Bedoya',
						role: 'Directora de Arte',
						desc: 'Les da cara a los juegos, en pantalla y en la mesa. Si una interfaz se entiende y además da gusto usarla, seguramente Natalia tuvo algo que ver.',
						badge: 'UI Lúdica',
						colorVar: '--c-dr-discovery'
					},
					{
						name: 'Lina Parra',
						role: 'Narrativa y Producción',
						desc: 'Escribe las historias y después se encarga de que todo llegue a tiempo y al lugar correcto, que en un evento en vivo es casi lo más difícil.',
						badge: 'Narrativa y Logística',
						colorVar: '--c-dr-mastery'
					},
					{
						name: 'Hernán Velásquez',
						role: 'Desarrollador Senior',
						desc: 'Más de 30 años escribiendo software, con startups en Silicon Valley y empresas en Canadá. Convierte los prototipos en algo que funciona.',
						badge: 'Arquitecto de Prototipos',
						colorVar: '--c-system'
					}
				],
				ctaTitle: '¿Hablamos?',
				ctaLede: 'La primera conversación la tienes conmigo, sin pasar por un equipo comercial.',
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
