/* =========================================================================
   El framework BEM — contenido de la página pilar
   =========================================================================
   Fuente: BEM Brain (bem-mcp/bem-brain/wiki_brain), notas canónicas:
     · 01_conceptos_core/bem_framework.md          (definición, paradigmas, MCPFT, principios)
     · 01_conceptos_core/gfr_framework.md          (tríada GFR)
     · 01_conceptos_core/codigo_cromatico_drivers.md (cuatro familias de color)
     · 02_drivers/*.md                             (los siete drivers y subarquetipos)

   Escrito para AEO: cada sección abre con una respuesta autocontenida de
   40–60 palabras y los títulos son preguntas reales. Vocabulario BEM:
   «recompensa» sólo en sentido neurológico; lo que entrega el sistema son
   «premios» o «metas diferidas».

   Al cambiar una de estas notas en el cerebro, revisar esta página.
   ========================================================================= */

import type { Lang } from './site';
import type { DriverSlug } from './drivers';

/** Fecha de la última revisión de este contenido contra el cerebro. */
export const FRAMEWORK_REVIEWED_AT = '2026-12-23';

export type Family = 'lila' | 'verde' | 'naranja' | 'rojo';

export interface DriverEntry {
	slug: DriverSlug;
	family: Family;
	name: { es: string; en: string };
	summary: { es: string; en: string };
	archetypes: { es: string; en: string };
}

/** Orden por familia, como en el logo: lila arriba, luego verde, naranja y rojo. */
export const driverEntries: DriverEntry[] = [
	{
		slug: 'identity',
		family: 'lila',
		name: { es: 'Identidad Épica y Propósito', en: 'Epic Identity & Purpose' },
		summary: {
			es: 'Es el driver de más alto nivel. Tiene que ver con las causas, las creencias y la sensación de que lo que haces aporta a algo más grande que tú.',
			en: 'It is the highest-level driver. It has to do with causes, beliefs and the feeling that what you do adds to something bigger than you.'
		},
		archetypes: { es: 'Ideólogo · Reaccionario', en: 'Ideologist · Reactionary' }
	},
	{
		slug: 'discovery',
		family: 'verde',
		name: { es: 'Descubrimiento y Creatividad', en: 'Discovery & Creativity' },
		summary: {
			es: 'La curiosidad por saber qué hay detrás de la puerta. Mueve a quien disfruta explorar, experimentar, arriesgarse y resolver misterios.',
			en: 'The curiosity to know what is behind the door. It moves people who enjoy exploring, experimenting, taking risks and solving mysteries.'
		},
		archetypes: { es: 'Explorador · Experimentador', en: 'Explorer · Experimenter' }
	},
	{
		slug: 'empowerment',
		family: 'verde',
		name: { es: 'Empoderamiento y Control', en: 'Empowerment & Control' },
		summary: {
			es: 'El gusto de decidir y ver que tu decisión cambió algo. Incluye la autonomía, las ganas de competir y las de tener el sistema bajo control.',
			en: 'The pleasure of deciding and seeing that your decision changed something. It includes autonomy, the urge to compete and the urge to have the system under control.'
		},
		archetypes: { es: 'Competidor · Escalador', en: 'Competitor · Climber' }
	},
	{
		slug: 'mastery',
		family: 'naranja',
		name: { es: 'Maestría y Progreso', en: 'Mastery & Progress' },
		summary: {
			es: 'Las ganas de volverse bueno en algo. Crece con retos que suben de dificultad al mismo ritmo que tu habilidad, que es lo que se conoce como flujo.',
			en: 'Wanting to get good at something. It grows with challenges that get harder at the same pace as your skill, which is what we know as flow.'
		},
		archetypes: { es: 'Logrador · Hacker', en: 'Achiever · Hacker' }
	},
	{
		slug: 'relatedness',
		family: 'naranja',
		name: { es: 'Relacionamiento y Empatía', en: 'Relatedness & Empathy' },
		summary: {
			es: 'Hacer las cosas con otros y por otros. Incluye la confianza, la cooperación y las ganas de pertenecer a un grupo.',
			en: 'Doing things with others and for others. It includes trust, cooperation and the wish to belong to a group.'
		},
		archetypes: { es: 'Jugador de equipo · Cuidador', en: 'Team Player · Nurturer' }
	},
	{
		slug: 'efficiency',
		family: 'rojo',
		name: { es: 'Eficiencia y Productividad', en: 'Efficiency & Economic Productivity' },
		summary: {
			es: 'Lograr lo mismo con menos. Mueve a quien disfruta administrar recursos, optimizar y ahorrarse pasos.',
			en: 'Getting the same result with less. It moves people who enjoy managing resources, optimising and saving themselves a few steps.'
		},
		archetypes: { es: 'Gestor · Gastador', en: 'Manager · Spender' }
	},
	{
		slug: 'hedonism',
		family: 'rojo',
		name: { es: 'Hedonismo y Estética', en: 'Hedonism & Aesthetic Pleasure' },
		summary: {
			es: 'El placer de usar algo que se ve, suena y se siente bien, y las ganas de evitar lo incómodo.',
			en: 'The pleasure of using something that looks, sounds and feels good, and the wish to avoid discomfort.'
		},
		archetypes: { es: 'Compositor · Limpiador', en: 'Composer · Cleaner' }
	}
];

export const families: Record<Family, { es: string; en: string; tension: { es: string; en: string } }> = {
	lila: {
		es: 'Lila',
		en: 'Lilac',
		tension: { es: 'Lo misional y el propósito.', en: 'Mission and purpose.' }
	},
	verde: {
		es: 'Verde',
		en: 'Green',
		tension: {
			es: 'Autonomía frente a heteronomía: decidir en la incertidumbre o en la certeza.',
			en: 'Autonomy versus heteronomy: deciding under uncertainty or under certainty.'
		}
	},
	naranja: {
		es: 'Naranja',
		en: 'Orange',
		tension: {
			es: 'Valerse por sí mismo frente al apoyo de otros.',
			en: 'Self-reliance versus the support of others.'
		}
	},
	rojo: {
		es: 'Rojo',
		en: 'Red',
		tension: { es: 'El derroche frente a la eficiencia.', en: 'Indulgence versus efficiency.' }
	}
};

export interface Section {
	id: string;
	q: string;
	/** Respuesta autocontenida de 40–60 palabras (bloque citable). */
	answer: string;
	points?: { term: string; text: string }[];
}

export const framework: Record<
	Lang,
	{
		seoTitle: string;
		seoDesc: string;
		eyebrow: string;
		title: string;
		answer: string;
		reviewed: string;
		sections: Section[];
		driversTitle: string;
		driversAnswer: string;
		familiesNote: string;
		archetypesLabel: string;
		faqTitle: string;
		faq: { q: string; a: string }[];
		more: { glossary: string; compare: string; games: string };
	}
> = {
	es: {
		seoTitle: '¿Qué es el framework BEM? Behavior, Experience, Meaning | Gamificación',
		seoDesc:
			'BEM (Behavior, Experience, Meaning) es una disciplina de diseño de gamificación. Definición, siete drivers, modelos GFR y MCPFT, bases académicas y límites.',
		eyebrow: 'Framework',
		title: '¿Qué es el framework BEM?',
		answer:
			'BEM (Behavior, Experience, Meaning) es una forma de diseñar gamificación que junta el diseño de juegos, las teorías de la motivación humana y el diseño de sistemas. La usamos en productos, cursos, equipos y eventos para que la gente tenga razones propias para participar, aprenda algo por el camino y pueda seguir por su cuenta.',
		reviewed: 'Actualizado',
		sections: [
			{
				id: 'paradigmas',
				q: '¿Qué significan Behavior, Experience y Meaning?',
				answer:
					'Son los tres paradigmas de BEM, y los usamos como preguntas para revisar cualquier diseño. Behavior pregunta por qué haría alguien esto si nadie lo obligara, Experience pregunta cómo se siente mientras lo hace, y Meaning, qué se lleva cuando termina. Si alguna no tiene buena respuesta, volvemos al papel, por muy bonitos que hayan quedado los puntos.',
				points: [
					{
						term: 'Behavior · Conducta',
						text: 'Miramos qué puede decidir la persona y qué información tiene para hacerlo. Queremos que la conducta aparezca porque le ve sentido, así que los trucos para manipular se quedan por fuera.'
					},
					{
						term: 'Experience · Experiencia',
						text: 'Cada mecánica y cada feedback busca provocar una emoción. Queremos que usar el sistema dé gusto, como da gusto correr y saltar en un buen juego de plataformas aunque no haya nada que ganar.'
					},
					{
						term: 'Meaning · Sentido',
						text: 'Vamos subiendo la dificultad y la información para que la persona aprenda algo de verdad, y que eso le sirva también cuando cierre la aplicación.'
					}
				]
			},
			{
				id: 'gfr',
				q: '¿Qué es el modelo GFR?',
				answer:
					'GFR (Goals, Feedback, Reward) es la forma en que describimos cualquier interacción. Una meta te da una dirección y ganas de llegar, el feedback te cuenta qué cambió con lo que hiciste, y la recompensa es lo que pasa en tu cerebro al recibirlo. Por eso quien diseña trabaja sobre las metas y el feedback, y la recompensa ocurre en la persona.',
				points: [
					{
						term: 'G · Metas',
						text: 'Te dan ganas de llegar a algún lado. Hay metas narrativas, principales y secundarias, y también metas de acción, que se repiten, y metas de estado, que piden estrategia.'
					},
					{
						term: 'F · Feedback',
						text: 'Sin él no hay interacción, porque nadie sabría qué pasó. Puede llegar de inmediato, más tarde o en momentos programados, y cuando algo sale mal es todavía más importante, porque da una pista para volver a intentarlo.'
					},
					{
						term: 'R · Recompensa neurológica',
						text: 'Es sentirte capaz, el alivio o la satisfacción de haberlo logrado, y pasa en la cabeza de quien juega. A los puntos, las medallas y los bonos los llamamos metas diferidas.'
					}
				]
			},
			{
				id: 'mcpft',
				q: '¿Qué es el modelo MCPFT?',
				answer:
					'MCPFT ordena las actividades de un sistema según las ganas con que la gente las hace: Misiones, Retos (Challenges), Placer, Farming y Tareas. En un extremo está lo que haces porque te importa, y en el otro, lo que haces para que no te regañen. Nos ayuda a ver si lo que estamos pidiendo tiene algo que ver con lo que mueve a la persona.',
				points: [
					{ term: 'Misiones', text: 'Las haces porque quieres y porque sientes que aportan a algo más grande. Van de la mano de la Identidad Épica.' },
					{ term: 'Retos', text: 'Son difíciles, pero crees que puedes. Le hablan a la Maestría y al Descubrimiento, y son el terreno del flujo.' },
					{ term: 'Placer', text: 'Las haces porque se sienten bien y casi no piden esfuerzo mental. Son las favoritas del Hedonismo.' },
					{ term: 'Farming', text: 'Matas al mismo monstruo cien veces porque suelta la espada que necesitas. Lo que te importa es el resultado, y por eso se relaciona con la Eficiencia.' },
					{ term: 'Tareas', text: 'Las haces para evitarte un problema, como llenar el informe de gastos. Son las que más chocan con la autonomía.' }
				]
			},
			{
				id: 'principios',
				q: '¿Cuáles son los principios de diseño BEM?',
				answer:
					'Son cuatro ideas que revisamos en cada proyecto. La gente tiene que tomar decisiones que de verdad cambien algo, y los motivos deberían salir de la actividad misma. Los drivers nos sirven para plantear hipótesis que después probamos. Y las actividades, las metas, el feedback y los incentivos tienen que hablarle al mismo driver.',
				points: [
					{
						term: 'Agencia y decisiones significativas',
						text: 'Uno aprende viendo qué pasa después de decidir. Un recorrido en línea recta, donde sólo queda darle a «siguiente», enseña muy poco.'
					},
					{
						term: 'Motivación integrada sobre regulatoria',
						text: 'Un premio que no tiene relación con la actividad le va quitando autonomía a la persona. Una consecuencia que sale de la misma actividad le suma.'
					},
					{
						term: 'Drivers como hipótesis',
						text: 'Cuando decimos que una mecánica le va a gustar a alguien, estamos apostando. La ponemos a prueba, medimos y a veces nos toca aceptar que nos equivocamos.'
					},
					{
						term: 'Alineación GFR',
						text: 'Si la actividad le habla a la Maestría y el incentivo a la Eficiencia, la gente recibe dos mensajes distintos. Procuramos que todo vaya por el mismo canal.'
					}
				]
			}
		],
		driversTitle: '¿Cuáles son los siete drivers intrínsecos de BEM?',
		driversAnswer:
			'Son siete necesidades que mueven a la gente, y con ellas tratamos de entender para quién diseñamos: Identidad Épica, Descubrimiento, Empoderamiento, Maestría, Relacionamiento, Eficiencia y Hedonismo. Cada una tiene subarquetipos, que son formas distintas de comportarse, y las agrupamos en cuatro familias de color según la tensión que comparten.',
		familiesNote:
			'Los colores sólo hablan de drivers. Si quieres describir una meta, nombra el driver al que le habla, porque decir que es «verde» o «roja» no le aclara nada a nadie.',
		archetypesLabel: 'Subarquetipos',
		faqTitle: 'Lo que suelen preguntarnos',
		faq: [
			{
				q: '¿BEM es lo mismo que gamificación con puntos, insignias y tablas (PBL)?',
				a: 'BEM también usa puntos, insignias y tablas, pero como un lenguaje para dar información. Antes de llegar a ellos definimos qué conducta buscamos y qué driver la mueve. Si después de eso ayudan a contar algo útil, los ponemos.'
			},
			{
				q: '¿Para qué tipo de proyectos sirve BEM?',
				a: 'Para casi cualquier lugar donde haga falta que la gente quiera participar: cursos, cultura de empresa y recursos humanos, productos digitales, campañas, programas de lealtad, webinars y eventos. Cada contexto tiene su propio método, y puedes leer los siete en la sección de servicios.'
			},
			{
				q: '¿En qué se diferencia BEM de Octalysis o del Hexad?',
				a: 'Octalysis y el Hexad ayudan muy bien a entender qué mueve a la gente. BEM le dedica más tiempo al paso siguiente, que es convertir esa lectura en metas, feedback, ciclos e incentivos concretos, y ponerlos a prueba como una hipótesis. En la comparación puedes mirar cada uno con calma.'
			},
			{
				q: '¿Quién creó BEM?',
				a: 'Lo creó Javier Velásquez, que lleva más de doce años diseñando juegos y gamificación. Salió de su trabajo con empresas, con universidades y con OMIE, su academia de formación.'
			}
		],
		more: { glossary: 'Glosario BEM', compare: 'BEM frente a otros frameworks', games: 'Aprende BEM jugando' }
	},
	en: {
		seoTitle: 'What is the BEM framework? Behavior, Experience, Meaning | Gamification',
		seoDesc:
			'BEM (Behavior, Experience, Meaning) is a gamification design discipline. Definition, seven drivers, GFR and MCPFT models, academic foundations and limits.',
		eyebrow: 'Framework',
		title: 'What is the BEM framework?',
		answer:
			'BEM (Behavior, Experience, Meaning) is a way of designing gamification that brings together game design, theories of human motivation and systems design. We use it in products, courses, teams and events so that people have reasons of their own to take part, learn something along the way and can carry on by themselves.',
		reviewed: 'Updated',
		sections: [
			{
				id: 'paradigmas',
				q: 'What do Behavior, Experience and Meaning stand for?',
				answer:
					'They are the three paradigms of BEM, and we use them as questions to review any design. Behavior asks why anyone would do this if nobody made them, Experience asks what it feels like while they do it, and Meaning asks what they take with them when it ends. If one of them has no good answer we go back to the drawing board, however pretty the points look.',
				points: [
					{
						term: 'Behavior',
						text: 'We look at what people can decide and what information they have to do it. We want the behaviour to appear because it makes sense to them, so tricks to manipulate people stay out.'
					},
					{
						term: 'Experience',
						text: 'Every mechanic and every piece of feedback is after an emotion. We want the system to be a pleasure to use, the way running and jumping is a pleasure in a good platform game even when there is nothing to win.'
					},
					{
						term: 'Meaning',
						text: 'We raise the difficulty and the information bit by bit so that people really learn something, and can still use it after closing the app.'
					}
				]
			},
			{
				id: 'gfr',
				q: 'What is the GFR model?',
				answer:
					'GFR (Goals, Feedback, Reward) is the way we describe any interaction. A goal gives you a direction and makes you want to get there, feedback tells you what changed with what you did, and the reward is what happens in your brain when you receive it. That is why designers work on goals and feedback, and the reward happens in the person.',
				points: [
					{
						term: 'G · Goals',
						text: 'They make you want to get somewhere. There are narrative, main and secondary goals, and also action goals, which are repeated, and state goals, which call for strategy.'
					},
					{
						term: 'F · Feedback',
						text: 'Without it there is no interaction, because nobody would know what happened. It can arrive straight away, later or at scheduled moments, and when something goes wrong it matters even more, because it gives you a clue to try again.'
					},
					{
						term: 'R · Neurological reward',
						text: 'It is feeling capable, the relief or the satisfaction of having done it, and it happens in the player’s head. We call points, badges and bonuses deferred goals.'
					}
				]
			},
			{
				id: 'mcpft',
				q: 'What is the MCPFT model?',
				answer:
					'MCPFT sorts the activities in a system by how much people want to do them: Missions, Challenges, Pleasurable, Farming and Tasks. At one end is what you do because you care about it, and at the other, what you do so that nobody tells you off. It helps us see whether what we are asking for has anything to do with what moves the person.',
				points: [
					{ term: 'Missions', text: 'You do them because you want to and because you feel they add to something bigger. They go hand in hand with Epic Identity.' },
					{ term: 'Challenges', text: 'They are hard, but you believe you can do it. They speak to Mastery and Discovery, and they are where flow lives.' },
					{ term: 'Pleasurable', text: 'You do them because they feel good and they take almost no mental effort. They are Hedonism’s favourites.' },
					{ term: 'Farming', text: 'You kill the same monster a hundred times because it drops the sword you need. What you care about is the result, which is why it is related to Efficiency.' },
					{ term: 'Tasks', text: 'You do them to stay out of trouble, like filling in the expenses report. They are the ones that clash the most with autonomy.' }
				]
			},
			{
				id: 'principios',
				q: 'What are the BEM design principles?',
				answer:
					'They are four ideas we check in every project. People have to make decisions that really change something, and their reasons should come out of the activity itself. We use the drivers to set out hypotheses that we then test. And activities, goals, feedback and incentives have to speak to the same driver.',
				points: [
					{
						term: 'Agency and meaningful decisions',
						text: 'You learn by seeing what happens after you decide. A straight path where all you can do is click “next” teaches very little.'
					},
					{
						term: 'Integrated over regulatory motivation',
						text: 'A prize that has nothing to do with the activity slowly takes autonomy away from people. A consequence that comes out of the activity itself adds to it.'
					},
					{
						term: 'Drivers as hypotheses',
						text: 'When we say someone is going to like a mechanic, we are placing a bet. We test it, we measure and sometimes we have to accept that we were wrong.'
					},
					{
						term: 'GFR alignment',
						text: 'If the activity speaks to Mastery and the incentive to Efficiency, people get two different messages. We try to keep everything on the same channel.'
					}
				]
			}
		],
		driversTitle: 'What are the seven intrinsic drivers of BEM?',
		driversAnswer:
			'They are seven needs that move people, and we use them to understand who we are designing for: Epic Identity, Discovery, Empowerment, Mastery, Relatedness, Efficiency and Hedonism. Each one has sub-archetypes, which are different ways of behaving, and we group them into four colour families according to the tension they share.',
		familiesNote:
			'Colours only talk about drivers. If you want to describe a goal, name the driver it speaks to, because calling it “green” or “red” doesn’t clear anything up.',
		archetypesLabel: 'Sub-archetypes',
		faqTitle: 'What people usually ask us',
		faq: [
			{
				q: 'Is BEM the same as points, badges and leaderboards (PBL)?',
				a: 'BEM uses points, badges and leaderboards too, but as a language for giving information. Before we get to them we define which behaviour we are after and which driver moves it. If they still help to say something useful after that, in they go.'
			},
			{
				q: 'What kind of projects is BEM for?',
				a: 'Almost anywhere you need people to want to take part: courses, company culture and human resources, digital products, campaigns, loyalty programmes, webinars and events. Each context has its own method, and you can read all seven in the services section.'
			},
			{
				q: 'How is BEM different from Octalysis or the Hexad?',
				a: 'Octalysis and the Hexad are a great help in understanding what moves people. BEM spends more time on the next step, which is turning that into specific goals, feedback, loops and incentives, and testing them as a hypothesis. In the comparison you can go through each one at your own pace.'
			},
			{
				q: 'Who created BEM?',
				a: 'It was created by Javier Velásquez, who has spent more than twelve years designing games and gamification. It came out of his work with companies, with universities and with OMIE, his training academy.'
			}
		],
		more: { glossary: 'BEM glossary', compare: 'BEM compared with other frameworks', games: 'Learn BEM by playing' }
	}
};
