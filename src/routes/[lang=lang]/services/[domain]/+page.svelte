<!-- Un dominio: qué cambia al gamificar en ese contexto. Contenido en $lib/content/domain. -->
<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import Idea from '$lib/components/experience/Idea.svelte';
	import DomainChoice from '$lib/components/guide/DomainChoice.svelte';
	import GuideGlyph from '$lib/components/guide/GuideGlyph.svelte';
	import CourseMethod from '$lib/components/course/CourseMethod.svelte';
	import { reveal } from '$lib/components/experience/reveal';
	import { page } from '$app/state';
	import { ids } from '$lib/seo/schema';
	import { domainPages, domainMeta, domainOrder, domainReviewedAt } from '$lib/content/domain';
	import { guide } from '$lib/content/guide';
	import { blogData } from '$lib/content/blogData';
	import { domains, type Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const slug = $derived(data.slug);
	const c = $derived(domainPages[lang][slug]);
	const m = $derived(domainMeta[slug]);
	const reviewedAt = $derived(domainReviewedAt(slug));
	const nameOf = (s: string) => domains[lang].find((d) => d.slug === s)?.name ?? s;
	const name = $derived(nameOf(slug));
	const posts = $derived(m.posts.flatMap((s) => blogData[lang].find((p) => p.slug === s) ?? []));
	const others = $derived(domainOrder.filter((s) => s !== slug));
	const origin = $derived(page.url.origin);
	const path = $derived(`/${lang}/services/${slug}`);
	const t = $derived(
		{
			es: { up: 'Servicios', reviewed: 'Revisado contra el BEM Brain', avoid: '¿Qué errores se repiten?', faq: 'Preguntas frecuentes', topics: '¿Qué decisiones hay que cuidar?', blog: 'En el blog', others: 'Otros contextos', cta: '¿Este es tu caso?', ctaText: 'Cuéntame qué está pasando. En 45 minutos vemos si tiene sentido diseñar algo y por dónde empezar.', btn: 'Agenda un diagnóstico' },
			en: { up: 'Services', reviewed: 'Reviewed against the BEM Brain', avoid: 'Which mistakes keep coming back?', faq: 'Frequently asked questions', topics: 'Which decisions need care?', blog: 'On the blog', others: 'Other contexts', cta: 'Is this your case?', ctaText: 'Tell me what is going on. In 45 minutes we can see whether it makes sense to design something and where to start.', btn: 'Book a diagnosis' }
		}[lang]
	);
	const schema = $derived([
		{
			'@type': 'Service',
			'@id': `${origin}${path}#service`,
			name: `${lang === 'es' ? 'Diseño de gamificación' : 'Gamification design'}: ${name}`,
			serviceType: lang === 'es' ? 'Diseño de gamificación' : 'Gamification design',
			description: c.answer,
			provider: { '@id': ids.org(origin) },
			url: `${origin}${path}`
		},
		{
			'@type': 'Article',
			'@id': `${origin}${path}#article`,
			headline: c.title,
			description: c.answer,
			inLanguage: lang,
			dateModified: reviewedAt,
			author: { '@id': ids.person(origin) },
			publisher: { '@id': ids.org(origin) },
			about: { '@id': ids.framework(origin) }
		}
	]);
</script>

<SEO
	title={`${c.title} | BEM`}
	description={c.desc}
	{lang}
	ogType="article"
	modified={reviewedAt}
	faq={c.faq.map((f) => ({ question: f.q, answer: f.a }))}
	{schema}
	breadcrumbs={[
		{ name: 'BEM', path: `/${lang}` },
		{ name: t.up, path: `/${lang}/services` },
		{ name, path }
	]}
/>

<article>
	<header class="page-hero">
		<div class="container hero">
			<div>
				<nav class="crumbs" aria-label="Breadcrumb"><a href={`/${lang}/services`}>{t.up}</a><span aria-hidden="true">/</span><span>{name}</span></nav>
				<h1 class="page-hero__title">{c.title}</h1>
				<p class="answer">{c.answer}</p>
				{#if c.status}<p class="status">{c.status}</p>{/if}
				<p class="reviewed">{t.reviewed} · <time datetime={reviewedAt}>{reviewedAt}</time></p>
			</div>
			<div class="pic">{#key slug}<Idea id={slug} {lang} />{/key}</div>
		</div>
	</header>

	<section class="section section--alt">
		<div class="container">
			<h2 class="q">{c.choice.title}</h2>
			<p class="intro">{c.choice.intro}</p>
			{#key slug}<DomainChoice {lang} choice={c.choice} />{/key}
		</div>
	</section>

	<section class="section">
		<div class="container">
			<h2 class="q">{c.phasesTitle}</h2>
			<ol class="steps">
				{#each c.phases as p}<li use:reveal><strong>{p.name}</strong><p>{p.text}</p></li>{/each}
			</ol>
		</div>
	</section>

	{#if slug === 'formacion'}<CourseMethod {lang} />{/if}

	<section class="section on-deep">
		<div class="container">
			<h2 class="q">{t.avoid}</h2>
			<dl class="avoid">
				{#each c.avoid as a}<div use:reveal><dt>{a.term}</dt><dd>{a.text}</dd></div>{/each}
			</dl>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<h2 class="q">{t.topics}</h2>
			<ul class="cards">
				{#each m.topics as s}<li><a href={`/${lang}/framework/guide/${s}`}><GuideGlyph slug={s} /><strong>{guide[lang][s].title}</strong><span>{guide[lang][s].desc}</span></a></li>{/each}
			</ul>
		</div>
	</section>

	<section class="section section--alt">
		<div class="container">
			<h2 class="q">{t.faq}</h2>
			<div class="faq">
				{#each c.faq as f}<details><summary>{f.q}</summary><p>{f.a}</p></details>{/each}
			</div>
		</div>
	</section>

	<section class="section">
		<div class="container end">
			<div>
				<h2 class="q">{t.cta}</h2>
				<p class="intro">{t.ctaText}</p>
				<a class="btn btn--primary btn--lg" href={`/${lang}/contact`}>{t.btn}</a>
			</div>
			<div class="lists">
				{#if posts.length}<div><h3>{t.blog}</h3><ul>{#each posts as p}<li><a href={`/${lang}/blog/${p.slug}`}>{p.title}</a></li>{/each}</ul></div>{/if}
				<div><h3>{t.others}</h3><ul>{#each others as s}<li><a href={`/${lang}/services/${s}`}>{nameOf(s)}</a></li>{/each}</ul></div>
			</div>
		</div>
	</section>
</article>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
		gap: clamp(1.5rem, 5vw, 4.5rem);
		align-items: center;
	}
	.q {
		font-size: var(--t-2xl);
		max-width: 24ch;
	}
	.status {
		margin-top: 0.9rem;
		max-width: 62ch;
		font-size: var(--t-base);
		color: var(--c-ink-mid);
	}
	.intro {
		margin: 0.7rem 0 var(--s-md);
		max-width: 56ch;
		font-size: var(--t-md);
		line-height: 1.6;
		color: var(--c-ink-mid);
	}
	ol,
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	/* Los pasos son una línea que se recorre: el número va sobre ella. */
	.steps {
		margin-top: var(--s-lg);
		counter-reset: p;
		max-width: 54rem;
	}
	.steps li {
		counter-increment: p;
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 15rem) minmax(0, 1fr);
		gap: 0.2rem 2rem;
		padding: 0 0 2rem 4.2rem;
	}
	.steps li::before {
		content: counter(p);
		position: absolute;
		left: 0;
		top: -0.35rem;
		width: 2.6rem;
		height: 2.6rem;
		display: grid;
		place-items: center;
		border-radius: 50%;
		background: var(--c-ember);
		color: #fff;
		font-family: var(--f-display);
		font-weight: 700;
	}
	.steps li:not(:last-child)::after {
		content: '';
		position: absolute;
		left: 1.24rem;
		top: 2.5rem;
		bottom: 0.55rem;
		width: 2px;
		background: #d6cfe9;
	}
	.steps strong {
		font-family: var(--f-display);
		font-size: var(--t-md);
		line-height: 1.35;
	}
	.steps p {
		line-height: 1.6;
		color: var(--c-ink-mid);
	}
	.avoid {
		margin: var(--s-lg) 0 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
		gap: 1.8rem clamp(1.5rem, 4vw, 3.5rem);
	}
	.avoid dt {
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-lg);
		line-height: 1.3;
	}
	.avoid dd {
		margin: 0.5rem 0 0;
		line-height: 1.6;
		color: var(--c-on-deep-mid);
	}
	.cards {
		margin-top: var(--s-md);
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
		gap: clamp(1.4rem, 3vw, 2.4rem);
	}
	.cards a {
		display: grid;
		gap: 0.5rem;
	}
	.cards strong {
		margin-top: 0.4rem;
		font-family: var(--f-display);
		line-height: 1.3;
	}
	.cards span {
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink-mid);
	}
	.cards a:hover strong {
		color: var(--c-ember);
	}
	.faq {
		margin-top: var(--s-md);
	}
	.end {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		gap: var(--s-lg) clamp(1.5rem, 6vw, 5rem);
	}
	.lists {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
		gap: 1.5rem 2rem;
	}
	.lists h3 {
		font-size: var(--t-md);
		margin-bottom: 0.4rem;
	}
	.lists a {
		display: block;
		padding-block: 0.4rem;
		font-size: var(--t-sm);
		line-height: 1.45;
		text-decoration: underline;
		text-decoration-color: var(--c-rule);
		text-underline-offset: 0.2em;
	}
	.lists a:hover {
		color: var(--c-ember);
	}
	@media (max-width: 860px) {
		.hero,
		.end {
			grid-template-columns: minmax(0, 1fr);
		}
		.pic {
			max-width: 26rem;
		}
	}
	@media (max-width: 620px) {
		.steps li {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
