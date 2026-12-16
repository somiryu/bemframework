<!--
	SEO y AEO de cada página.

	· canonical sin parámetros, hreflang es/en/x-default.
	· JSON-LD: el grafo del sitio (Organization, Person, WebSite) vive en
	  $lib/seo/schema.ts y se emite aquí junto con lo propio de la página
	  (`schema`: Article, FAQPage, Course, DefinedTermSet…), todo en un solo
	  @graph enlazado por @id para que los motores de respuesta entiendan
	  quién dice qué.
	· `faq` genera FAQPage: el contenido de las preguntas debe estar también
	  visible en la página.
-->
<script lang="ts">
	import { page } from '$app/state';
	import { siteGraph, breadcrumbList, ids, type Crumb } from '$lib/seo/schema';

	interface Props {
		title: string;
		description: string;
		keywords?: string;
		image?: string;
		ogType?: string;
		lang: 'en' | 'es';
		faq?: Array<{ question: string; answer: string }>;
		/** Nodos schema.org propios de la página. */
		schema?: Record<string, unknown> | Record<string, unknown>[];
		breadcrumbs?: Crumb[];
		noindex?: boolean;
		/** Fecha ISO de la última revisión del contenido. */
		modified?: string;
	}

	let {
		title,
		description,
		keywords = '',
		image = '/bem-logo.png',
		ogType = 'website',
		lang,
		faq,
		schema,
		breadcrumbs,
		noindex = false,
		modified
	}: Props = $props();

	const origin = $derived(page.url.origin);
	const path = $derived(page.url.pathname);
	const url = $derived(`${origin}${path}`);
	const otherLang = $derived(lang === 'en' ? 'es' : 'en');
	const otherPath = $derived(path.replace(/^\/(es|en)(?=\/|$)/, `/${otherLang}`));
	const imageUrl = $derived(image.startsWith('http') ? image : `${origin}${image}`);

	const graph = $derived.by(() => {
		const nodes: Record<string, unknown>[] = [...siteGraph(origin)];

		nodes.push({
			'@type': 'WebPage',
			'@id': `${url}#webpage`,
			url,
			name: title,
			description,
			inLanguage: lang,
			isPartOf: { '@id': ids.website(origin) },
			publisher: { '@id': ids.org(origin) },
			...(modified ? { dateModified: modified } : {}),
			...(breadcrumbs?.length ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {})
		});

		if (breadcrumbs?.length) nodes.push(breadcrumbList(origin, url, breadcrumbs));

		if (faq?.length) {
			nodes.push({
				'@type': 'FAQPage',
				'@id': `${url}#faq`,
				inLanguage: lang,
				isPartOf: { '@id': `${url}#webpage` },
				mainEntity: faq.map((item) => ({
					'@type': 'Question',
					name: item.question,
					acceptedAnswer: { '@type': 'Answer', text: item.answer }
				}))
			});
		}

		if (schema) nodes.push(...(Array.isArray(schema) ? schema : [schema]));
		return { '@context': 'https://schema.org', '@graph': nodes };
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	{#if keywords}
		<meta name="keywords" content={keywords} />
	{/if}
	{#if noindex}
		<meta name="robots" content="noindex, follow" />
	{:else}
		<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
	{/if}
	<link rel="canonical" href={url} />

	<link rel="alternate" hreflang={lang} href={url} />
	<link rel="alternate" hreflang={otherLang} href={`${origin}${otherPath}`} />
	<link
		rel="alternate"
		hreflang="x-default"
		href={`${origin}${path.replace(/^\/(es|en)(?=\/|$)/, '/es')}`}
	/>

	<meta property="og:type" content={ogType} />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:site_name" content="BEM Framework" />
	<meta property="og:locale" content={lang === 'es' ? 'es_CO' : 'en_US'} />

	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />

	{@html `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}<\/script>`}
</svelte:head>
