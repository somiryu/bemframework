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
			'«¿Quién tiene la cabeza?» es un juego de votación en vivo para docentes que dura 40 minutos. Leemos seis casos reales de profesores que usan IA, y cada persona vota en secreto quién pensó de verdad en cada uno: la persona, la máquina o las dos. Después el proyector muestra cómo se repartió la sala, y ahí empieza la conversación.',
		premise:
			'Leemos seis casos reales de docentes que usan IA y la sala vota quién pensó de verdad en cada uno: la persona, la máquina o las dos.',
		loop: [
			'Lees el caso en tu celular',
			'Cada quien vota en secreto',
			'El proyector muestra cómo se repartió la sala',
			'Contamos nuestra lectura y dejamos una pregunta abierta'
		],
		trains: 'Darse cuenta de cuándo la IA te ayuda a pensar mejor tu clase y cuándo está pensando por ti.',
		concepts: ['Agencia', 'Feedback social', 'Lectura de la sala'],
		takeaway: 'Un criterio propio para decidir qué parte del trabajo creativo quieres delegar y cuál prefieres quedarte.',
		design: [
			'Usamos la metáfora del centauro, en la que humano y máquina deciden juntos, y la del «centauro invertido», en la que la máquina decide y la persona ejecuta.',
			'Ningún caso tiene respuesta correcta. La lectura del diseñador está ahí para ayudar a quien facilita, y la sala puede discutirla.',
			'Mostramos cómo se repartió la sala, porque las mejores conversaciones salen cuando el grupo no está de acuerdo.'
		],
		faq: [
			{
				q: '¿Hace falta saber de IA para jugar?',
				a: 'No. Los casos están contados como historias de salón de clases, y lo que se discute es el criterio de quien enseña. Las herramientas casi ni aparecen.'
			},
			{
				q: '¿Se puede adaptar a otra área?',
				a: 'Sí. Puedes usar la misma estructura (caso, voto secreto, revelación y lectura) con cualquier dilema en el que el grupo no esté de acuerdo.'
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
		tagline: 'Aprende los fundamentos de BEM arreglando sistemas que se averiaron.',
		audience: 'Estudiantes de gamificación',
		format: 'Clase presencial',
		duration: '2 h',
		players: '20 a 45 personas, en cuatro gremios',
		language: 'Español',
		answer:
			'«Sala de Crisis» es un juego en vivo de dos horas para una clase presencial sobre fundamentos de BEM. La sala se divide en cuatro gremios que reciben expedientes de sistemas gamificados que funcionaron hasta que algo se dañó, y tienen que descubrir qué pasó. Se entra desde el celular con un QR, y en cada caso ves tu acierto y también cómo votaron los demás.',
		premise:
			'La sala se divide en gremios que reciben expedientes de sistemas gamificados que funcionaban hasta que algo se dañó.',
		loop: [
			'Cada gremio abre su expediente',
			'Lee la conducta y decide qué driver la mueve',
			'El proyector muestra cómo votó cada gremio',
			'Los mentores explican qué se dañó y por qué'
		],
		trains: 'Ver lo que hace la gente y reconocer qué driver o subarquetipo hay detrás.',
		concepts: ['Siete drivers', 'Metas', 'Feedback', 'Fail Smart'],
		takeaway: 'Una frase concreta con lo que cada persona va a cambiar, y su recorrido voto a voto.',
		design: [
			'Recomendamos que no cuente para la nota. Si cuenta, la competencia deja de ser amistosa.',
			'Cada expediente viene con un mentor que tiene nombre propio y explica qué principio estaba en juego.',
			'Lo hicimos con nuestras metodologías de clases y webinars gamificados.'
		],
		faq: [
			{
				q: '¿Cuántas personas pueden jugar?',
				a: 'Lo diseñamos para 20 a 45 personas, repartidas en cuatro gremios de 5 a 11.'
			},
			{
				q: '¿Qué se necesita en el aula?',
				a: 'Un proyector, internet y un celular por estudiante. No hay que instalar nada.'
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
			'«La Mesa de Puerto Eco» es un taller en vivo de 60 minutos para periodistas, sobre gamificación contra la desinformación. Trabajas en una redacción ficticia a la que le llega una ola de noticias falsas. Antes de decidir qué hacer, apuestas cómo se va a repartir la sala, y después comparas tu apuesta con lo que votó la sala o con el dato de un estudio.',
		premise:
			'A una redacción ficticia le llega una ola de desinformación. Antes de decidir, cada persona apuesta qué va a responder la sala.',
		loop: [
			'Apuestas cómo se va a repartir la sala',
			'Decides qué haría tu redacción',
			'Comparas tu apuesta con lo que votó la sala',
			'Miramos qué dicen los estudios'
		],
		trains: 'Reconocer tus sesgos, y los del grupo, cuando hay que decidir qué se publica y cómo.',
		concepts: ['Sesgos cognitivos', 'Incertidumbre', 'Feedback'],
		takeaway: 'La distancia entre lo que creías que pensaba la sala y lo que de verdad pensaba (a veces es grande).',
		design: [
			'No hay tabla de líderes, podio ni monedas. El feedback es la distancia entre tu apuesta y la realidad.',
			'La mecánica de apostar viene del taller en vivo del Mundo 6 de la Academia OMIE.',
			'Antes de cada ficha hay una pantalla que le cuenta a la sala qué está pasando en Puerto Eco.'
		],
		faq: [
			{
				q: '¿Por qué apostar antes de decidir?',
				a: 'Porque te obliga a decir en voz alta qué esperas de los demás. Cuando ves el resultado recibes feedback sobre esa expectativa, que es donde se esconden los sesgos.'
			},
			{
				q: '¿Hay ganadores?',
				a: 'No, y es a propósito. Quisimos que la gente conversara sobre cómo se forma el criterio editorial, y un ranking se habría robado la atención.'
			}
		]
	},
	{
		slug: 'behavior-is-a-symptom',
		workshopId: 'epc-plaza',
		title: 'Behavior Is a Symptom',
		tagline: 'Para diseñadores: la conducta como síntoma del sistema.',
		audience: 'Diseñadores con experiencia',
		format: 'Charla en vivo, en línea',
		duration: '10–12 min por expediente',
		language: 'Inglés',
		answer:
			'«Behavior Is a Symptom» es un juego de votación en vivo, en inglés, para diseñadores con experiencia. Cada expediente cuenta una situación con cuatro caminos posibles, y ninguno es el correcto. Escoges uno y apuestas cómo se va a repartir la sala, porque los puntos se ganan leyendo a los demás. Con las BEM Coins puedes comprar contradicciones antes de que se revele el resultado.',
		premise:
			'Son expedientes de diseño con cuatro caminos posibles y ninguno correcto. Los puntos se ganan leyendo a la sala.',
		loop: [
			'Lees la situación del expediente',
			'Apuestas cómo se va a repartir la sala y escoges un camino',
			'Gastas BEM Coins para desbloquear contradicciones',
			'Vemos qué apareció y cómo lo mira un diseñador de juegos'
		],
		trains: 'Mirar el sistema antes de ponerle mecánicas, porque la conducta es un síntoma.',
		concepts: ['GFR', 'Conducta e intención', 'Ley de Goodhart'],
		takeaway: 'La costumbre de preguntarte qué sistema produce una conducta antes de tratar de corregirla.',
		design: [
			'Hay dos contadores separados. Los puntos de ranking sólo se ganan leyendo a la sala, y las BEM Coins se ganan participando y se gastan en contradicciones.',
			'Ningún camino aparece como el mejor. Los cuatro usan los cuatro colores BEM, siempre en el mismo orden.',
			'Cada expediente termina con lo que apareció en la sala y con la mirada de un diseñador de juegos.'
		],
		faq: [
			{
				q: '¿Por qué se puntúa leer a la sala y no acertar?',
				a: 'Porque no hay respuesta correcta. Si los puntos salen de leer al grupo, practicas lo que el juego quiere enseñar, que es anticipar cómo va a responder un sistema lleno de gente.'
			},
			{
				q: '¿Para qué sirven las BEM Coins?',
				a: 'Para desbloquear contradicciones, que son datos que te complican la decisión. Las separamos del ranking para que participar no se confunda con ganar.'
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
			'“Who Has the Head?” is a live voting game for teachers that lasts 40 minutes. We read six real cases of educators using AI, and everyone votes in secret on who really did the thinking in each one: the person, the machine or both. Then the projector shows how the room split, and that is where the conversation starts.',
		premise:
			'We read six real cases of teachers using AI and the room votes on who really did the thinking in each one: the person, the machine or both.',
		loop: [
			'You read the case on your phone',
			'Everyone votes in secret',
			'The projector shows how the room split',
			'We share our reading and leave a question open'
		],
		trains: 'Noticing when AI helps you think your class through better and when it is thinking for you.',
		concepts: ['Agency', 'Social feedback', 'Reading the room'],
		takeaway: 'A judgement of your own about which part of the creative work you want to delegate and which you would rather keep.',
		design: [
			'We use the metaphor of the centaur, where human and machine decide together, and of the “reverse centaur”, where the machine decides and the person carries it out.',
			'No case has a right answer. The designer’s reading is there to help the facilitator, and the room is free to argue with it.',
			'We show how the room split, because the best conversations come up when the group doesn’t agree.'
		],
		faq: [
			{
				q: 'Do players need to know about AI?',
				a: 'No. The cases are told as classroom stories, and what gets discussed is the teacher’s judgement. Tools hardly come up.'
			},
			{
				q: 'Can it be adapted to another field?',
				a: 'Yes. You can use the same structure (case, secret vote, reveal and reading) with any dilemma the group disagrees on.'
			}
		],
		image: { ...liveGamesEs[0].image!, alt: 'Illustration of a centaur and a horse in front of a chessboard' }
	},
	{
		...liveGamesEs[1],
		title: 'Crisis Room',
		tagline: 'Learn the BEM fundamentals by fixing systems that broke down.',
		audience: 'Gamification students',
		format: 'In-person class',
		players: '20 to 45 people, in four guilds',
		language: 'Spanish',
		answer:
			'“Crisis Room” is a two-hour live game for an in-person class on BEM fundamentals. The room splits into four guilds that receive case files of gamified systems that worked until something broke, and they have to find out what happened. You join from your phone with a QR code, and in each case you see whether you got it right and also how everyone else voted.',
		premise:
			'The room splits into guilds that receive case files of gamified systems that worked until something broke.',
		loop: [
			'Each guild opens its case file',
			'It reads the behaviour and decides which driver is behind it',
			'The projector shows how each guild voted',
			'Mentors explain what broke and why'
		],
		trains: 'Seeing what people do and recognising which driver or sub-archetype is behind it.',
		concepts: ['Seven drivers', 'Goals', 'Feedback', 'Fail Smart'],
		takeaway: 'One concrete sentence with what each person is going to change, and their path vote by vote.',
		design: [
			'We recommend that it doesn’t count towards grades. If it does, the competition stops being friendly.',
			'Each case file comes with a mentor who has a name of their own and explains which principle was at stake.',
			'We made it with our own methodologies for gamified classes and webinars.'
		],
		faq: [
			{ q: 'How many people can play?', a: 'We designed it for 20 to 45 people, split into four guilds of 5 to 11.' },
			{
				q: 'What does the classroom need?',
				a: 'A projector, internet and one phone per student. There is nothing to install.'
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
			'“The Puerto Eco Desk” is a 60-minute live workshop for journalists, on gamification against disinformation. You work in a fictional newsroom that gets hit by a wave of fake news. Before deciding what to do, you bet on how the room is going to split, and then you compare your bet with what the room voted or with a figure from a study.',
		premise:
			'A fictional newsroom gets hit by a wave of disinformation. Before deciding, everyone bets on what the room is going to answer.',
		loop: [
			'You bet on how the room is going to split',
			'You decide what your newsroom would do',
			'You compare your bet with what the room voted',
			'We look at what the studies say'
		],
		trains: 'Recognising your own biases, and the group’s, when you have to decide what gets published and how.',
		concepts: ['Cognitive biases', 'Uncertainty', 'Feedback'],
		takeaway: 'The gap between what you thought the room believed and what it really believed (sometimes it is a big one).',
		design: [
			'There is no leaderboard, podium or coins. The feedback is the distance between your bet and reality.',
			'The betting mechanic comes from the live workshop in World 6 of the OMIE Academy.',
			'Before each case file, a screen tells the room what is going on in Puerto Eco.'
		],
		faq: [
			{
				q: 'Why bet before deciding?',
				a: 'Because it makes you say out loud what you expect from the others. When you see the result you get feedback on that expectation, which is where biases hide.'
			},
			{
				q: 'Are there winners?',
				a: 'No, and that is on purpose. We wanted people to talk about how editorial judgement is formed, and a ranking would have stolen the attention.'
			}
		]
	},
	{
		...liveGamesEs[3],
		tagline: 'For designers: behaviour as a symptom of the system.',
		audience: 'Experienced designers',
		format: 'Live online talk',
		duration: '10–12 min per case file',
		language: 'English',
		answer:
			'“Behavior Is a Symptom” is a live voting game, in English, for experienced designers. Each case file tells a situation with four possible paths, and none of them is the right one. You pick one and bet on how the room is going to split, because points come from reading everyone else. With BEM Coins you can buy contradictions before the result is revealed.',
		premise:
			'They are design case files with four possible paths and no right one. Points come from reading the room.',
		loop: [
			'You read the situation in the case file',
			'You bet on how the room will split and pick a path',
			'You spend BEM Coins to unlock contradictions',
			'We see what came up and how a game designer looks at it'
		],
		trains: 'Looking at the system before putting mechanics on it, because behaviour is a symptom.',
		concepts: ['GFR', 'Behaviour and intention', 'Goodhart’s law'],
		takeaway: 'The habit of asking yourself which system produces a behaviour before trying to correct it.',
		design: [
			'There are two separate counters. Ranking points are only earned by reading the room, and BEM Coins are earned by taking part and spent on contradictions.',
			'No path is shown as the best one. The four use the four BEM colours, always in the same order.',
			'Each case file ends with what came up in the room and with how a game designer looks at it.'
		],
		faq: [
			{
				q: 'Why score reading the room instead of being right?',
				a: 'Because there is no right answer. If the points come from reading the group, you practise what the game wants to teach, which is anticipating how a system full of people is going to respond.'
			},
			{
				q: 'What are BEM Coins for?',
				a: 'To unlock contradictions, which are facts that make your decision harder. We keep them apart from the ranking so that taking part isn’t confused with winning.'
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
			'La Academia OMIE es un curso gamificado de siete misiones en el que aprendes a diseñar con BEM. Entras con el código de tu clase, creas un personaje y recorres mundos con sus propios mentores. En cada misión hay un entrenamiento, un taller en vivo, un ejercicio de diseño y una wiki que va construyendo toda la clase.',
		modules: [
			{ name: 'Entrenamiento', text: 'Trivias y casos cortos para agarrarle el hilo a los conceptos de la misión.' },
			{ name: 'Taller en vivo', text: 'La clase se conecta a la misma hora para votar, apostar y discutir.' },
			{ name: 'Diseño', text: 'Un lienzo para llevar la misión a un proyecto tuyo.' },
			{ name: 'Wiki', text: 'Lo que la clase va aprendiendo, escrito por la misma clase.' }
		],
		worlds: [
			{
				n: 1,
				title: 'Iniciación en la OMIE y los 7 Drivers BEM',
				objective:
					'Armas tu hoja de personaje, entiendes de dónde sale la motivación intrínseca y diseñas tus primeras actividades de aprendizaje.',
				mentor: 'Sara Arbeláez'
			},
			{
				n: 2,
				title: 'El modelo GFR y la Teoría de la Autodeterminación',
				objective:
					'Aprendes a separar la meta, el feedback y la respuesta neurológica (el modelo GFR), y los niveles con que se regula la motivación: regulatorio, integrado e intrínseco.',
				mentor: 'Kira'
			},
			{
				n: 3,
				title: 'Ciclos interactivos de aprendizaje',
				objective:
					'Miras cuánto duran los ciclos con que se aprende jugando, cortos, medianos y largos, y las seis etapas que tienen por dentro.',
				mentor: 'John Wilkins'
			},
			{
				n: 4,
				title: 'Arquitectura de metas y expectativas',
				objective:
					'Diseñas metas narrativas, principales y secundarias, y ajustas las siete variables de expectativa en el aprendizaje.',
				mentor: 'Kira'
			},
			{
				n: 5,
				title: 'Llamados a la acción y capturadores de atención',
				objective:
					'Ajustas las notificaciones, revisas qué emoción causa cada alerta y aprendes a usar la inacción para darle autonomía a la gente.',
				mentor: 'Sara Arbeláez'
			},
			{
				n: 6,
				title: 'Psicología de la toma de decisión y de acción',
				objective: 'Ves cómo funcionan los sesgos cognitivos, diseñas decisiones significativas y le das forma a la autonomía.',
				mentor: 'Sara Arbeláez'
			},
			{
				n: 7,
				title: 'Evaluación e incentivos',
				objective:
					'Estudias cómo evalúan los juegos, y qué le hace eso a los incentivos y a la motivación intrínseca.',
				mentor: 'Emma Wagner'
			}
		],
		faq: [
			{
				q: '¿Cómo se entra a la Academia OMIE?',
				a: 'Con el código de clase que te da quien facilita el curso. La Academia funciona por grupos, así que no hay inscripción individual.'
			},
			{
				q: '¿Se puede llevar la Academia a mi organización?',
				a: 'Sí. Abrimos una clase con su propio código, y alguien del equipo facilita los talleres en vivo de cada misión.'
			}
		]
	},
	en: {
		title: 'OMIE Academy',
		answer:
			'The OMIE Academy is a gamified course of seven missions where you learn to design with BEM. You join with your class code, create a character and travel through worlds with their own mentors. Every mission has a training, a live workshop, a design exercise and a wiki the whole class builds together.',
		modules: [
			{ name: 'Training', text: 'Trivia and short cases to get the hang of the mission’s concepts.' },
			{ name: 'Live workshop', text: 'The class connects at the same time to vote, bet and argue.' },
			{ name: 'Design', text: 'A canvas to take the mission to a project of yours.' },
			{ name: 'Wiki', text: 'What the class is learning, written by the class itself.' }
		],
		worlds: [
			{
				n: 1,
				title: 'OMIE initiation and the 7 BEM drivers',
				objective:
					'You put together your character sheet, understand where intrinsic motivation comes from and design your first learning activities.',
				mentor: 'Sara Arbeláez'
			},
			{
				n: 2,
				title: 'The GFR model and Self-Determination Theory',
				objective:
					'You learn to tell goal, feedback and neurological response apart (the GFR model), and the levels at which motivation is regulated: regulatory, integrated and intrinsic.',
				mentor: 'Kira'
			},
			{
				n: 3,
				title: 'Interactive learning cycles',
				objective:
					'You look at how long the cycles of learning through play last, short, medium and long, and at the six stages inside them.',
				mentor: 'John Wilkins'
			},
			{
				n: 4,
				title: 'Architecture of goals and expectations',
				objective: 'You design narrative, main and secondary goals, and adjust the seven expectation variables in learning.',
				mentor: 'Kira'
			},
			{
				n: 5,
				title: 'Calls to action and attention grabbers',
				objective:
					'You adjust notifications, review which emotion each alert causes and learn to use inaction to give people autonomy.',
				mentor: 'Sara Arbeláez'
			},
			{
				n: 6,
				title: 'The psychology of decision and action',
				objective: 'You see how cognitive biases work, design meaningful decisions and give shape to autonomy.',
				mentor: 'Sara Arbeláez'
			},
			{
				n: 7,
				title: 'Assessment and incentives',
				objective:
					'You study how games assess their players, and what that does to incentives and intrinsic motivation.',
				mentor: 'Emma Wagner'
			}
		],
		faq: [
			{
				q: 'How do I join the OMIE Academy?',
				a: 'With the class code your course facilitator gives you. The Academy runs in groups, so there is no individual sign-up.'
			},
			{
				q: 'Can my organisation run the Academy?',
				a: 'Yes. We open a class with its own code, and someone from the team facilitates the live workshop of each mission.'
			}
		]
	}
};
