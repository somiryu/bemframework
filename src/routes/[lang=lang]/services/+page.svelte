<script lang="ts">
	import Idea from '$lib/components/experience/Idea.svelte';
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import { servicesPage } from '$lib/content/services';
	import { domainPages } from '$lib/content/domain';
	import { services, domains, type Lang } from '$lib/content/site';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as Lang);
	const t = $derived(servicesPage[lang]);

	// El componente SEO ya soportaba FAQPage y sólo lo usaba el blog.
	// Esta página tiene preguntas y respuestas reales, así que las marca.
	const faqSchema = $derived(t.faq.items.map((i) => ({ question: i.question, answer: i.answer })));
</script>

<SEO {...t.seo} {lang} faq={faqSchema} />

<!-- ═══════════════ HERO ═══════════════ -->
<section class="hero">
	<div class="container">
		<p class="u-label u-label--ember">{t.hero.eyebrow}</p>
		<h1 class="hero__title">{t.hero.title}</h1>
		<p class="hero__lede">{t.hero.lede}</p>
		<a href={`/${lang}/contact`} class="btn btn--primary btn--lg hero__cta">{t.hero.cta}</a>
	</div>
</section>

<!-- ═══════════════ LOS CUATRO PAPELES ═══════════════ -->
<section class="section section--alt">
	<div class="container">
		<header class="head">
			<p class="u-label u-label--ember">{t.roles.label}</p>
			<h2>{t.roles.title}</h2>
			<p class="u-lede">{t.roles.lede}</p>
		</header>

		<div class="roles">
			{#each services[lang] as role}
				<article class="role">
					<div class="role__pic"><Idea id={role.slug} {lang} /></div>
					<h3 class="role__title">{role.title}</h3>
					<p class="role__pitch">{role.pitch}</p>
					<p class="role__when">
						<span class="u-label">{lang === 'es' ? 'Cuándo' : 'When'}</span>{role.forWhom}
					</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════ LOS CINCO MODELOS ═══════════════ -->
<section class="section" id="modelos">
	<div class="container">
		<header class="head">
			<p class="u-label u-label--ember">{t.models.label}</p>
			<h2>{t.models.title}</h2>
			<p class="u-lede">{t.models.lede}</p>
		</header>

		<div class="models">
			{#each t.models.items as m}
				<article class="model">
					<div class="model__aside">
						<Idea id={m.code} {lang} />
					</div>
					<div class="model__body">
						<h3 class="model__name">{m.name}</h3>
						<p class="model__desc">{m.desc}</p>

						<div class="model__meta">
							<div class="model__fit">
								<p class="u-label">{t.models.fitLabel}</p>
								<p class="model__fitText">{m.fit}</p>
							</div>
							<div class="model__includes">
								<p class="u-label">{t.models.includesLabel}</p>
								<ul>
									{#each m.includes as inc}
										<li>{inc}</li>
									{/each}
								</ul>
							</div>
						</div>
						{#if m.code === 'P2'}
							<a href={`/${lang}/workshops`} class="u-arrow model__more">
								{lang === 'en' ? 'See the learning games' : 'Ver los juegos de aprendizaje'}
							</a>
						{/if}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════ PROCESO ═══════════════ -->
<section class="section section--alt">
	<div class="container">
		<header class="head">
			<p class="u-label u-label--ember">{t.process.label}</p>
			<h2>{t.process.title}</h2>
			<p class="u-lede">{t.process.lede}</p>
		</header>

		<!-- Numerado a propósito: aquí el orden es información, no adorno. -->
		<ol class="steps">
			{#each t.process.steps as step, i}
				<li class="step">
					<span class="step__num u-mono">{String(i + 1).padStart(2, '0')}</span>
					<div class="step__body">
						<h3 class="step__name">{step.name}</h3>
						<span class="step__time u-mono">{step.time}</span>
						<p class="step__desc">{step.desc}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- ═══════════════ DOMINIOS ═══════════════ -->
<section class="section" id="contextos">
	<div class="container">
		<header class="head">
			<p class="u-label u-label--ember">{lang === 'es' ? 'Dominios' : 'Domains'}</p>
			<h2>{lang === 'es' ? 'Siete contextos, siete metodologías' : 'Seven contexts, seven methodologies'}</h2>
		</header>
		<ul class="domains">
			{#each domains[lang] as d}
				<li class="domain">
					<div class="domain__pic"><Idea id={d.slug} {lang} /></div>
					<h3 class="domain__name"><a href={`/${lang}/services/${d.slug}`}>{d.name}</a></h3>
					<p class="domain__desc">{d.desc}</p>
					<a class="domain__go" href={`/${lang}/services/${d.slug}`} aria-label={domainPages[lang][d.slug].title}>{lang === 'es' ? 'Ver el método' : 'See the method'} →</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- ═══════════════ INVERSIÓN ═══════════════ -->
<section class="section section--alt">
	<div class="container">
		<header class="head">
			<p class="u-label u-label--ember">{t.pricing.label}</p>
			<h2>{t.pricing.title}</h2>
			<p class="u-lede">{t.pricing.lede}</p>
		</header>

		<div class="factors">
			{#each t.pricing.factors as f}
				<div class="factor">
					<h3 class="factor__name">{f.name}</h3>
					<p class="factor__desc">{f.desc}</p>
				</div>
			{/each}
		</div>

		<ul class="fineprint">
			{#each t.pricing.fineprint as line}
				<li>{line}</li>
			{/each}
		</ul>
	</div>
</section>

<!-- ═══════════════ FAQ ═══════════════ -->
<section class="section">
	<div class="container">
		<header class="head">
			<p class="u-label u-label--ember">{t.faq.label}</p>
			<h2>{t.faq.title}</h2>
		</header>

		<div class="faq">
			{#each t.faq.items as item}
				<details class="qa">
					<summary class="qa__q">
						<span>{item.question}</span>
						<span class="qa__icon" aria-hidden="true"></span>
					</summary>
					<p class="qa__a">{item.answer}</p>
				</details>
			{/each}
		</div>
	</div>
</section>

<!-- ═══════════════ CIERRE ═══════════════ -->
<section class="on-deep close">
	<div class="container close__inner">
		<h2 class="close__title">{t.cta.title}</h2>
		<p class="close__lede">{t.cta.lede}</p>
		<a href={`/${lang}/contact`} class="btn btn--primary btn--lg">{t.cta.button}</a>
	</div>
</section>

<style>
	/* ---------- Cabecera de sección compartida ---------- */
	.head {
		display: flex;
		flex-direction: column;
		gap: var(--s-xs);
		margin-bottom: var(--s-lg);
		max-width: 52ch;
	}

	/* ═══════════════ HERO ═══════════════ */
	.hero {
		padding-block: clamp(3rem, 7vw, 5.5rem) clamp(2.5rem, 5vw, 4rem);
		border-bottom: 1px solid var(--c-rule);
	}
	.hero__title {
		font-size: var(--t-3xl);
		max-width: 18ch;
		margin-block: var(--s-xs) var(--s-sm);
	}
	.hero__lede {
		font-size: var(--t-lg);
		line-height: 1.55;
		color: var(--c-ink-mid);
		max-width: 44ch;
	}
	.hero__cta {
		margin-top: var(--s-md);
	}

	/* ═══════════════ PAPELES ═══════════════ */
	.roles {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr));
		gap: var(--s-md) var(--s-lg);
		border-top: 1px solid var(--c-rule);
		padding-top: var(--s-md);
	}
	.role {
		display: flex;
		flex-direction: column;
		gap: var(--s-2xs);
	}
	.role__title {
		font-size: var(--t-lg);
		letter-spacing: -0.022em;
	}
	.role__pitch {
		font-size: var(--t-base);
		line-height: 1.6;
		color: var(--c-ink-mid);
	}
	.role__when {
		margin-top: auto;
		padding-top: var(--s-xs);
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink);
	}
	.role__when :global(.u-label) {
		display: block;
		margin-bottom: 0.15rem;
	}

	/* ═══════════════ MODELOS ═══════════════ */
	.model__more {
		display: inline-block;
		margin-top: var(--s-sm);
		font-family: var(--f-display);
		font-weight: 600;
		color: var(--c-ember);
	}
	.models {
		display: flex;
		flex-direction: column;
		border-top: 1px solid var(--c-rule);
	}

	.model {
		display: grid;
		grid-template-columns: 5rem minmax(0, 1fr);
		gap: var(--s-md);
		padding-block: var(--s-md);
		border-bottom: 1px solid var(--c-rule);
	}

	.model__code {
		font-size: var(--t-sm);
		font-weight: 600;
		letter-spacing: 0.1em;
		color: var(--c-ember);
	}

	.model__name {
		font-size: var(--t-xl);
		letter-spacing: -0.026em;
	}

	.model__desc {
		margin-top: var(--s-2xs);
		font-size: var(--t-md);
		line-height: 1.65;
		color: var(--c-ink-mid);
		max-width: 56ch;
	}

	.model__meta {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: var(--s-md);
		margin-top: var(--s-sm);
		padding-top: var(--s-sm);
		border-top: 1px solid var(--c-rule-soft);
	}

	.model__fitText {
		margin-top: 0.25rem;
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink);
	}

	.model__includes ul {
		margin-top: 0.35rem;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}
	.model__includes li {
		position: relative;
		padding-left: 0.9rem;
		font-size: var(--t-sm);
		line-height: 1.5;
		color: var(--c-ink-mid);
	}
	.model__includes li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.62em;
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background-color: var(--c-system);
	}

	@media (max-width: 720px) {
		.model {
			grid-template-columns: 1fr;
			gap: var(--s-2xs);
		}
		.model__meta {
			grid-template-columns: 1fr;
			gap: var(--s-sm);
		}
	}

	/* ═══════════════ PROCESO ═══════════════ */
	.steps {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: var(--s-md);
		border-top: 1px solid var(--c-rule);
	}

	.step {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		padding-top: var(--s-md);
		border-top: 3px solid var(--c-ember);
		margin-top: -1px;
	}

	.step__num {
		font-size: var(--t-xs);
		font-weight: 600;
		color: var(--c-ember);
		letter-spacing: 0.1em;
	}

	.step__name {
		font-size: var(--t-lg);
		letter-spacing: -0.022em;
	}

	.step__time {
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--c-ink-soft);
	}

	.step__desc {
		margin-top: 0.35rem;
		font-size: var(--t-sm);
		line-height: 1.6;
		color: var(--c-ink-mid);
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
	.domain__desc {
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink-mid);
	}

	/* ═══════════════ INVERSIÓN ═══════════════ */
	.factors {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: var(--s-md);
		border-top: 1px solid var(--c-rule);
		padding-top: var(--s-md);
	}
	.factor {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}
	.factor__name {
		font-size: var(--t-base);
		font-weight: 700;
		letter-spacing: -0.014em;
	}
	.factor__desc {
		font-size: var(--t-sm);
		line-height: 1.55;
		color: var(--c-ink-mid);
	}

	.fineprint {
		margin-top: var(--s-lg);
		padding-left: var(--s-sm);
		border-left: 2px solid var(--c-system);
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		max-width: 58ch;
	}
	.fineprint li {
		font-size: var(--t-sm);
		line-height: 1.6;
		color: var(--c-ink-mid);
	}

	/* ═══════════════ FAQ ═══════════════ */
	.faq {
		border-top: 1px solid var(--c-rule);
		max-width: var(--w-text);
	}

	.qa {
		border-bottom: 1px solid var(--c-rule);
	}

	.qa__q {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--s-sm);
		padding-block: var(--s-sm);
		cursor: pointer;
		list-style: none;
		font-family: var(--f-display);
		font-size: var(--t-base);
		font-weight: 600;
		letter-spacing: -0.014em;
		color: var(--c-ink);
	}
	.qa__q::-webkit-details-marker {
		display: none;
	}

	/* Signo + que gira a − al abrir */
	.qa__icon {
		flex: none;
		position: relative;
		width: 12px;
		height: 12px;
		align-self: center;
	}
	.qa__icon::before,
	.qa__icon::after {
		content: '';
		position: absolute;
		inset: 50% 0 auto 0;
		height: 2px;
		background-color: var(--c-ember);
		transition: transform var(--d-base) var(--e-out);
	}
	.qa__icon::after {
		transform: rotate(90deg);
	}
	.qa[open] .qa__icon::after {
		transform: rotate(0deg);
	}

	.qa__a {
		padding-bottom: var(--s-md);
		font-size: var(--t-base);
		line-height: 1.7;
		color: var(--c-ink-mid);
		max-width: 62ch;
	}

	/* ═══════════════ CIERRE ═══════════════ */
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
		max-width: 20ch;
	}
	.close__lede {
		font-size: var(--t-md);
		line-height: 1.6;
		color: var(--c-on-deep-mid);
		max-width: 46ch;
		margin-bottom: var(--s-2xs);
	}

	.role__pic,
	.domain__name a:hover,
	.domain__go:hover {
		color: var(--c-ember);
	}
	.domain__go {
		display: inline-block;
		padding-block: 0.6rem;
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		color: var(--c-ember-lift);
	}
	.domain__pic {
		margin-bottom: 1rem;
	}
	.model {
		grid-template-columns: minmax(0, 19rem) minmax(0, 1fr);
		gap: clamp(1.2rem, 4vw, 3rem);
	}
	.domains {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 16.5rem), 1fr));
		gap: 1.6rem;
	}
	.domain {
		border: 0;
		padding: 0;
	}
	@media (max-width: 720px) {
		.model {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.roles {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
	@media (max-width: 640px) {
		.roles {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
