/* =========================================================================
   Página de servicios
   =========================================================================
   Fuentes:
   · bem-outputs/quotes/templates/          → los cinco modelos de contratación
     (P1 diseño de sistema, P2 experiencia o taller, P3 proyecto end-to-end,
     P4 retainer por ciclos, P5 técnica o continuidad).
   · bem-outputs/quotes/templates/_master/precios_referencia.md
     → niveles de experiencia, rondas de corrección incluidas, política de
       IVA, infraestructura, y las reglas de recalibración de §7.
   · docs/javier_velasquez.md               → los cuatro roles de trabajo.

   DECISIÓN DELIBERADA: aquí no se publica ninguna cifra.

   La política de precios propia de F2P (§7 de precios_referencia.md) recalibra
   por sector, tamaño de población, madurez del cliente e historial. Publicar
   un número fijo destruiría exactamente esa capacidad: un banco y una
   fundación no pagan lo mismo por el mismo entregable, y un precio en la web
   ancla a ambos al mismo sitio.

   Lo que sí se publica es la ESTRUCTURA y QUÉ MUEVE EL PRECIO, que es lo que
   un comprador necesita para decidir si la conversación vale la pena. Si
   Javier quiere añadir un "desde", el sitio para hacerlo es aquí.
   ========================================================================= */

export const servicesPage = {
	es: {
		seo: {
			title: 'Servicios de gamificación para empresas | Free to Play — BEM',
			description:
				'Diseño de sistemas, experiencias y talleres, proyectos end-to-end y acompañamiento por ciclos. Cinco formas de contratar diseño de gamificación con el framework BEM.',
			keywords:
				'servicios de gamificación, consultoría de gamificación, talleres de gamificación empresas, diseño de engagement, Free to Play, framework BEM'
		},
		hero: {
			eyebrow: 'Servicios',
			title: 'Diseño de sistemas de comportamiento, no capas de puntos',
			lede: 'Cuatro formas de trabajar y cinco formas de contratarlo. Todo empieza por la misma conversación de diagnóstico, que sirve para saber cuál de las dos listas te corresponde.',
			cta: 'Agenda un diagnóstico'
		},

		roles: {
			label: 'Cómo trabajo',
			title: 'Cuatro papeles según lo que necesites',
			lede: 'La diferencia no es el tamaño del proyecto, es quién sostiene el criterio de diseño cuando hay que decidir.'
		},

		models: {
			label: 'Cómo se contrata',
			title: 'Cinco modelos',
			lede: 'Cada uno responde a un punto distinto del camino. No hace falta empezar por el primero: la mayoría de los proyectos entran por el segundo o el tercero.',
			includesLabel: 'Incluye',
			fitLabel: 'Encaja si',
			items: [
				{
					code: 'P1',
					name: 'Diseño de sistema',
					desc: 'La arquitectura completa, entregable por entregable: mecánicas y ciclos de aprendizaje, retroalimentación y sistemas atencionales, macrociclos de progreso, mockup de interfaz y modelo de analítica.',
					fit: 'Ya sabes qué comportamiento buscas y necesitas el diseño para que tu equipo lo construya.',
					includes: [
						'Documento de diseño por entregable',
						'Matriz de drivers y subarquetipos',
						'Plantillas de contenido',
						'Dos rondas de corrección por entregable'
					]
				},
				{
					code: 'P2',
					name: 'Experiencia o taller',
					desc: 'Una experiencia gamificada concreta — presencial, virtual o híbrida — en tres niveles de producción, desde el experimento económico hasta la experiencia completa con arte propio y componentes producidos.',
					fit: 'Tienes una fecha, una audiencia y una sala que llenar.',
					includes: [
						'Tres niveles: experimento, experiencia a la medida, experiencia completa',
						'Talleres de arquitectura de 3 a 4 horas',
						'Facilitación en vivo',
						'Materiales de trabajo'
					]
				},
				{
					code: 'P3',
					name: 'Proyecto end-to-end',
					desc: 'Del diagnóstico a la implementación: diseño, arte, producción de componentes, desarrollo y prueba piloto con grupo real antes de escalar.',
					fit: 'Quieres una sola contraparte respondiendo por el resultado, no coordinar tres proveedores.',
					includes: [
						'Todo lo de P1 más producción',
						'Arte, ilustración y componentes',
						'Implementación análoga o digital',
						'Prueba piloto con corrección'
					]
				},
				{
					code: 'P4',
					name: 'Acompañamiento por ciclos',
					desc: 'Un ritmo mensual de entregables en vez de un proyecto cerrado. El sistema se ajusta con datos reales de uso mientras está vivo.',
					fit: 'El sistema ya está en producción y necesita evolucionar, no relanzarse.',
					includes: [
						'Ciclos mensuales con entregables semanales',
						'Iteración sobre datos de uso',
						'Gobierno de diseño continuo',
						'Equipo de arte y desarrollo según ciclo'
					]
				},
				{
					code: 'P5',
					name: 'Propuesta técnica o continuidad',
					desc: 'Para licitaciones, comités de compras y renovaciones: el alcance formalizado con el detalle técnico que ese proceso exige.',
					fit: 'Tu organización compra por proceso formal, o ya trabajamos juntos y hay que renovar.',
					includes: [
						'Alcance y entregables formalizados',
						'Detalle técnico y supuestos',
						'Cronograma por fases',
						'Continuidad sobre lo ya entregado'
					]
				}
			]
		},

		process: {
			label: 'El proceso',
			title: 'Cómo transcurre un proyecto',
			lede: 'Igual en los cinco modelos. Cambia la profundidad de cada paso, no el orden.',
			steps: [
				{
					name: 'Diagnóstico',
					time: '45 minutos',
					desc: 'Identificamos el dominio, leemos por qué el sistema actual no sostiene y decidimos si tiene sentido seguir. Sin coste.'
				},
				{
					name: 'Discovery',
					time: '1–2 semanas',
					desc: 'Brief, audiencia, restricciones reales de producción y el comportamiento concreto que buscamos. Aquí es donde se descartan las malas ideas baratas, antes de que se vuelvan caras.'
				},
				{
					name: 'Arquitectura',
					time: '2–4 semanas',
					desc: 'Drivers, metas, bucles y feedback. Es la parte que no se ve y la que determina si el sistema aguanta cuando pase la novedad.'
				},
				{
					name: 'Documento de diseño',
					time: 'entrega',
					desc: 'Un GDD que tu equipo puede construir sin mí, con dos rondas de corrección incluidas por entregable.'
				},
				{
					name: 'Piloto e iteración',
					time: 'según alcance',
					desc: 'Prototipo con un grupo real, medición, corrección. Ningún diseño sobrevive intacto al primer contacto con usuarios, y ese es el punto.'
				}
			]
		},

		pricing: {
			label: 'Inversión',
			title: 'Qué mueve el precio',
			lede: 'No publico tarifa fija porque no la tengo: el mismo entregable no cuesta lo mismo para una fundación que para un banco, ni para 200 personas que para 13.500. Estos son los factores que lo determinan, para que llegues a la conversación con expectativas reales.',
			factors: [
				{
					name: 'Alcance',
					desc: 'Cuántos entregables y cuántos sistemas de juego se integran. Para un primer experimento recomiendo no pasar de dos o tres.'
				},
				{
					name: 'Tamaño de la población',
					desc: 'Un diseño para un equipo y uno para toda la organización no valen lo mismo aunque el entregable se llame igual.'
				},
				{
					name: 'Nivel de producción',
					desc: 'Desde mecánicas adaptadas con materiales simples hasta arte propio, ilustración y componentes producidos.'
				},
				{
					name: 'Madurez del equipo',
					desc: 'Un equipo que empieza necesita los talleres de arquitectura. Sube el total y sube bastante la probabilidad de que el proyecto funcione.'
				}
			],
			fineprint: [
				'Todas las cifras se presentan con el IVA explícito, nunca incluido en silencio.',
				'Dos rondas de corrección incluidas por entregable; las adicionales se cotizan aparte.',
				'La infraestructura recurrente (hosting, dominio, base de datos) se factura aparte o la asume el cliente.',
				'Si hay descuento, hay contraparte: decisión antes de una fecha, contratación de dos fases o un caso publicable.'
			]
		},

		faq: {
			label: 'Preguntas',
			title: 'Lo que suelen preguntarme',
			items: [
				{
					question: '¿Cuánto cuesta un proyecto de gamificación?',
					answer:
						'Depende del alcance, del tamaño de la población impactada, del nivel de producción y de la madurez del equipo. No publico tarifa fija porque el mismo entregable no cuesta lo mismo en contextos distintos. Después de la conversación de diagnóstico envío una cotización con el alcance detallado y el IVA explícito.'
				},
				{
					question: '¿Necesito tener ya un producto o un curso funcionando?',
					answer:
						'No. Si todavía no hay sistema, entramos por diseño (P1). Si ya lanzaste algo y los números no aguantan, entramos por diagnóstico y auditoría estructural. Los dos caminos empiezan por la misma conversación.'
				},
				{
					question: 'Ya tenemos puntos, medallas y una tabla de clasificación. ¿Hay que tirarlo todo?',
					answer:
						'Casi nunca. Los puntos no son el problema en sí mismos: el problema es que se apoyen sobre una estructura que no era interesante. Lo habitual es conservar la capa visible y rediseñar lo que hay debajo — metas, bucles y feedback — para que deje de depender del incentivo.'
				},
				{
					question: '¿Entregas sólo el diseño o también la implementación?',
					answer:
						'Ambos, según el modelo. En P1 entrego el documento de diseño para que lo construya tu equipo. En P3 me encargo también de arte, producción, desarrollo y prueba piloto.'
				},
				{
					question: '¿Trabajas fuera de Colombia y en remoto?',
					answer:
						'Sí. He trabajado con instituciones internacionales y buena parte del proceso — discovery, arquitectura, revisiones — funciona igual en remoto. Los talleres y las experiencias presenciales se coordinan según la fecha y el lugar.'
				},
				{
					question: '¿Cuánto tarda?',
					answer:
						'El diagnóstico son 45 minutos. Discovery suele tomar una o dos semanas y la arquitectura entre dos y cuatro, según el alcance. Los proyectos end-to-end con producción y piloto son más largos y se planifican por fases.'
				},
				{
					question: '¿En qué se diferencia BEM de Octalysis o del Hexad?',
					answer:
						'Octalysis y Hexad son excelentes para entender y clasificar motivaciones. BEM se ocupa del paso siguiente: convertir esa lectura en arquitectura concreta — metas, bucles, señales de feedback y progresión — sin recurrir a mecánicas coercitivas. Suelen combinarse bien.'
				}
			]
		},

		cta: {
			title: '¿Cuál de los cinco es el tuyo?',
			lede: 'Normalmente se sabe en los primeros veinte minutos de la conversación. Si tu caso no es para mí, te lo digo y te oriento igual.',
			button: 'Agenda un diagnóstico'
		}
	},

	en: {
		seo: {
			title: 'Gamification services for companies | Free to Play — BEM',
			description:
				'System design, experiences and workshops, end-to-end projects and ongoing cycles. Five ways to engage gamification design built on the BEM framework.',
			keywords:
				'gamification services, gamification consulting, corporate gamification workshops, engagement design, Free to Play, BEM framework'
		},
		hero: {
			eyebrow: 'Services',
			title: 'Behaviour system design, not a layer of points',
			lede: 'Four ways of working and five ways of engaging them. Everything starts with the same diagnosis conversation, which tells us which of the two lists applies to you.',
			cta: 'Book a diagnosis'
		},

		roles: {
			label: 'How I work',
			title: 'Four roles depending on what you need',
			lede: 'The difference is not project size, it is who holds the design standard when decisions have to be made.'
		},

		models: {
			label: 'How to engage',
			title: 'Five models',
			lede: 'Each answers a different point along the way. You do not have to start with the first: most projects enter at the second or third.',
			includesLabel: 'Includes',
			fitLabel: 'Fits if',
			items: [
				{
					code: 'P1',
					name: 'System design',
					desc: 'The full architecture, deliverable by deliverable: mechanics and learning cycles, feedback and attentional systems, progress macrocycles, interface mockup and analytics model.',
					fit: 'You know which behaviour you are after and need the design so your team can build it.',
					includes: [
						'Design document per deliverable',
						'Driver and sub-archetype matrix',
						'Content templates',
						'Two correction rounds per deliverable'
					]
				},
				{
					code: 'P2',
					name: 'Experience or workshop',
					desc: 'A specific gamified experience — on-site, remote or hybrid — at three production levels, from the lean experiment to the full experience with bespoke art and produced components.',
					fit: 'You have a date, an audience and a room to fill.',
					includes: [
						'Three levels: experiment, tailored experience, full experience',
						'Architecture workshops of 3 to 4 hours',
						'Live facilitation',
						'Working materials'
					]
				},
				{
					code: 'P3',
					name: 'End-to-end project',
					desc: 'From diagnosis to implementation: design, art, component production, development and a pilot with a real group before scaling.',
					fit: 'You want one counterpart answering for the outcome, not three vendors to coordinate.',
					includes: [
						'Everything in P1 plus production',
						'Art, illustration and components',
						'Analogue or digital implementation',
						'Pilot test with correction'
					]
				},
				{
					code: 'P4',
					name: 'Ongoing cycles',
					desc: 'A monthly delivery rhythm instead of a closed project. The system gets adjusted against real usage data while it is live.',
					fit: 'The system is already in production and needs to evolve, not relaunch.',
					includes: [
						'Monthly cycles with weekly deliverables',
						'Iteration on usage data',
						'Continuous design governance',
						'Art and development capacity per cycle'
					]
				},
				{
					code: 'P5',
					name: 'Technical or continuity proposal',
					desc: 'For tenders, procurement committees and renewals: scope formalised with the technical detail those processes require.',
					fit: 'Your organisation buys through a formal process, or we already worked together and it is time to renew.',
					includes: [
						'Formalised scope and deliverables',
						'Technical detail and assumptions',
						'Phased schedule',
						'Continuity over what was already delivered'
					]
				}
			]
		},

		process: {
			label: 'The process',
			title: 'How a project runs',
			lede: 'The same across all five models. What changes is the depth of each step, not the order.',
			steps: [
				{
					name: 'Diagnosis',
					time: '45 minutes',
					desc: 'We identify the domain, read why the current system does not hold, and decide whether it makes sense to continue. Free.'
				},
				{
					name: 'Discovery',
					time: '1–2 weeks',
					desc: 'Brief, audience, real production constraints and the specific behaviour we are after. This is where bad ideas get discarded cheaply, before they get expensive.'
				},
				{
					name: 'Architecture',
					time: '2–4 weeks',
					desc: 'Drivers, goals, loops and feedback. The part nobody sees, and the one that decides whether the system holds once novelty wears off.'
				},
				{
					name: 'Design document',
					time: 'delivery',
					desc: 'A GDD your team can build from without me, with two correction rounds included per deliverable.'
				},
				{
					name: 'Pilot and iteration',
					time: 'scope dependent',
					desc: 'Prototype with a real group, measure, correct. No design survives first contact with users intact, and that is the point.'
				}
			]
		},

		pricing: {
			label: 'Investment',
			title: 'What moves the price',
			lede: 'I do not publish a fixed rate because I do not have one: the same deliverable does not cost the same for a foundation as for a bank, nor for 200 people as for 13,500. These are the factors that determine it, so you arrive at the conversation with real expectations.',
			factors: [
				{
					name: 'Scope',
					desc: 'How many deliverables and how many game systems get integrated. For a first experiment I recommend no more than two or three.'
				},
				{
					name: 'Population size',
					desc: 'A design for one team and one for the whole organisation are not worth the same, even if the deliverable has the same name.'
				},
				{
					name: 'Production level',
					desc: 'From adapted mechanics with simple materials to bespoke art, illustration and produced components.'
				},
				{
					name: 'Team maturity',
					desc: 'A team starting out needs the architecture workshops. It raises the total and raises the odds the project works by considerably more.'
				}
			],
			fineprint: [
				'All figures are presented with VAT stated explicitly, never silently included.',
				'Two correction rounds included per deliverable; additional ones are quoted separately.',
				'Recurring infrastructure (hosting, domain, database) is billed separately or assumed by the client.',
				'If there is a discount, there is something in return: a decision before a date, engaging two phases, or a publishable case.'
			]
		},

		faq: {
			label: 'Questions',
			title: 'What people usually ask',
			items: [
				{
					question: 'How much does a gamification project cost?',
					answer:
						'It depends on scope, the size of the population involved, the production level and the team’s maturity. I do not publish a fixed rate because the same deliverable does not cost the same in different contexts. After the diagnosis conversation I send a quote with detailed scope and VAT stated explicitly.'
				},
				{
					question: 'Do I need a product or course already running?',
					answer:
						'No. If there is no system yet, we enter through design (P1). If you already shipped and the numbers do not hold, we enter through diagnosis and a structural audit. Both paths start with the same conversation.'
				},
				{
					question: 'We already have points, badges and a leaderboard. Do we throw it all away?',
					answer:
						'Almost never. Points are not the problem in themselves: the problem is that they sit on a structure that was never interesting. The usual move is to keep the visible layer and redesign what is underneath — goals, loops and feedback — so it stops depending on the incentive.'
				},
				{
					question: 'Do you deliver only the design, or the implementation too?',
					answer:
						'Both, depending on the model. In P1 I deliver the design document for your team to build. In P3 I also handle art, production, development and the pilot.'
				},
				{
					question: 'Do you work outside Colombia and remotely?',
					answer:
						'Yes. I have worked with international institutions, and much of the process — discovery, architecture, reviews — works the same remotely. On-site workshops and experiences are coordinated around the date and location.'
				},
				{
					question: 'How long does it take?',
					answer:
						'The diagnosis is 45 minutes. Discovery usually takes one or two weeks and architecture between two and four, depending on scope. End-to-end projects with production and a pilot run longer and are planned in phases.'
				},
				{
					question: 'How is BEM different from Octalysis or the Hexad?',
					answer:
						'Octalysis and Hexad are excellent for understanding and classifying motivation. BEM handles the next step: turning that reading into concrete architecture — goals, loops, feedback signals and progression — without resorting to coercive mechanics. They combine well.'
				}
			]
		},

		cta: {
			title: 'Which of the five is yours?',
			lede: 'You usually know within the first twenty minutes of the conversation. If your case is not for me, I will say so and point you somewhere useful.',
			button: 'Book a diagnosis'
		}
	}
} as const;
