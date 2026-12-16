/* =========================================================================
   Juegos de aprendizaje BEM — hub público
   =========================================================================
   Dos familias de experiencias, ambas jugables en este mismo sitio:

   1. Juegos de votación en vivo (/[lang]/taller): una sala, un proyector y
      un celular por persona. Contenido de juego en src/lib/content/talleres/*.
   2. Academia OMIE (/[lang]/learn): curso gamificado de siete misiones con
      acceso por código de clase. Mundos en db/seed.sql (course_worlds).

   Reglas de esta vitrina:
   · Sin marcas de terceros ni nombres de cliente: se describe la audiencia.
   · Sin cifras de resultado: se cuenta qué hace la gente y qué entrena.
   · Vocabulario BEM: «feedback» o «premios» para lo que da el sistema.
   · AEO: cada ficha abre con una respuesta autocontenida (`answer`) y
     trae preguntas frecuentes propias.
   ========================================================================= */

import type { Lang } from './site';

export interface LiveGame {
	slug: string;
	/** Id del juego en src/lib/content/talleres/* (columna `workshop` de la sala). */
	workshopId: string;
	title: string;
	tagline: string;
	audience: string;
	format: string;
	duration: string;
	players?: string;
	language: string;
	answer: string;
	premise: string;
	loop: string[];
	trains: string;
	concepts: string[];
	takeaway: string;
	design: string[];
	faq: { q: string; a: string }[];
	image?: { src: string; alt: string; fit: 'cover' | 'contain' };
}

export interface AcademyWorld {
	n: number;
	title: string;
	objective: string;
	mentor: string;
}

const liveGamesEs: LiveGame[] = [
	{
		slug: 'quien-tiene-la-cabeza',
		workshopId: 'quien-tiene-la-cabeza',
		title: '¿Quién tiene la cabeza?',
		tagline: 'Creatividad e IA en la docencia, votada en vivo.',
		audience: 'Docentes universitarios',
		format: 'Webinar en vivo',
		duration: '40 min',
		language: 'Español',
		answer:
			'«¿Quién tiene la cabeza?» es un juego de votación en vivo de 40 minutos para docentes. La sala lee seis casos reales de profesores que usan IA y vota, en secreto, quién pensó de verdad en cada uno: la persona, la máquina o ambas. Luego el proyector revela cómo se repartió el grupo y se discute la lectura del diseñador.',
		premise:
			'Seis casos reales de docentes que usan IA. La sala vota quién pensó de verdad en cada uno: la persona, la máquina o los dos.',
		loop: [
			'Se lee el caso en el celular',
			'Cada quien vota en secreto',
			'El proyector revela cómo se repartió la sala',
			'Lectura del diseñador y pregunta abierta'
		],
		trains: 'Distinguir cuándo la IA amplía el criterio de quien enseña y cuándo lo reemplaza.',
		concepts: ['Agencia', 'Feedback social', 'Lectura de la sala'],
		takeaway: 'Un criterio propio para decidir qué parte del trabajo creativo conviene delegar y cuál no.',
		design: [
			'La metáfora del centauro: humano y máquina que deciden juntos, frente al «centauro invertido», donde la máquina decide y la persona ejecuta.',
			'Ningún caso tiene respuesta correcta: la lectura del diseñador es una nota de facilitación, no un veredicto.',
			'La revelación muestra la distribución de la sala; la conversación nace del desacuerdo.'
		],
		faq: [
			{
				q: '¿Hace falta saber de IA para jugar?',
				a: 'No. Los casos están contados como historias de aula; la discusión es sobre criterio docente, no sobre herramientas.'
			},
			{
				q: '¿Se puede adaptar a otra área?',
				a: 'Sí. La estructura —caso, voto secreto, revelación, lectura— funciona con cualquier dilema donde el grupo no esté de acuerdo.'
			}
		],
		image: {
			src: '/taller/portada.webp',
			alt: 'Ilustración de un centauro y un caballo frente a un tablero de ajedrez',
			fit: 'cover'
		}
	},
	{
		slug: 'sala-de-crisis',
		workshopId: 'sala-de-crisis',
		title: 'Sala de Crisis',
		tagline: 'Fundamentos de BEM resolviendo sistemas que se averiaron.',
		audience: 'Estudiantes de gamificación',
		format: 'Clase presencial',
		duration: '2 h',
		players: '20 a 45 personas, en cuatro gremios',
		language: 'Español',
		answer:
			'«Sala de Crisis» es un juego en vivo de dos horas para una clase presencial sobre fundamentos de BEM. La sala se divide en cuatro gremios que resuelven expedientes de sistemas gamificados que funcionaron y luego se averiaron. Cada persona entra desde su celular con un QR, y cada caso cierra con feedback social, no sólo con un porcentaje de acierto.',
		premise:
			'La sala se divide en gremios que resuelven expedientes de sistemas gamificados que funcionaron y luego se averiaron.',
		loop: [
			'Cada gremio abre el expediente de la ronda',
			'Lee la conducta y nombra el driver que la mueve',
			'El proyector muestra cómo votó cada gremio',
			'Los mentores explican qué se rompió y por qué'
		],
		trains: 'Leer una conducta y nombrar el driver o subarquetipo que la mueve.',
		concepts: ['Siete drivers', 'Metas', 'Feedback', 'Fail Smart'],
		takeaway: 'Una frase concreta de cambio por persona y su propio recorrido, voto a voto.',
		design: [
			'Se recomienda que no cuente para la nota: si cuenta, la competencia deja de ser amistosa.',
			'Mentores con nombre propio que acompañan cada expediente y explican el principio en juego.',
			'Construido sobre las metodologías de Clases y Webinars Gamificados del BEM Brain.'
		],
		faq: [
			{
				q: '¿Cuántas personas pueden jugar?',
				a: 'Está diseñado para 20 a 45 personas, repartidas en cuatro gremios de 5 a 11.'
			},
			{
				q: '¿Qué se necesita en el aula?',
				a: 'Un proyector, conexión a internet y un celular por estudiante. No hay que instalar nada.'
			}
		],
		image: {
			src: '/taller/sala/mentor-sara.webp',
			alt: 'Retrato ilustrado de Sara, mentora de la Sala de Crisis',
			fit: 'contain'
		}
	},
	{
		slug: 'puerto-eco',
		workshopId: 'puerto-eco',
		title: 'La Mesa de Puerto Eco',
		tagline: 'Gamificación contra la desinformación, para periodistas.',
		audience: 'Periodistas',
		format: 'Taller presencial',
		duration: '60 min',
		language: 'Español',
		answer:
			'«La Mesa de Puerto Eco» es un taller en vivo de 60 minutos para periodistas sobre gamificación contra la desinformación. Una redacción ficticia enfrenta una ola de noticias falsas; antes de decidir qué hacer, cada persona apuesta cómo se repartirá la sala. La revelación compara la apuesta con la sala real o con un dato de estudio.',
		premise:
			'Una redacción ficticia enfrenta una ola de desinformación. Antes de decidir, cada persona apuesta cómo va a responder la sala.',
		loop: [
			'Apuesta: cómo se repartirá la sala',
			'Decisión: qué haría tu redacción',
			'Revelación: la sala real frente a tu apuesta',
			'Contraste con lo que dicen los estudios'
		],
		trains: 'Reconocer los propios sesgos y los del grupo al decidir qué publicar y cómo.',
		concepts: ['Sesgos cognitivos', 'Incertidumbre', 'Feedback'],
		takeaway: 'La distancia entre lo que creía que pensaba la sala y lo que de verdad pensó.',
		design: [
			'Sin tabla de líderes, podio ni monedas: el feedback es la distancia entre la apuesta y la realidad.',
			'Hereda la mecánica de apuesta del taller sincrónico del Mundo 6 de la Academia OMIE.',
			'Pantallas de contexto antes de cada ficha para situar a la sala en Puerto Eco.'
		],
		faq: [
			{
				q: '¿Por qué apostar antes de decidir?',
				a: 'Porque obliga a hacer explícita una expectativa sobre los demás. La revelación da feedback sobre esa expectativa, que es donde viven los sesgos.'
			},
			{
				q: '¿Hay ganadores?',
				a: 'No. Deliberadamente no hay ranking: el objetivo es la conversación sobre cómo se forma el criterio editorial.'
			}
		]
	},
	{
		slug: 'behavior-is-a-symptom',
		workshopId: 'epc-plaza',
		title: 'Behavior Is a Symptom',
		tagline: 'La conducta como síntoma del sistema, para diseñadores.',
		audience: 'Diseñadores con experiencia',
		format: 'Charla en vivo, en línea',
		duration: '10–12 min por expediente',
		language: 'Inglés',
		answer:
			'«Behavior Is a Symptom» es un juego de votación en vivo, en inglés, para diseñadores con experiencia. Cada expediente plantea una situación con cuatro caminos posibles, ninguno correcto. Se gana leyendo a la sala: cada persona apuesta cómo se repartirá el grupo y elige un camino, y puede gastar BEM Coins para desbloquear contradicciones antes de la revelación.',
		premise:
			'Expedientes de diseño con cuatro caminos posibles. Ninguno es el correcto: se gana leyendo a la sala, no acertando.',
		loop: [
			'Lee la situación del expediente',
			'Apuesta cómo se repartirá la sala y elige un camino',
			'Gasta BEM Coins para desbloquear contradicciones',
			'Qué emergió y la lente del diseñador de juegos'
		],
		trains: 'Diagnosticar el sistema antes de añadir mecánicas: la conducta es un síntoma.',
		concepts: ['GFR', 'Conducta e intención', 'Ley de Goodhart'],
		takeaway: 'La costumbre de preguntar qué sistema produce una conducta antes de intentar corregirla.',
		design: [
			'Dos contadores separados: puntos de ranking, que sólo se ganan leyendo a la sala, y BEM Coins, que se ganan participando y se gastan en contradicciones.',
			'Ningún camino se marca como mejor: los cuatro usan los cuatro colores BEM, siempre en el mismo orden.',
			'Cada expediente cierra con lo que emergió y con la lente del diseñador de juegos.'
		],
		faq: [
			{
				q: '¿Por qué se puntúa leer a la sala y no acertar?',
				a: 'Porque no hay respuesta correcta. Premiar la lectura del grupo entrena la habilidad que el juego quiere enseñar: anticipar cómo responde un sistema humano.'
			},
			{
				q: '¿Para qué sirven las BEM Coins?',
				a: 'Para desbloquear contradicciones: información que complica la decisión. Separarlas del ranking evita que participar se confunda con ganar.'
			}
		],
		image: { src: '/taller/plaza/medal-0.png', alt: 'Medalla violeta del juego', fit: 'contain' }
	}
];

const liveGamesEn: LiveGame[] = [
	{
		...liveGamesEs[0],
		title: 'Who Has the Head?',
		tagline: 'Creativity and AI in teaching, voted live.',
		audience: 'University teachers',
		format: 'Live webinar',
		language: 'Spanish',
		answer:
			'“Who Has the Head?” is a 40-minute live voting game for teachers. The room reads six real cases of educators using AI and votes, in secret, on who really did the thinking in each one: the person, the machine or both. The projector then reveals how the group split, and the designer’s reading opens the discussion.',
		premise:
			'Six real cases of teachers using AI. The room votes on who really did the thinking: the person, the machine or both.',
		loop: [
			'Read the case on your phone',
			'Everyone votes in secret',
			'The projector reveals how the room split',
			'The designer’s reading and an open question'
		],
		trains: 'Telling when AI extends a teacher’s judgement and when it replaces it.',
		concepts: ['Agency', 'Social feedback', 'Reading the room'],
		takeaway: 'A judgement of your own about which creative work to delegate and which not to.',
		design: [
			'The centaur metaphor: human and machine deciding together, versus the “reverse centaur”, where the machine decides and the person executes.',
			'No case has a right answer: the designer’s reading is a facilitation note, not a verdict.',
			'The reveal shows the room’s distribution; the conversation grows out of disagreement.'
		],
		faq: [
			{
				q: 'Do players need to know about AI?',
				a: 'No. Cases are told as classroom stories; the discussion is about teaching judgement, not tools.'
			},
			{
				q: 'Can it be adapted to another field?',
				a: 'Yes. The structure — case, secret vote, reveal, reading — works with any dilemma the group disagrees on.'
			}
		],
		image: { ...liveGamesEs[0].image!, alt: 'Illustration of a centaur and a horse in front of a chessboard' }
	},
	{
		...liveGamesEs[1],
		title: 'Crisis Room',
		tagline: 'BEM fundamentals by fixing systems that broke down.',
		audience: 'Gamification students',
		format: 'In-person class',
		players: '20 to 45 people, in four guilds',
		language: 'Spanish',
		answer:
			'“Crisis Room” is a two-hour live game for an in-person class on BEM fundamentals. The room splits into four guilds that work through case files of gamified systems that worked and then broke down. Everyone joins from their phone with a QR code, and each case closes with social feedback, not just a score.',
		premise:
			'The room splits into guilds that work through case files of gamified systems that worked and then broke down.',
		loop: [
			'Each guild opens the round’s case file',
			'It reads the behaviour and names the driver behind it',
			'The projector shows how each guild voted',
			'Mentors explain what broke and why'
		],
		trains: 'Reading a behaviour and naming the driver or sub-archetype behind it.',
		concepts: ['Seven drivers', 'Goals', 'Feedback', 'Fail Smart'],
		takeaway: 'One concrete sentence of change per person, plus their own vote-by-vote path.',
		design: [
			'Recommended not to count towards grades: if it does, the competition stops being friendly.',
			'Named mentors accompany each case file and explain the principle at stake.',
			'Built on the Gamified Classes and Gamified Webinars methodologies of the BEM Brain.'
		],
		faq: [
			{ q: 'How many people can play?', a: 'It is designed for 20 to 45 people, split into four guilds of 5 to 11.' },
			{
				q: 'What does the classroom need?',
				a: 'A projector, an internet connection and one phone per student. Nothing to install.'
			}
		],
		image: { ...liveGamesEs[1].image!, alt: 'Illustrated portrait of Sara, a Crisis Room mentor' }
	},
	{
		...liveGamesEs[2],
		title: 'The Puerto Eco Desk',
		tagline: 'Gamification against disinformation, for journalists.',
		audience: 'Journalists',
		format: 'In-person workshop',
		language: 'Spanish',
		answer:
			'“The Puerto Eco Desk” is a 60-minute live workshop for journalists on gamification against disinformation. A fictional newsroom faces a wave of fake news; before deciding what to do, everyone bets on how the room will split. The reveal compares each bet with the real room or with a research figure.',
		premise:
			'A fictional newsroom faces a wave of disinformation. Before deciding, everyone bets on how the room will respond.',
		loop: [
			'Bet: how the room will split',
			'Decide: what your newsroom would do',
			'Reveal: the real room against your bet',
			'Contrast with what the research says'
		],
		trains: 'Recognising your own and the group’s biases when deciding what to publish and how.',
		concepts: ['Cognitive biases', 'Uncertainty', 'Feedback'],
		takeaway: 'The gap between what you thought the room believed and what it actually believed.',
		design: [
			'No leaderboard, podium or coins: the feedback is the distance between the bet and reality.',
			'It inherits the betting mechanic of the synchronous workshop in World 6 of the OMIE Academy.',
			'Context screens before each case file set the room in Puerto Eco.'
		],
		faq: [
			{
				q: 'Why bet before deciding?',
				a: 'Because it forces an explicit expectation about others. The reveal gives feedback on that expectation, which is where biases live.'
			},
			{
				q: 'Are there winners?',
				a: 'No. There is deliberately no ranking: the goal is the conversation about how editorial judgement forms.'
			}
		]
	},
	{
		...liveGamesEs[3],
		tagline: 'Behaviour as a symptom of the system, for designers.',
		audience: 'Experienced designers',
		format: 'Live online talk',
		duration: '10–12 min per case file',
		language: 'English',
		answer:
			'“Behavior Is a Symptom” is a live voting game, in English, for experienced designers. Each case file presents a situation with four possible paths, none of them correct. You score by reading the room: everyone bets on how the group will split and picks a path, and can spend BEM Coins to unlock contradictions before the reveal.',
		premise:
			'Design case files with four possible paths. None is correct: you score by reading the room, not by guessing right.',
		loop: [
			'Read the situation in the case file',
			'Bet how the room will split and pick a path',
			'Spend BEM Coins to unlock contradictions',
			'What emerged, and the game designer’s lens'
		],
		trains: 'Diagnosing the system before adding mechanics: behaviour is a symptom.',
		concepts: ['GFR', 'Behaviour and intention', 'Goodhart’s law'],
		takeaway: 'The habit of asking which system produces a behaviour before trying to fix it.',
		design: [
			'Two separate counters: ranking points, earned only by reading the room, and BEM Coins, earned by taking part and spent on contradictions.',
			'No path is marked as better: the four use the four BEM colours, always in the same order.',
			'Each case file closes with what emerged and with the game designer’s lens.'
		],
		faq: [
			{
				q: 'Why score reading the room instead of being right?',
				a: 'Because there is no right answer. Scoring the read of the group trains the skill the game teaches: anticipating how a human system responds.'
			},
			{
				q: 'What are BEM Coins for?',
				a: 'To unlock contradictions: information that complicates the decision. Keeping them apart from the ranking stops taking part from being confused with winning.'
			}
		],
		image: { ...liveGamesEs[3].image!, alt: 'Violet medal from the game' }
	}
];

export const liveGames: Record<Lang, LiveGame[]> = { es: liveGamesEs, en: liveGamesEn };

export function findLiveGame(lang: Lang, slug: string): LiveGame | undefined {
	return liveGames[lang].find((g) => g.slug === slug);
}

/* -------------------------------------------------------------------------
   Academia OMIE — siete misiones (fuente: db/seed.sql · course_worlds)
   ------------------------------------------------------------------------- */

export const academy: Record<
	Lang,
	{
		title: string;
		answer: string;
		modules: { name: string; text: string }[];
		worlds: AcademyWorld[];
		faq: { q: string; a: string }[];
	}
> = {
	es: {
		title: 'Academia OMIE',
		answer:
			'La Academia OMIE es un curso gamificado de siete misiones para aprender a diseñar con el framework BEM. Cada grupo entra con un código de clase, crea su personaje y avanza por mundos con mentores propios. Cada misión combina entrenamiento, un taller sincrónico en vivo, un ejercicio de diseño y una wiki que la clase construye.',
		modules: [
			{ name: 'Entrenamiento', text: 'Trivias y casos cortos para fijar los conceptos de la misión.' },
			{ name: 'Taller en vivo', text: 'Una sesión sincrónica donde la clase vota, apuesta y discute en tiempo real.' },
			{ name: 'Diseño', text: 'Un lienzo para aplicar la misión a un proyecto propio.' },
			{ name: 'Wiki', text: 'El conocimiento que la clase construye y comparte.' }
		],
		worlds: [
			{
				n: 1,
				title: 'Iniciación en la OMIE y los 7 Drivers BEM',
				objective:
					'Configurar la hoja de personaje, comprender la naturaleza intrínseca de la motivación humana y diseñar las primeras actividades de aprendizaje.',
				mentor: 'Sara Arbeláez'
			},
			{
				n: 2,
				title: 'El modelo GFR y la Teoría de la Autodeterminación',
				objective:
					'Distinguir meta, feedback y respuesta neurológica (modelo GFR) y los niveles de regulación de la motivación: regulatorio, integrado e intrínseco.',
				mentor: 'Kira'
			},
			{
				n: 3,
				title: 'Ciclos interactivos de aprendizaje',
				objective:
					'Entender la estructura temporal de los ciclos de aprendizaje lúdico: duraciones corta, media y larga y sus seis etapas internas.',
				mentor: 'John Wilkins'
			},
			{
				n: 4,
				title: 'Arquitectura de metas y expectativas',
				objective:
					'Diseñar metas narrativas, principales y secundarias, y calibrar las siete variables de expectativa en el aprendizaje.',
				mentor: 'Kira'
			},
			{
				n: 5,
				title: 'Llamados a la acción y capturadores de atención',
				objective:
					'Calibrar notificadores conductuales, analizar el impacto emocional de las alertas e integrar la inacción como disparador de autonomía.',
				mentor: 'Sara Arbeláez'
			},
			{
				n: 6,
				title: 'Psicología de la toma de decisión y de acción',
				objective: 'Comprender cómo operan los sesgos cognitivos, diseñar decisiones significativas y estructurar la autonomía.',
				mentor: 'Sara Arbeláez'
			},
			{
				n: 7,
				title: 'Evaluación e incentivos',
				objective:
					'Comprender cómo los sistemas de evaluación de los juegos configuran los incentivos conductuales y la motivación intrínseca.',
				mentor: 'Emma Wagner'
			}
		],
		faq: [
			{
				q: '¿Cómo se entra a la Academia OMIE?',
				a: 'Con el código de clase que entrega el facilitador del curso. La Academia funciona por grupos: no hay inscripción abierta individual.'
			},
			{
				q: '¿Se puede llevar la Academia a mi organización?',
				a: 'Sí. Se abre una clase con su propio código y un facilitador acompaña los talleres en vivo de cada misión.'
			}
		]
	},
	en: {
		title: 'OMIE Academy',
		answer:
			'The OMIE Academy is a gamified course of seven missions for learning to design with the BEM framework. Each group joins with a class code, creates a character and moves through worlds with their own mentors. Every mission combines training, a live synchronous workshop, a design exercise and a wiki the class builds.',
		modules: [
			{ name: 'Training', text: 'Trivia and short cases to anchor the mission’s concepts.' },
			{ name: 'Live workshop', text: 'A synchronous session where the class votes, bets and discusses in real time.' },
			{ name: 'Design', text: 'A canvas to apply the mission to a project of your own.' },
			{ name: 'Wiki', text: 'The knowledge the class builds and shares.' }
		],
		worlds: [
			{
				n: 1,
				title: 'OMIE initiation and the 7 BEM drivers',
				objective:
					'Set up your character sheet, understand the intrinsic nature of human motivation and design your first learning activities.',
				mentor: 'Sara Arbeláez'
			},
			{
				n: 2,
				title: 'The GFR model and Self-Determination Theory',
				objective:
					'Tell goal, feedback and neurological response apart (the GFR model) and the levels of motivational regulation: regulatory, integrated and intrinsic.',
				mentor: 'Kira'
			},
			{
				n: 3,
				title: 'Interactive learning cycles',
				objective:
					'Understand the timing of playful learning cycles: short, medium and long durations and their six internal stages.',
				mentor: 'John Wilkins'
			},
			{
				n: 4,
				title: 'Architecture of goals and expectations',
				objective: 'Design narrative, main and secondary goals, and calibrate the seven expectation variables in learning.',
				mentor: 'Kira'
			},
			{
				n: 5,
				title: 'Calls to action and attention grabbers',
				objective:
					'Calibrate behavioural notifiers, analyse the emotional impact of alerts and use inaction as a trigger for autonomy.',
				mentor: 'Sara Arbeláez'
			},
			{
				n: 6,
				title: 'The psychology of decision and action',
				objective: 'Understand how cognitive biases work, design meaningful decisions and structure autonomy.',
				mentor: 'Sara Arbeláez'
			},
			{
				n: 7,
				title: 'Assessment and incentives',
				objective:
					'Understand how assessment systems in games shape behavioural incentives and intrinsic motivation.',
				mentor: 'Emma Wagner'
			}
		],
		faq: [
			{
				q: 'How do I join the OMIE Academy?',
				a: 'With the class code your course facilitator gives you. The Academy runs in groups: there is no open individual sign-up.'
			},
			{
				q: 'Can my organisation run the Academy?',
				a: 'Yes. A class opens with its own code, and a facilitator runs the live workshop of each mission.'
			}
		]
	}
};
