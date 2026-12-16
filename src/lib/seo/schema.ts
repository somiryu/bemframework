/* =========================================================================
   Grafo schema.org del sitio (AEO)
   =========================================================================
   Una sola definición de las entidades que los motores de respuesta deben
   reconocer siempre igual: la organización (Free to Play), su autor
   (Javier Velásquez) y el sitio (BEM Framework). Cada página las referencia
   por @id en vez de redefinirlas.

   La consistencia del nombre y los enlaces `sameAs` son lo que más pesa en
   la «confianza de entidad» (ver BEM Brain · 13_marketing_research/
   aeo_answer_engine_optimization.md).
   ========================================================================= */

import { CREDENTIALS } from '$lib/content/site';

export const ids = {
	org: (o: string) => `${o}/#organization`,
	person: (o: string) => `${o}/#javier-velasquez`,
	website: (o: string) => `${o}/#website`,
	framework: (o: string) => `${o}/#bem-framework`
};

export interface Crumb {
	name: string;
	path: string;
}

export function siteGraph(origin: string): Record<string, unknown>[] {
	return [
		{
			'@type': 'Organization',
			'@id': ids.org(origin),
			name: 'Free to Play',
			url: origin,
			logo: { '@type': 'ImageObject', url: `${origin}/bem-logo.png` },
			email: CREDENTIALS.email,
			founder: { '@id': ids.person(origin) },
			knowsAbout: ['Gamification', 'Game design', 'Motivational design', 'BEM framework']
		},
		{
			'@type': 'Person',
			'@id': ids.person(origin),
			name: 'Javier Velásquez',
			jobTitle: 'Game and gamification designer',
			image: `${origin}/Javier%20Velasquez.jpeg`,
			worksFor: { '@id': ids.org(origin) },
			sameAs: [CREDENTIALS.linkedin],
			knowsAbout: ['Gamification', 'Game design', 'Learning design', 'Human motivation']
		},
		{
			'@type': 'WebSite',
			'@id': ids.website(origin),
			url: origin,
			name: 'BEM Framework',
			alternateName: 'Behavior, Experience, Meaning',
			inLanguage: ['es', 'en'],
			publisher: { '@id': ids.org(origin) },
			author: { '@id': ids.person(origin) }
		},
		{
			'@type': 'DefinedTerm',
			'@id': ids.framework(origin),
			name: 'BEM framework',
			alternateName: 'Behavior, Experience, Meaning',
			description:
				'Design discipline that applies game design, theories of human motivation and systemic design to non-game contexts, built on the GFR triad (Goals, Feedback, Reward) and seven intrinsic drivers.',
			url: `${origin}/es/framework`
		}
	];
}

export function breadcrumbList(origin: string, url: string, crumbs: Crumb[]): Record<string, unknown> {
	return {
		'@type': 'BreadcrumbList',
		'@id': `${url}#breadcrumb`,
		itemListElement: crumbs.map((c, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			name: c.name,
			item: `${origin}${c.path}`
		}))
	};
}
