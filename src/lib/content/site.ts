/* =========================================================================
   Contenido comercial del sitio — fuente única de verdad
   =========================================================================
   Todo lo que el sitio afirma sobre servicios, clientes, credenciales y
   casos vive aquí. Reglas:

   1. Nada de cifras de resultado sin fuente verificable. Si no se puede
      sustentar, no se publica. (Los porcentajes que había antes en
      /framework/cases eran inventados — ver auditoría INF-03.)
   2. Los casos provienen de bem-mcp/bem-brain/wiki_brain/14_case_studies/
      y conservan su estado real de proyecto.
   3. Los dominios son la taxonomía canónica de
      09_metodologias/categorias_dominio_gamificacion.md — no inventar
      categorías ad hoc.
   4. Los servicios provienen de la biografía profesional de Javier
      (docs/javier_velasquez.md).

   ⚠️ Los nombres de cliente requieren autorización antes de publicarse.
   Ver CLIENTS_REQUIRE_APPROVAL más abajo.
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
 * Pendiente de confirmar autorización de uso de marca antes de publicar.
 * Mientras `approved` sea false, la web muestra la versión descriptiva
 * ("un banco líder en Colombia") en lugar del nombre.
 */
export const CLIENTS_REQUIRE_APPROVAL = true;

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
   Casos reales
   Fuente: bem-mcp/bem-brain/wiki_brain/14_case_studies/
   El campo `status` es deliberado: dice la verdad sobre hasta dónde llegó
   cada proyecto. Es más creíble que una métrica inflada.
   ------------------------------------------------------------------------- */

export const cases = {
	es: [
		{
			slug: 'arg-congreso-b2b',
			domain: 'Eventos',
			title: 'Un juego de realidad alternativa dentro de un congreso ajeno',
			challenge:
				'Posicionar a una escuela de negocios ante decanos y directores de programa, con un único bloque oficial de 3 horas dentro de un congreso de 3 días — y sin competir con la agenda del anfitrión.',
			approach:
				'Una capa de misterio e investigación corriendo en paralelo al congreso. Siete roles, cada uno anclado a un driver distinto, para que perfiles de directivo muy diferentes encontraran su propia vía de entrada a la misma narrativa.',
			insight:
				'Cuando el tiempo oficial de contacto es mínimo, extender el bucle motivacional a los momentos no oficiales — pausas, pasillos — sostiene el enganche sin invadir la agenda de nadie.',
			status: 'Diseñado y ejecutado. Dos iteraciones documentadas.'
		},
		{
			slug: 'evento-corporativo-narrativo',
			domain: 'Eventos',
			title: 'Convertir un evento de compliance en una expedición',
			challenge:
				'Un evento interno de varios días en una multinacional de bebidas, con formato tradicional de conferencias y fatiga evidente, que debía generar compromiso real con el legado y los valores de la compañía.',
			approach:
				'Una expedición arqueológica narrativa: cuatro Órdenes atadas a valores corporativos y drivers distintos, pasaporte físico con coleccionables, y cinco capítulos que cierran en una ceremonia colectiva.',
			insight:
				'Un solo esquema narrativo fuerte con cuatro roles por driver permite que quien busca conexión humana y quien busca dominar la historia de marca se enganchen sin fragmentar el evento en actividades paralelas.',
			status: 'Diseño completo documentado como GDD. Ejecutado en el evento real.'
		},
		{
			slug: 'afiliados-conciertos',
			domain: 'Marketing / Demanda',
			title: 'Un plan de afiliados que no depende de la comisión',
			challenge:
				'Una plataforma de venta de boletos necesitaba un plan de afiliados para influenciadores sin caer en el modelo de comisión por venta, que ya estaba generando fatiga y desgastando la confianza de sus audiencias.',
			approach:
				'Los siete drivers mapeados a subarquetipos de afiliado, cada uno con metas y feedback propios: desde paneles limpios para el perfil estético hasta misiones de impacto social para quien se mueve por causa antes que por comisión.',
			insight:
				'El mismo comportamiento visible puede nacer de motivaciones opuestas. Descomponer al afiliado “genérico” por driver cambió por completo qué tipo de feedback resultaba efectivo con cada uno.',
			status: 'Brief de diseño completo con matriz driver por driver. Implementación del cliente pendiente.'
		}
	],
	en: [
		{
			slug: 'arg-congreso-b2b',
			domain: 'Events',
			title: 'An alternate reality game inside someone else’s conference',
			challenge:
				'Position a business school in front of deans and programme directors, with a single official 3-hour slot inside a 3-day conference — without competing against the host’s agenda.',
			approach:
				'A layer of mystery and investigation running parallel to the conference. Seven roles, each anchored to a different driver, so very different executive profiles could find their own way into the same narrative.',
			insight:
				'When official contact time is minimal, extending the motivational loop into unofficial moments — breaks, hallways — sustains engagement without invading anyone’s agenda.',
			status: 'Designed and executed. Two documented iterations.'
		},
		{
			slug: 'evento-corporativo-narrativo',
			domain: 'Events',
			title: 'Turning a compliance event into an expedition',
			challenge:
				'A multi-day internal event at a beverage multinational, in traditional conference format with visible fatigue, that had to generate genuine commitment to the company’s legacy and values.',
			approach:
				'A narrative archaeological expedition: four Orders tied to corporate values and distinct drivers, a physical passport with collectibles, and five chapters closing in a collective ceremony.',
			insight:
				'One strong narrative frame with four driver-bound roles let the person seeking human connection and the person seeking to master the brand story both engage, without splitting the event into disconnected parallel activities.',
			status: 'Full design documented as a GDD. Executed at the real event.'
		},
		{
			slug: 'afiliados-conciertos',
			domain: 'Marketing / Demand',
			title: 'An affiliate plan that does not depend on commission',
			challenge:
				'A concert ticketing platform needed an affiliate plan for influencers without falling into the commission-per-sale model, which was already causing fatigue and eroding their audiences’ trust.',
			approach:
				'The seven drivers mapped to affiliate sub-archetypes, each with its own goals and feedback: from clean dashboards for the aesthetic profile to social-impact missions for those moved by cause before commission.',
			insight:
				'The same visible behaviour can come from opposite motivations. Breaking the “generic” affiliate down by driver completely changed what kind of feedback worked with each one.',
			status: 'Complete design brief with a driver-by-driver matrix. Client implementation pending.'
		}
	]
} as const;

/* -------------------------------------------------------------------------
   Helpers
   ------------------------------------------------------------------------- */

export function clientLabel(client: (typeof clients)[number], lang: Lang): string {
	return CLIENTS_REQUIRE_APPROVAL ? client.anonymous[lang] : client.name;
}
