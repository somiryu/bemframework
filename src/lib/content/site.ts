/* =========================================================================
   Contenido comercial del sitio — fuente única de verdad
   =========================================================================
   Todo lo que el sitio afirma sobre servicios, clientes, credenciales y
   casos vive aquí. Reglas:

   1. Nada de cifras de resultado sin fuente verificable. Si no se puede
      sustentar, no se publica. (Los porcentajes que había antes en
      /framework/cases eran inventados — ver auditoría INF-03.)
   2. Los dominios son la taxonomía canónica de
      09_metodologias/categorias_dominio_gamificacion.md — no inventar
      categorías ad hoc.
   3. Los servicios provienen de la biografía profesional de Javier
      (docs/javier_velasquez.md).

   Los casos de estudio en detalle viven en content/cases.ts.
   ========================================================================= */

export type Lang = 'en' | 'es';

/* -------------------------------------------------------------------------
   Credenciales verificables
   ------------------------------------------------------------------------- */

export const CREDENTIALS = {
	yearsExperience: 12,
	companiesHelped: 100,
	gamiconAwards: 4,
	email: 'javier@f2p.co',
	linkedin: 'https://www.linkedin.com/in/javier-velasquez-game/',
	whatsapp: 'https://wa.me/573125185990'
} as const;

/**
 * Clientes nombrados en la biografía profesional de Javier.
 * Javier confirmó la autorización de uso de marca el 2026-08-20, así que
 * la web muestra los nombres reales. Si alguno la retirara, basta con
 * volver a poner este flag en true para que se muestre el descriptor
 * anónimo ("Banco líder en Colombia") sin tocar ninguna página.
 */
export const CLIENTS_REQUIRE_APPROVAL = false;

export const clients = [
	{
		name: 'Bancolombia',
		unit: 'Volta',
		descriptor: { es: 'Banca — equipo de innovación', en: 'Banking — innovation team' },
		anonymous: { es: 'Banco líder en Colombia', en: 'Leading Colombian bank' }
	},
	{
		name: 'Totto',
		unit: 'Innovación',
		descriptor: { es: 'Retail — equipo de innovación', en: 'Retail — innovation team' },
		anonymous: { es: 'Marca global de retail', en: 'Global retail brand' }
	},
	{
		name: 'Universidad de Los Andes',
		unit: null,
		descriptor: { es: 'Educación superior', en: 'Higher education' },
		anonymous: { es: 'Universidad de primer nivel', en: 'Top-tier university' }
	},
	{
		name: 'British Council',
		unit: null,
		descriptor: { es: 'Formación e idiomas', en: 'Training and languages' },
		anonymous: { es: 'Institución cultural internacional', en: 'International cultural institution' }
	}
] as const;

/* -------------------------------------------------------------------------
   Los cuatro modos de trabajo
   Fuente: docs/javier_velasquez.md
   ------------------------------------------------------------------------- */

export const services = {
	es: [
		{
			slug: 'diseno',
			label: 'Diseño',
			title: 'Diseño del sistema',
			pitch:
				'Diseño la arquitectura completa: metas, bucles, feedback y progresión. Entrego un documento de diseño que tu equipo puede construir.',
			forWhom: 'Cuando tienes un problema de comportamiento y todavía no hay sistema.',
			deliverable: 'Documento de diseño de juego (GDD) + matriz de drivers'
		},
		{
			slug: 'consultoria',
			label: 'Consultoría',
			title: 'Diagnóstico de un sistema existente',
			pitch:
				'Reviso lo que ya construiste, identifico dónde se rompe la motivación y qué cambiar para recuperarla — mientras formo el criterio de tu equipo.',
			forWhom: 'Cuando ya lanzaste algo y los números no aguantan.',
			deliverable: 'Auditoría estructural + hoja de ruta priorizada'
		},
		{
			slug: 'talleres',
			label: 'Talleres',
			title: 'Formación de tu equipo',
			pitch:
				'Talleres donde tu equipo aprende a diseñar sistemas gamificados, no a copiar mecánicas. Presencial, virtual o híbrido.',
			forWhom: 'Cuando quieres capacidad interna, no dependencia externa.',
			deliverable: 'Programa a medida + materiales de trabajo'
		},
		{
			slug: 'direccion',
			label: 'Dirección',
			title: 'Dirección de engagement',
			pitch:
				'Dirijo equipos de diseño e innovación durante el proyecto, para que las herramientas gamificadas se apliquen con criterio y no por moda.',
			forWhom: 'Cuando el proyecto es grande y necesita alguien que sostenga el criterio.',
			deliverable: 'Acompañamiento continuo + gobierno de diseño'
		}
	],
	en: [
		{
			slug: 'diseno',
			label: 'Design',
			title: 'System design',
			pitch:
				'I design the full architecture: goals, loops, feedback and progression. You get a design document your team can build from.',
			forWhom: 'When you have a behaviour problem and no system yet.',
			deliverable: 'Game design document (GDD) + driver matrix'
		},
		{
			slug: 'consultoria',
			label: 'Consulting',
			title: 'Diagnosis of an existing system',
			pitch:
				'I review what you already built, find where motivation breaks, and define what to change to recover it — while building your team’s judgement.',
			forWhom: 'When you already shipped and the numbers do not hold.',
			deliverable: 'Structural audit + prioritised roadmap'
		},
		{
			slug: 'talleres',
			label: 'Workshops',
			title: 'Training your team',
			pitch:
				'Workshops where your team learns to design gamified systems rather than copy mechanics. On-site, remote or hybrid.',
			forWhom: 'When you want internal capability, not external dependency.',
			deliverable: 'Tailored programme + working materials'
		},
		{
			slug: 'direccion',
			label: 'Direction',
			title: 'Engagement direction',
			pitch:
				'I lead design and innovation teams through the project, so gamified tools get applied with judgement instead of by trend.',
			forWhom: 'When the project is large and needs someone holding the standard.',
			deliverable: 'Ongoing guidance + design governance'
		}
	]
} as const;

/* -------------------------------------------------------------------------
   Los siete dominios canónicos
   Fuente: 09_metodologias/categorias_dominio_gamificacion.md
   Cada uno tiene metodología propia documentada en el BEM Brain.
   ------------------------------------------------------------------------- */

export const domains = {
	es: [
		{
			slug: 'producto-saas',
			name: 'Producto Digital / SaaS',
			desc: 'Onboarding, adopción de funciones y retención en producto de uso voluntario.'
		},
		{
			slug: 'rrhh',
			name: 'RRHH y Cultura',
			desc: 'Clima, onboarding, desempeño y gestión del cambio sin vigilancia punitiva.'
		},
		{
			slug: 'formacion',
			name: 'Curso y Formación',
			desc: 'Aprendizaje asincrónico o mixto, estructurado en el tiempo.'
		},
		{
			slug: 'eventos',
			name: 'Eventos',
			desc: 'Congresos, lanzamientos y team building presenciales o híbridos.'
		},
		{
			slug: 'marketing',
			name: 'Marketing y Demanda',
			desc: 'Embudos, campañas y lead magnets con lógica de juego, no de bombardeo.'
		},
		{
			slug: 'lealtad',
			name: 'Lealtad B2C',
			desc: 'Retención, programas de puntos y planes de afiliados que no dependen del soborno.'
		},
		{
			slug: 'webinars',
			name: 'Webinar y Clase Virtual',
			desc: 'Sesiones sincrónicas online que sostienen la atención sin depender del carisma.'
		}
	],
	en: [
		{
			slug: 'producto-saas',
			name: 'Digital Product / SaaS',
			desc: 'Onboarding, feature adoption and retention in voluntary-use products.'
		},
		{
			slug: 'rrhh',
			name: 'HR and Culture',
			desc: 'Climate, onboarding, performance and change management without punitive surveillance.'
		},
		{
			slug: 'formacion',
			name: 'Course and Training',
			desc: 'Asynchronous or blended learning, structured over time.'
		},
		{
			slug: 'eventos',
			name: 'Events',
			desc: 'Conferences, launches and team building, on-site or hybrid.'
		},
		{
			slug: 'marketing',
			name: 'Marketing and Demand',
			desc: 'Funnels, campaigns and lead magnets built on game logic, not bombardment.'
		},
		{
			slug: 'lealtad',
			name: 'B2C Loyalty',
			desc: 'Retention, points programmes and affiliate plans that do not rely on bribery.'
		},
		{
			slug: 'webinars',
			name: 'Webinar and Virtual Class',
			desc: 'Synchronous online sessions that hold attention without depending on charisma.'
		}
	]
} as const;

/* -------------------------------------------------------------------------
   Helpers
   ------------------------------------------------------------------------- */

export function clientLabel(client: (typeof clients)[number], lang: Lang): string {
	return CLIENTS_REQUIRE_APPROVAL ? client.anonymous[lang] : client.name;
}
