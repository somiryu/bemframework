/* =========================================================================
   Copy de la portada
   =========================================================================
   El journey: dolor reconocible → credibilidad → reencuadre → método →
   oferta → contextos → prueba → conversión.

   Regla de voz: habla Javier, en primera persona, a quien compra (producto,
   formación, RRHH, innovación). Frases con argumento, ejemplos de juegos por
   su nombre, sin rayas y sin contrastes del tipo «no es X, es Y». Sigue
   local-rules/guia_de_escritura.md. La teoría vive en /framework.
   ========================================================================= */

export const landing = {
	es: {
		seo: {
			title: 'Diseño de gamificación para empresas | BEM, Javier Velásquez',
			description:
				'Diseñamos gamificación que sigue teniendo sentido cuando se acaba la novedad. Producto, formación, cultura, lealtad y eventos, con el framework BEM.',
			keywords:
				'diseño de gamificación, consultoría de gamificación, talleres de gamificación, engagement, framework BEM, Javier Velásquez'
		},

		hero: {
			eyebrow: 'Diseño de gamificación con el framework BEM',
			title: '¿Qué pasa con tu gamificación cuando se acaba la novedad?',
			lede: 'Las primeras semanas casi cualquier sistema de puntos parece un éxito. A mí me interesa lo que viene después, así que diseño pensando en el día en que el premio ya no emociona a nadie, y en que tu equipo pueda seguir sin mí.',
			ctaPrimary: 'Agenda un diagnóstico',
			ctaSecondary: 'Cómo trabajo'
		},

		trust: {
			label: 'Trayectoria',
			credentials: [
				{ value: '12+', unit: 'años', desc: 'diseñando y probando sistemas gamificados' },
				{ value: '100+', unit: 'empresas', desc: 'con las que hemos trabajado' },
				{ value: '4', unit: 'premios', desc: 'internacionales (Gamicon, TechMagazine)' }
			],
			clientsLabel: 'Algunos de los equipos con los que he trabajado'
		},

		problem: {
			label: 'El problema',
			title: 'La receta de siempre: puntos, medallas y ranking',
			paragraphs: [
				'Un producto aburre, un curso se queda a medias o una campaña no levanta, y en la reunión siempre hay alguien que propone ponerle puntos, medallas y una tabla de posiciones. Es natural, porque es lo que más se ve de los juegos desde afuera.',
				'Lo complicado es que al comienzo funciona. La gente entra, compite y los números suben. Después todo el mundo descubre cómo conseguir los puntos con el menor esfuerzo posible, y para lograr lo mismo de la primera semana toca ofrecer un premio más grande. Quien haya hecho grinding en World of Warcraft sabe a qué se siente eso: sigues entrando, pero ya parece un segundo trabajo.',
				'Yo no tengo nada contra los puntos, que en muchos juegos cumplen muy bien su papel. Lo que me preocupa es qué hay debajo. Si la actividad ya era aburrida, el premio la disfraza un rato, y cuando se va sigue siendo igual de aburrida.'
			],
			pullquote: 'Si mañana quitas los puntos, ¿a qué volvería tu gente?'
		},

		method: {
			label: 'El método',
			title: 'Tres preguntas que hacemos antes de escoger una mecánica',
			lede: 'BEM viene de Behavior, Experience y Meaning. En cada proyecto las resolvemos en ese orden, y sólo después empezamos a hablar de mecánicas.',
			beats: [
				{
					letter: 'B',
					name: 'Comportamiento',
					question: '¿Por qué haría alguien esto si nadie lo obligara?',
					body: 'Definimos qué comportamiento buscamos y qué razones tendría la persona para hacerlo por su cuenta. Aquí se caen muchas ideas que sonaban muy bien en la reunión, porque respondían a lo que quiere la empresa y al usuario le daban igual.'
				},
				{
					letter: 'E',
					name: 'Experiencia',
					question: '¿Cómo se siente mientras lo está haciendo?',
					body: 'Los juegos enganchan en lo pequeño: haces algo, el juego te responde y tú ajustas. En ese ir y venir trabajamos el ritmo, la dificultad, qué tan fácil es adivinar lo que viene y qué tan caro sale equivocarse, porque ahí es donde alguien decide si vuelve mañana.'
				},
				{
					letter: 'M',
					name: 'Sentido',
					question: '¿Qué se lleva cuando termina?',
					body: 'Después de cien horas en un buen juego uno sabe hacer cosas que antes no sabía, o por lo menos tiene una historia para contar. Buscamos algo parecido, que la persona salga habiendo aprendido algo que le sirva por fuera del sistema, y que el progreso que ve en pantalla hable de eso.'
				}
			],
			linkText: 'Ver el framework completo'
		},

		services: {
			label: 'Cómo trabajamos',
			title: 'Cuatro maneras de trabajar juntos',
			lede: 'Depende de en qué punto vayas. Casi siempre empezamos con una conversación para entender el caso, y de ahí sale cuál tiene más sentido.',
			forWhomLabel: 'Te sirve si',
			deliverableLabel: 'Qué recibes',
			linkText: 'Ver los cinco modelos de contratación'
		},

		domains: {
			label: 'Contextos',
			title: 'Cada contexto se juega distinto',
			lede: 'Lo que funciona en un evento de tres horas puede arruinar un producto que la gente usa todos los días. Por eso tenemos una metodología para cada uno de estos siete contextos.',
			note: 'Muchos proyectos mezclan dos. En la primera conversación miramos cuál pesa más en el tuyo.'
		},

		cases: {
			label: 'Proyectos',
			title: 'Tres proyectos y lo que aprendimos en cada uno',
			lede: 'No mencionamos a los clientes porque así lo acordamos con ellos. Sí te contamos qué nos pidieron, qué diseñamos y hasta dónde llegó cada proyecto.',
			challengeLabel: 'Lo que nos pidieron',
			approachLabel: 'Lo que diseñamos',
			insightLabel: 'Lo que aprendimos',
			statusLabel: 'Hasta dónde llegó',
			linkText: 'Leer los casos completos'
		},

		conversion: {
			label: 'Siguiente paso',
			title: 'Cuéntame qué está pasando',
			lede: 'Hablamos 45 minutos, sin costo. La idea es que salgas entendiendo por qué lo que tienes hoy no está funcionando y por dónde empezaría yo, así al final no trabajemos juntos.',
			ctaPrimary: 'Escríbeme',
			ctaSecondary: 'Ver perfil en LinkedIn',
			reassurance: 'Te respondo yo mismo, en menos de 48 horas hábiles.'
		}
	},

	en: {
		seo: {
			title: 'Gamification design for companies | BEM, Javier Velásquez',
			description:
				'We design gamification that still makes sense once the novelty is gone. Product, training, culture, loyalty and events, with the BEM framework.',
			keywords:
				'gamification design, gamification consulting, gamification workshops, engagement, BEM framework, Javier Velasquez'
		},

		hero: {
			eyebrow: 'Gamification design with the BEM framework',
			title: 'What happens to your gamification when the novelty wears off?',
			lede: 'In the first few weeks almost any points system looks like a success. I care about what comes next, so I design with that day in mind when nobody gets excited about the prize any more, and so that your team can carry on without me.',
			ctaPrimary: 'Book a diagnosis',
			ctaSecondary: 'How I work'
		},

		trust: {
			label: 'Track record',
			credentials: [
				{ value: '12+', unit: 'years', desc: 'designing and testing gamified systems' },
				{ value: '100+', unit: 'companies', desc: 'we have worked with' },
				{ value: '4', unit: 'awards', desc: 'international (Gamicon, TechMagazine)' }
			],
			clientsLabel: 'Some of the teams I have worked with'
		},

		problem: {
			label: 'The problem',
			title: 'The usual recipe: points, badges and a leaderboard',
			paragraphs: [
				'A product is boring, a course gets abandoned or a campaign doesn’t take off, and there is always someone in the meeting who suggests adding points, badges and a leaderboard. It makes sense, because that is the part of games you can see from the outside.',
				'The tricky thing is that it works at first. People join, they compete and the numbers go up. Then everybody finds out how to get the points with as little effort as possible, and to get what you got in week one you have to offer a bigger prize. If you have ever done some grinding in World of Warcraft you know the feeling: you keep logging in, but it already looks a lot like a second job.',
				'I have nothing against points, and in many games they do their job really well. What worries me is what lies underneath. If the activity was already boring, the prize dresses it up for a while, and when the prize goes away it is just as boring as before.'
			],
			pullquote: 'If you removed the points tomorrow, what would your people come back for?'
		},

		method: {
			label: 'The method',
			title: 'Three questions we ask before choosing a mechanic',
			lede: 'BEM comes from Behavior, Experience and Meaning. In every project we work through them in that order, and only then do we start talking about mechanics.',
			beats: [
				{
					letter: 'B',
					name: 'Behaviour',
					question: 'Why would anyone do this if nobody made them?',
					body: 'We define which behaviour we are after and what reasons people would have to do it on their own. This is where many ideas that sounded great in the meeting fall apart, because they were about what the company wants and the user couldn’t care less.'
				},
				{
					letter: 'E',
					name: 'Experience',
					question: 'What does it feel like while they are doing it?',
					body: 'Games hook you in the small things: you do something, the game answers and you adjust. In that back and forth we work on the rhythm, the difficulty, how easy it is to guess what comes next and how expensive it is to get it wrong, because that is where someone decides whether to come back tomorrow.'
				},
				{
					letter: 'M',
					name: 'Meaning',
					question: 'What do they take with them when it ends?',
					body: 'After a hundred hours in a good game you can do things you couldn’t do before, or at the very least you have a story to tell. We look for something similar: that people leave having learned something they can use outside the system, and that the progress they see on screen is about that.'
				}
			],
			linkText: 'See the full framework'
		},

		services: {
			label: 'How we work',
			title: 'Four ways to work together',
			lede: 'It depends on where you are. We almost always start with a conversation to understand the case, and that tells us which one makes more sense.',
			forWhomLabel: 'It helps if',
			deliverableLabel: 'What you get',
			linkText: 'See the five engagement models'
		},

		domains: {
			label: 'Contexts',
			title: 'Every context plays differently',
			lede: 'What works at a three-hour event can ruin a product people use every day. That is why we have a methodology for each of these seven contexts.',
			note: 'Many projects mix two of them. In our first conversation we look at which one weighs more in yours.'
		},

		cases: {
			label: 'Projects',
			title: 'Three projects and what we learned from each',
			lede: 'We don’t name the clients because that is what we agreed with them. We do tell you what they asked for, what we designed and how far each project got.',
			challengeLabel: 'What they asked for',
			approachLabel: 'What we designed',
			insightLabel: 'What we learned',
			statusLabel: 'How far it got',
			linkText: 'Read the full cases'
		},

		conversion: {
			label: 'Next step',
			title: 'Tell me what is going on',
			lede: 'We talk for 45 minutes, free of charge. The idea is that you leave knowing why what you have today isn’t working and where I would start, even if we don’t end up working together.',
			ctaPrimary: 'Get in touch',
			ctaSecondary: 'See LinkedIn profile',
			reassurance: 'I answer myself, within 48 working hours.'
		}
	}
} as const;
