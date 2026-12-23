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
				'Diseñamos sistemas gamificados, experiencias y talleres, y acompañamos proyectos completos. Cinco formas de contratar diseño de gamificación con el framework BEM.',
			keywords:
				'servicios de gamificación, consultoría de gamificación, talleres de gamificación empresas, diseño de engagement, Free to Play, framework BEM'
		},
		hero: {
			eyebrow: 'Servicios',
			title: '¿Qué necesitas: un diseño, un taller o que te acompañemos en todo?',
			lede: 'No hace falta que lo sepas todavía. Empezamos con una conversación de 45 minutos en la que me cuentas qué está pasando, y de ahí sale qué tiene sentido hacer y cómo contratarlo.',
			cta: 'Agenda un diagnóstico'
		},

		roles: {
			label: 'Cómo trabajo',
			title: 'Lo que puedo hacer en tu proyecto',
			lede: 'A veces diseño yo, a veces reviso lo que ya hicieron, y a veces lo mejor que puedo hacer es enseñarle a tu equipo y quitarme de en medio.'
		},

		models: {
			label: 'Cómo se contrata',
			title: 'Cinco formas de contratarnos',
			lede: 'Van desde un taller de una tarde hasta un proyecto completo con arte y desarrollo. No hay que hacerlos en orden, y de hecho la mayoría de los proyectos empiezan por el segundo o el tercero.',
			includesLabel: 'Incluye',
			fitLabel: 'Te sirve si',
			items: [
				{
					code: 'P1',
					name: 'Diseño de sistema',
					desc: 'Te entregamos el juego diseñado de principio a fin: qué hace la gente, qué le responde el sistema, cómo progresa con las semanas, cómo se ve la interfaz y qué datos hay que mirar para saber si funciona.',
					fit: 'Sabes qué quieres lograr y tienes un equipo que puede construirlo.',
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
					desc: 'Un taller, un evento o un juego hecho para una ocasión, presencial, virtual o híbrido. Puede ser un experimento barato con papel y marcadores, o una experiencia completa con arte propio y componentes impresos.',
					fit: 'Tienes una fecha encima y un grupo de gente que no quieres dormir.',
					includes: [
						'Tres niveles: experimento, experiencia a la medida, experiencia completa',
						'Talleres de diseño de 3 a 4 horas',
						'Facilitación en vivo',
						'Materiales de trabajo'
					]
				},
				{
					code: 'P3',
					name: 'Proyecto end-to-end',
					desc: 'Nos encargamos de todo, desde la primera conversación hasta que la gente lo está usando. Incluye diseño, arte, producción, desarrollo y una prueba con un grupo real antes de abrirlo para todo el mundo.',
					fit: 'No quieres andar coordinando a tres proveedores distintos.',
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
					desc: 'Trabajamos mes a mes sobre algo que ya está funcionando. Miramos cómo lo usa la gente, decidimos qué cambiar y lo cambiamos, como hace cualquier videojuego en línea con sus temporadas.',
					fit: 'Lo que tienes ya está andando y quieres que siga mejorando.',
					includes: [
						'Ciclos mensuales con entregables semanales',
						'Iteración sobre datos de uso',
						'Revisión continua del diseño',
						'Equipo de arte y desarrollo según ciclo'
					]
				},
				{
					code: 'P5',
					name: 'Propuesta técnica o continuidad',
					desc: 'Si tu organización compra por licitación o el proyecto tiene que pasar por un comité, preparamos la propuesta con todo el detalle técnico que te van a pedir.',
					fit: 'Hay un proceso formal de compras de por medio, o ya trabajamos juntos y toca renovar.',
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
			title: 'Cómo es trabajar con nosotros',
			lede: 'Los cinco modelos siguen estos pasos, y lo que varía es cuánto tiempo le dedicamos a cada uno.',
			steps: [
				{
					name: 'Diagnóstico',
					time: '45 minutos',
					desc: 'Me cuentas qué está pasando y miramos juntos si vale la pena seguir. A veces la respuesta es que no necesitas gamificación, y es mejor saberlo ahí. No tiene costo.'
				},
				{
					name: 'Entender el caso',
					time: '1–2 semanas',
					desc: 'Estudiamos quién va a usar el sistema, revisamos el presupuesto y la tecnología que hay, y definimos qué queremos que pase. Es el mejor momento para botar ideas, porque todavía no han costado nada.'
				},
				{
					name: 'Diseño',
					time: '2–4 semanas',
					desc: 'Escogemos los drivers, definimos las metas y armamos los ciclos de acción y feedback. Casi nadie va a notar este trabajo, aunque de él depende que la gente siga ahí cuando se acabe la novedad.'
				},
				{
					name: 'Documento de diseño',
					time: 'entrega',
					desc: 'Todo queda escrito en un GDD (el documento con el que se construye un juego), para que tu equipo pueda trabajar sin tener que llamarme. Cada entregable incluye dos rondas de corrección.'
				},
				{
					name: 'Piloto y ajustes',
					time: 'según alcance',
					desc: 'Lo ponemos a prueba con un grupo real, medimos y corregimos. Siempre hay sorpresas (alguien hace algo que a nadie se le había ocurrido), y prefiero que aparezcan con veinte personas que con dos mil.'
				}
			]
		},

		pricing: {
			label: 'Inversión',
			title: '¿De qué depende el precio?',
			lede: 'No tengo una tarifa fija, porque diseñar para 200 personas y diseñar para 13.500 son trabajos muy distintos, así el documento se llame igual. Estas son las cuatro cosas que más pesan, para que llegues a la conversación con una idea.',
			factors: [
				{
					name: 'Alcance',
					desc: 'Cuántos entregables necesitas y cuántos sistemas de juego hay que conectar entre sí. Si es tu primer experimento, yo no pasaría de dos o tres.'
				},
				{
					name: 'Cuánta gente',
					desc: 'Un juego para un equipo de quince se puede arreglar sobre la marcha. Uno para toda la organización tiene que aguantar a gente muy distinta desde el primer día.'
				},
				{
					name: 'Producción',
					desc: 'Se puede hacer mucho con fichas y papel impreso. También se puede hacer con ilustración propia y componentes de fábrica, que se ven increíbles y cuestan más.'
				},
				{
					name: 'La experiencia de tu equipo',
					desc: 'Si es la primera vez que tu equipo trabaja con gamificación, recomiendo incluir los talleres de diseño. Suben el total, y también ayudan mucho a que el proyecto salga bien.'
				}
			],
			fineprint: [
				'En la cotización el IVA siempre va aparte y a la vista.',
				'Cada entregable incluye dos rondas de corrección. Si hacen falta más, se cotizan aparte.',
				'Los costos mensuales de tecnología (hosting, dominio, base de datos) se facturan aparte o los asumes tú directamente.',
				'Podemos hablar de un descuento si decides antes de una fecha, contratas dos fases o nos dejas publicar el caso.'
			]
		},

		faq: {
			label: 'Preguntas',
			title: 'Lo que suelen preguntarme',
			items: [
				{
					question: '¿Cuánto cuesta un proyecto de gamificación?',
					answer:
						'Depende de cuánto haya que diseñar, para cuánta gente, con qué nivel de producción y de qué tanta experiencia tenga tu equipo. Después de la conversación de diagnóstico te mando una cotización con el alcance detallado y el IVA a la vista, para que sepas exactamente qué estás pagando.'
				},
				{
					question: '¿Necesito tener ya un producto o un curso funcionando?',
					answer:
						'No, y de hecho es más fácil cuando todavía no hay nada construido, porque diseñamos desde el comienzo (P1). Si ya lanzaste algo y la gente se está yendo, primero revisamos qué está pasando y después decidimos qué cambiar.'
				},
				{
					question: 'Ya tenemos puntos, medallas y una tabla de clasificación. ¿Hay que tirarlo todo?',
					answer:
						'Casi nunca. Lo más común es dejar los puntos donde están y trabajar en lo que hay debajo: qué metas tiene la gente, qué puede hacer para alcanzarlas y qué le responde el sistema. Cuando eso se pone interesante, muchas veces los mismos puntos empiezan a servir para algo.'
				},
				{
					question: '¿Entregas sólo el diseño o también la implementación?',
					answer:
						'Las dos cosas, según lo que necesites. En P1 te entrego el documento de diseño y lo construye tu equipo. En P3 nos encargamos también del arte, la producción, el desarrollo y la prueba piloto.'
				},
				{
					question: '¿Trabajas fuera de Colombia y en remoto?',
					answer:
						'Sí. He trabajado con instituciones internacionales, y casi todo el proceso de diseño funciona igual de bien por videollamada. Para los talleres y eventos presenciales nos ponemos de acuerdo con la fecha y el lugar.'
				},
				{
					question: '¿Cuánto tarda?',
					answer:
						'La primera conversación dura 45 minutos. Entender bien el caso suele tomar una o dos semanas, y el diseño entre dos y cuatro más. Si además hay que producir, desarrollar y hacer un piloto, lo planeamos por fases.'
				},
				{
					question: '¿En qué se diferencia BEM de Octalysis o del Hexad?',
					answer:
						'Octalysis y Hexad son muy buenos para entender qué mueve a la gente, y se pueden usar junto con BEM sin problema. Donde BEM se detiene más es en lo que viene después: con esa información en la mano, qué metas pones, qué feedback das y cómo haces que la dificultad crezca sin presionar a nadie.'
				}
			]
		},

		cta: {
			title: '¿Todavía no sabes cuál te sirve?',
			lede: 'Normalmente lo sabemos a los veinte minutos de estar hablando. Y si creo que no soy la persona indicada, te lo digo y trato de orientarte.',
			button: 'Agenda un diagnóstico'
		}
	},

	en: {
		seo: {
			title: 'Gamification services for companies | Free to Play — BEM',
			description:
				'We design gamified systems, experiences and workshops, and stay with you through full projects. Five ways to hire gamification design with the BEM framework.',
			keywords:
				'gamification services, gamification consulting, corporate gamification workshops, engagement design, Free to Play, BEM framework'
		},
		hero: {
			eyebrow: 'Services',
			title: 'What do you need: a design, a workshop or someone to take care of it all?',
			lede: 'You don’t have to know yet. We start with a 45-minute conversation where you tell me what is going on, and that tells us what makes sense to do and how to set it up.',
			cta: 'Book a diagnosis'
		},

		roles: {
			label: 'How I work',
			title: 'What I can do in your project',
			lede: 'Sometimes I do the design, sometimes I review what you already made, and sometimes the best thing I can do is teach your team and get out of the way.'
		},

		models: {
			label: 'How to engage',
			title: 'Five ways to hire us',
			lede: 'They go from an afternoon workshop to a full project with art and development. You don’t have to take them in order, and in fact most projects start with the second or the third.',
			includesLabel: 'Includes',
			fitLabel: 'It helps if',
			items: [
				{
					code: 'P1',
					name: 'System design',
					desc: 'You get the game designed from start to finish: what people do, how the system answers them, how they progress over the weeks, what the interface looks like and which data you need to look at to know whether it works.',
					fit: 'You know what you want to achieve and you have a team that can build it.',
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
					desc: 'A workshop, an event or a game made for one occasion, on-site, remote or hybrid. It can be a cheap experiment with paper and markers, or a full experience with its own art and printed components.',
					fit: 'You have a date coming up and a group of people you would rather not put to sleep.',
					includes: [
						'Three levels: experiment, tailored experience, full experience',
						'Design workshops of 3 to 4 hours',
						'Live facilitation',
						'Working materials'
					]
				},
				{
					code: 'P3',
					name: 'End-to-end project',
					desc: 'We take care of everything, from the first conversation until people are using it. It includes design, art, production, development and a test with a real group before opening it to everyone.',
					fit: 'You would rather not spend your time coordinating three different vendors.',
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
					desc: 'We work month by month on something that is already running. We look at how people use it, decide what to change and change it, the way any online game does with its seasons.',
					fit: 'What you have is up and running and you want it to keep getting better.',
					includes: [
						'Monthly cycles with weekly deliverables',
						'Iteration on usage data',
						'Ongoing design review',
						'Art and development capacity per cycle'
					]
				},
				{
					code: 'P5',
					name: 'Technical or continuity proposal',
					desc: 'If your organisation buys through tenders or the project has to go past a committee, we prepare the proposal with all the technical detail they are going to ask you for.',
					fit: 'There is a formal procurement process involved, or we already work together and it is time to renew.',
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
			title: 'What it is like to work with us',
			lede: 'All five models follow these steps, and what varies is how much time we spend on each one.',
			steps: [
				{
					name: 'Diagnosis',
					time: '45 minutes',
					desc: 'You tell me what is going on and we work out together whether it is worth carrying on. Sometimes the answer is that you don’t need gamification, and it is better to find out there. It is free.'
				},
				{
					name: 'Understanding the case',
					time: '1–2 weeks',
					desc: 'We study who is going to use the system, go over the budget and the technology you have, and define what we want to happen. It is the best moment to throw ideas away, because they haven’t cost anything yet.'
				},
				{
					name: 'Design',
					time: '2–4 weeks',
					desc: 'We choose the drivers, define the goals and put together the loops of action and feedback. Hardly anyone will notice this work, although it decides whether people are still there once the novelty is gone.'
				},
				{
					name: 'Design document',
					time: 'delivery',
					desc: 'Everything is written down in a GDD (the document you build a game from), so your team can work without having to call me. Each deliverable includes two rounds of corrections.'
				},
				{
					name: 'Pilot and adjustments',
					time: 'scope dependent',
					desc: 'We test it with a real group, measure and correct. There are always surprises (somebody does something nobody had thought of), and I would rather have them with twenty people than with two thousand.'
				}
			]
		},

		pricing: {
			label: 'Investment',
			title: 'What does the price depend on?',
			lede: 'I don’t have a fixed rate, because designing for 200 people and designing for 13,500 are very different jobs, even if the document has the same name. These are the four things that weigh the most, so that you come to the conversation with an idea.',
			factors: [
				{
					name: 'Scope',
					desc: 'How many deliverables you need and how many game systems have to be connected. If it is your first experiment, I wouldn’t go beyond two or three.'
				},
				{
					name: 'How many people',
					desc: 'A game for a team of fifteen can be fixed as you go. One for the whole organisation has to cope with very different people from day one.'
				},
				{
					name: 'Production',
					desc: 'You can do a lot with counters and printed paper. You can also do it with original illustration and factory-made components, which look amazing and cost more.'
				},
				{
					name: 'Your team’s experience',
					desc: 'If it is your team’s first time working with gamification, I recommend including the design workshops. They raise the total, and they also help a lot for the project to turn out well.'
				}
			],
			fineprint: [
				'In the quote, VAT is always shown separately.',
				'Each deliverable includes two rounds of corrections. If more are needed, they are quoted separately.',
				'Monthly technology costs (hosting, domain, database) are billed separately or paid by you directly.',
				'We can talk about a discount if you decide before a certain date, book two phases or let us publish the case.'
			]
		},

		faq: {
			label: 'Questions',
			title: 'What people usually ask',
			items: [
				{
					question: 'How much does a gamification project cost?',
					answer:
						'It depends on how much there is to design, for how many people, at what production level and on how much experience your team has. After the diagnosis conversation I send you a quote with the scope in detail and VAT shown separately, so you know exactly what you are paying for.'
				},
				{
					question: 'Do I need a product or course already running?',
					answer:
						'No, and in fact it is easier when nothing has been built yet, because we design from the start (P1). If you already launched something and people are leaving, we first look at what is happening and then decide what to change.'
				},
				{
					question: 'We already have points, badges and a leaderboard. Do we throw it all away?',
					answer:
						'Almost never. What usually happens is that the points stay where they are and we work on what lies underneath: which goals people have, what they can do to reach them and how the system answers. Once that gets interesting, the same points often start to be good for something.'
				},
				{
					question: 'Do you deliver only the design, or the implementation too?',
					answer:
						'Either, depending on what you need. In P1 I hand over the design document and your team builds it. In P3 we also take care of the art, the production, the development and the pilot.'
				},
				{
					question: 'Do you work outside Colombia and remotely?',
					answer:
						'Yes. I have worked with international institutions, and almost all of the design process works just as well over a video call. For on-site workshops and events we agree on the date and the place.'
				},
				{
					question: 'How long does it take?',
					answer:
						'The first conversation takes 45 minutes. Understanding the case properly usually takes one or two weeks, and the design another two to four. If there is also production, development and a pilot, we plan it in phases.'
				},
				{
					question: 'How is BEM different from Octalysis or the Hexad?',
					answer:
						'Octalysis and Hexad are very good for understanding what moves people, and you can use them together with BEM without any trouble. Where BEM spends more time is on what comes next: once you have that information, which goals you set, what feedback you give and how you let the difficulty grow without pushing anyone.'
				}
			]
		},

		cta: {
			title: 'Still not sure which one you need?',
			lede: 'We usually know twenty minutes into the conversation. And if I think I am not the right person, I tell you and try to point you somewhere useful.',
			button: 'Book a diagnosis'
		}
	}
} as const;
