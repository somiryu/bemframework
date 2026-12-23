<script lang="ts">
	import DayNinety from '$lib/components/experience/DayNinety.svelte';
	import Idea from '$lib/components/experience/Idea.svelte';
	import FiveNots from '$lib/components/experience/FiveNots.svelte';
	import RealWork from '$lib/components/experience/RealWork.svelte';
	import { fiveNots } from '$lib/content/fiveNots';
	import { page } from '$app/state';
	import { ids } from '$lib/seo/schema';
	import { journey } from '$lib/journey.svelte';
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import CrowdSim from '$lib/components/experience/CrowdSim.svelte';
	import DriverWheel from '$lib/components/experience/DriverWheel.svelte';
	import FeedbackLab from '$lib/components/experience/FeedbackLab.svelte';
	import Explainer from '$lib/components/experience/Explainer.svelte';
	import { reveal } from '$lib/components/experience/reveal';
	import { landing } from '$lib/content/landing';
	import { domainPages } from '$lib/content/domain';
	import { guide, guideIntro, guideMeta, type GuideSlug } from '$lib/content/guide';
	import GuideGlyph from '$lib/components/guide/GuideGlyph.svelte';
	import { services, domains, clients, clientLabel, CREDENTIALS, type Lang } from '$lib/content/site';
	import { cases } from '$lib/content/cases';
	import { liveGames, academy } from '$lib/content/games';
	import { framework } from '$lib/content/framework';

	let { data }: { data: PageData } = $props();
	const SYMPTOMS: GuideSlug[] = ['incentives', 'loops', 'metrics', 'ai-adoption'];
	const lang = $derived(data.lang as Lang);
	const t = $derived(landing[lang]);
	const x = $derived(
		{
			es: {
				heroPlay: 'Diseña un sistema y ponlo a prueba',
				playTitle: '¿Tu diseño llega al día 90?',
				playLede: 'Tienes sesenta personas que buscan cosas distintas y presupuesto para tres piezas. Escoge bien, porque el día 60 apagamos los premios.',
				labTitle: 'Un minuto para probar tres tipos de feedback',
				labLede: 'Es el mismo reto tres veces. Lo que cambia es lo que el sistema te cuenta después de cada intento, y al final comparas cómo te fue con cada uno.',
				labMore: 'Cómo funciona el modelo GFR',
				realTitle: 'Así se ve el proceso',
				realLede: 'Casi todo empieza en una pizarra llena de tachones y pasa por un prototipo bastante feo. Estas fotos y pantallas son de talleres y proyectos distintos.',
				wheelTitle: 'Siete razones por las que hacemos las cosas',
				wheelLede: 'Toca la rueda y mira cómo un mismo objeto, en este caso un libro, le puede interesar a cada persona por una razón distinta.'
			},
			en: {
				heroPlay: 'Design a system and test it',
				playTitle: 'Will your design make it to day 90?',
				playLede: 'You have sixty people looking for different things and a budget for three pieces. Choose well, because on day 60 we switch the prizes off.',
				labTitle: 'One minute to try three kinds of feedback',
				labLede: 'It is the same challenge three times. What changes is what the system tells you after each attempt, and at the end you compare how you did with each one.',
				labMore: 'How the GFR model works',
				realTitle: 'This is what the process looks like',
				realLede: 'Almost everything starts on a whiteboard full of crossings-out and goes through a rather ugly prototype. These photos and screens come from different workshops and projects.',
				wheelTitle: 'Seven reasons why we do things',
				wheelLede: 'Touch the wheel and see how one object, a book in this case, can interest each person for a different reason.'
			}
		}[lang]
	);
	const video = $derived({
		'@type': 'VideoObject',
		'@id': `${page.url.origin}/${lang}#cinco`,
		name: fiveNots[lang].title,
		description: fiveNots[lang].items.map((i) => `${i.name}: ${i.text}`).join(' '),
		thumbnailUrl: `${page.url.origin}/media/real/javier-cinco.webp`,
		contentUrl: `${page.url.origin}/media/real/javier-cinco.mp4`,
		uploadDate: '2026-12-22T00:00:00-05:00',
		duration: 'PT3M45S',
		inLanguage: 'es',
		creator: { '@id': ids.person(page.url.origin) },
		hasPart: fiveNots[lang].items.map((i, n, all) => ({ '@type': 'Clip', name: i.name, startOffset: Math.floor(i.at), endOffset: Math.floor(all[n + 1]?.at ?? 225) }))
	});
</script>

<SEO {...t.seo} {lang} schema={video} />

<!-- ═══════════════ 1. HERO — la tesis ═══════════════ -->
<section class="hero">
	<div class="container hero__grid">
		<div class="hero__copy">
			<p class="u-label u-label--ember">{t.hero.eyebrow}</p>
			<h1>{t.hero.title}</h1>
			<p class="hero__lede">{t.hero.lede}</p>
			<div class="hero__actions">
				<a href={`/${lang}/contact`} class="btn btn--primary">{t.hero.ctaPrimary}</a>
				<a href="#juega" class="btn btn--secondary">{x.heroPlay}</a>
			</div>
		</div>

		<div class="hero__figure">
			<CrowdSim {lang} />
		</div>
	</div>
</section>

<!-- ═══════════════ 2. CREDIBILIDAD ═══════════════ -->
<section class="trust">
	<div class="container">
		<div class="trust__stats">
			{#each t.trust.credentials as c}
				<div class="stat">
					<span class="stat__value u-nums">{c.value}</span>
					<span class="stat__unit">{c.unit}</span>
					<span class="stat__desc">{c.desc}</span>
				</div>
			{/each}
		</div>

		<div class="trust__clients">
			<p class="u-label">{t.trust.clientsLabel}</p>
			<ul class="clients">
				{#each clients as client}
					<li class="client">
						<span class="client__name">{clientLabel(client, lang)}</span>
						<span class="client__desc">{client.descriptor[lang]}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<!-- ═══════════════ 3. EL PROBLEMA — reencuadre ═══════════════ -->
<section class="section section--alt">
	<div class="container">
		<div class="split">
			<div class="split__aside">
				<div class="problem__pic"><Idea id="cinta" {lang} /></div>
			</div>
			<div class="split__main">
				<h2>{t.problem.title}</h2>
				<div class="u-prose problem__body">
					{#each t.problem.paragraphs as p}
						<p>{p}</p>
					{/each}
				</div>
				<blockquote class="pullquote">{t.problem.pullquote}</blockquote>
			</div>
		</div>

		<div class="nots">
			<h3>{fiveNots[lang].title}</h3>
			<FiveNots {lang} />
		</div>
	</div>
</section>

<!-- ═══════════════ 3b. EXPEDIENTES — jugar antes de leer ═══════════════ -->
<section class="section on-deep" id="juega">
	<div class="container">
		<div class="show" use:reveal>
			<h2>{x.playTitle}</h2>
			<p class="u-lede">{x.playLede}</p>
		</div>
		<div class="light"><DayNinety {lang} /></div>
	</div>
</section>

<!-- ═══════════════ 4. EL MÉTODO ═══════════════ -->
<section class="section" id="metodo">
	<div class="container">
		<div class="split">
			<div class="split__aside">
				<p class="u-label u-label--ember">{t.method.label}</p>
			</div>
			<div class="split__main">
				<h2>{t.method.title}</h2>
				<p class="u-lede method__lede">{t.method.lede}</p>
			</div>
		</div>

		<div class="whatis">
			<div>
				<h3 class="whatis__q">{framework[lang].title}</h3>
				<p class="answer">{framework[lang].answer}</p>
			</div>
			<Explainer {lang} />
		</div>

		<ol class="beats">
			{#each t.method.beats as beat}
				<li class="beat" use:reveal>
					<div class="beat__pic"><Idea id={beat.letter} {lang} /></div>
					<div class="beat__body">
						<h3 class="beat__name"><span class="beat__mark" aria-hidden="true">{beat.letter}</span>{beat.name}</h3>
						<p class="beat__question">{beat.question}</p>
						<p class="beat__text">{beat.body}</p>
					</div>
				</li>
			{/each}
		</ol>

		<p class="method__link">
			<a href={`/${lang}/framework`} class="u-arrow">{t.method.linkText}</a>
		</p>
	</div>
</section>

<!-- ═══════════════ 4b. LABORATORIO Y RUEDA ═══════════════ -->
<section class="section section--alt" id="laboratorio">
	<div class="container duo">
		<div class="show" use:reveal>
			<h2>{x.labTitle}</h2>
			<p class="u-lede">{x.labLede}</p>
			<p><a class="u-arrow" href={`/${lang}/framework#gfr`}>{x.labMore}</a></p>
		</div>
		<div use:reveal={120}><FeedbackLab {lang} /></div>
	</div>
</section>

<section class="section" id="drivers">
	<div class="container">
		<div class="show" use:reveal>
			<h2>{x.wheelTitle}</h2>
			<p class="u-lede">{x.wheelLede}</p>
		</div>
		<DriverWheel {lang} />
	</div>
</section>

<!-- ═══════════════ 4c. GUÍA — entrar por el síntoma ═══════════════ -->
<section class="section on-deep" id="guia">
	<div class="container">
		<h2>{guideIntro[lang].symptomTitle}</h2>
		<p class="sym__lede">{lang === 'es' ? 'Escoge lo que más se parezca a lo que ves. En cada tema te contamos por qué pasa, con un ejercicio para probarlo y una lista para revisar tu propio diseño.' : 'Pick the one closest to what you are seeing. In each topic we tell you why it happens, with an exercise to try it out and a list to review your own design.'}</p>
		<ul class="sym">
			{#each SYMPTOMS as s}
				<li><a href={`/${lang}/framework/guide/${s}`}><GuideGlyph slug={s} /><strong>{guideMeta[s].symptom[lang]}</strong><span>{guide[lang][s].title}</span></a></li>
			{/each}
		</ul>
		<a class="btn btn--secondary" href={`/${lang}/framework/guide`}>{lang === 'es' ? 'Ver los once temas' : 'See the eleven topics'}</a>
	</div>
</section>

<!-- ═══════════════ 5. SERVICIOS ═══════════════ -->
<section class="section section--alt" id="servicios">
	<div class="container">
		<div class="split">
			<div class="split__aside">
				<p class="u-label u-label--ember">{t.services.label}</p>
			</div>
			<div class="split__main">
				<h2>{t.services.title}</h2>
				<p class="u-lede">{t.services.lede}</p>
			</div>
		</div>

		<div class="services">
			{#each services[lang] as service}
				<article class="service">
					<div class="service__pic"><Idea id={service.slug} {lang} /></div>
					<header class="service__head">
						<h3 class="service__title">{service.title}</h3>
					</header>
					<p class="service__pitch">{service.pitch}</p>
					<dl class="service__meta">
						<div class="service__row">
							<dt>{t.services.forWhomLabel}</dt>
							<dd>{service.forWhom}</dd>
						</div>
						<div class="service__row">
							<dt>{t.services.deliverableLabel}</dt>
							<dd>{service.deliverable}</dd>
						</div>
					</dl>
				</article>
			{/each}
		</div>

			<p class="section__out">
				<a href={`/${lang}/services`} class="u-arrow">{t.services.linkText}</a>
			</p>
	</div>
</section>

<!-- ═══════════════ 5b. MATERIAL REAL ═══════════════ -->
<section class="section" id="material">
	<div class="container">
		<div class="show" use:reveal>
			<h2>{x.realTitle}</h2>
			<p class="u-lede">{x.realLede}</p>
		</div>
		<RealWork {lang} />
	</div>
</section>

<!-- ═══════════════ 6. DOMINIOS ═══════════════ -->
<section class="section">
	<div class="container">
		<div class="split">
			<div class="split__aside">
				<p class="u-label u-label--ember">{t.domains.label}</p>
			</div>
			<div class="split__main">
				<h2>{t.domains.title}</h2>
				<p class="u-lede">{t.domains.lede}</p>
			</div>
		</div>

		<ul class="domains">
			{#each domains[lang] as domain}
				<li class="domain">
					<div class="domain__pic"><Idea id={domain.slug} {lang} /></div>
					<h3 class="domain__name"><a href={`/${lang}/services/${domain.slug}`}>{domain.name}</a></h3>
					<p class="domain__desc">{domain.desc}</p>
					<a class="domain__go" href={`/${lang}/services/${domain.slug}`} aria-label={domainPages[lang][domain.slug].title}>{lang === 'es' ? 'Ver el método' : 'See the method'} →</a>
				</li>
			{/each}
			<li class="domain domain--ask">
				<h3 class="domain__name">{lang === 'es' ? '¿No encuentras el tuyo?' : 'Can’t find yours?'}</h3>
				<p class="domain__desc">{lang === 'es' ? 'Cuéntame de qué se trata y miramos juntos dónde encaja.' : 'Tell me what it is about and we will work out together where it fits.'}</p>
				<a class="u-arrow" href={`/${lang}/contact`}>{lang === 'es' ? 'Escribirme' : 'Write to me'}</a>
			</li>
		</ul>

		<p class="domains__note">{t.domains.note}</p>
	</div>
</section>

<!-- ═══════════════ 6b. JUEGOS DE APRENDIZAJE ═══════════════ -->
<section class="section" id="juegos">
	<div class="container">
		<div class="split">
			<div class="split__aside">
				<p class="u-label u-label--ember">{lang === 'es' ? 'Juegos de aprendizaje' : 'Learning games'}</p>
			</div>
			<div class="split__main">
				<h2>{lang === 'es' ? 'BEM también se aprende jugando' : 'You can also learn BEM by playing'}</h2>
				<p class="u-lede">
					{lang === 'es'
						? 'Tenemos juegos de votación en vivo para clases, talleres y charlas, y un curso gamificado de siete misiones. Se juegan aquí mismo, con un código y el celular de cada quien.'
						: 'We have live voting games for classes, workshops and talks, and a gamified course with seven missions. You play them right here, with a code and your own phone.'}
				</p>
			</div>
		</div>

		<ul class="games">
			{#each liveGames[lang] as g}
				<li>
					<a class="game" href={`/${lang}/games/${g.slug}`}>
						<span class="game__art">{#if g.image}<img src={g.image.src} alt="" loading="lazy" class:is-contain={g.image.fit === 'contain'} />{:else}<b>A</b><b>B</b><b>C</b><b>D</b>{/if}</span>
						<strong>{g.title}</strong>
						<span>{g.audience} · {g.duration}</span>
					</a>
				</li>
			{/each}
			<li>
				<a class="game game--academy" href={`/${lang}/games/omie-academy`}>
					<span class="game__art"><img src="/learn_resources/locations/omie academy.png" alt="" loading="lazy" /></span>
					<strong>{academy[lang].title}</strong>
					<span>{lang === 'es' ? 'Curso · siete misiones' : 'Course · seven missions'}</span>
				</a>
			</li>
		</ul>

		<p class="section__out">
			<a href={`/${lang}/games`} class="u-arrow">{lang === 'es' ? 'Ver todos los juegos y entrar con un código' : 'See all games and join with a code'}</a>
		</p>
	</div>
</section>

<!-- ═══════════════ 7. CASOS ═══════════════ -->
<section class="section section--alt" id="casos">
	<div class="container">
		<div class="split">
			<div class="split__aside">
				<p class="u-label u-label--ember">{t.cases.label}</p>
			</div>
			<div class="split__main">
				<h2>{t.cases.title}</h2>
				<p class="u-lede">{t.cases.lede}</p>
			</div>
		</div>

		<div class="cases">
			{#each cases[lang] as c}
				<article class="case">
					<div class="case__pic"><Idea id={c.slug} {lang} /></div>
					<p class="case__domain u-label">{c.domain}</p>
					<h3 class="case__title">{c.title}</h3>

					<div class="case__block">
						<p class="case__label">{t.cases.challengeLabel}</p>
						<p class="case__text">{c.challenge}</p>
					</div>
					<div class="case__block">
						<p class="case__label">{t.cases.approachLabel}</p>
						<p class="case__text">{c.approach}</p>
					</div>
					<details class="sealed" ontoggle={(e) => e.currentTarget.open && journey.moved('discovery')}>
						<summary>{t.cases.insightLabel}</summary>
						<p class="case__text case__text--insight">{c.insight}</p>
					</details>

					<footer class="case__status">
						<span class="case__label">{t.cases.statusLabel}</span>
						<span class="case__statusText">{c.status}</span>
					</footer>
				</article>
			{/each}
		</div>

			<p class="section__out">
				<a href={`/${lang}/cases`} class="u-arrow">{t.cases.linkText}</a>
			</p>
	</div>
</section>

<!-- ═══════════════ 8. CONVERSIÓN ═══════════════ -->
<section class="on-deep conversion">
	<div class="container conversion__grid">
	<img class="portrait" src="/Javier Velasquez.jpeg" alt={lang === 'es' ? 'Javier Velásquez frente a una biblioteca de juegos de mesa' : 'Javier Velásquez in front of a shelf of board games'} loading="lazy" width="682" height="480" />
	<div class="conversion__inner">
		<h2 class="conversion__title">{t.conversion.title}</h2>
		<p class="conversion__lede">{t.conversion.lede}</p>
		<div class="conversion__actions">
			<a href={`/${lang}/contact`} class="btn btn--primary btn--lg">{t.conversion.ctaPrimary}</a>
			<a
				href={CREDENTIALS.linkedin}
				target="_blank"
				rel="noopener noreferrer"
				class="btn btn--secondary btn--lg conversion__ghost">{t.conversion.ctaSecondary}</a
			>
		</div>
		<p class="conversion__note">{t.conversion.reassurance}</p>
	</div>
	</div>
</section>

<style>
	/* ---------- Primitiva de sección: etiqueta a la izquierda, cuerpo a la derecha ---------- */
	.split {
		display: grid;
		grid-template-columns: 9rem minmax(0, 1fr);
		gap: var(--s-md);
		align-items: start;
		margin-bottom: var(--s-xl);
	}
	.split__aside {
		padding-top: 0.65rem;
	}
	.split__main > * + * {
		margin-top: var(--s-md);
	}

	@media (max-width: 720px) {
		.split {
			grid-template-columns: 1fr;
			gap: var(--s-sm);
		}
		.split__aside {
			padding-top: 0;
		}
	}

	/* ═══════════════ HERO ═══════════════ */
	.hero {
		padding-block: clamp(2.5rem, 5vw, 4.5rem);
		border-bottom: 1px solid var(--c-rule);
	}

	.hero__grid {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		gap: clamp(2.5rem, 6vw, 5rem);
		align-items: center;
	}

	.hero__copy > * + * {
		margin-top: var(--s-md);
	}

	.hero h1 {
		max-width: 15ch;
		font-size: clamp(2.3rem, 4.3vw, 3.7rem);
	}

	.hero__lede {
		font-size: var(--t-lg);
		line-height: 1.55;
		color: var(--c-ink-mid);
		max-width: 36ch;
	}

	.hero__actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-xs);
		margin-top: var(--s-lg);
	}

	.hero__figure {
		min-width: 0;
	}

	@media (max-width: 900px) {
		.hero__grid {
			grid-template-columns: 1fr;
		}
		.hero h1 {
			max-width: 16ch;
		}
	}

	/* ═══════════════ CREDIBILIDAD ═══════════════ */
	.trust {
		padding-block: var(--s-lg);
		border-bottom: 1px solid var(--c-rule);
	}

	.trust__stats {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: var(--s-md);
		padding-bottom: var(--s-lg);
	}

	.stat {
		display: grid;
		grid-template-columns: auto 1fr;
		grid-template-areas:
			'value unit'
			'desc  desc';
		gap: 0 0.5rem;
		align-items: baseline;
	}

	.stat__value {
		grid-area: value;
		font-family: var(--f-display);
		font-size: 2.6rem;
		font-weight: 800;
		letter-spacing: -0.04em;
		line-height: 1;
		color: var(--c-ink);
	}

	.stat__unit {
		grid-area: unit;
		font-family: var(--f-mono);
		font-size: var(--t-xs);
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--c-ember);
	}

	.stat__desc {
		grid-area: desc;
		margin-top: 0.4rem;
		font-size: var(--t-sm);
		line-height: 1.5;
		color: var(--c-ink-mid);
		max-width: 26ch;
	}

	.trust__clients {
		border-top: 1px solid var(--c-rule-soft);
		padding-top: var(--s-md);
		display: flex;
		flex-direction: column;
		gap: var(--s-sm);
	}

	.clients {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
		gap: var(--s-sm) var(--s-md);
	}

	.client {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding-left: var(--s-xs);
		border-left: 2px solid var(--c-rule);
	}

	.client__name {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-base);
		color: var(--c-ink);
		letter-spacing: -0.012em;
	}

	.client__desc {
		font-size: var(--t-sm);
		color: var(--c-ink-soft);
	}

	/* ═══════════════ PROBLEMA ═══════════════ */
	.problem__body {
		max-width: var(--w-text);
	}

	.pullquote {
		margin: var(--s-lg) 0 0;
		padding-left: var(--s-md);
		border-left: 3px solid var(--c-ember);
		font-family: var(--f-display);
		font-size: clamp(1.35rem, 2.6vw, 1.8rem);
		font-weight: 600;
		line-height: 1.3;
		letter-spacing: -0.024em;
		color: var(--c-ink);
		max-width: 24ch;
		text-wrap: balance;
	}

	/* ═══════════════ MÉTODO ═══════════════ */
	.method__lede {
		max-width: 44ch;
	}

	.beats {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr));
		gap: var(--s-md);
		border-top: 1px solid var(--c-rule);
	}

	.beat {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: var(--s-sm);
		padding-top: var(--s-md);
	}

	.beat__mark {
		font-family: var(--f-display);
		font-size: 2.4rem;
		font-weight: 800;
		line-height: 0.85;
		letter-spacing: -0.05em;
		color: var(--c-ember);
	}

	.beat__name {
		font-size: var(--t-lg);
		letter-spacing: -0.02em;
	}

	.beat__question {
		margin-top: 0.35rem;
		font-family: var(--f-mono);
		font-size: var(--t-xs);
		line-height: 1.5;
		letter-spacing: 0.02em;
		color: var(--c-system);
	}

	.beat__text {
		margin-top: var(--s-2xs);
		font-size: var(--t-base);
		line-height: 1.65;
		color: var(--c-ink-mid);
	}

	.method__link,
	.section__out {
		margin-top: var(--s-lg);
	}

	/* ═══════════════ GUÍA ═══════════════ */
	.sym__lede {
		margin-top: 0.6rem;
		max-width: 54ch;
		line-height: 1.6;
		color: var(--c-on-deep-mid);
	}
	.sym {
		list-style: none;
		margin: var(--s-lg) 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 14.5rem), 1fr));
		gap: clamp(1.4rem, 3vw, 2.2rem);
	}
	.sym a {
		display: grid;
		gap: 0.35rem;
		color: #fff;
	}
	.sym strong {
		margin-top: 0.6rem;
		font-family: var(--f-display);
		font-size: var(--t-md);
		line-height: 1.3;
	}
	.sym span {
		font-size: var(--t-sm);
		line-height: 1.5;
		color: var(--c-on-deep-mid);
	}
	.sym a:hover strong {
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}

	/* ═══════════════ SERVICIOS ═══════════════ */
	.services {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(19rem, 1fr));
		gap: 1px;
		background-color: var(--c-rule);
		border: 1px solid var(--c-rule);
	}

	.service {
		background-color: var(--c-paper-alt);
		padding: var(--s-md);
		display: flex;
		flex-direction: column;
		gap: var(--s-sm);
	}

	.service__head {
		display: flex;
		align-items: baseline;
		gap: 0.7rem;
	}

	.service__num {
		font-size: var(--t-xs);
		font-weight: 600;
		color: var(--c-ember);
		letter-spacing: 0.08em;
	}

	.service__title {
		font-size: var(--t-lg);
		letter-spacing: -0.022em;
	}

	.service__pitch {
		font-size: var(--t-base);
		line-height: 1.6;
		color: var(--c-ink-mid);
		flex-grow: 1;
	}

	.service__meta {
		display: flex;
		flex-direction: column;
		gap: var(--s-2xs);
		margin: 0;
		padding-top: var(--s-sm);
		border-top: 1px solid var(--c-rule);
	}

	.service__row {
		display: grid;
		grid-template-columns: 5.5rem minmax(0, 1fr);
		gap: 0.5rem;
		align-items: baseline;
	}

	.service__row dt {
		font-family: var(--f-mono);
		font-size: 0.66rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--c-ink-soft);
	}

	.service__row dd {
		margin: 0;
		font-size: var(--t-sm);
		line-height: 1.5;
		color: var(--c-ink);
	}

	/* ═══════════════ DOMINIOS ═══════════════ */
	.domains {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		gap: var(--s-md) var(--s-lg);
		border-top: 1px solid var(--c-rule);
		padding-top: var(--s-md);
	}

	.domain {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}

	.domain__name {
		font-size: var(--t-base);
		font-weight: 700;
		letter-spacing: -0.014em;
	}

	.domain__name a:hover,
	.domain__go:hover {
		color: var(--c-ember);
	}
	.domain__go {
		padding-block: 0.5rem;
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		color: var(--c-ember-lift);
	}

	.domain__desc {
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink-mid);
	}

	.domains__note {
		margin-top: var(--s-lg);
		padding-left: var(--s-sm);
		border-left: 2px solid var(--c-system);
		font-size: var(--t-sm);
		line-height: 1.6;
		color: var(--c-ink-mid);
		max-width: 46ch;
	}

	/* ═══════════════ CASOS ═══════════════ */
	.cases {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
		gap: var(--s-md);
	}

	.case {
		background-color: var(--c-surface);
		border: 1px solid var(--c-rule);
		padding: var(--s-md);
		display: flex;
		flex-direction: column;
		gap: var(--s-sm);
	}

	.case__domain {
		color: var(--c-system);
	}

	.case__title {
		font-size: var(--t-lg);
		letter-spacing: -0.024em;
		line-height: 1.15;
	}

	.case__block {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.case__label {
		font-family: var(--f-mono);
		font-size: 0.66rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--c-ink-soft);
	}

	.case__text {
		font-size: var(--t-sm);
		line-height: 1.62;
		color: var(--c-ink-mid);
	}

	.case__text--insight {
		color: var(--c-ink);
		font-style: italic;
	}

	.case__status {
		margin-top: auto;
		padding-top: var(--s-sm);
		border-top: 1px solid var(--c-rule);
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.case__statusText {
		font-family: var(--f-mono);
		font-size: 0.72rem;
		line-height: 1.5;
		color: var(--c-ink);
	}

	/* ═══════════════ CONVERSIÓN ═══════════════ */
	.conversion {
		padding-block: clamp(4rem, 8vw, 7rem);
	}

	.conversion__inner {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--s-md);
	}

	.conversion__title {
		max-width: 18ch;
	}

	.conversion__lede {
		font-size: var(--t-lg);
		line-height: 1.55;
		color: var(--c-on-deep-mid);
		max-width: 46ch;
	}

	.conversion__actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s-xs);
		margin-top: var(--s-2xs);
	}

	/* El botón secundario vive sobre tinta: hereda tokens de .on-deep */
	.conversion__ghost {
		color: var(--c-on-deep);
		border-color: var(--c-rule-deep);
	}
	.conversion__ghost:hover {
		border-color: var(--c-on-deep);
		background-color: rgba(255, 255, 255, 0.06);
	}

	.conversion__note {
		font-family: var(--f-mono);
		font-size: var(--t-xs);
		letter-spacing: 0.04em;
		color: var(--c-on-deep-soft);
	}
	/* ── ¿Qué es BEM? y juegos ── */
	.whatis {
		margin-block: var(--s-xl);
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
		gap: clamp(1.5rem, 4vw, 3.5rem);
		align-items: center;
	}
	.show {
		margin-bottom: var(--s-lg);
	}
	.show h2 {
		max-width: 22ch;
	}
	.show > * + * {
		margin-top: var(--s-sm);
	}
	.duo {
		display: grid;
		grid-template-columns: minmax(0, 0.85fr) minmax(0, 1fr);
		gap: clamp(1.5rem, 5vw, 5rem);
		align-items: center;
	}
	@media (max-width: 900px) {
		.whatis,
		.duo {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	.whatis__q {
		font-size: var(--t-lg);
		margin-bottom: var(--s-xs);
	}
	.games {
		list-style: none;
		padding: 0;
		margin: var(--s-lg) 0 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
		gap: var(--s-sm);
	}
	.game {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		height: 100%;
		padding: var(--s-md);
		border-radius: var(--r-md);
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-top: 4px solid var(--c-lila);
		color: var(--c-ink);
		box-shadow: var(--shadow-sm);
		transition: transform var(--d-base) var(--e-out), box-shadow var(--d-base) var(--e-out);
	}
	.game:hover {
		transform: translateY(-3px);
		box-shadow: var(--shadow-md);
	}
	.game strong {
		font-family: var(--f-display);
		font-size: var(--t-md);
	}
	.game span {
		font-size: var(--t-sm);
		color: var(--c-ink-soft);
	}
	.game--academy {
		background: var(--c-lila-tint);
		border-top-color: var(--c-verde);
	}

	/* ---------- Escenas ---------- */
	.problem__pic {
		position: sticky;
		top: 6rem;
	}
	.nots {
		margin-top: clamp(2.5rem, 6vw, 4.5rem);
	}
	.nots h3 {
		margin-bottom: 1.2rem;
		font-size: var(--t-xl);
		letter-spacing: -0.02em;
	}
	.beats {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(1.5rem, 3vw, 2.5rem);
		border: 0;
	}
	.beat {
		display: block;
		border: 0;
		padding: 0;
	}
	.beat__pic {
		margin-bottom: 1.1rem;
	}
	/* En tableta, tres columnas dejarían las ilustraciones ilegibles. */
	@media (min-width: 621px) and (max-width: 1000px) {
		.beats {
			grid-template-columns: minmax(0, 1fr);
		}
		.beat {
			display: grid;
			grid-template-columns: minmax(0, 21rem) minmax(0, 1fr);
			gap: 1.8rem;
		}
		.beat__pic {
			margin: 0;
		}
	}
	.beat__name {
		display: flex;
		align-items: center;
		gap: 0.7rem;
	}
	.beat__mark {
		display: grid;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		border-radius: 10px;
		background: var(--c-ember);
		color: #fff;
		font-size: 1.25rem;
		line-height: 1;
	}
	.service__pic {
		margin-bottom: 1.2rem;
	}
	.domains {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: clamp(1.2rem, 2.4vw, 2rem);
	}
	@media (min-width: 761px) and (max-width: 1260px) {
		.domains {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
	.domain {
		border: 0;
		padding: 0;
	}
	.domain__pic {
		margin-bottom: 0.8rem;
	}
	.domain--ask {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: flex-start;
		gap: 0.5rem;
		padding: 1.4rem;
		border-radius: var(--r-md);
		background: var(--c-paper-alt);
	}
	.game__art {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		height: 9.5rem;
		margin: calc(-1 * var(--s-md)) calc(-1 * var(--s-md)) 0.9rem;
		overflow: hidden;
		background: #241d3f;
		border-radius: calc(var(--r-md) - 1px) calc(var(--r-md) - 1px) 0 0;
	}
	.game__art img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.game__art .is-contain {
		object-fit: contain;
		padding: 0.8rem;
	}
	.game__art b {
		display: grid;
		place-items: center;
		width: 2.6rem;
		height: 2.6rem;
		border-radius: 10px;
		background: #fff;
		color: #4a3d80;
		font-family: var(--f-display);
	}
	.case__pic {
		margin-bottom: 1.1rem;
	}
	.sealed {
		border-radius: 12px;
		background: var(--c-paper-alt);
	}
	.sealed summary {
		cursor: pointer;
		list-style: none;
		display: flex;
		justify-content: space-between;
		align-items: center;
		min-height: 3rem;
		padding: 0.6rem 1rem;
		font-family: var(--f-display);
		font-weight: 600;
		color: var(--c-ember);
	}
	.sealed summary::-webkit-details-marker {
		display: none;
	}
	.sealed summary::after {
		content: '';
		width: 1.1rem;
		height: 1.1rem;
		border-radius: 4px;
		background: var(--c-ember);
		rotate: 45deg;
		transition: rotate var(--d-base), scale var(--d-base);
	}
	.sealed[open] summary::after {
		rotate: 0deg;
		scale: 0.6;
	}
	.sealed p {
		padding: 0 1rem 1rem;
		margin: 0;
	}
	.conversion__grid {
		display: grid;
		grid-template-columns: minmax(0, 20rem) minmax(0, 1fr);
		gap: clamp(2rem, 5vw, 4.5rem);
		align-items: center;
	}
	@media (max-width: 1000px) {
		.domains {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 720px) {
		.beats {
			grid-template-columns: minmax(0, 1fr);
		}
		.problem__pic {
			position: static;
			max-width: 30rem;
		}
		.conversion__grid {
			grid-template-columns: minmax(0, 1fr);
		}
		.conversion__grid .portrait {
			max-width: 13rem;
		}
	}
	@media (max-width: 460px) {
		.domains {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.split:has(.problem__pic) {
		grid-template-columns: minmax(0, 27rem) minmax(0, 1fr);
		gap: clamp(1.5rem, 4vw, 4rem);
	}
	.services {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
	@media (max-width: 860px) {
		.split:has(.problem__pic),
		.services {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
