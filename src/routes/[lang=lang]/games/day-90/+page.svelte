<!--
	/games/day-90 — el juego de diseño en su propia dirección: a esta llegan
	los enlaces de reto. Debajo, las reglas en texto: sirven a quien quiere
	saber de dónde salen y a los motores de respuesta.
-->
<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import DayNinety from '$lib/components/experience/DayNinety.svelte';
	import { pieces, BUDGET, DAYS, GOAL, PEOPLE, PRIZES_OFF } from '$lib/content/dayNinety';
	import { driverDetails } from '$lib/content/experience';
	import type { DriverSlug } from '$lib/content/drivers';
	import { ids } from '$lib/seo/schema';
	import { page } from '$app/state';
	import type { Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const origin = $derived(page.url.origin);
	const speaks = (p: (typeof pieces)[number]) =>
		(Object.entries(p.speaks) as [DriverSlug, number][])
			.sort((a, b) => b[1] - a[1])
			.map(([d]) => driverDetails[d].short[lang])
			.join(', ');

	const t = $derived(
		{
			es: {
				seoTitle: 'Día 90: juego gratuito para aprender a diseñar gamificación | BEM',
				seoDesc: `Simulación jugable del framework BEM: con presupuesto para ${BUDGET} piezas, diseña un sistema para ${PEOPLE} personas y descubre quién sigue ahí el día ${DAYS}, cuando ya no hay premios.`,
				hub: 'Juegos de aprendizaje',
				title: 'Día 90',
				lede: `La primera semana casi todos los sistemas se ven bien. Te damos presupuesto para tres piezas, ${PEOPLE} personas y noventa días. ¿Cuántas van a seguir ahí al final?`,
				rulesT: '¿Con qué reglas funciona la simulación?',
				rulesL: 'Las personas son inventadas y siempre son las mismas, así puedes comparar un intento con otro. Las reglas salen de los principios de BEM y son una simulación, así que no las tomes como datos medidos.',
				rules: [
					['Cada persona busca algo distinto', `Las ${PEOPLE} personas se reparten entre los siete drivers. Si ninguna pieza le habla a lo que alguien busca, es más probable que se te vaya.`],
					['Los premios se van gastando', `Los puntos, la tabla y el premio atraen muchísimo al comienzo y cada semana un poco menos. El día ${PRIZES_OFF} se apagan, y quien venía sólo por eso se va con ellos.`],
					['La tabla de líderes les pesa a los de abajo', 'Los primeros puestos se animan. A quien va lejos, la tabla le recuerda todos los días que no puede.'],
					['Los puntos sirven si dicen algo', 'Solos pierden la gracia. Si vienen con información sobre cómo mejorar, funcionan como un lenguaje y le muestran a la persona su avance.'],
					['Cada caso necesita algo primero', 'Al curso le falta claridad, a la herramienta impuesta le falta que la gente pueda decidir, a la app le falta ser fácil y a la comunidad le falta vínculo. Si no atiendes eso, lo demás rinde menos.']
				],
				piecesT: 'Las once piezas',
				piecesL: 'Todas sirven para algo. Fíjate a quién le habla cada una y con qué otras la juntas.',
				th: ['Pieza', 'Qué hace', 'A quién le habla más'],
				useT: '¿Cómo lo uso en una clase o con un equipo?',
				use: 'Pídele a cada grupo que defienda su diseño antes de ver el resultado. Repartan el mismo caso, comparen los diseños y discutan por qué se fue la gente que se fue. Al final cada persona se lleva una hipótesis escrita, lista para probar con gente real.',
				more: 'Ver todos los juegos',
				frame: 'Leer el framework BEM'
			},
			en: {
				seoTitle: 'Day 90: a free game for learning gamification design | BEM',
				seoDesc: `A playable simulation of the BEM framework: with a budget for ${BUDGET} pieces, design a system for ${PEOPLE} people and find out who is still there on day ${DAYS}, when the prizes are gone.`,
				hub: 'Learning games',
				title: 'Day 90',
				lede: `Almost every system looks good in its first week. We give you a budget for three pieces, ${PEOPLE} people and ninety days. How many will still be there at the end?`,
				rulesT: 'What rules does the simulation follow?',
				rulesL: 'The people are made up and always the same, so you can compare one attempt with another. The rules come from the principles of BEM and this is a simulation, so don’t take them as measured data.',
				rules: [
					['Each person looks for something different', `The ${PEOPLE} people are spread across the seven drivers. If no piece speaks to what someone looks for, you are more likely to lose them.`],
					['Prizes wear out', `Points, the leaderboard and the prize pull very hard at first and a little less every week. On day ${PRIZES_OFF} they are switched off, and whoever came only for them leaves too.`],
					['The leaderboard weighs on those at the bottom', 'The people at the top get excited. Those far behind are reminded by the board, every day, that they can’t do it.'],
					['Points help if they say something', 'On their own they stop being fun. If they come with information about how to improve, they work as a language and show people their progress.'],
					['Each case needs one thing first', 'The course lacks clarity, the imposed tool lacks a say in it, the app lacks ease and the community lacks connection. If you don’t look after that, everything else yields less.']
				],
				piecesT: 'The eleven pieces',
				piecesL: 'They are all good for something. Look at who each one speaks to and which others you put beside it.',
				th: ['Piece', 'What it does', 'Who it speaks to most'],
				useT: 'How do I use it in a class or with a team?',
				use: 'Ask each group to defend its design before seeing the result. Hand out the same case, compare the designs and discuss why the people who left did so. At the end everyone takes away a written hypothesis, ready to test with real people.',
				more: 'See all the games',
				frame: 'Read the BEM framework'
			}
		}[lang]
	);

	const schema = $derived({
		'@type': ['LearningResource', 'WebApplication'],
		'@id': `${origin}/${lang}/games/day-90#game`,
		name: t.title,
		description: t.seoDesc,
		url: `${origin}/${lang}/games/day-90`,
		inLanguage: lang,
		applicationCategory: 'EducationalApplication',
		operatingSystem: 'Web',
		learningResourceType: 'Simulation',
		isAccessibleForFree: true,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		author: { '@id': ids.person(origin) },
		publisher: { '@id': ids.org(origin) },
		about: { '@id': ids.framework(origin) }
	});
</script>

<SEO
	title={t.seoTitle}
	description={t.seoDesc}
	{lang}
	{schema}
	breadcrumbs={[
		{ name: 'BEM', path: `/${lang}` },
		{ name: t.hub, path: `/${lang}/games` },
		{ name: t.title, path: `/${lang}/games/day-90` }
	]}
/>

<header class="page-hero">
	<div class="container">
		<nav class="crumbs" aria-label="Breadcrumb"><a href={`/${lang}/games`}>{t.hub}</a><span aria-hidden="true">/</span><span>{t.title}</span></nav>
		<h1 class="page-hero__title">{t.title}</h1>
		<p class="u-lede">{t.lede}</p>
	</div>
</header>

<section class="on-deep section">
	<div class="container"><div class="light"><DayNinety {lang} level={2} /></div></div>
</section>

<section class="section">
	<div class="container">
		<h2>{t.rulesT}</h2>
		<p class="u-lede">{t.rulesL}</p>
		<dl class="rules">
			{#each t.rules as [term, text]}<div><dt>{term}</dt><dd>{text}</dd></div>{/each}
		</dl>
	</div>
</section>

<section class="section section--alt">
	<div class="container">
		<h2>{t.piecesT}</h2>
		<p class="u-lede">{t.piecesL}</p>
		<table>
			<thead><tr>{#each t.th as h}<th scope="col">{h}</th>{/each}</tr></thead>
			<tbody>
				{#each pieces as p (p.id)}
					<tr><th scope="row">{p.name[lang]}</th><td>{p.text[lang]}</td><td class="sp"><span>{t.th[2]}:&nbsp;</span>{speaks(p)}</td></tr>
				{/each}
			</tbody>
		</table>
	</div>
</section>

<section class="section">
	<div class="container container--text">
		<h2>{t.useT}</h2>
		<p>{t.use}</p>
		<p class="links"><a class="btn btn--primary" href={`/${lang}/games`}>{t.more}</a><a class="btn btn--secondary" href={`/${lang}/framework`}>{t.frame}</a></p>
	</div>
</section>

<style>
	.crumbs {
		display: flex;
		gap: 0.5rem;
		font-size: var(--t-sm);
		margin-bottom: 1rem;
	}
	h2 {
		margin: 0 0 0.6rem;
	}
	.rules {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
		gap: clamp(1.4rem, 3vw, 2.4rem);
		margin: 2rem 0 0;
	}
	dt {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-md);
		margin-bottom: 0.35rem;
	}
	dd {
		margin: 0;
		line-height: 1.6;
	}
	table {
		width: 100%;
		margin-top: 1.8rem;
		border-collapse: collapse;
		text-align: left;
	}
	th,
	td {
		padding: 0.85rem 1rem 0.85rem 0;
		border-bottom: 1px solid var(--c-rule);
		vertical-align: top;
		line-height: 1.5;
	}
	th {
		font-family: var(--f-display);
		font-weight: 600;
	}
	thead th {
		font-size: var(--t-sm);
	}
	.sp span {
		display: none;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem;
		margin-top: 1.6rem;
	}
	@media (max-width: 700px) {
		thead {
			display: none;
		}
		tr {
			display: block;
			padding: 0.9rem 0;
			border-bottom: 1px solid var(--c-rule);
		}
		th,
		td {
			display: block;
			padding: 0;
			border: 0;
		}
		.sp {
			margin-top: 0.3rem;
			font-size: var(--t-sm);
		}
		.sp span {
			display: inline;
			font-weight: 600;
		}
	}
</style>
