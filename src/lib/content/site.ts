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
				'Diseñamos el sistema completo, desde las metas hasta lo que la persona ve cuando se equivoca, y te lo entregamos en un documento con el que tu equipo puede construirlo.',
			forWhom: 'Tienes claro qué quieres que pase y todavía no hay nada construido.',
			deliverable: 'Documento de diseño de juego (GDD) + matriz de drivers'
		},
		{
			slug: 'consultoria',
			label: 'Consultoría',
			title: 'Diagnóstico de un sistema existente',
			pitch:
				'Reviso lo que ya tienes funcionando, busco en qué momento se pierde la gente y te digo qué cambiaría primero. De paso, tu equipo aprende a verlo.',
			forWhom: 'Ya lanzaste algo y la gente se está yendo.',
			deliverable: 'Auditoría estructural + hoja de ruta priorizada'
		},
		{
			slug: 'talleres',
			label: 'Talleres',
			title: 'Formación de tu equipo',
			pitch:
				'Tu equipo aprende a diseñar sistemas gamificados haciendo uno, con prototipos, pruebas y errores incluidos. Puede ser presencial, virtual o híbrido.',
			forWhom: 'Quieres que tu gente pueda diseñar por su cuenta, sin depender de un consultor.',
			deliverable: 'Programa a medida + materiales de trabajo'
		},
		{
			slug: 'direccion',
			label: 'Dirección',
			title: 'Dirección de engagement',
			pitch:
				'Acompaño a los equipos de diseño e innovación durante todo el proyecto y ayudo a decidir qué entra y qué se queda por fuera, sobre todo cuando aparece la moda del mes.',
			forWhom: 'El proyecto es grande y necesitas a alguien que cuide el diseño de principio a fin.',
			deliverable: 'Acompañamiento continuo + gobierno de diseño'
		}
	],
	en: [
		{
			slug: 'diseno',
			label: 'Design',
			title: 'System design',
			pitch:
				'We design the whole system, from the goals to what people see when they get something wrong, and hand it over in a document your team can build from.',
			forWhom: 'You know what you want to happen and nothing has been built yet.',
			deliverable: 'Game design document (GDD) + driver matrix'
		},
		{
			slug: 'consultoria',
			label: 'Consulting',
			title: 'Diagnosis of an existing system',
			pitch:
				'I review what you already have running, look for the moment where you lose people and tell you what I would change first. Your team learns to spot it along the way.',
			forWhom: 'You already launched something and people are leaving.',
			deliverable: 'Structural audit + prioritised roadmap'
		},
		{
			slug: 'talleres',
			label: 'Workshops',
			title: 'Training your team',
			pitch:
				'Your team learns to design gamified systems by making one, prototypes, tests and mistakes included. It can be on-site, remote or hybrid.',
			forWhom: 'You want your people to be able to design on their own, without depending on a consultant.',
			deliverable: 'Tailored programme + working materials'
		},
		{
			slug: 'direccion',
			label: 'Direction',
			title: 'Engagement direction',
			pitch:
				'I work alongside design and innovation teams throughout the project and help decide what goes in and what stays out, especially when the trend of the month shows up.',
			forWhom: 'The project is large and you need someone looking after the design from start to finish.',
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
			desc: 'Para que la gente entienda tu producto, descubra lo que puede hacer con él y quiera volver.'
		},
		{
			slug: 'rrhh',
			name: 'RRHH y Cultura',
			desc: 'Clima, onboarding, desempeño y gestión del cambio, cuidando que el juego no se vuelva una forma de vigilar a la gente.'
		},
		{
			slug: 'formacion',
			name: 'Curso y Formación',
			desc: 'Cursos virtuales o mixtos en los que hay que practicar, equivocarse y volver a intentar.'
		},
		{
			slug: 'eventos',
			name: 'Eventos',
			desc: 'Congresos, lanzamientos y team building donde la gente tiene algo que hacer además de sentarse a escuchar.'
		},
		{
			slug: 'marketing',
			name: 'Marketing y Demanda',
			desc: 'Campañas y embudos que a la gente le provoca abrir y jugar.'
		},
		{
			slug: 'lealtad',
			name: 'Lealtad B2C',
			desc: 'Programas de puntos, membresías y afiliados para clientes que vuelven por algo más que el descuento.'
		},
		{
			slug: 'webinars',
			name: 'Webinar y Clase Virtual',
			desc: 'Sesiones en vivo en las que la audiencia decide cosas y tú dejas de hablarle a un montón de cámaras apagadas.'
		}
	],
	en: [
		{
			slug: 'producto-saas',
			name: 'Digital Product / SaaS',
			desc: 'So that people understand your product, find out what they can do with it and want to come back.'
		},
		{
			slug: 'rrhh',
			name: 'HR and Culture',
			desc: 'Climate, onboarding, performance and change management, making sure the game doesn’t become a way of watching people.'
		},
		{
			slug: 'formacion',
			name: 'Course and Training',
			desc: 'Online or blended courses where people have to practise, get it wrong and try again.'
		},
		{
			slug: 'eventos',
			name: 'Events',
			desc: 'Conferences, launches and team building where people have something to do besides sitting and listening.'
		},
		{
			slug: 'marketing',
			name: 'Marketing and Demand',
			desc: 'Campaigns and funnels people actually feel like opening and playing.'
		},
		{
			slug: 'lealtad',
			name: 'B2C Loyalty',
			desc: 'Points programmes, memberships and affiliates for customers who come back for more than the discount.'
		},
		{
			slug: 'webinars',
			name: 'Webinar and Virtual Class',
			desc: 'Live sessions where the audience gets to decide things and you stop talking to a wall of switched-off cameras.'
		}
	]
} as const;

/* -------------------------------------------------------------------------
   Helpers
   ------------------------------------------------------------------------- */

export function clientLabel(client: (typeof clients)[number], lang: Lang): string {
	return CLIENTS_REQUIRE_APPROVAL ? client.anonymous[lang] : client.name;
}
