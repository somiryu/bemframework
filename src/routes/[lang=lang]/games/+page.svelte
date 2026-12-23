<!--
	/games — hub de juegos de aprendizaje BEM.
	Reúne lo que se juega en este sitio: los juegos de votación en vivo
	(/taller) y la Academia OMIE (/learn). Es la puerta de entrada para
	quien llega con un código y la vitrina para quien quiere uno a medida.
	Contenido en $lib/content/games.ts.
-->
<script lang="ts">
	import Idea from '$lib/components/experience/Idea.svelte';
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { liveGames, academy } from '$lib/content/games';
	import { ids } from '$lib/seo/schema';
	import { page } from '$app/state';
	import LiveDemo from '$lib/components/experience/LiveDemo.svelte';
	import { reveal } from '$lib/components/experience/reveal';
	import type { Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const games = $derived(liveGames[lang]);
	const ac = $derived(academy[lang]);
	const origin = $derived(page.url.origin);

	const t = $derived(
		{
			es: {
				seoTitle: 'Juegos de aprendizaje BEM: juegos de votación en vivo y Academia OMIE',
				seoDesc:
					'Juegos para aprender gamificación con BEM: juegos de votación en vivo para clases, talleres y charlas, y la Academia OMIE, un curso gamificado de siete misiones.',
				eyebrow: 'Juegos de aprendizaje',
				title: 'Aprende gamificación jugando',
				answer:
					'Los hicimos para enseñar gamificación, y se juegan aquí mismo, en este sitio. Con los juegos de votación en vivo una clase o un taller se vuelve una partida: cada persona vota desde su celular y el proyector muestra qué piensa el grupo. La Academia OMIE es un curso gamificado de siete misiones para aprender BEM con calma.',
				join: '¿Tienes un código?',
				roomLabel: 'Código de sala',
				roomHelp: 'Es para un juego en vivo, y aparece en el proyector.',
				classLabel: 'Código de clase',
				classHelp: 'Es para la Academia OMIE, y te lo da quien facilita tu curso.',
				enter: 'Entrar',
				liveEyebrow: 'Juegos de votación en vivo',
				liveTitle: '¿Qué es un juego de votación en vivo?',
				liveAnswer:
					'Es una sesión en la que el contenido se juega. Entras con un código, sin instalar nada, y votas, apuestas o decides sin que nadie te vea. Después el proyector muestra cómo quedó el grupo y conversamos a partir de ahí. No hay respuestas correctas, así que lo interesante es descubrir en qué no estamos de acuerdo.',
				screens: [
					{ n: '01', t: 'Celular', d: 'Aquí votas, apuestas y decides sin que nadie te vea.' },
					{ n: '02', t: 'Proyector', d: 'Aquí ve la sala cómo se repartió el grupo.' },
					{ n: '03', t: 'Facilitador', d: 'Lleva el ritmo, abre las rondas y decide cuándo parar a conversar.' }
				],
				see: 'Ver el juego',
				audience: 'Audiencia',
				format: 'Formato',
				duration: 'Duración',
				acEyebrow: 'Curso gamificado',
				acTitle: '¿Qué es la Academia OMIE?',
				acMore: 'Conocer la Academia',
				missions: 'Las siete misiones',
				methodTitle: '¿Cómo se diseña un juego de aprendizaje BEM?',
				method:
					'Empezamos por la conducta que queremos trabajar y por quiénes van a estar en la sala. Abrimos con algo que contradiga lo que la gente daba por hecho, en cada caso hay una historia, una acción y un feedback, y cerramos de manera que cada persona se vaya con una conclusión propia. Es el mismo método que usamos para diseñar clases y webinars gamificados.',
				methodLink: 'Qué es el framework BEM',
				faqTitle: 'Lo que suelen preguntarnos',
				faq: [
					{
						q: '¿Hay que instalar algo para jugar?',
						a: 'No. Entras desde el navegador del celular con un código o un QR. Quien facilita usa un computador y un proyector.'
					},
					{
						q: '¿Puedo usar estos juegos con mi equipo o mis estudiantes?',
						a: 'Sí, en una sesión con alguien que facilite. Cada juego lo diseñamos para una audiencia concreta, y lo podemos adaptar o diseñar uno nuevo para tu caso.'
					},
					{
						q: '¿En qué idiomas están?',
						a: 'La mayoría en español. «Behavior Is a Symptom» está en inglés.'
					},
					{
						q: '¿Qué diferencia hay entre un juego en vivo y la Academia OMIE?',
						a: 'El juego en vivo es una sola sesión, de 40 minutos a 2 horas. La Academia es un curso de siete misiones que una clase recorre durante semanas.'
					}
				],
				closeTitle: '¿Un juego así para tu equipo?',
				closeLede:
					'Cuéntanos qué conducta quieres trabajar y quiénes van a estar en la sala.',
				closeCta: 'Diseñemos tu juego',
				closeServices: 'Ver servicios'
			},
			en: {
				seoTitle: 'BEM learning games: live voting games and the OMIE Academy',
				seoDesc:
					'Games for learning gamification with BEM: live voting games for classes, workshops and talks, and the OMIE Academy, a gamified course of seven missions.',
				eyebrow: 'Learning games',
				title: 'Learn gamification by playing',
				answer:
					'We made them to teach gamification, and you play them right here, on this site. With live voting games a class or a workshop becomes a match: everyone votes from their phone and the projector shows what the group thinks. The OMIE Academy is a gamified course of seven missions for learning BEM at your own pace.',
				join: 'Got a code?',
				roomLabel: 'Room code',
				roomHelp: 'It is for a live game, and it is shown on the projector.',
				classLabel: 'Class code',
				classHelp: 'It is for the OMIE Academy, and your course facilitator gives it to you.',
				enter: 'Join',
				liveEyebrow: 'Live voting games',
				liveTitle: 'What is a live voting game?',
				liveAnswer:
					'It is a session where the content is played. You join with a code, with nothing to install, and you vote, bet or decide without anyone seeing you. Then the projector shows how the group came out and we talk from there. There are no right answers, so the interesting part is finding out what we disagree on.',
				screens: [
					{ n: '01', t: 'Phone', d: 'Here you vote, bet and decide without anyone seeing you.' },
					{ n: '02', t: 'Projector', d: 'Here the room sees how the group split.' },
					{ n: '03', t: 'Facilitator', d: 'Sets the pace, opens the rounds and decides when to stop and talk.' }
				],
				see: 'See the game',
				audience: 'Audience',
				format: 'Format',
				duration: 'Duration',
				acEyebrow: 'Gamified course',
				acTitle: 'What is the OMIE Academy?',
				acMore: 'Explore the Academy',
				missions: 'The seven missions',
				methodTitle: 'How is a BEM learning game designed?',
				method:
					'We start with the behaviour we want to work on and with who is going to be in the room. We open with something that contradicts what people took for granted, each case has a story, an action and feedback, and we close so that everyone leaves with a conclusion of their own. It is the same method we use to design gamified classes and webinars.',
				methodLink: 'What the BEM framework is',
				faqTitle: 'What people usually ask us',
				faq: [
					{
						q: 'Do players need to install anything?',
						a: 'No. You join from your phone’s browser with a code or a QR. The facilitator uses a computer and a projector.'
					},
					{
						q: 'Can I use these games with my team or students?',
						a: 'Yes, in a session with a facilitator. We designed each game for a specific audience, and we can adapt it or design a new one for your case.'
					},
					{
						q: 'What languages are they in?',
						a: 'Most are in Spanish. “Behavior Is a Symptom” is in English.'
					},
					{
						q: 'How is a live game different from the OMIE Academy?',
						a: 'A live game is a single session of 40 minutes to 2 hours. The Academy is a seven-mission course a class goes through over several weeks.'
					}
				],
				closeTitle: 'A game like this for your team?',
				closeLede: 'Tell us which behaviour you want to work on and who will be in the room.',
				closeCta: "Let's design your game",
				closeServices: 'See services'
			}
		}[lang]
	);

	const schema = $derived({
		'@type': 'ItemList',
		'@id': `${origin}/${lang}/games#list`,
		name: t.title,
		itemListElement: [
			...games.map((g, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				item: {
					'@type': ['Game', 'LearningResource'],
					'@id': `${origin}/${lang}/games/${g.slug}#game`,
					name: g.title,
					url: `${origin}/${lang}/games/${g.slug}`,
					description: g.premise,
					audience: { '@type': 'Audience', audienceType: g.audience },
					learningResourceType: 'Live voting game',
					author: { '@id': ids.person(origin) }
				}
			})),
			{
				'@type': 'ListItem',
				position: games.length + 1,
				item: {
					'@type': 'Course',
					'@id': `${origin}/${lang}/games/omie-academy#course`,
					name: ac.title,
					url: `${origin}/${lang}/games/omie-academy`,
					description: ac.answer,
					provider: { '@id': ids.org(origin) }
				}
			}
		]
	});
</script>

<SEO
	title={t.seoTitle}
	description={t.seoDesc}
	{lang}
	faq={t.faq.map((f) => ({ question: f.q, answer: f.a }))}
	{schema}
	breadcrumbs={[
		{ name: 'BEM', path: `/${lang}` },
		{ name: t.eyebrow, path: `/${lang}/games` }
	]}
/>

<!-- ═══════════════ HERO + CÓDIGOS ═══════════════ -->
<header class="page-hero hero">
	<div class="container hero__grid">
		<div>
			<p class="u-label u-label--ember">{t.eyebrow}</p>
			<h1 class="page-hero__title">{t.title}</h1>
			<p class="answer">{t.answer}</p>
		</div>

		<aside class="join" id="codigo" aria-labelledby="join-title">
			<img src="/bem-logo.png" alt="" class="join__logo" width="64" height="64" />
			<h2 id="join-title" class="join__title">{t.join}</h2>

			<form class="join__form" method="GET" action={`/${lang}/taller`}>
				<label for="sala">{t.roomLabel}</label>
				<div class="join__row">
					<input id="sala" name="sala" placeholder="EJ: K7M2Q" autocomplete="off" autocapitalize="characters" spellcheck="false" required />
					<button class="btn btn--primary" type="submit">{t.enter}</button>
				</div>
				<small>{t.roomHelp}</small>
			</form>

			<form class="join__form" method="POST" action={`/${lang}/academy/portal?/submitCode`}>
				<label for="clase">{t.classLabel}</label>
				<div class="join__row">
					<input id="clase" name="code" placeholder="CÓDIGO" autocomplete="off" autocapitalize="characters" spellcheck="false" required />
					<button class="btn btn--secondary" type="submit">{t.enter}</button>
				</div>
				<small>{t.classHelp}</small>
			</form>
		</aside>
	</div>
</header>

<!-- ═══════════════ DÍA 90 ═══════════════ -->
<section class="section--tight" id="dia-90">
	<div class="container">
		<a class="ninety" href={`/${lang}/games/day-90`}>
			<div class="ninety__pic"><Idea id="dia90" {lang} caption={false} replay={false} /></div>
			<div class="ninety__txt">
				<h2>{lang === 'es' ? 'Día 90' : 'Day 90'}</h2>
				<p>{lang === 'es' ? 'Tienes presupuesto para tres piezas y sesenta personas que atender. Arma un sistema, apaga los premios y mira quién sigue ahí.' : 'You have a budget for three pieces and sixty people to look after. Build a system, switch the prizes off and see who is still there.'}</p>
				<span class="ninety__go">{lang === 'es' ? 'Jugar sin código' : 'Play, no code needed'} →</span>
			</div>
		</a>
	</div>
</section>

<!-- ═══════════════ JUEGOS EN VIVO ═══════════════ -->
<section class="section section--alt" id="en-vivo">
	<div class="container">
		<p class="u-label u-label--system">{t.liveEyebrow}</p>
		<h2 class="q">{t.liveTitle}</h2>
		<p class="answer answer--plain">{t.liveAnswer}</p>

		<h3 class="demo__title" id="prueba">{lang === 'es' ? 'Juega una ronda ahora' : 'Play a round now'}</h3>
		<LiveDemo {lang} />

		<ol class="screens" use:reveal>
			{#each t.screens as s}
				<li>
					<span class="screens__n u-mono">{s.n}</span>
					<strong>{s.t}</strong>
					<span>{s.d}</span>
				</li>
			{/each}
		</ol>

		<div class="grid">
			{#each games as g}
				<a class="card" use:reveal href={`/${lang}/games/${g.slug}`}>
					<div class="card__art">
						{#if g.image}
							<img src={g.image.src} alt={g.image.alt} loading="lazy" class:is-contain={g.image.fit === 'contain'} />
						{:else}
							<div class="card__options" aria-hidden="true"><span>A</span><span>B</span><span>C</span><span>D</span></div>
						{/if}
					</div>
					<div class="card__body">
						<h3 class="card__title">{g.title}</h3>
						<p class="card__tag">{g.tagline}</p>
						<ul class="meta">
							<li><span>{t.audience}</span> {g.audience}</li>
							<li><span>{t.format}</span> {g.format}</li>
							<li><span>{t.duration}</span> {g.duration}</li>
						</ul>
						<span class="card__go">{t.see} →</span>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════ ACADEMIA OMIE ═══════════════ -->
<section class="section" id="academia">
	<div class="container academy">
		<div>
			<p class="u-label u-label--system">{t.acEyebrow}</p>
			<h2 class="q">{t.acTitle}</h2>
			<p class="answer answer--plain">{ac.answer}</p>
			<a class="btn btn--primary academy__cta" href={`/${lang}/games/omie-academy`}>{t.acMore}</a>
		</div>
		<div>
			<img class="ac__img" src="/learn_resources/locations/guidance_lighthouse.png" alt="" loading="lazy" width="1376" height="768" />
			<h3 class="u-label">{t.missions}</h3>
			<ol class="missions">
				{#each ac.worlds as w}
					<li>
						<span class="missions__n">{w.n}</span>
						<span>{w.title}</span>
					</li>
				{/each}
			</ol>
		</div>
	</div>
</section>

<!-- ═══════════════ MÉTODO ═══════════════ -->
<section class="section--tight section--alt">
	<div class="container">
		<h2 class="q">{t.methodTitle}</h2>
		<p class="answer answer--plain">{t.method}</p>
		<p><a class="u-arrow method__link" href={`/${lang}/framework`}>{t.methodLink} →</a></p>
	</div>
</section>

<!-- ═══════════════ FAQ ═══════════════ -->
<section class="section" id="faq">
	<div class="container">
		<h2 class="q">{t.faqTitle}</h2>
		<div class="faq">
			{#each t.faq as f}
				<details>
					<summary>{f.q}</summary>
					<p>{f.a}</p>
				</details>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════ CIERRE ═══════════════ -->
<section class="on-deep close">
	<div class="container close__inner">
		<h2 class="close__title">{t.closeTitle}</h2>
		<p class="close__lede">{t.closeLede}</p>
		<div class="close__actions">
			<a href={`/${lang}/contact`} class="btn btn--primary btn--lg">{t.closeCta}</a>
			<a href={`/${lang}/services`} class="btn btn--secondary btn--lg close__ghost">{t.closeServices}</a>
		</div>
	</div>
</section>

<style>
	.hero__grid {
		display: grid;
		grid-template-columns: minmax(0, 1.5fr) minmax(18rem, 1fr);
		gap: var(--s-lg);
		align-items: start;
	}
	@media (max-width: 860px) {
		.hero__grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	/* ── Tarjeta de códigos ── */
	.join {
		position: relative;
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-md);
		box-shadow: var(--shadow-lg);
		padding: var(--s-md);
		padding-top: 2.6rem;
		margin-top: var(--s-md);
	}
	.join__logo {
		position: absolute;
		top: -2rem;
		left: var(--s-md);
		width: 64px;
		height: 64px;
		filter: drop-shadow(0 4px 10px rgba(42, 37, 64, 0.18));
	}
	.join__title {
		font-size: var(--t-lg);
		margin-bottom: var(--s-sm);
	}
	.join__form + .join__form {
		margin-top: var(--s-md);
		padding-top: var(--s-md);
		border-top: 1px dashed var(--c-rule);
	}
	.join__form label {
		display: block;
		font-family: var(--f-display);
		font-weight: 600;
		margin-bottom: 0.35rem;
	}
	.join__row {
		display: flex;
		gap: 0.5rem;
	}
	.join__row input {
		flex: 1;
		min-width: 0;
		font-family: var(--f-mono);
		letter-spacing: 0.12em;
		text-transform: uppercase;
		padding: 0.75rem 0.9rem;
		border: 2px solid var(--c-rule);
		border-radius: var(--r-sm);
		background: var(--c-paper);
		color: var(--c-ink);
	}
	.join__row input:focus {
		outline: none;
		border-color: var(--c-lila);
	}
	.join__row .btn {
		padding-inline: 1.2rem;
	}
	.join small {
		display: block;
		margin-top: 0.35rem;
		color: var(--c-ink-soft);
		font-size: var(--t-xs);
	}

	.q {
		font-size: var(--t-2xl);
		max-width: 26ch;
		margin-block: var(--s-2xs) var(--s-sm);
	}

	.demo__title {
		font-size: var(--t-xl);
		margin: var(--s-lg) 0 var(--s-md);
	}

	/* ── Tres pantallas ── */
	.screens {
		list-style: none;
		padding: 0;
		margin: var(--s-md) 0 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
		gap: var(--s-sm);
	}
	.screens li {
		display: grid;
		grid-template-columns: auto 1fr;
		column-gap: 0.75rem;
		align-items: center;
		background: var(--c-surface);
		border-radius: var(--r-md);
		padding: var(--s-sm);
		border: 1px solid var(--c-rule);
	}
	.screens__n {
		grid-row: span 2;
		display: grid;
		place-items: center;
		width: 2.3rem;
		height: 2.3rem;
		border-radius: 50%;
		background: var(--c-lila-tint);
		color: var(--c-lila-ink);
		font-size: var(--t-sm);
		font-weight: 600;
	}
	.screens strong {
		font-family: var(--f-display);
	}
	.screens span:last-child {
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
	}

	/* ── Tarjetas de juego ── */
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 30rem), 1fr));
		gap: var(--s-md);
		margin-top: var(--s-lg);
	}
	.card {
		display: grid;
		grid-template-columns: 10rem minmax(0, 1fr);
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-md);
		overflow: hidden;
		box-shadow: var(--shadow-md);
		color: var(--c-ink);
		transition:
			transform var(--d-base) var(--e-out),
			box-shadow var(--d-base) var(--e-out);
	}
	.card:hover {
		transform: translateY(-4px);
		box-shadow: var(--shadow-lg);
	}
	.card__art {
		background: var(--c-lila-tint);
		display: grid;
		place-items: center;
	}
	.card__art img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.card__art img.is-contain {
		object-fit: contain;
		padding: var(--s-sm);
	}
	.card__options {
		display: grid;
		grid-template-columns: repeat(2, 2.4rem);
		gap: 0.45rem;
	}
	.card__options span {
		display: grid;
		place-items: center;
		height: 2.4rem;
		border-radius: var(--r-sm);
		background: var(--c-surface);
		border: 2px solid var(--c-lila);
		font-family: var(--f-display);
		font-weight: 700;
		color: var(--c-lila-ink);
	}
	.card__body {
		padding: var(--s-md);
		display: flex;
		flex-direction: column;
	}
	.card__title {
		font-size: var(--t-lg);
	}
	.card__tag {
		margin-top: 0.3rem;
		font-family: var(--f-prose);
		color: var(--c-ink-mid);
		line-height: 1.5;
	}
	.meta {
		list-style: none;
		padding: 0;
		margin: var(--s-sm) 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}
	.meta li {
		font-size: var(--t-xs);
		font-weight: 600;
		padding: 0.25rem 0.6rem;
		border-radius: var(--r-pill);
		background: var(--c-paper-alt);
	}
	.meta span {
		font-weight: 400;
		color: var(--c-ink-soft);
	}
	.meta span::after {
		content: ':';
	}
	.card__go {
		margin-top: auto;
		font-family: var(--f-display);
		font-weight: 600;
		color: var(--c-ember);
	}
	@media (max-width: 560px) {
		.card {
			grid-template-columns: minmax(0, 1fr);
		}
		.card__art {
			height: 10rem;
		}
	}

	/* ── Academia ── */
	.academy {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		gap: var(--s-lg);
		align-items: start;
	}
	@media (max-width: 860px) {
		.academy {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	.academy__cta {
		margin-top: var(--s-md);
	}
	.missions {
		list-style: none;
		padding: 0;
		margin: var(--s-xs) 0 0;
		display: grid;
		gap: 0.45rem;
	}
	.missions li {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		padding: 0.6rem 0.9rem;
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-sm);
		font-weight: 500;
	}
	.missions__n {
		flex: none;
		display: grid;
		place-items: center;
		width: 1.9rem;
		height: 1.9rem;
		border-radius: 50%;
		background: var(--c-lila);
		color: #fff;
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-sm);
	}
	.method__link {
		display: inline-block;
		margin-top: var(--s-sm);
		font-weight: 600;
		color: var(--c-ember);
	}

	/* ── Cierre ── */
	.close {
		padding-block: var(--section-y);
		text-align: center;
	}
	.close__inner {
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.close__title {
		font-size: var(--t-2xl);
		max-width: 22ch;
	}
	.close__lede {
		margin-top: var(--s-sm);
		max-width: 48ch;
		color: var(--c-ink-mid);
		line-height: 1.6;
	}
	.close__actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--s-xs);
		margin-top: var(--s-md);
	}
	.close__ghost {
		color: var(--c-on-deep);
		border-color: var(--c-rule-deep);
	}

	.ninety {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		border-radius: 22px;
		overflow: hidden;
		background: #241d3f;
		color: #fff;
		text-decoration: none;
	}
	.ninety__txt {
		padding: clamp(1.5rem, 4vw, 3.2rem);
		align-self: center;
	}
	.ninety h2 {
		color: #fff;
		font-size: var(--t-3xl);
		margin: 0 0 0.6rem;
	}
	.ninety p {
		font-size: var(--t-md);
		line-height: 1.55;
		color: #dcd6ef;
		margin: 0 0 1.2rem;
	}
	.ninety__go {
		display: inline-block;
		padding: 0.8rem 1.3rem;
		border-radius: var(--r-sm);
		background: #fff;
		color: #4a3d80;
		font-family: var(--f-display);
		font-weight: 600;
		transition: translate var(--d-base) var(--e-out);
	}
	.ninety:hover .ninety__go {
		translate: 6px 0;
	}
	.ninety__pic {
		display: grid;
		align-items: center;
		background: #e6e1f4;
	}
	.ninety__pic :global(.stage) {
		border-radius: 0;
	}
	.ac__img {
		width: 100%;
		height: auto;
		border-radius: var(--r-md);
		margin-bottom: 1.2rem;
	}
	@media (max-width: 760px) {
		.ninety {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
