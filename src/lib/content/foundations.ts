/* =========================================================================
   Fundamentos: definición, madurez, bases académicas y límites
   =========================================================================
   Fuente: BEM Brain
     · definicion_disciplina_bem      (definición oficial, contraste con BeSci)
     · niveles_maestria_gamificacion  (tres niveles)
     · mapeo_conceptos_academicos     (teorías → drivers)
     · modelos_motivacionales_limites (explicar no es predecir)
     · convergencia_drivers_bem       (los drivers van en paralelo)
   Las referencias con DOI se comprobaron en Crossref el 2026-12-22.
   ========================================================================= */
import type { DriverSlug } from './drivers';
type T = { es: string; en: string };

export const foundations = {
	es: {
		def: {
			q: '¿Qué es la gamificación según BEM?',
			answer:
				'Para BEM, la gamificación es una disciplina de diseño. Toma la forma de pensar de quien diseña juegos, la junta con la psicología, la semiótica y el pensamiento sistémico, y la usa en lugares que no son un juego. De los juegos nos traemos la estructura: metas, decisiones, consecuencias y aprendizaje.',
			vs: '¿En qué se diferencia de las ciencias del comportamiento?',
			vsText: 'Las dos quieren influir en lo que la gente hace, y se pueden usar juntas. Donde más se separan es en lo que hacen con las opciones y con el error.',
			cols: ['Ciencias del comportamiento', 'Gamificación BEM'],
			rows: [
				['Las opciones', 'Se reducen para guiar hacia la conducta recomendada', 'Se amplían y se ordenan para que decidir tenga sentido'],
				['El error', 'Se evita con un entorno que lo hace difícil', 'Se permite en un lugar seguro, porque enseña'],
				['Lo que se busca', 'Que la conducta sea predecible pronto', 'Que la persona decida mejor con el tiempo']
			],
			vsNote: 'Comparamos en qué pone el acento cada una. Ninguna es mejor que la otra.'
		},
		theory: {
			q: '¿En qué teorías se apoyan los drivers?',
			answer:
				'Los siete drivers conversan con teorías que llevan décadas estudiando la motivación. De la autodeterminación vienen la autonomía, la competencia y la relación con otros; del flujo, el equilibrio entre reto y habilidad; y de la aceptación tecnológica, la utilidad y la facilidad de uso. Lo que hace BEM es ponerlas en un mismo vocabulario para poder diseñar con ellas.',
			pick: 'Toca un driver para ver de dónde viene.',
			all: 'Ver todo',
			note: 'Esta correspondencia es una lectura nuestra, y los autores citados no la proponen.',
			refs: 'Referencias'
		},
		limits: {
			q: '¿Qué no puede hacer un modelo de motivación?',
			answer:
				'No te puede asegurar que un sistema va a funcionar. Un modelo explica bastante bien lo que ya pasó y ayuda a hacerse mejores preguntas sobre lo que viene, pero puedes seguir Octalysis, Hexad o BEM al pie de la letra y que la gente se aburra igual. Por eso tratamos cada mecánica como una hipótesis que hay que probar.',
			demo: 'El mismo reto puede atraer o espantar',
			demoText: 'La meta es la misma todo el tiempo. Mueve el control y mira qué pasa cuando la persona se siente más o menos capaz.',
			slider: 'Qué tan capaz se siente',
			states: ['Se aleja, porque un reto difícil delante de todo el mundo se siente como una amenaza.', 'Duda, y mira qué hacen los demás antes de decidir.', 'Se acerca, y el mismo reto ahora le da ganas de medirse.'],
			points: [
				{ term: 'Los drivers actúan juntos', text: 'Nadie siente un driver a la vez. Hablar de un «driver principal» nos ayuda a ponernos de acuerdo cuando diseñamos, aunque la persona viva una mezcla de varios.' },
				{ term: 'Una mecánica puede tocar varios', text: 'Y es buena señal, porque si a alguien uno de ellos no le dice nada, otro puede mantener su interés.' },
				{ term: 'A veces chocan', text: 'Decidir con libertad y avanzar sin fricción pueden pedir diseños opuestos. BEM no tiene una regla para desempatar, así que le toca decidir a quien diseña, mirando el contexto.' }
			]
		},
		levels: {
			q: '¿Cómo madura quien diseña gamificación?',
			answer:
				'Casi todos pasamos por tres niveles. Primero les ponemos puntos, medallas y tablas a las cosas que ya existen. Después estudiamos cómo funcionan los juegos y empezamos a diseñar ciclos, decisiones y aprendizaje. Y con el tiempo entendemos que lo nuestro es crear las condiciones para que la conducta aparezca, probar pronto y corregir con lo que vemos.',
			label: ['Qué hace', 'En qué cree', 'Dónde se tropieza', 'Qué le toca aprender'],
			items: [
				{
					name: 'Agregar premios',
					cells: ['Pone puntos, medallas y tablas encima de lo que ya existe.', 'Que esas piezas motivan solas, y que lo que sirvió en un proyecto se puede copiar en otro.', 'La gente repite lo que da puntos y se va cuando la medalla deja de parecerle interesante.', 'A preguntar qué quiere lograr la persona antes de escoger una mecánica.']
				},
				{
					name: 'Diseñar con juegos',
					cells: ['Diseña ciclos, dificultad, decisiones e incertidumbre con modelos como MDA, Hexad o BEM.', 'Que fallar enseña, y que la actividad puede ser interesante por sí misma.', 'Diseña el juego que le gustaría jugar, o termina haciendo un videojuego completo que nadie pidió.', 'A probar con otras personas y soltar las ideas que no sobreviven, que a veces son las favoritas.']
				},
				{
					name: 'Crear condiciones',
					cells: ['Prepara el entorno para que la conducta aparezca y va ajustando con lo que ve.', 'Que la motivación cambia con cada persona y con cada contexto.', 'Vivir dudando cansa, y es mucho más fácil vender una plantilla.', 'A que probar y corregir sea una parte normal del trabajo.']
				}
			]
		},
		guide: {
			title: '¿Y cómo se usa todo esto?',
			text: 'En la guía de diseño recorremos once decisiones, desde las metas hasta la medición. Cada tema trae un ejercicio y una lista para revisar tu propio sistema.',
			btn: 'Abrir la guía de diseño'
		}
	},
	en: {
		def: {
			q: 'What is gamification according to BEM?',
			answer:
				'For BEM, gamification is a design discipline. It takes the way game designers think, joins it with psychology, semiotics and systems thinking, and uses it in places that aren’t a game. What we bring from games is the structure: goals, decisions, consequences and learning.',
			vs: 'How is it different from behavioural science?',
			vsText: 'Both want to influence what people do, and you can use them together. Where they part ways the most is in what they do with options and with mistakes.',
			cols: ['Behavioural science', 'BEM gamification'],
			rows: [
				['Options', 'Reduced, to guide people to the recommended behaviour', 'Widened and organised, so that deciding means something'],
				['Mistakes', 'Avoided, with an environment that makes them unlikely', 'Allowed in a safe place, because they teach'],
				['What it is after', 'Behaviour that soon becomes predictable', 'People who decide better over time']
			],
			vsNote: 'We are comparing where each one puts the emphasis. Neither is better than the other.'
		},
		theory: {
			q: 'Which theories do the drivers rest on?',
			answer:
				'The seven drivers are in conversation with theories that have been studying motivation for decades. Autonomy, competence and relatedness come from self-determination; the balance between challenge and skill comes from flow; usefulness and ease of use come from technology acceptance. What BEM does is put them into one vocabulary so that we can design with them.',
			pick: 'Tap a driver to see where it comes from.',
			all: 'Show all',
			note: 'This correspondence is our own reading, and the authors cited do not propose it.',
			refs: 'References'
		},
		limits: {
			q: 'What can’t a motivation model do?',
			answer:
				'It can’t assure you that a system is going to work. A model explains what already happened quite well and helps you ask better questions about what comes next, but you can follow Octalysis, Hexad or BEM to the letter and people may still get bored. That is why we treat every mechanic as a hypothesis that has to be tested.',
			demo: 'The same challenge can attract or repel',
			demoText: 'The goal is the same all the time. Move the slider and see what happens when the person feels more or less capable.',
			slider: 'How capable they feel',
			states: ['They move away, because a hard challenge in front of everyone feels like a threat.', 'They hesitate, and look at what the others do before deciding.', 'They come closer, and the same challenge now makes them want to measure themselves.'],
			points: [
				{ term: 'Drivers act together', text: 'Nobody feels one driver at a time. Talking about a “main driver” helps us agree when we design, even though the person lives a mix of several.' },
				{ term: 'One mechanic can touch several', text: 'And that is a good sign, because if one of them says nothing to someone, another can keep them interested.' },
				{ term: 'Sometimes they clash', text: 'Deciding freely and moving without friction can call for opposite designs. BEM has no tie-break rule, so the designer has to decide, looking at the context.' }
			]
		},
		levels: {
			q: 'How does a gamification designer mature?',
			answer:
				'Almost all of us go through three levels. First we put points, badges and leaderboards on things that already exist. Then we study how games work and start designing loops, decisions and learning. And over time we understand that our job is to create the conditions for behaviour to appear, test early and correct with what we see.',
			label: ['What they do', 'What they believe', 'Where they stumble', 'What comes next'],
			items: [
				{
					name: 'Adding prizes',
					cells: ['They put points, badges and leaderboards on top of what already exists.', 'That those pieces motivate on their own, and that what worked in one project can be copied into another.', 'People repeat whatever gives points and leave when the badge stops being interesting.', 'Asking what the person wants to achieve before choosing a mechanic.']
				},
				{
					name: 'Designing with games',
					cells: ['They design loops, difficulty, decisions and uncertainty with models such as MDA, Hexad or BEM.', 'That failing teaches, and that the activity can be interesting in itself.', 'They design the game they would like to play, or end up making a complete video game nobody asked for.', 'Testing with other people and letting go of the ideas that don’t survive, which are sometimes the favourites.']
				},
				{
					name: 'Creating conditions',
					cells: ['They prepare the environment for behaviour to appear and keep adjusting with what they see.', 'That motivation changes with each person and each context.', 'Living in doubt is tiring, and a template is much easier to sell.', 'Making testing and correcting a normal part of the job.']
				}
			]
		},
		guide: {
			title: 'And how do you use all this?',
			text: 'In the design guide we go through eleven decisions, from goals to measurement. Each topic brings an exercise and a list to review your own system.',
			btn: 'Open the design guide'
		}
	}
};

/** Teorías y conceptos con los drivers en que BEM los traduce. */
export const theories: { name: T; by: string; links: { concept: T; drivers: DriverSlug[] }[] }[] = [
	{
		name: { es: 'Autodeterminación', en: 'Self-determination' },
		by: 'Ryan & Deci',
		links: [
			{ concept: { es: 'Autonomía', en: 'Autonomy' }, drivers: ['empowerment', 'identity'] },
			{ concept: { es: 'Competencia', en: 'Competence' }, drivers: ['mastery'] },
			{ concept: { es: 'Relación con otros', en: 'Relatedness' }, drivers: ['relatedness'] }
		]
	},
	{
		name: { es: 'Flujo', en: 'Flow' },
		by: 'Csikszentmihalyi',
		links: [
			{ concept: { es: 'Equilibrio entre reto y habilidad', en: 'Balance between challenge and skill' }, drivers: ['mastery', 'empowerment'] },
			{ concept: { es: 'Hacer algo por el gusto de hacerlo', en: 'Doing something for its own sake' }, drivers: ['hedonism'] }
		]
	},
	{
		name: { es: 'Aceptación tecnológica', en: 'Technology acceptance' },
		by: 'Davis; Venkatesh et al.',
		links: [
			{ concept: { es: 'Utilidad percibida', en: 'Perceived usefulness' }, drivers: ['efficiency'] },
			{ concept: { es: 'Facilidad de uso', en: 'Ease of use' }, drivers: ['efficiency'] }
		]
	},
	{
		name: { es: 'Gamificación significativa', en: 'Meaningful gamification' },
		by: 'Nicholson',
		links: [
			{ concept: { es: 'Exposición: una historia que conecta', en: 'Exposition: a story that connects' }, drivers: ['identity'] },
			{ concept: { es: 'Juego libre', en: 'Free play' }, drivers: ['discovery'] },
			{ concept: { es: 'Elección', en: 'Choice' }, drivers: ['empowerment'] }
		]
	},
	{
		name: { es: 'Decisiones y sesgos', en: 'Decisions and biases' },
		by: 'Kahneman & Tversky',
		links: [
			{ concept: { es: 'Pensar rápido, con atajos', en: 'Thinking fast, with shortcuts' }, drivers: ['efficiency'] },
			{ concept: { es: 'Pensar despacio y calcular', en: 'Thinking slowly and calculating' }, drivers: ['empowerment'] },
			{ concept: { es: 'Aversión a la pérdida', en: 'Loss aversion' }, drivers: ['empowerment'] }
		]
	},
	{
		name: { es: 'Capital social', en: 'Social capital' },
		by: 'Putnam',
		links: [
			{ concept: { es: 'Lazos fuertes dentro de un grupo', en: 'Strong ties within a group' }, drivers: ['relatedness'] },
			{ concept: { es: 'Puentes con gente distinta', en: 'Bridges to different people' }, drivers: ['discovery'] }
		]
	}
];

export const theoryRefs: { label: string; url?: string }[] = [
	{ label: 'Ryan & Deci (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being', url: 'https://doi.org/10.1037/0003-066X.55.1.68' },
	{ label: 'Csikszentmihalyi (1990). Flow: The Psychology of Optimal Experience' },
	{ label: 'Davis (1989). Perceived Usefulness, Perceived Ease of Use, and User Acceptance of Information Technology', url: 'https://doi.org/10.2307/249008' },
	{ label: 'Venkatesh, Morris, Davis & Davis (2003). User Acceptance of Information Technology: Toward a Unified View', url: 'https://doi.org/10.2307/30036540' },
	{ label: 'Nicholson (2015). A RECIPE for Meaningful Gamification', url: 'https://doi.org/10.1007/978-3-319-10208-5_1' },
	{ label: 'Kahneman & Tversky (1979). Prospect Theory: An Analysis of Decision under Risk', url: 'https://doi.org/10.2307/1914185' },
	{ label: 'Kahneman (2011). Thinking, Fast and Slow' },
	{ label: 'Putnam (2000). Bowling Alone: The Collapse and Revival of American Community' }
];
