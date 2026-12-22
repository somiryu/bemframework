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
export const FRAMEWORK_REVIEWED_AT = '2026-12-22';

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
			es: 'El driver de nivel más alto: sentido a largo plazo, ideologías y sistemas de creencias. Mueve a quien siente que sus acciones contribuyen a una causa mayor que sí mismo.',
			en: 'The highest-level driver: long-term meaning, ideologies and belief systems. It moves people who feel their actions contribute to a cause greater than themselves.'
		},
		archetypes: { es: 'Ideólogo · Reaccionario', en: 'Ideologist · Reactionary' }
	},
	{
		slug: 'discovery',
		family: 'verde',
		name: { es: 'Descubrimiento y Creatividad', en: 'Discovery & Creativity' },
		summary: {
			es: 'Curiosidad, incertidumbre y lo desconocido. Invita a explorar, experimentar, tomar riesgos y resolver misterios.',
			en: 'Curiosity, uncertainty and the unknown. It invites people to explore, experiment, take risks and solve mysteries.'
		},
		archetypes: { es: 'Explorador · Experimentador', en: 'Explorer · Experimenter' }
	},
	{
		slug: 'empowerment',
		family: 'verde',
		name: { es: 'Empoderamiento y Control', en: 'Empowerment & Control' },
		summary: {
			es: 'Autonomía, competencia y decisión estratégica. Responde a la necesidad de ejercer influencia sobre un sistema y de alcanzar certeza.',
			en: 'Autonomy, competition and strategic choice. It answers the need to exert influence over a system and to reach certainty.'
		},
		archetypes: { es: 'Competidor · Escalador', en: 'Competitor · Climber' }
	},
	{
		slug: 'mastery',
		family: 'naranja',
		name: { es: 'Maestría y Progreso', en: 'Mastery & Progress' },
		summary: {
			es: 'Desarrollo de habilidad, autosuficiencia y superación de retos. Se alimenta de bucles de aprendizaje y curvas de dificultad equilibradas (flujo).',
			en: 'Skill development, self-reliance and overcoming challenges. It feeds on learning loops and balanced difficulty curves (flow).'
		},
		archetypes: { es: 'Logrador · Hacker', en: 'Achiever · Hacker' }
	},
	{
		slug: 'relatedness',
		family: 'naranja',
		name: { es: 'Relacionamiento y Empatía', en: 'Relatedness & Empathy' },
		summary: {
			es: 'Interacción social, confianza, cooperación y comunidad. Atiende la necesidad de vínculo y de evitar el aislamiento.',
			en: 'Social interaction, trust, cooperation and community. It addresses the need for bonds and for avoiding isolation.'
		},
		archetypes: { es: 'Jugador de equipo · Cuidador', en: 'Team Player · Nurturer' }
	},
	{
		slug: 'efficiency',
		family: 'rojo',
		name: { es: 'Eficiencia y Productividad', en: 'Efficiency & Economic Productivity' },
		summary: {
			es: 'Gestión de recursos, optimización y ahorro de tiempo. Aprovecha el deseo de minimizar el esfuerzo desperdiciado y maximizar el resultado.',
			en: 'Resource management, optimisation and time saving. It taps the desire to minimise wasted effort and maximise outcomes.'
		},
		archetypes: { es: 'Gestor · Gastador', en: 'Manager · Spender' }
	},
	{
		slug: 'hedonism',
		family: 'rojo',
		name: { es: 'Hedonismo y Estética', en: 'Hedonism & Aesthetic Pleasure' },
		summary: {
			es: 'La experiencia emocional, sensorial y estética de un sistema: belleza, comodidad y asombro, evitando el displacer.',
			en: 'The emotional, sensory and aesthetic experience of a system: beauty, comfort and awe, while avoiding displeasure.'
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
			'BEM (Behavior, Experience, Meaning) es una disciplina de diseño de sistemas motivacionales: la tríada GFR, los siete drivers intrínsecos, el modelo MCPFT y sus principios, explicados desde el BEM Brain.',
		eyebrow: 'Framework',
		title: '¿Qué es el framework BEM?',
		answer:
			'BEM (Behavior, Experience, Meaning) es una disciplina de diseño que aplica el diseño de juegos, las teorías de la motivación humana y el diseño sistémico a contextos que no son juegos. En lugar de pagar conductas con puntos, insignias y tablas, diseña sistemas de información que sostienen la motivación intrínseca, el aprendizaje y la autodirección.',
		reviewed: 'Revisado contra el BEM Brain',
		sections: [
			{
				id: 'paradigmas',
				q: '¿Qué significan Behavior, Experience y Meaning?',
				answer:
					'Son los tres paradigmas con que BEM evalúa y estructura un diseño. Conducta: crear las condiciones para que emerja el comportamiento sin coaccionarlo. Experiencia: optimizar la vivencia del jugador, no la monetización ni la adicción. Sentido: que la persona salga del sistema mejor de lo que entró.',
				points: [
					{
						term: 'Behavior · Conducta',
						text: 'Arquitectura de decisión y señales de información en vez de premios y castigos externos; sin técnicas manipuladoras.'
					},
					{
						term: 'Experience · Experiencia',
						text: 'Cada mecánica y cada señal de feedback se diseña para provocar la emoción y la tensión adecuadas: un sistema que se disfruta por sí mismo.'
					},
					{
						term: 'Meaning · Sentido',
						text: 'Ciclos de aprendizaje completos en lugar de bucles de llamado a la acción: gestionar complejidad, información y dificultad para que la persona crezca.'
					}
				]
			},
			{
				id: 'gfr',
				q: '¿Qué es el modelo GFR?',
				answer:
					'GFR (Goals, Feedback, Reward) es la gramática con la que BEM describe toda interacción. Las metas dan dirección y anticipación; el feedback comunica el cambio de estado y el progreso; y la recompensa es la respuesta neurológica de la persona al recibir ese feedback. El diseñador no entrega recompensas: diseña metas y feedback.',
				points: [
					{
						term: 'G · Metas',
						text: 'Generan atracción y anticipación. Pueden ser narrativas, principales o secundarias, de acción (repetibles) o de estado (exigen estrategia).'
					},
					{
						term: 'F · Feedback',
						text: 'No es sólo evaluación: es la condición que hace posible la interacción. Puede ser inmediato, diferido o programado; el feedback del fallo reduce la incertidumbre y permite reintentar.'
					},
					{
						term: 'R · Recompensa neurológica',
						text: 'Autoeficacia, satisfacción, alivio o logro en el jugador. Los puntos, medallas o bonos no son recompensas sino metas diferidas.'
					}
				]
			},
			{
				id: 'mcpft',
				q: '¿Qué es el modelo MCPFT?',
				answer:
					'MCPFT clasifica las actividades de un sistema según su espectro motivacional: Misiones, Retos (Challenges), Placer, Farming y Tareas. Va de la actividad voluntaria y con propósito a la obligatoria que se hace para evitar consecuencias. Sirve para alinear lo que se pide a las personas con lo que las mueve.',
				points: [
					{ term: 'Misiones', text: 'Actividades voluntarias de alto propósito, ligadas a la Identidad Épica.' },
					{ term: 'Retos', text: 'Difíciles pero alcanzables, para Maestría y Descubrimiento: completarlos es el flujo.' },
					{ term: 'Placer', text: 'Voluntarias y de bajo esfuerzo cognitivo, buscadas por Hedonismo.' },
					{ term: 'Farming', text: 'Trabajo por un resultado, centrado en la Eficiencia: la actividad no vale por sí misma.' },
					{ term: 'Tareas', text: 'Obligaciones para evitar consecuencias negativas; vulneran la autonomía.' }
				]
			},
			{
				id: 'principios',
				q: '¿Cuáles son los principios de diseño BEM?',
				answer:
					'BEM busca agencia real: decisiones voluntarias con consecuencias perceptibles. Prioriza la motivación integrada sobre la regulatoria, trata los drivers como generadores de hipótesis que se prueban (no como predictores) y exige que actividades, metas, feedback e incentivos estén alineados con el mismo driver.',
				points: [
					{
						term: 'Agencia y decisiones significativas',
						text: 'El aprendizaje emerge del feedback de las decisiones, no de rutas lineales obligatorias.'
					},
					{
						term: 'Motivación integrada sobre regulatoria',
						text: 'Premios descontextualizados erosionan la autonomía; las consecuencias alineadas con la actividad la enriquecen.'
					},
					{
						term: 'Drivers como hipótesis',
						text: 'Cada mecánica es una hipótesis sobre cómo motivar a un perfil; se implementa y se mide.'
					},
					{
						term: 'Alineación GFR',
						text: 'Actividades, metas, feedback e incentivos diferidos hablan al mismo driver, en el mismo canal emocional.'
					}
				]
			}
		],
		driversTitle: '¿Cuáles son los siete drivers intrínsecos de BEM?',
		driversAnswer:
			'Los siete drivers son las necesidades motivacionales con que BEM lee a las personas: Identidad Épica, Descubrimiento, Empoderamiento, Maestría, Relacionamiento, Eficiencia y Hedonismo. Cada uno tiene subarquetipos de conducta. Se agrupan en cuatro familias de color, y cada familia expresa una tensión motivacional.',
		familiesNote:
			'En BEM los colores sólo se refieren a drivers. No hay metas «verdes» o «rojas»: para hablar del sabor motivacional de una meta se nombra el driver.',
		archetypesLabel: 'Subarquetipos',
		faqTitle: 'Preguntas frecuentes',
		faq: [
			{
				q: '¿BEM es lo mismo que gamificación con puntos, insignias y tablas (PBL)?',
				a: 'No. BEM trata los puntos, insignias y tablas como un lenguaje de señales, no como la mecánica. El diseño empieza por la conducta que se quiere sostener y el driver que la mueve; las señales llegan después, al servicio del feedback.'
			},
			{
				q: '¿Para qué tipo de proyectos sirve BEM?',
				a: 'Para cualquier sistema donde la motivación importe: aprendizaje y formación, cultura organizacional y RRHH, producto digital y SaaS, campañas de mercadeo, lealtad, eventos y experiencias. Cada contexto tiene su propio método, y puedes leer los siete en la sección de servicios.'
			},
			{
				q: '¿En qué se diferencia BEM de Octalysis o del Hexad?',
				a: 'Octalysis y el Hexad ayudan a leer la motivación. BEM añade lo que suele faltar: una forma de convertir esa lectura en arquitectura concreta (metas, feedback, ciclos e incentivos alineados) y de probarla como hipótesis.'
			},
			{
				q: '¿Quién creó BEM?',
				a: 'Javier Velásquez, diseñador de juegos y gamificación con más de doce años de práctica, a partir de su trabajo con empresas, universidades y su propia academia de formación (OMIE).'
			}
		],
		more: { glossary: 'Glosario BEM', compare: 'BEM frente a otros frameworks', games: 'Aprende BEM jugando' }
	},
	en: {
		seoTitle: 'What is the BEM framework? Behavior, Experience, Meaning | Gamification',
		seoDesc:
			'BEM (Behavior, Experience, Meaning) is a design discipline for motivational systems: the GFR triad, the seven intrinsic drivers, the MCPFT model and its principles, explained from the BEM Brain.',
		eyebrow: 'Framework',
		title: 'What is the BEM framework?',
		answer:
			'BEM (Behavior, Experience, Meaning) is a design discipline that applies game design, theories of human motivation and systemic design to non-game contexts. Instead of paying for behaviour with points, badges and leaderboards, it designs information systems that sustain intrinsic motivation, learning and self-direction.',
		reviewed: 'Reviewed against the BEM Brain',
		sections: [
			{
				id: 'paradigmas',
				q: 'What do Behavior, Experience and Meaning stand for?',
				answer:
					'They are the three paradigms BEM uses to evaluate and structure a design. Behaviour: create the conditions for behaviour to emerge without coercing it. Experience: optimise the player’s experience, not monetisation or addiction. Meaning: people should leave the system better than they entered it.',
				points: [
					{
						term: 'Behavior',
						text: 'Choice architecture and informational cues instead of external rewards and punishments; no manipulative techniques.'
					},
					{
						term: 'Experience',
						text: 'Every mechanic and feedback signal is designed to produce the right emotion and tension: a system enjoyable for its own sake.'
					},
					{
						term: 'Meaning',
						text: 'Complete learning cycles instead of call-to-action loops: managing complexity, information and difficulty so that people grow.'
					}
				]
			},
			{
				id: 'gfr',
				q: 'What is the GFR model?',
				answer:
					'GFR (Goals, Feedback, Reward) is the grammar BEM uses to describe every interaction. Goals give direction and anticipation; feedback communicates the change of state and progress; and the reward is the person’s neurological response to that feedback. Designers do not hand out rewards: they design goals and feedback.',
				points: [
					{
						term: 'G · Goals',
						text: 'They create attraction and anticipation. They can be narrative, main or secondary; action goals (repeatable) or state goals (requiring strategy).'
					},
					{
						term: 'F · Feedback',
						text: 'Not just evaluation: it is the condition that makes interaction possible. Immediate, delayed or scheduled; feedback on failure reduces uncertainty and invites a retry.'
					},
					{
						term: 'R · Neurological reward',
						text: 'Self-efficacy, satisfaction, relief or achievement in the player. Points, badges or bonuses are not rewards but deferred goals.'
					}
				]
			},
			{
				id: 'mcpft',
				q: 'What is the MCPFT model?',
				answer:
					'MCPFT classifies the activities in a system along a motivational spectrum: Missions, Challenges, Pleasurable, Farming and Tasks. It runs from voluntary, purposeful activity to mandatory work done to avoid consequences, and it helps align what you ask of people with what actually moves them.',
				points: [
					{ term: 'Missions', text: 'High-purpose voluntary activities, tied to Epic Identity.' },
					{ term: 'Challenges', text: 'Hard but achievable, for Mastery and Discovery: completing them is the flow.' },
					{ term: 'Pleasurable', text: 'Voluntary, low cognitive effort, sought for Hedonism.' },
					{ term: 'Farming', text: 'Work for an outcome, centred on Efficiency: the activity has no value in itself.' },
					{ term: 'Tasks', text: 'Chores done to avoid negative consequences; they violate autonomy.' }
				]
			},
			{
				id: 'principios',
				q: 'What are the BEM design principles?',
				answer:
					'BEM pursues real agency: voluntary decisions with perceptible consequences. It favours integrated over regulatory motivation, treats drivers as hypothesis generators to be tested rather than predictors, and requires activities, goals, feedback and incentives to be aligned with the same driver.',
				points: [
					{
						term: 'Agency and meaningful decisions',
						text: 'Learning emerges from feedback on decisions, not from mandatory linear paths.'
					},
					{
						term: 'Integrated over regulatory motivation',
						text: 'Decontextualised prizes erode autonomy; consequences aligned with the activity enrich it.'
					},
					{
						term: 'Drivers as hypotheses',
						text: 'Every mechanic is a hypothesis about how to motivate a profile; it is implemented and measured.'
					},
					{
						term: 'GFR alignment',
						text: 'Activities, goals, feedback and deferred incentives speak to the same driver, in the same emotional channel.'
					}
				]
			}
		],
		driversTitle: 'What are the seven intrinsic drivers of BEM?',
		driversAnswer:
			'The seven drivers are the motivational needs BEM uses to read people: Epic Identity, Discovery, Empowerment, Mastery, Relatedness, Efficiency and Hedonism. Each has behavioural sub-archetypes. They are grouped into four colour families, and each family expresses a motivational tension.',
		familiesNote:
			'In BEM, colours only refer to drivers. There are no “green” or “red” goals: to describe the motivational flavour of a goal, name the driver.',
		archetypesLabel: 'Sub-archetypes',
		faqTitle: 'Frequently asked questions',
		faq: [
			{
				q: 'Is BEM the same as points, badges and leaderboards (PBL)?',
				a: 'No. BEM treats points, badges and leaderboards as a signalling language, not as the mechanic. Design starts from the behaviour to sustain and the driver behind it; signals come later, in service of feedback.'
			},
			{
				q: 'What kind of projects is BEM for?',
				a: 'Any system where motivation matters: learning and training, organisational culture and HR, digital products and SaaS, marketing campaigns, loyalty, events and experiences. Each context has its own method, and you can read all seven in the services section.'
			},
			{
				q: 'How is BEM different from Octalysis or the Hexad?',
				a: 'Octalysis and the Hexad help read motivation. BEM adds what is usually missing: a way to turn that read into concrete architecture (aligned goals, feedback, loops and incentives) and to test it as a hypothesis.'
			},
			{
				q: 'Who created BEM?',
				a: 'Javier Velásquez, a game and gamification designer with more than twelve years of practice, out of his work with companies, universities and his own training academy (OMIE).'
			}
		],
		more: { glossary: 'BEM glossary', compare: 'BEM compared with other frameworks', games: 'Learn BEM by playing' }
	}
};
