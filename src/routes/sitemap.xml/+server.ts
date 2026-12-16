import { publicPages } from '$lib/server/aeo/pages';
import type { RequestHandler } from './$types';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export const GET: RequestHandler = ({ url }) => {
	const o = url.origin;
	const urls: string[] = [];
	for (const p of publicPages()) {
		const langs = p.only ? [p.only] : (['es', 'en'] as const);
		for (const lang of langs) {
			const alts = p.only
				? ''
				: (['es', 'en'] as const)
						.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(`${o}/${l}${p.path}`)}"/>`)
						.join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${esc(`${o}/es${p.path}`)}"/>`;
			const lastmod = p.lastmod && !isNaN(Date.parse(p.lastmod)) ? `<lastmod>${new Date(p.lastmod).toISOString().slice(0, 10)}</lastmod>` : '';
			urls.push(`<url><loc>${esc(`${o}/${lang}${p.path}`)}</loc>${lastmod}<priority>${p.priority}</priority>${alts}</url>`);
		}
	}
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;
	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' }
	});
};
