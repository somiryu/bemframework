<script lang="ts">
	import '../styles/reset.css';
	import '../styles/tokens.css';
	import '../styles/variables.css';
	import '../styles/base.css';
	import '../styles/learn.css';
	import { page } from '$app/state';
	import { CREDENTIALS } from '$lib/content/site';

	let { children } = $props();

	const lang = $derived(page.params.lang ?? 'es');

	const switchLangPath = $derived.by(() => {
		const path = page.url.pathname;
		if (lang === 'en') {
			return path.startsWith('/en') ? path.replace('/en', '/es') : `/es${path === '/' ? '' : path}`;
		}
		return path.startsWith('/es') ? path.replace('/es', '/en') : `/en${path === '/' ? '' : path}`;
	});

	let isMenuOpen = $state(false);

	/* Navegación del journey comercial. El orden reproduce el recorrido de la
	   portada: qué hago → prueba de que funciona → por qué funciona → quién soy.
	   Contacto se separa como acción, no como enlace más. */
	const navLinks = $derived([
		{ label: lang === 'en' ? 'Services' : 'Servicios', href: `/${lang}#servicios` },
		{ label: lang === 'en' ? 'Cases' : 'Casos', href: `/${lang}#casos` },
		{
			label: 'Framework',
			href: `/${lang}/framework`,
			submenu: [
				{ label: lang === 'en' ? 'Overview' : 'Visión general', href: `/${lang}/framework/overview` },
				{ label: lang === 'en' ? 'Foundations' : 'Fundamentos', href: `/${lang}/framework/foundations` },
				{ label: lang === 'en' ? 'Mechanics' : 'Mecánicas', href: `/${lang}/framework/mechanics` },
				{ label: lang === 'en' ? 'Structure' : 'Estructura', href: `/${lang}/framework/structure` },
				{ label: lang === 'en' ? 'Subframeworks' : 'Subframeworks', href: `/${lang}/framework/subframeworks` },
				{ label: lang === 'en' ? 'Compare' : 'Comparar', href: `/${lang}/framework/compare` },
				{ label: lang === 'en' ? 'Experiments' : 'Experimentos', href: `/${lang}/framework/experiments` }
			]
		},
		{ label: 'Blog', href: `/${lang}/blog` },
		{ label: lang === 'en' ? 'About' : 'Sobre mí', href: `/${lang}/about` }
	]);

	const footerCols = $derived([
		{
			title: lang === 'en' ? 'Work with me' : 'Trabajar juntos',
			links: [
				{ label: lang === 'en' ? 'Services' : 'Servicios', href: `/${lang}#servicios` },
				{ label: lang === 'en' ? 'Cases' : 'Casos', href: `/${lang}#casos` },
				{ label: lang === 'en' ? 'Contact' : 'Contacto', href: `/${lang}/contact` }
			]
		},
		{
			title: 'Framework',
			links: [
				{ label: lang === 'en' ? 'Overview' : 'Visión general', href: `/${lang}/framework/overview` },
				{ label: lang === 'en' ? 'Foundations' : 'Fundamentos', href: `/${lang}/framework/foundations` },
				{ label: lang === 'en' ? 'Mechanics' : 'Mecánicas', href: `/${lang}/framework/mechanics` },
				{ label: lang === 'en' ? 'Compare BEM' : 'Comparar BEM', href: `/${lang}/framework/compare` }
			]
		},
		{
			title: lang === 'en' ? 'Learn' : 'Aprender',
			links: [
				{ label: 'Blog', href: `/${lang}/blog` },
				{
					label: lang === 'en' ? 'Pedagogical architecture' : 'Arquitectura pedagógica',
					href: `/${lang}/academy/manifesto`
				},
				{ label: 'BEM AI', href: `/${lang}/ai` },
				{ label: lang === 'en' ? 'Tools' : 'Herramientas', href: `/${lang}/resources/tools` }
			]
		}
	]);

	/* Rutas que se renderizan sin la envoltura pública: la experiencia
	   gamificada del alumno (/learn, /login) y la consola interna (/admin). */
	const isChromeless = $derived(
		page.url.pathname.startsWith('/admin') ||
			page.url.pathname.includes('/login') ||
			page.url.pathname.includes('/learn/') ||
			page.url.pathname.endsWith('/learn')
	);
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=JetBrains+Mono:wght@400;500;600&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

{#if isChromeless}
	<main class="learn-theme">
		{@render children()}
	</main>
{:else}
	<a href="#main" class="skip">{lang === 'en' ? 'Skip to content' : 'Saltar al contenido'}</a>

	<header class="site-header">
		<div class="container header__inner">
			<a href={`/${lang}`} class="brand" aria-label="BEM">
				<!-- Marca: las dos curvas de la tesis. La punteada se apaga, la
				     sólida se sostiene. Misma figura que el favicon. -->
				<svg class="brand__mark" viewBox="0 0 64 64" aria-hidden="true">
					<rect width="64" height="64" rx="9" fill="var(--c-ink-deep)" />
					<path
						d="M12 50 C18 50 20 20 26 20 C32 20 32 42 40 45"
						fill="none"
						stroke="var(--c-on-deep-soft)"
						stroke-width="4"
						stroke-linecap="round"
						stroke-dasharray="1 7"
					/>
					<path
						d="M12 51 C26 50 38 40 52 14"
						fill="none"
						stroke="var(--c-ember)"
						stroke-width="6"
						stroke-linecap="round"
					/>
				</svg>
				<span class="brand__word">BEM</span>
			</a>

			<nav class="nav" aria-label={lang === 'en' ? 'Main' : 'Principal'}>
				{#each navLinks as link}
					<div class="nav__item">
						<a href={link.href} class="nav__link">{link.label}</a>
						{#if link.submenu}
							<div class="submenu">
								{#each link.submenu as sub}
									<a href={sub.href} class="submenu__link">{sub.label}</a>
								{/each}
							</div>
						{/if}
					</div>
				{/each}
			</nav>

			<div class="header__actions">
				<a href={switchLangPath} class="lang" hreflang={lang === 'en' ? 'es' : 'en'}>
					{lang === 'en' ? 'ES' : 'EN'}
				</a>
				<a href={`/${lang}/contact`} class="btn btn--primary header__cta">
					{lang === 'en' ? 'Book a diagnosis' : 'Agenda un diagnóstico'}
				</a>
				<button
					class="burger"
					onclick={() => (isMenuOpen = !isMenuOpen)}
					aria-expanded={isMenuOpen}
					aria-label={lang === 'en' ? 'Toggle menu' : 'Abrir menú'}
				>
					<span class="burger__box" class:is-open={isMenuOpen}>
						<span></span><span></span><span></span>
					</span>
				</button>
			</div>
		</div>
	</header>

	{#if isMenuOpen}
		<div class="drawer">
			<nav class="drawer__nav" aria-label={lang === 'en' ? 'Mobile' : 'Móvil'}>
				{#each navLinks as link}
					<div class="drawer__group">
						<a href={link.href} class="drawer__link" onclick={() => (isMenuOpen = false)}>
							{link.label}
						</a>
						{#if link.submenu}
							<div class="drawer__sub">
								{#each link.submenu as sub}
									<a href={sub.href} onclick={() => (isMenuOpen = false)}>{sub.label}</a>
								{/each}
							</div>
						{/if}
					</div>
				{/each}
				<a
					href={`/${lang}/contact`}
					class="btn btn--primary drawer__cta"
					onclick={() => (isMenuOpen = false)}
				>
					{lang === 'en' ? 'Book a diagnosis' : 'Agenda un diagnóstico'}
				</a>
			</nav>
		</div>
	{/if}

	<main id="main">
		{@render children()}
	</main>

	<footer class="footer on-deep">
		<div class="container">
			<div class="footer__top">
				<div class="footer__brand">
					<span class="footer__word">BEM</span>
					<p class="footer__tag">
						{lang === 'en'
							? 'Behavior · Experience · Meaning. A design discipline for systems that hold attention without bribing for it.'
							: 'Behavior · Experience · Meaning. Una disciplina de diseño para sistemas que sostienen la atención sin sobornarla.'}
					</p>
					<a href={`mailto:${CREDENTIALS.email}`} class="footer__mail">{CREDENTIALS.email}</a>
				</div>

				{#each footerCols as col}
					<div class="footer__col">
						<h2 class="footer__colTitle">{col.title}</h2>
						<ul>
							{#each col.links as l}
								<li><a href={l.href}>{l.label}</a></li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>

			<div class="footer__bottom">
				<p>© {new Date().getFullYear()} Javier Velásquez · Free to Play</p>
				<div class="footer__social">
					<a href={CREDENTIALS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
					<a href={switchLangPath}>{lang === 'en' ? 'Español' : 'English'}</a>
				</div>
			</div>
		</div>
	</footer>
{/if}

<style>
	.skip {
		position: absolute;
		left: -9999px;
		top: 0;
		z-index: 5000;
		background: var(--c-ink-deep);
		color: var(--c-on-deep);
		padding: 0.75rem 1.25rem;
		font-family: var(--f-display);
		font-weight: 600;
	}
	.skip:focus {
		left: 0.5rem;
		top: 0.5rem;
	}

	/* ═══════════════ HEADER ═══════════════ */
	.site-header {
		position: sticky;
		top: 0;
		z-index: 900;
		background-color: color-mix(in srgb, var(--c-paper) 88%, transparent);
		backdrop-filter: blur(14px);
		-webkit-backdrop-filter: blur(14px);
		border-bottom: 1px solid var(--c-rule);
	}

	.header__inner {
		display: flex;
		align-items: center;
		gap: var(--s-md);
		height: 4.25rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		flex: none;
	}
	.brand__mark {
		width: 28px;
		height: 28px;
		flex: none;
	}
	.brand__word {
		font-family: var(--f-display);
		font-weight: 800;
		font-size: 1.15rem;
		letter-spacing: -0.04em;
		color: var(--c-ink);
	}

	.nav {
		display: flex;
		align-items: center;
		gap: var(--s-md);
		margin-left: auto;
	}

	.nav__item {
		position: relative;
	}

	.nav__link {
		display: block;
		padding-block: 1.4rem;
		font-family: var(--f-display);
		font-size: 0.92rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		color: var(--c-ink-mid);
		transition: color var(--d-fast) var(--e-out);
	}
	.nav__item:hover .nav__link,
	.nav__link:focus-visible {
		color: var(--c-ink);
	}

	.submenu {
		position: absolute;
		top: 100%;
		left: 50%;
		transform: translateX(-50%);
		min-width: 15rem;
		background-color: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-sm);
		box-shadow: var(--shadow-lg);
		padding: 0.4rem;
		display: none;
		flex-direction: column;
	}
	/* :focus-within mantiene el submenú abierto en navegación por teclado */
	.nav__item:hover .submenu,
	.nav__item:focus-within .submenu {
		display: flex;
	}

	.submenu__link {
		padding: 0.55rem 0.75rem;
		border-radius: var(--r-xs);
		font-family: var(--f-display);
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--c-ink-mid);
		transition:
			background-color var(--d-fast) var(--e-out),
			color var(--d-fast) var(--e-out);
	}
	.submenu__link:hover {
		background-color: var(--c-paper-alt);
		color: var(--c-ink);
	}

	.header__actions {
		display: flex;
		align-items: center;
		gap: var(--s-xs);
		flex: none;
	}

	.lang {
		font-family: var(--f-mono);
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		color: var(--c-ink-soft);
		padding: 0.4rem 0.5rem;
		transition: color var(--d-fast) var(--e-out);
	}
	.lang:hover {
		color: var(--c-ink);
	}

	.header__cta {
		font-size: 0.875rem;
		padding: 0.75em 1.25em;
		white-space: nowrap;
	}

	.burger {
		display: none;
		padding: 0.5rem;
	}
	.burger__box {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		width: 20px;
		height: 14px;
	}
	.burger__box span {
		display: block;
		height: 2px;
		width: 100%;
		background-color: var(--c-ink);
		transition: transform var(--d-base) var(--e-out), opacity var(--d-fast) var(--e-out);
	}
	.burger__box.is-open span:nth-child(1) {
		transform: translateY(6px) rotate(45deg);
	}
	.burger__box.is-open span:nth-child(2) {
		opacity: 0;
	}
	.burger__box.is-open span:nth-child(3) {
		transform: translateY(-6px) rotate(-45deg);
	}

	@media (max-width: 1080px) {
		.nav {
			display: none;
		}
		.burger {
			display: block;
		}
		.header__actions {
			margin-left: auto;
		}
	}

	@media (max-width: 560px) {
		.header__cta {
			display: none;
		}
	}

	/* ═══════════════ DRAWER ═══════════════ */
	.drawer {
		position: sticky;
		top: 4.25rem;
		z-index: 890;
		background-color: var(--c-paper);
		border-bottom: 1px solid var(--c-rule);
		max-height: calc(100vh - 4.25rem);
		overflow-y: auto;
	}

	.drawer__nav {
		display: flex;
		flex-direction: column;
		gap: var(--s-sm);
		padding: var(--s-md) var(--gutter) var(--s-lg);
		max-width: var(--w-full);
		margin-inline: auto;
	}

	.drawer__group {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.drawer__link {
		font-family: var(--f-display);
		font-size: 1.35rem;
		font-weight: 700;
		letter-spacing: -0.03em;
		color: var(--c-ink);
	}

	.drawer__sub {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 1rem;
		padding-left: var(--s-xs);
		border-left: 2px solid var(--c-rule);
	}
	.drawer__sub a {
		font-family: var(--f-display);
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--c-ink-mid);
	}

	.drawer__cta {
		margin-top: var(--s-sm);
		align-self: flex-start;
	}

	/* ═══════════════ FOOTER ═══════════════ */
	.footer {
		padding-block: var(--s-xl) var(--s-md);
		margin-top: 0;
	}

	.footer__top {
		display: grid;
		grid-template-columns: minmax(0, 1.6fr) repeat(3, minmax(0, 1fr));
		gap: var(--s-lg) var(--s-md);
		padding-bottom: var(--s-lg);
	}

	@media (max-width: 860px) {
		.footer__top {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 520px) {
		.footer__top {
			grid-template-columns: 1fr;
		}
	}

	.footer__brand {
		display: flex;
		flex-direction: column;
		gap: var(--s-xs);
		align-items: flex-start;
	}

	.footer__word {
		font-family: var(--f-display);
		font-weight: 800;
		font-size: 1.6rem;
		letter-spacing: -0.05em;
		color: var(--c-on-deep);
	}

	.footer__tag {
		font-size: var(--t-sm);
		line-height: 1.6;
		color: var(--c-on-deep-mid);
		max-width: 34ch;
	}

	.footer__mail {
		font-family: var(--f-mono);
		font-size: var(--t-sm);
		color: var(--c-ember);
		border-bottom: 1px solid transparent;
		transition: border-color var(--d-fast) var(--e-out);
	}
	.footer__mail:hover {
		border-bottom-color: var(--c-ember);
	}

	.footer__colTitle {
		font-family: var(--f-mono);
		font-size: var(--t-xs);
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--c-on-deep-soft);
		margin-bottom: var(--s-xs);
	}

	.footer__col ul {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.footer__col a {
		font-family: var(--f-display);
		font-size: 0.9rem;
		font-weight: 500;
		color: var(--c-on-deep-mid);
		transition: color var(--d-fast) var(--e-out);
	}
	.footer__col a:hover {
		color: var(--c-on-deep);
	}

	.footer__bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: var(--s-sm);
		padding-top: var(--s-md);
		border-top: 1px solid var(--c-rule-deep);
	}

	.footer__bottom p {
		font-family: var(--f-mono);
		font-size: 0.72rem;
		letter-spacing: 0.03em;
		color: var(--c-on-deep-soft);
	}

	.footer__social {
		display: flex;
		gap: var(--s-sm);
	}
	.footer__social a {
		font-family: var(--f-mono);
		font-size: 0.72rem;
		letter-spacing: 0.03em;
		color: var(--c-on-deep-mid);
	}
	.footer__social a:hover {
		color: var(--c-ember);
	}
</style>
