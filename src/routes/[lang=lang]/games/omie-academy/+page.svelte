<!--
	/games/omie-academy — vitrina pública de la Academia OMIE.
	El curso en sí vive en /learn (acceso por código de clase en
	/academy/portal). Aquí se cuenta qué es, cómo funciona y qué cubre cada
	misión. Mundos: db/seed.sql · course_worlds.
-->
<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { academy } from '$lib/content/games';
	import { ids } from '$lib/seo/schema';
	import { page } from '$app/state';
	import type { Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const ac = $derived(academy[lang]);
	const origin = $derived(page.url.origin);

	const mentors: Record<string, string> = {
		'Sara Arbeláez': '/taller/sala/mentor-sara.webp',
		Kira: '/taller/sala/mentor-kira.webp',
		'John Wilkins': '/taller/sala/mentor-wilkins.webp',
		'Emma Wagner': '/taller/sala/mentor-emma.webp'
	};

	const cast = $derived([
		{ id: 'sara', name: 'Sara Arbeláez' },
		{ id: 'kira', name: 'Kira' },
		{ id: 'wilkins', name: 'John Wilkins' },
		{ id: 'emma', name: 'Emma Wagner' }
	]);

	const t = $derived(
		{
			es: {
				seoTitle: 'Academia OMIE: curso gamificado para aprender el framework BEM',
				seoDesc:
					'La Academia OMIE es un curso gamificado de siete misiones para aprender a diseñar con BEM: drivers, modelo GFR, ciclos de aprendizaje, metas, atención, decisiones y evaluación.',
				hub: 'Juegos de aprendizaje',
				eyebrow: 'Curso gamificado',
				howTitle: '¿Qué se hace en cada misión?',
				missionsTitle: '¿Qué aprendes en las siete misiones?',
				mentor: 'Mentor',
				join: 'Entrar con mi código de clase',
				code: 'Código de clase',
				enter: 'Entrar',
				faqTitle: 'Lo que suelen preguntarnos',
				cta: 'Llevar la Academia a mi organización',
				essay: 'Lee el ensayo en el que se apoya el curso'
			},
			en: {
				seoTitle: 'OMIE Academy: a gamified course for learning the BEM framework',
				seoDesc:
					'The OMIE Academy is a gamified course of seven missions for learning to design with BEM: drivers, the GFR model, learning cycles, goals, attention, decisions and assessment.',
				hub: 'Learning games',
				eyebrow: 'Gamified course',
				howTitle: 'What do you do in each mission?',
				missionsTitle: 'What do you learn in the seven missions?',
				mentor: 'Mentor',
				join: 'Join with my class code',
				code: 'Class code',
				enter: 'Join',
				faqTitle: 'What people usually ask us',
				cta: 'Bring the Academy to my organisation',
				essay: 'Read the essay the course builds on'
			}
		}[lang]
	);

	const schema = $derived({
		'@type': 'Course',
		'@id': `${origin}/${lang}/games/omie-academy#course`,
		name: ac.title,
		description: ac.answer,
		url: `${origin}/${lang}/games/omie-academy`,
		inLanguage: 'es',
		provider: { '@id': ids.org(origin) },
		creator: { '@id': ids.person(origin) },
		about: { '@id': ids.framework(origin) },
		hasCourseInstance: {
			'@type': 'CourseInstance',
			courseMode: 'blended',
			courseWorkload: lang === 'es' ? 'Siete misiones' : 'Seven missions'
		},
		syllabusSections: ac.worlds.map((w) => ({
			'@type': 'Syllabus',
			name: `${w.n}. ${w.title}`,
			description: w.objective
		}))
	});
</script>

<SEO
	title={t.seoTitle}
	description={t.seoDesc}
	{lang}
	faq={ac.faq.map((f) => ({ question: f.q, answer: f.a }))}
	{schema}
	breadcrumbs={[
		{ name: 'BEM', path: `/${lang}` },
		{ name: t.hub, path: `/${lang}/games` },
		{ name: ac.title, path: `/${lang}/games/omie-academy` }
	]}
/>

<article>
	<header class="page-hero">
		<div class="container hero">
			<div>
				<nav class="crumbs" aria-label="Breadcrumb">
					<a href={`/${lang}/games`}>{t.hub}</a><span aria-hidden="true">/</span><span>{ac.title}</span>
				</nav>
				<p class="u-label u-label--ember">{t.eyebrow}</p>
				<h1 class="page-hero__title">{ac.title}</h1>
				<p class="answer">{ac.answer}</p>
			</div>
			<form class="join" method="POST" action={`/${lang}/academy/portal?/submitCode`}>
				<div class="join__mentors" aria-hidden="true">
					{#each Object.values(mentors) as src}<img {src} alt="" />{/each}
				</div>
				<label for="clase"><strong>{t.join}</strong></label>
				<div class="join__row">
					<input id="clase" name="code" placeholder={t.code} autocomplete="off" autocapitalize="characters" spellcheck="false" required />
					<button class="btn btn--primary" type="submit">{t.enter}</button>
				</div>
			</form>
		</div>
	</header>

	<section class="section--tight section--alt">
		<div class="container">
			<h2 class="q">{t.howTitle}</h2>
			<ol class="modules">
				{#each ac.modules as m, i}
					<li>
						<span class="modules__n u-mono">{String(i + 1).padStart(2, '0')}</span>
						<strong>{m.name}</strong>
						<span>{m.text}</span>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<ul class="cast">
				{#each cast as m}
					<li>
						<picture>
							<source srcset={`/taller/sala/mentor-${m.id}.webp`} media="(prefers-reduced-motion: reduce)" />
							<img src={`/media/mentor-${m.id}.webp`} alt={m.name} loading="lazy" width="200" height="200" />
						</picture>
						<strong>{m.name}</strong>
						<span>{lang === 'es' ? 'Misiones' : 'Missions'} {ac.worlds.filter((w) => w.mentor === m.name).map((w) => w.n).join(', ')}</span>
					</li>
				{/each}
			</ul>
			<h2 class="q">{t.missionsTitle}</h2>
			<ol class="worlds">
				{#each ac.worlds as w}
					<li class="world" id={`mision-${w.n}`}>
						<span class="world__n">{w.n}</span>
						<div class="world__body">
							<h3>{w.title}</h3>
							<p>{w.objective}</p>
							<p class="world__mentor">
								{#if mentors[w.mentor]}<img src={mentors[w.mentor]} alt="" />{/if}
								<span>{t.mentor}: {w.mentor}</span>
							</p>
						</div>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<section class="section--tight section--alt">
		<div class="container">
			<h2 class="q">{t.faqTitle}</h2>
			<div class="faq">
				{#each ac.faq as f}
					<details open>
						<summary>{f.q}</summary>
						<p>{f.a}</p>
					</details>
				{/each}
			</div>
			<div class="actions">
				<a class="btn btn--primary btn--lg" href={`/${lang}/contact`}>{t.cta}</a>
				<a class="u-arrow essay" href={`/${lang}/academy/manifesto`}>{t.essay} →</a>
			</div>
		</div>
	</section>
</article>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1.6fr) minmax(16rem, 1fr);
		gap: var(--s-lg);
		align-items: end;
	}
	@media (max-width: 860px) {
		.hero {
			grid-template-columns: 1fr;
		}
	}
	.join {
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-md);
		box-shadow: var(--shadow-lg);
		padding: var(--s-md);
	}
	.join__mentors {
		display: flex;
		margin-bottom: var(--s-sm);
	}
	.join__mentors img {
		width: 3rem;
		height: 3rem;
		object-fit: cover;
		object-position: top;
		border-radius: 50%;
		border: 3px solid var(--c-surface);
		background: var(--c-lila-tint);
		margin-right: -0.6rem;
	}
	.join label {
		display: block;
		margin-bottom: 0.45rem;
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
		letter-spacing: 0.1em;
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
	.q {
		font-size: var(--t-2xl);
		margin-bottom: var(--s-md);
		max-width: 26ch;
	}
	.modules {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
		gap: var(--s-sm);
	}
	.modules li {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-md);
		padding: var(--s-md);
	}
	.modules__n {
		color: var(--c-lila);
		font-weight: 600;
	}
	.modules strong {
		font-family: var(--f-display);
		font-size: var(--t-md);
	}
	.modules span:last-child {
		color: var(--c-ink-mid);
		font-size: var(--t-sm);
		line-height: 1.55;
	}
	.cast {
		list-style: none;
		padding: 0;
		margin: 0 0 var(--s-xl);
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
		gap: var(--s-md);
	}
	.cast img {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 1;
		object-fit: cover;
		border-radius: var(--r-md);
		box-shadow: var(--shadow-md);
	}
	.cast strong {
		display: block;
		margin-top: 0.6rem;
		font-family: var(--f-display);
	}
	.cast span {
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
	}
	.worlds {
		list-style: none;
		padding: 0;
		margin: 0;
		position: relative;
		display: grid;
		gap: var(--s-sm);
	}
	.worlds::before {
		content: '';
		position: absolute;
		left: 1.4rem;
		top: 1rem;
		bottom: 1rem;
		width: 3px;
		background: var(--c-lila-tint);
	}
	.world {
		position: relative;
		display: grid;
		grid-template-columns: 2.8rem minmax(0, 1fr);
		gap: var(--s-sm);
		scroll-margin-top: 6rem;
	}
	.world__n {
		z-index: 1;
		display: grid;
		place-items: center;
		width: 2.8rem;
		height: 2.8rem;
		border-radius: 50%;
		background: var(--c-lila);
		color: #fff;
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-md);
		box-shadow: 0 0 0 5px var(--c-paper);
	}
	.world__body {
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-md);
		padding: var(--s-sm) var(--s-md);
	}
	.world__body h3 {
		font-size: var(--t-md);
	}
	.world__body p {
		margin-top: 0.35rem;
		color: var(--c-ink-mid);
		line-height: 1.6;
	}
	.world__mentor {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: var(--t-sm);
	}
	.world__mentor img {
		width: 1.8rem;
		height: 1.8rem;
		border-radius: 50%;
		object-fit: cover;
		object-position: top;
		background: var(--c-lila-tint);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--s-md);
		margin-top: var(--s-lg);
	}
	.essay {
		font-weight: 600;
		color: var(--c-ember);
	}
</style>
