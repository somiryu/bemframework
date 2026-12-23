<!--
	/games/[slug] — ficha de un juego de votación en vivo.
	Una URL por juego para que cada uno pueda citarse por separado:
	respuesta autocontenida arriba, ficha técnica, cómo se juega, decisiones
	de diseño y FAQ propia. Contenido en $lib/content/games.ts.
-->
<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { liveGames } from '$lib/content/games';
	import { ids } from '$lib/seo/schema';
	import { page } from '$app/state';
	import type { Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const g = $derived(data.game);
	const origin = $derived(page.url.origin);
	const others = $derived(liveGames[lang].filter((x) => x.slug !== g.slug));

	const t = $derived(
		{
			es: {
				hub: 'Juegos de aprendizaje',
				facts: 'Ficha',
				audience: 'Audiencia',
				format: 'Formato',
				duration: 'Duración',
				players: 'Participantes',
				language: 'Idioma',
				needs: 'Se necesita',
				needsText: 'Un proyector, internet y un celular por persona. No hay que instalar nada.',
				howTitle: `¿Cómo se juega ${g.title}?`,
				trainsTitle: '¿Qué entrena?',
				takeaway: 'Lo que te llevas',
				concepts: 'Conceptos BEM en juego',
				designTitle: 'Por qué lo diseñamos así',
				faqTitle: 'Lo que suelen preguntarnos',
				join: '¿Estás en la sesión?',
				joinText: 'Escribe el código que ves en el proyector.',
				enter: 'Entrar',
				ctaTitle: '¿Quieres este juego, o uno así, para tu grupo?',
				cta: 'Hablemos',
				more: 'Otros juegos'
			},
			en: {
				hub: 'Learning games',
				facts: 'Fact sheet',
				audience: 'Audience',
				format: 'Format',
				duration: 'Duration',
				players: 'Players',
				language: 'Language',
				needs: 'You need',
				needsText: 'A projector, internet and one phone per person. There is nothing to install.',
				howTitle: `How do you play ${g.title}?`,
				trainsTitle: 'What does it train?',
				takeaway: 'What you take with you',
				concepts: 'BEM concepts at play',
				designTitle: 'Why we designed it this way',
				faqTitle: 'What people usually ask us',
				join: 'Are you in the session?',
				joinText: 'Type the code you see on the projector.',
				enter: 'Join',
				ctaTitle: 'Want this game, or one like it, for your group?',
				cta: "Let's talk",
				more: 'Other games'
			}
		}[lang]
	);

	const schema = $derived({
		'@type': ['Game', 'LearningResource'],
		'@id': `${origin}/${lang}/games/${g.slug}#game`,
		name: g.title,
		description: g.answer,
		url: `${origin}/${lang}/games/${g.slug}`,
		inLanguage: g.language === 'English' || g.language === 'Inglés' ? 'en' : 'es',
		audience: { '@type': 'EducationalAudience', educationalRole: g.audience },
		learningResourceType: 'Live voting game',
		interactivityType: 'active',
		teaches: g.trains,
		keywords: g.concepts.join(', '),
		author: { '@id': ids.person(origin) },
		publisher: { '@id': ids.org(origin) },
		isPartOf: { '@id': `${origin}/${lang}/games#list` },
		...(g.image ? { image: `${origin}${g.image.src}` } : {})
	});
</script>

<SEO
	title={`${g.title} · ${lang === 'es' ? 'juego de votación en vivo' : 'live voting game'} | BEM`}
	description={g.answer.slice(0, 158)}
	{lang}
	image={g.image?.src}
	faq={g.faq.map((f) => ({ question: f.q, answer: f.a }))}
	{schema}
	breadcrumbs={[
		{ name: 'BEM', path: `/${lang}` },
		{ name: t.hub, path: `/${lang}/games` },
		{ name: g.title, path: `/${lang}/games/${g.slug}` }
	]}
/>

<article>
	<header class="page-hero">
		<div class="container hero">
			<div>
				<nav class="crumbs" aria-label="Breadcrumb">
					<a href={`/${lang}/games`}>{t.hub}</a><span aria-hidden="true">/</span><span>{g.title}</span>
				</nav>
				<h1 class="page-hero__title">{g.title}</h1>
				<p class="tagline">{g.tagline}</p>
				<p class="answer">{g.answer}</p>
			</div>
			<div class="hero__art">
				{#if g.image}
					<img src={g.image.src} alt={g.image.alt} class:is-contain={g.image.fit === 'contain'} />
				{:else}
					<div class="options" aria-hidden="true"><span>A</span><span>B</span><span>C</span><span>D</span></div>
				{/if}
			</div>
		</div>
	</header>

	<section class="section--tight section--alt">
		<div class="container layout">
			<div>
				<h2 class="q">{t.howTitle}</h2>
				<ol class="loop">
					{#each g.loop as step, i}
						<li><span class="loop__n">{i + 1}</span>{step}</li>
					{/each}
				</ol>

				<h2 class="q q--sm">{t.trainsTitle}</h2>
				<p class="lead">{g.trains}</p>
				<p class="take"><strong>{t.takeaway}:</strong> {g.takeaway}</p>
				<p class="u-label">{t.concepts}</p>
				<ul class="concepts">
					{#each g.concepts as c}<li>{c}</li>{/each}
				</ul>
			</div>

			<aside class="facts" aria-labelledby="facts-title">
				<h2 id="facts-title" class="u-label">{t.facts}</h2>
				<dl>
					<div><dt>{t.audience}</dt><dd>{g.audience}</dd></div>
					<div><dt>{t.format}</dt><dd>{g.format}</dd></div>
					<div><dt>{t.duration}</dt><dd>{g.duration}</dd></div>
					{#if g.players}<div><dt>{t.players}</dt><dd>{g.players}</dd></div>{/if}
					<div><dt>{t.language}</dt><dd>{g.language}</dd></div>
					<div><dt>{t.needs}</dt><dd>{t.needsText}</dd></div>
				</dl>

				<form class="join" method="GET" action={`/${lang}/taller`}>
					<label for="sala"><strong>{t.join}</strong> {t.joinText}</label>
					<div class="join__row">
						<input id="sala" name="sala" placeholder="EJ: K7M2Q" autocomplete="off" autocapitalize="characters" spellcheck="false" required />
						<button class="btn btn--primary" type="submit">{t.enter}</button>
					</div>
				</form>
			</aside>
		</div>
	</section>

	<section class="section--tight">
		<div class="container">
			<h2 class="q">{t.designTitle}</h2>
			<ul class="design">
				{#each g.design as d}<li>{d}</li>{/each}
			</ul>
		</div>
	</section>

	<section class="section--tight section--alt">
		<div class="container">
			<h2 class="q">{t.faqTitle}</h2>
			<div class="faq">
				{#each g.faq as f}
					<details open>
						<summary>{f.q}</summary>
						<p>{f.a}</p>
					</details>
				{/each}
			</div>
		</div>
	</section>

	<section class="section--tight">
		<div class="container">
			<div class="cta">
				<h2>{t.ctaTitle}</h2>
				<a class="btn btn--primary btn--lg" href={`/${lang}/contact`}>{t.cta}</a>
			</div>

			<h2 class="u-label more__title">{t.more}</h2>
			<ul class="more">
				{#each others as o}
					<li><a href={`/${lang}/games/${o.slug}`}><strong>{o.title}</strong><span>{o.tagline}</span></a></li>
				{/each}
				<li>
					<a href={`/${lang}/games/omie-academy`}
						><strong>{lang === 'es' ? 'Academia OMIE' : 'OMIE Academy'}</strong><span
							>{lang === 'es' ? 'Curso gamificado de siete misiones.' : 'A seven-mission gamified course.'}</span
						></a
					>
				</li>
			</ul>
		</div>
	</section>
</article>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
		gap: var(--s-lg);
		align-items: center;
	}
	@media (max-width: 820px) {
		.hero {
			grid-template-columns: 1fr;
		}
		.hero__art {
			max-width: 22rem;
		}
	}
	.tagline {
		font-family: var(--f-prose);
		font-size: var(--t-lg);
		color: var(--c-ink-mid);
		margin-bottom: var(--s-md);
	}
	.hero__art {
		aspect-ratio: 4 / 3;
		border-radius: var(--r-md);
		overflow: hidden;
		background: var(--c-lila-tint);
		display: grid;
		place-items: center;
		box-shadow: var(--shadow-md);
	}
	.hero__art img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.hero__art img.is-contain {
		object-fit: contain;
		padding: var(--s-md);
	}
	.options {
		display: grid;
		grid-template-columns: repeat(2, 3.4rem);
		gap: 0.6rem;
	}
	.options span {
		display: grid;
		place-items: center;
		height: 3.4rem;
		border-radius: var(--r-sm);
		background: var(--c-surface);
		border: 2px solid var(--c-lila);
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-lg);
		color: var(--c-lila-ink);
	}

	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1.5fr) minmax(16rem, 1fr);
		gap: var(--s-lg);
		align-items: start;
	}
	@media (max-width: 860px) {
		.layout {
			grid-template-columns: 1fr;
		}
	}
	.q {
		font-size: var(--t-xl);
		margin-bottom: var(--s-sm);
		max-width: 28ch;
	}
	.q--sm {
		margin-top: var(--s-lg);
	}
	.loop {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 0.5rem;
	}
	.loop li {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-sm);
		padding: 0.75rem 1rem;
	}
	.loop__n {
		flex: none;
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		background: var(--c-lila);
		color: #fff;
		font-family: var(--f-display);
		font-weight: 700;
	}
	.lead {
		font-family: var(--f-prose);
		font-size: var(--t-md);
		line-height: 1.6;
	}
	.take {
		margin-block: var(--s-sm);
		color: var(--c-ink-mid);
		line-height: 1.6;
	}
	.take strong {
		color: var(--c-lila-ink);
	}
	.concepts {
		list-style: none;
		padding: 0;
		margin: var(--s-2xs) 0 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.concepts li {
		padding: 0.3rem 0.75rem;
		border-radius: var(--r-pill);
		background: var(--c-lila-tint);
		color: var(--c-lila-ink);
		font-size: var(--t-sm);
		font-weight: 600;
	}

	.facts {
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-md);
		padding: var(--s-md);
		box-shadow: var(--shadow-md);
	}
	.facts dl {
		margin: var(--s-xs) 0 0;
	}
	.facts dl div {
		padding-block: 0.6rem;
		border-bottom: 1px solid var(--c-rule-soft);
	}
	.facts dt {
		font-size: var(--t-xs);
		color: var(--c-ink-soft);
	}
	.facts dd {
		margin: 0.15rem 0 0;
		font-weight: 600;
	}
	.join {
		margin-top: var(--s-md);
	}
	.join label {
		display: block;
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
		margin-bottom: 0.4rem;
	}
	.join label strong {
		color: var(--c-ink);
	}
	.join__row {
		display: flex;
		gap: 0.5rem;
	}
	.join__row input {
		flex: 1;
		width: 100%; /* sin esto, el ancho propio del campo ensancha la columna en celular */
		min-width: 0;
		font-family: var(--f-mono);
		letter-spacing: 0.12em;
		text-transform: uppercase;
		padding: 0.7rem 0.9rem;
		border: 2px solid var(--c-rule);
		border-radius: var(--r-sm);
		background: var(--c-paper);
	}
	.join__row input:focus {
		outline: none;
		border-color: var(--c-lila);
	}

	.design {
		display: grid;
		gap: var(--s-xs);
		max-width: 60ch;
		padding-left: 1.2rem;
		line-height: 1.65;
		color: var(--c-ink-mid);
	}
	.design li::marker {
		color: var(--c-lila);
	}

	.cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--s-md);
		padding: var(--s-md) var(--s-lg);
		border-radius: var(--r-md);
		background: var(--c-ink-deep);
		color: var(--c-on-deep);
	}
	.cta h2 {
		font-size: var(--t-xl);
		color: var(--c-on-deep);
		max-width: 26ch;
	}
	.more__title {
		display: block;
		margin-top: var(--s-lg);
	}
	.more {
		list-style: none;
		padding: 0;
		margin: var(--s-xs) 0 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: var(--s-sm);
	}
	.more a {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		height: 100%;
		padding: var(--s-sm) var(--s-md);
		border-radius: var(--r-md);
		background: var(--c-lila-tint);
		color: var(--c-ink);
		transition: transform var(--d-base) var(--e-out);
	}
	.more a:hover {
		transform: translateY(-3px);
	}
	.more strong {
		font-family: var(--f-display);
	}
	.more span {
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
	}
</style>
