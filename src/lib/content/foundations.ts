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
				'Es una disciplina de diseño que toma como núcleo la forma de pensar del diseño de juegos y la conecta con la psicología, la semiótica y el pensamiento sistémico, para usarla en contextos que no son juegos. De los juegos se trae la estructura: metas, decisiones, consecuencias y aprendizaje.',
			vs: '¿En qué se diferencia de las ciencias del comportamiento?',
			vsText: 'Las dos quieren influir en lo que la gente hace. Se distinguen en qué hacen con las opciones y con el error.',
			cols: ['Ciencias del comportamiento', 'Gamificación BEM'],
			rows: [
				['Las opciones', 'Se reducen para guiar hacia la conducta recomendada', 'Se amplían y se ordenan para que decidir tenga sentido'],
				['El error', 'Se evita con un entorno que lo hace difícil', 'Se permite en un lugar seguro, porque enseña'],
				['Lo que se busca', 'Que la conducta sea predecible pronto', 'Que la persona decida mejor con el tiempo']
			],
			vsNote: 'El cuadro compara énfasis de diseño. No dice que una disciplina sea mejor que la otra.'
		},
		theory: {
			q: '¿En qué teorías se apoyan los drivers?',
			answer:
				'Los siete drivers dialogan con teorías conocidas de la motivación y la conducta. La autodeterminación aporta autonomía, competencia y relación. El flujo aporta el equilibrio entre reto y habilidad. La aceptación tecnológica aporta utilidad y facilidad. BEM las traduce a un vocabulario común que sirve para diseñar.',
			pick: 'Toca un driver para ver de dónde viene.',
			all: 'Ver todo',
			note: 'La correspondencia es una lectura de BEM. Los autores citados no la proponen.',
			refs: 'Referencias'
		},
		limits: {
			q: '¿Qué no puede hacer un modelo de motivación?',
			answer:
				'No puede predecir si un sistema va a funcionar. Un modelo explica bien lo que ya pasó y ayuda a hacer mejores preguntas sobre lo que viene. Un diseño puede seguir al pie de la letra Octalysis, Hexad o BEM y fallar igual. Por eso cada mecánica se trata como una hipótesis que se prueba.',
			demo: 'El mismo reto puede atraer o espantar',
			demoText: 'La meta no cambia. Cambia cuánto se siente capaz la persona que la mira.',
			slider: 'Qué tan capaz se siente',
			states: ['Se aleja. Un reto difícil a la vista de todos se siente como una amenaza.', 'Duda. Mira a los demás antes de decidir.', 'Se acerca. El mismo reto ahora le da ganas de medirse.'],
			points: [
				{ term: 'Los drivers actúan juntos', text: 'Nadie siente un solo driver a la vez. Hablar de un «driver principal» le sirve a quien diseña, y no describe lo que vive la persona.' },
				{ term: 'Una mecánica puede tocar varios', text: 'Es buena señal. Si uno de ellos no le dice nada a alguien, otro puede sostener su interés.' },
				{ term: 'A veces chocan', text: 'Decidir con libertad y avanzar sin fricción pueden pedir diseños opuestos. BEM no trae una regla de desempate: lo resuelve quien diseña, con el contexto en la mano.' }
			]
		},
		levels: {
			q: '¿Cómo madura quien diseña gamificación?',
			answer:
				'Suele pasar por tres niveles. En el primero agrega puntos, medallas y tablas a lo que ya existe. En el segundo estudia cómo funcionan los juegos y diseña ciclos, decisiones y aprendizaje. En el tercero crea condiciones para que la conducta aparezca, prueba pronto y corrige con lo que observa.',
			label: ['Qué hace', 'En qué cree', 'Dónde se tropieza', 'Qué le toca aprender'],
			items: [
				{
					name: 'Agregar premios',
					cells: ['Pone puntos, medallas y tablas sobre actividades que ya existen.', 'Que esos elementos motivan por sí mismos y se pueden copiar de un proyecto a otro.', 'La gente repite lo que da puntos y se va cuando la medalla pierde interés.', 'Preguntar qué quiere lograr la persona antes de escoger una mecánica.']
				},
				{
					name: 'Diseñar con juegos',
					cells: ['Diseña ciclos, dificultad, decisiones e incertidumbre con ayuda de modelos como MDA, Hexad o BEM.', 'Que el fallo enseña y que el interés puede venir de la actividad misma.', 'Diseña lo que a él o a ella le gustaría jugar, o termina construyendo un videojuego completo.', 'Probar con otras personas y soltar las ideas que no sobreviven.']
				},
				{
					name: 'Crear condiciones',
					cells: ['Prepara el entorno para que la conducta aparezca y ajusta con lo que ve.', 'Que la motivación es distinta en cada persona y en cada contexto.', 'La duda permanente cansa, y es más difícil de vender que una plantilla.', 'Sostener la prueba y la corrección como parte normal del trabajo.']
				}
			]
		},
		guide: {
			title: '¿Cómo se lleva esto a un diseño?',
			text: 'La guía de diseño recorre once decisiones, de las metas a la medición. Cada tema trae un ejercicio y una lista para revisar tu sistema.',
			btn: 'Abrir la guía de diseño'
		}
	},
	en: {
		def: {
			q: 'What is gamification according to BEM?',
			answer:
				'It is a design discipline that takes the way game designers think as its core and connects it with psychology, semiotics and systems thinking, to use it in contexts that aren’t games. What it brings from games is the structure: goals, decisions, consequences and learning.',
			vs: 'How is it different from behavioural science?',
			vsText: 'Both want to influence what people do. They differ in what they do with options and with mistakes.',
			cols: ['Behavioural science', 'BEM gamification'],
			rows: [
				['Options', 'Reduced, to guide people to the recommended behaviour', 'Widened and organised, so that deciding means something'],
				['Mistakes', 'Avoided, with an environment that makes them unlikely', 'Allowed in a safe place, because they teach'],
				['What it is after', 'Behaviour that soon becomes predictable', 'People who decide better over time']
			],
			vsNote: 'The table compares design emphasis. It doesn’t say one discipline is better than the other.'
		},
		theory: {
			q: 'Which theories do the drivers rest on?',
			answer:
				'The seven drivers are in dialogue with well-known theories of motivation and behaviour. Self-determination contributes autonomy, competence and relatedness. Flow contributes the balance between challenge and skill. Technology acceptance contributes usefulness and ease. BEM translates them into a shared vocabulary for designing.',
			pick: 'Tap a driver to see where it comes from.',
			all: 'Show all',
			note: 'The correspondence is BEM’s own reading. The authors cited do not propose it.',
			refs: 'References'
		},
		limits: {
			q: 'What can’t a motivation model do?',
			answer:
				'It can’t predict whether a system will work. A model explains well what already happened and helps you ask better questions about what comes next. A design can follow Octalysis, Hexad or BEM to the letter and still fail. That is why every mechanic is treated as a hypothesis to be tested.',
			demo: 'The same challenge can attract or repel',
			demoText: 'The goal doesn’t change. What changes is how capable the person looking at it feels.',
			slider: 'How capable they feel',
			states: ['They move away. A hard challenge in front of everyone feels like a threat.', 'They hesitate. They look at the others before deciding.', 'They come closer. The same challenge now makes them want to measure themselves.'],
			points: [
				{ term: 'Drivers act together', text: 'Nobody feels one driver at a time. Talking about a “main driver” is useful to the designer; it doesn’t describe what the person lives.' },
				{ term: 'One mechanic can touch several', text: 'That is a good sign. If one of them says nothing to someone, another can sustain their interest.' },
				{ term: 'Sometimes they clash', text: 'Deciding freely and moving without friction can call for opposite designs. BEM brings no tie-break rule: the designer settles it, with the context in hand.' }
			]
		},
		levels: {
			q: 'How does a gamification designer mature?',
			answer:
				'They usually go through three levels. In the first they add points, badges and leaderboards to what already exists. In the second they study how games work and design loops, decisions and learning. In the third they create conditions for behaviour to appear, test early and correct with what they observe.',
			label: ['What they do', 'What they believe', 'Where they stumble', 'What comes next'],
			items: [
				{
					name: 'Adding prizes',
					cells: ['They put points, badges and leaderboards on top of activities that already exist.', 'That those elements motivate by themselves and can be copied from one project to another.', 'People repeat what gives points and leave when the badge loses its appeal.', 'Asking what the person wants to achieve before choosing a mechanic.']
				},
				{
					name: 'Designing with games',
					cells: ['They design loops, difficulty, decisions and uncertainty with the help of models such as MDA, Hexad or BEM.', 'That failure teaches and that interest can come from the activity itself.', 'They design what they would like to play, or end up building a complete video game.', 'Testing with other people and letting go of the ideas that don’t survive.']
				},
				{
					name: 'Creating conditions',
					cells: ['They prepare the environment for behaviour to appear and adjust with what they see.', 'That motivation is different for each person and in each context.', 'Permanent doubt is tiring, and harder to sell than a template.', 'Keeping testing and correction as a normal part of the work.']
				}
			]
		},
		guide: {
			title: 'How does this become a design?',
			text: 'The design guide goes through eleven decisions, from goals to measurement. Each topic brings an exercise and a list to review your system.',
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
