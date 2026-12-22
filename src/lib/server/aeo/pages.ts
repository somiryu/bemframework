/* Páginas públicas indexables, en un solo lugar: las usan sitemap.xml y
   llms.txt. Si una ruta nueva debe aparecer en buscadores y motores de
   respuesta, se agrega aquí. */
import { blogData } from '$lib/content/blogData';
import { compareOrder, COMPARE_REVIEWED_AT } from '$lib/content/compare';
import { liveGames } from '$lib/content/games';
import { guideOrder, GUIDE_REVIEWED_AT } from '$lib/content/guide';
import { domainOrder, DOMAIN_REVIEWED_AT } from '$lib/content/domain';
import { FRAMEWORK_REVIEWED_AT } from '$lib/content/framework';
import { GLOSSARY_SYNCED_AT } from '$lib/content/brain/glossary.generated';

export interface PublicPage {
	/** Ruta sin prefijo de idioma ('' = portada). */
	path: string;
	priority: number;
	lastmod?: string;
	/** Sólo existe en un idioma. */
	only?: 'es' | 'en';
}

export function publicPages(): PublicPage[] {
	const pages: PublicPage[] = [
		{ path: '', priority: 1 },
		{ path: '/framework', priority: 0.9, lastmod: FRAMEWORK_REVIEWED_AT },
		{ path: '/framework/guide', priority: 0.9, lastmod: GUIDE_REVIEWED_AT },
		...guideOrder.map((s) => ({ path: `/framework/guide/${s}`, priority: 0.8, lastmod: GUIDE_REVIEWED_AT })),
		{ path: '/framework/glossary', priority: 0.8, lastmod: GLOSSARY_SYNCED_AT },
		{ path: '/framework/compare', priority: 0.8, lastmod: COMPARE_REVIEWED_AT },
		...compareOrder.map((s) => ({ path: `/framework/compare/${s}`, priority: 0.7, lastmod: COMPARE_REVIEWED_AT })),
		{ path: '/games', priority: 0.9 },
		{ path: '/games/day-90', priority: 0.9 },
		...liveGames.es.map((g) => ({ path: `/games/${g.slug}`, priority: 0.8 })),
		{ path: '/games/omie-academy', priority: 0.8 },
		{ path: '/academy/manifesto', priority: 0.7 },
		{ path: '/services', priority: 0.8 },
		...domainOrder.map((s) => ({ path: `/services/${s}`, priority: 0.8, lastmod: DOMAIN_REVIEWED_AT })),
		{ path: '/cases', priority: 0.7 },
		{ path: '/about', priority: 0.6 },
		{ path: '/contact', priority: 0.5 },
		{ path: '/blog', priority: 0.6 }
	];
	for (const lang of ['es', 'en'] as const) {
		for (const post of blogData[lang]) {
			pages.push({ path: `/blog/${post.slug}`, priority: 0.5, lastmod: post.date, only: lang });
		}
	}
	return pages;
}
