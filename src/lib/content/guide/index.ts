/* =========================================================================
   Guía de diseño BEM — índice
   =========================================================================
   Cómo se diseña con BEM, tema por tema. Los textos están en ./es.ts y ./en.ts.
   Aquí, lo que no depende del idioma: orden, notas del BEM Brain de donde sale
   cada tema, lecturas externas (verificadas) y enlaces internos.

   Al cambiar una de esas notas en el cerebro, revisar el tema.
   ========================================================================= */
import type { DriverSlug } from '../drivers';
import type { GuideSlug, GuideText } from './types';
import { guideEs } from './es';
import { guideEn } from './en';

export type { GuideSlug, GuideText, GuideSection } from './types';

/** Fecha de la última revisión contra el cerebro. */
export const GUIDE_REVIEWED_AT = '2026-12-22';

export const guide: Record<'es' | 'en', Record<GuideSlug, GuideText>> = { es: guideEs, en: guideEn };

export interface GuideMeta {
	/** Síntoma que lleva a este tema, en palabras de quien tiene el problema. */
	symptom: { es: string; en: string };
	/** Notas del BEM Brain (sin extensión). */
	brain: string[];
	/** Driver que se activa al completar el ejercicio. */
	driver: DriverSlug;
	reading: { label: string; url: string }[];
	posts: string[];
	terms: string[];
	next: GuideSlug[];
}

const doi = (d: string) => `https://doi.org/${d}`;

export const guideMeta: Record<GuideSlug, GuideMeta> = {
	goals: {
		symptom: { es: 'Nadie quiere empezar', en: 'Nobody wants to start' },
		brain: ['metas_bem', 'variables_expectativa_metas', 'diseno_metas_subframework', 'deadline_vs_journey', 'gradiente_obligatoriedad'],
		driver: 'empowerment',
		reading: [
			{ label: 'Wigfield & Eccles (2000). Expectancy–Value Theory of Achievement Motivation', url: doi('10.1006/ceps.1999.1015') }
		],
		posts: ['bem-pre-gamicon-article-enticing-you-about-goals', 'bem-power-of-secondary-quests-in-gamified-design'],
		terms: ['goal', 'primary-goal', 'secondary-goal'],
		next: ['feedback', 'failure']
	},
	feedback: {
		symptom: { es: 'La gente no sabe cómo va', en: 'People don’t know how they are doing' },
		brain: ['feedback_bem', 'espectro_temporal_feedback', 'diseno_feedback_instruccional', 'arquitectura_canales_feedback', 'motor_estados_feedback'],
		driver: 'hedonism',
		reading: [
			{ label: 'Shute (2008). Focus on Formative Feedback', url: doi('10.3102/0034654307313795') },
			{ label: 'Kalyuga, Ayres, Chandler & Sweller (2003). The Expertise Reversal Effect', url: doi('10.1207/S15326985EP3801_4') }
		],
		posts: ['bem-feedback-its-all-about-interaction', 'bem-gamification-delayed-feedback-and-the-netflix-problem', 'bem-gamification-feedback-vs-game-status'],
		terms: ['feedback', 'feedback-loop', 'gfr'],
		next: ['points', 'loops']
	},
	loops: {
		symptom: { es: 'Llegan, ganan y no vuelven', en: 'They come, win and don’t return' },
		brain: ['bucles_juego_subframework', 'criterios_farming_loops', 'metodologia_producto_digital_saas'],
		driver: 'efficiency',
		reading: [],
		posts: ['designing-playful-core-loops', 'bem-gamification-learning-cycles-and-feedback-loops-part-1', 'bem-gamification-learning-cycles-and-feedback-loops-part-2'],
		terms: ['cycle-closer', 'functional-loop', 'ciclo-de-enganche'],
		next: ['incentives', 'learning']
	},
	points: {
		symptom: { es: 'Hay puntos y nadie sabe para qué', en: 'There are points and nobody knows why' },
		brain: ['points_design', 'pbl_como_lenguaje', 'ley_numeros_pequenos', 'factores_higienicos_diseno', 'lenguaje_senales_bem'],
		driver: 'discovery',
		reading: [],
		posts: ['lazy-gamification-vs-bem', 'bem-hygiene-factors-in-game-design-and-gamification'],
		terms: ['points-design', 'pbl', 'hygiene-factors'],
		next: ['competition', 'incentives']
	},
	incentives: {
		symptom: { es: 'Sólo participan cuando hay premio', en: 'They only join in when there is a prize' },
		brain: ['incentives_design', 'criterios_farming_loops', 'metas_diferidas', 'antipatron_waze_farming_prosocial'],
		driver: 'identity',
		reading: [
			{ label: 'Deci, Koestner & Ryan (1999). Extrinsic rewards and intrinsic motivation: a meta-analytic review', url: doi('10.1037/0033-2909.125.6.627') },
			{ label: 'Gneezy & Rustichini (2000). A Fine is a Price', url: doi('10.1086/468061') }
		],
		posts: ['bem-gamification-rewards-not-yours-to-give', 'lazy-gamification-vs-bem'],
		terms: ['incentives-design', 'farming', 'overjustification-effect'],
		next: ['points', 'metrics']
	},
	competition: {
		symptom: { es: 'Siempre ganan los mismos', en: 'The same people always win' },
		brain: ['competition_design', 'challenge_design', 'indefension_aprendida_bem', 'metodologia_rrhh_bem'],
		driver: 'relatedness',
		reading: [
			{ label: 'Schultz, Nolan, Cialdini, Goldstein & Griskevicius (2007). The Constructive, Destructive, and Reconstructive Power of Social Norms', url: doi('10.1111/j.1467-9280.2007.01917.x') }
		],
		posts: ['bem-gamification-skill-vs-chance', 'bem-gamification-challenges'],
		terms: ['competitor', 'learned-helplessness', 'toxicity'],
		next: ['points', 'failure']
	},
	failure: {
		symptom: { es: 'Se frustran y abandonan', en: 'They get frustrated and quit' },
		brain: ['fail_smart_framework', 'pilares_fallo_inteligente', 'paradoja_fallo_victoria', 'indefension_aprendida_bem'],
		driver: 'mastery',
		reading: [
			{ label: 'Kapur (2008). Productive Failure', url: doi('10.1080/07370000802212669') },
			{ label: 'Maier & Seligman (1976). Learned helplessness: Theory and evidence', url: doi('10.1037/0096-3445.105.1.3') }
		],
		posts: ['bem-gamification-interactive-failure', 'bem-gamification-paradox-early-victories-vs-failing-fast'],
		terms: ['fail-smart', 'learned-helplessness', 'friction'],
		next: ['onboarding', 'learning']
	},
	onboarding: {
		symptom: { es: 'Nadie entiende cómo se usa', en: 'Nobody understands how it works' },
		brain: ['onboarding_subframework', 'onboarding_y_andamiaje'],
		driver: 'discovery',
		reading: [
			{ label: 'Andersen et al. (2012). The impact of tutorials on games of varying complexity', url: doi('10.1145/2207676.2207687') },
			{ label: 'van de Pol, Volman & Beishuizen (2010). Scaffolding in Teacher–Student Interaction', url: doi('10.1007/s10648-010-9127-6') },
			{ label: 'Wood, Bruner & Ross (1976). The Role of Tutoring in Problem Solving', url: doi('10.1111/j.1469-7610.1976.tb00381.x') }
		],
		posts: ['gamifying-for-growth-scaffolding', 'bem-gamification-learning-the-game', 'bem-gamification-scaffolding-designer-skills'],
		terms: ['onboarding', 'scaffolding', 'fading'],
		next: ['learning', 'goals']
	},
	learning: {
		symptom: { es: 'Escuchan la clase y no practican', en: 'They listen to the class and never practise' },
		brain: ['bem_learning_framework', 'bucles_aprendizaje_ludico', 'metodologia_clases_gamificadas'],
		driver: 'mastery',
		reading: [
			{ label: 'Garris, Ahlers & Driskell (2002). Games, Motivation, and Learning: A Research and Practice Model', url: doi('10.1177/1046878102238607') },
			{ label: 'Gee (2003). What video games have to teach us about learning and literacy', url: doi('10.1145/950566.950595') }
		],
		posts: ['roblox-vs-gamification-misunderstood-purpose-gamified-learning', 'gamified-approach-to-learning-in-ai-age', 'bem-gamification-trivia-for-education-and-learning'],
		terms: ['bucle-de-aprendizaje-ludico-playful-learning-loop', 'learning-loop', 'interactivity'],
		next: ['failure', 'feedback']
	},
	metrics: {
		symptom: { es: 'El número sube y el resultado no', en: 'The number goes up and the result doesn’t' },
		brain: ['metrics_design', 'ley_goodhart_bem', 'conducta_vs_intencion', 'lente_tres_ejes_bem', 'feedback_rendimiento_habilidad'],
		driver: 'discovery',
		reading: [
			{ label: 'Campbell (1979). Assessing the impact of planned social change', url: doi('10.1016/0149-7189(79)90048-X') }
		],
		posts: ['bem-gamification-measuring-motivation-part-1', 'bem-gamification-measuring-motivation-part-2', 'systems-that-work-as-long-as-nobody-questions-them'],
		terms: ['goodhart-s-law', 'lente-de-tres-ejes', 'punto-de-contacto'],
		next: ['incentives', 'ai-adoption']
	},
	'ai-adoption': {
		symptom: { es: 'Dicen que sí y todo sigue igual', en: 'They say yes and nothing changes' },
		brain: ['identidad_adopcion_vs_bem', 'ai_adoption_moc', 'metodologia_rrhh_bem'],
		driver: 'empowerment',
		reading: [
			{ label: 'Harvard Business School Working Knowledge (2026). Why Employees Resist AI, and How Companies Can Win Them Over', url: 'https://www.library.hbs.edu/working-knowledge/why-employees-resist-ai-and-how-companies-can-win-them-over' }
		],
		posts: ['gamified-approach-to-learning-in-ai-age'],
		terms: ['behavior-change-schema', 'agency', 'approach-avoidance'],
		next: ['metrics', 'incentives']
	}
};

export const guideGroups: { id: string; name: { es: string; en: string }; topics: GuideSlug[] }[] = [
	{ id: 'base', name: { es: 'La base de cualquier sistema', en: 'The base of any system' }, topics: ['goals', 'feedback', 'loops'] },
	{ id: 'elementos', name: { es: 'Los elementos que todos piden', en: 'The elements everyone asks for' }, topics: ['points', 'incentives', 'competition'] },
	{ id: 'experiencia', name: { es: 'La experiencia de quien participa', en: 'The experience of the person taking part' }, topics: ['onboarding', 'failure', 'learning'] },
	{ id: 'despues', name: { es: 'Después de lanzar', en: 'After launch' }, topics: ['metrics', 'ai-adoption'] }
];
export const guideOrder: GuideSlug[] = guideGroups.flatMap((g) => g.topics);

export const guideIntro = {
	es: {
		seoTitle: 'Guía de diseño de gamificación BEM: metas, feedback, bucles, incentivos y más',
		seoDesc: 'Once temas para diseñar gamificación que se sostenga: metas, feedback, bucles, puntos, incentivos, competencia, onboarding, fallo seguro, aprendizaje, medición y adopción de IA. Cada uno con un ejercicio.',
		title: '¿Cómo se diseña gamificación que dure?',
		answer:
			'Se empieza por lo que la persona quiere lograr, no por los premios. La guía BEM recorre once decisiones de diseño, de las metas a la medición. Cada tema responde una pregunta concreta, trae un ejercicio para sentir el efecto y termina con una lista para revisar tu propio sistema.',
		symptomTitle: '¿Qué está pasando en tu sistema?',
		symptomLede: 'Escoge lo que más se parezca y te llevamos al tema que lo explica.',
		allTitle: 'Los once temas',
		reviewed: 'Revisado contra el BEM Brain',
		hyp: 'Todo lo que propone esta guía es una hipótesis de diseño: explica por qué algo podría funcionar y se prueba con las personas que lo van a usar. BEM no predice conductas.'
	},
	en: {
		seoTitle: 'BEM gamification design guide: goals, feedback, loops, incentives and more',
		seoDesc: 'Eleven topics for designing gamification that lasts: goals, feedback, loops, points, incentives, competition, onboarding, safe failure, learning, measurement and AI adoption. Each with an exercise.',
		title: 'How do you design gamification that lasts?',
		answer:
			'You start from what the person wants to achieve, not from the prizes. The BEM guide covers eleven design decisions, from goals to measurement. Each topic answers one concrete question, includes an exercise so you can feel the effect and ends with a checklist to review your own system.',
		symptomTitle: 'What is happening in your system?',
		symptomLede: 'Pick the closest match and we will take you to the topic that explains it.',
		allTitle: 'The eleven topics',
		reviewed: 'Reviewed against the BEM Brain',
		hyp: 'Everything this guide proposes is a design hypothesis: it explains why something might work, and it is tested with the people who will use it. BEM does not predict behaviour.'
	}
};
