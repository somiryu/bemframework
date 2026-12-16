/* =========================================================================
   Talleres en vivo — vitrina pública
   =========================================================================
   Cada experiencia de esta lista existe y se juega en /[lang]/taller (ver
   src/lib/content/talleres/*). Aquí sólo vive cómo se presenta al público.

   Reglas:
   1. Sin marcas de terceros ni nombres de cliente: se describe la audiencia.
   2. Sin cifras de resultado. Se cuenta qué hace la gente y qué entrena.
   3. Vocabulario BEM: «feedback» o «premios» para lo que da el sistema;
      «recompensa» sólo para efectos neurológicos.
   ========================================================================= */

import type { Lang } from './site';

export interface LiveWorkshop {
	id: string;
	title: string;
	audience: string;
	format: string;
	duration: string;
	/** Una frase: qué pasa en la sala. */
	premise: string;
	/** Cómo se juega, en pasos cortos. */
	loop: string[];
	/** Qué concepto BEM se vuelve experiencia. */
	trains: string;
	image?: { src: string; alt: string; fit: 'cover' | 'contain' };
}

export const liveWorkshops: Record<Lang, LiveWorkshop[]> = {
	es: [
		{
			id: 'quien-tiene-la-cabeza',
			title: '¿Quién tiene la cabeza?',
			audience: 'Docentes universitarios',
			format: 'Webinar en vivo',
			duration: '40 min',
			premise:
				'Seis casos reales de docentes que usan IA. La sala vota quién pensó de verdad en cada uno: la persona, la máquina o los dos.',
			loop: [
				'Se lee el caso en el celular',
				'Cada quien vota en secreto',
				'El proyector revela cómo se repartió la sala',
				'Lectura del diseñador y pregunta abierta'
			],
			trains: 'Creatividad e IA: cuándo la herramienta amplía el criterio y cuándo lo reemplaza.',
			image: {
				src: '/taller/portada.webp',
				alt: 'Ilustración de un centauro y un caballo frente a un tablero de ajedrez',
				fit: 'cover'
			}
		},
		{
			id: 'sala-de-crisis',
			title: 'Sala de Crisis',
			audience: 'Estudiantes de gamificación',
			format: 'Clase presencial',
			duration: '2 h',
			premise:
				'La sala se divide en gremios que resuelven expedientes de sistemas gamificados que funcionaron y luego se averiaron.',
			loop: [
				'Cada gremio abre el expediente de la ronda',
				'Lee la conducta y nombra el driver que la mueve',
				'El proyector muestra cómo votó cada gremio',
				'Los mentores explican qué se rompió y por qué'
			],
			trains: 'Fundamentos de BEM: metas, feedback y los siete drivers bajo presión de tiempo.',
			image: {
				src: '/taller/sala/mentor-sara.webp',
				alt: 'Retrato ilustrado de Sara, mentora de la Sala de Crisis',
				fit: 'contain'
			}
		},
		{
			id: 'puerto-eco',
			title: 'La Mesa de Puerto Eco',
			audience: 'Periodistas',
			format: 'Taller presencial',
			duration: '60 min',
			premise:
				'Una redacción ficticia enfrenta una ola de desinformación. Antes de decidir, cada persona apuesta cómo va a responder la sala.',
			loop: [
				'Apuesta: cómo se repartirá la sala',
				'Decisión: qué haría tu redacción',
				'Revelación: la sala real frente a tu apuesta',
				'Contraste con lo que dicen los estudios'
			],
			trains: 'Gamificación contra la desinformación y lectura de sesgos propios y del grupo.'
		},
		{
			id: 'behavior-is-a-symptom',
			title: 'Behavior Is a Symptom',
			audience: 'Diseñadores con experiencia',
			format: 'Charla en vivo, en línea',
			duration: '10–12 min por expediente',
			premise:
				'Expedientes de diseño con cuatro caminos posibles. Ninguno es el correcto: se gana leyendo a la sala, no acertando.',
			loop: [
				'Lee la situación del expediente',
				'Apuesta cómo se repartirá la sala y elige un camino',
				'Gasta BEM Coins para desbloquear contradicciones',
				'Qué emergió y la lente del diseñador de juegos'
			],
			trains: 'La conducta como síntoma: diagnosticar el sistema antes de añadir mecánicas.',
			image: {
				src: '/taller/plaza/medal-0.png',
				alt: 'Medalla violeta del juego',
				fit: 'contain'
			}
		}
	],
	en: [
		{
			id: 'quien-tiene-la-cabeza',
			title: 'Who Has the Head?',
			audience: 'University teachers',
			format: 'Live webinar',
			duration: '40 min',
			premise:
				'Six real cases of teachers using AI. The room votes on who really did the thinking in each one: the person, the machine or both.',
			loop: [
				'Read the case on your phone',
				'Everyone votes in secret',
				'The projector reveals how the room split',
				"The designer's reading and an open question"
			],
			trains: 'Creativity and AI: when the tool extends judgement and when it replaces it.',
			image: {
				src: '/taller/portada.webp',
				alt: 'Illustration of a centaur and a horse in front of a chessboard',
				fit: 'cover'
			}
		},
		{
			id: 'sala-de-crisis',
			title: 'Crisis Room',
			audience: 'Gamification students',
			format: 'In-person class',
			duration: '2 h',
			premise:
				'The room splits into guilds that work through case files of gamified systems that worked and then broke down.',
			loop: [
				"Each guild opens the round's case file",
				'It reads the behaviour and names the driver behind it',
				'The projector shows how each guild voted',
				'Mentors explain what broke and why'
			],
			trains: 'BEM fundamentals: goals, feedback and the seven drivers under time pressure.',
			image: {
				src: '/taller/sala/mentor-sara.webp',
				alt: 'Illustrated portrait of Sara, a Crisis Room mentor',
				fit: 'contain'
			}
		},
		{
			id: 'puerto-eco',
			title: 'The Puerto Eco Desk',
			audience: 'Journalists',
			format: 'In-person workshop',
			duration: '60 min',
			premise:
				'A fictional newsroom faces a wave of disinformation. Before deciding, everyone bets on how the room will respond.',
			loop: [
				'Bet: how the room will split',
				'Decide: what your newsroom would do',
				'Reveal: the real room against your bet',
				'Contrast with what the research says'
			],
			trains: "Gamification against disinformation, and reading your own and the group's biases."
		},
		{
			id: 'behavior-is-a-symptom',
			title: 'Behavior Is a Symptom',
			audience: 'Experienced designers',
			format: 'Live online talk',
			duration: '10–12 min per case file',
			premise:
				'Design case files with four possible paths. None is correct: you score by reading the room, not by guessing right.',
			loop: [
				'Read the situation in the case file',
				'Bet how the room will split and pick a path',
				'Spend BEM Coins to unlock contradictions',
				"What emerged, and the game designer's lens"
			],
			trains: 'Behaviour as a symptom: diagnose the system before adding mechanics.',
			image: {
				src: '/taller/plaza/medal-0.png',
				alt: 'Violet medal from the game',
				fit: 'contain'
			}
		}
	]
};
