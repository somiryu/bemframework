/* =========================================================================
   BEM vs. otros frameworks
   =========================================================================
   Antes vivían cinco comparativas completas detrás de un único <select> en
   /framework/compare: sólo la seleccionada llegaba al DOM, así que ninguna
   de las cinco era indexable ni citable por separado (auditoría SEO-02).
   "BEM vs Octalysis", "Hexad vs BEM" o "Hook Model critique" son consultas
   de alta intención que un comprador real escribiría — y no existían para
   ningún buscador ni LLM.

   Ahora cada framework tiene su propia ruta en /framework/compare/[slug],
   y el índice enlaza a las cinco. El contenido es el mismo que ya existía;
   sólo cambió dónde vive.
   ========================================================================= */

export type CompareSlug = 'octalysis' | 'hexad' | 'addie' | 'hook' | 'sdt';

export interface CompareEntry {
	slug: CompareSlug;
	name: { es: string; en: string };
	core: { es: string; en: string };
	praise: { es: string; en: string };
	critique: { es: string; en: string };
	resolution: { es: string; en: string };
	integration: { es: string; en: string };
	synergy: { es: string; en: string };
}

export const compareOrder: CompareSlug[] = ['octalysis', 'hexad', 'addie', 'hook', 'sdt'];

export const compareEntries: Record<CompareSlug, CompareEntry> = {
	octalysis: {
		slug: 'octalysis',
		name: { es: 'Octalysis (Yu-kai Chou)', en: 'Octalysis (Yu-kai Chou)' },
		core: {
			es: '8 impulsores centrales que moldean la motivación humana dentro de un octágono (White Hat vs. Black Hat, Cerebro Izquierdo vs. Derecho).',
			en: '8 Core Drives shaping human motivation inside an octagon (White Hat vs. Black Hat, Left vs. Right Brain).'
		},
		praise: {
			es: 'Capacidades de auditoría y mapeo visual extremadamente sólidas. La separación White Hat / Black Hat da una claridad conceptual excepcional para clasificar las presiones emocionales del usuario.',
			en: 'Extremely strong visual auditing and mapping capabilities. The White Hat vs. Black Hat drive separation provides exceptional conceptual clarity for classifying user emotional pressures.'
		},
		critique: {
			es: '1) Alto riesgo de mecánicas Black Hat coercitivas (escasez, pérdida) que mueven métricas a corto plazo pero generan ansiedad. 2) Se centra en ciencias del comportamiento (empujones y features extrínsecos) más que en arquitecturas de decisión y bucles de feedback. Octalysis se enfoca en mecánicas; BEM, en sistemas de decisión y feedback.',
			en: '1) High risk of coercive Black Hat mechanics (scarcity, loss) that drive short-term metrics but cause anxiety. 2) Centers primarily on behavioral sciences (extrinsic nudges/features) rather than gameful decision architectures and feedback loops. Octalysis focuses on mechanics, while BEM focuses on decision systems and feedback loops.'
		},
		resolution: {
			es: 'BEM se centra en "Ciclos de Aprendizaje con Sentido" y en el feedback como señal instructiva. Desacopla el progreso de los puntos-premio simples, evitando el agotamiento tipo Skinner al priorizar la autonomía y la competencia a largo plazo.',
			en: 'BEM focuses on "Meaningful Learning Loops" and feedback as instruction signals. It decouples progress from simple reward points, preventing Skinner-burnout by prioritizing long-term autonomy and competence.'
		},
		integration: {
			es: 'Usa la rejilla octagonal de Octalysis para auditar motivaciones en el brainstorming inicial, y después la gramática GFR de BEM para diseñar los estados de decisión, los bucles y las señales de interfaz subyacentes.',
			en: 'Use the Octalysis octagon grid to audit user motivations during early design brainstorming, then use the BEM GFR grammar to engineer the underlying decision states, loops, and interface feedback signals.'
		},
		synergy: {
			es: 'Octalysis identifica *por qué* un usuario quiere participar, y BEM diseña *cómo* el sistema conversa, evalúa y escala ese enganche de verdad sin recurrir a la coerción Black Hat.',
			en: 'Octalysis identifies *why* a user wants to engage, and BEM designs *how* the software actually converses, evaluates, and dynamically scaffolds that engagement without Skinner-box coercion.'
		}
	},
	hexad: {
		slug: 'hexad',
		name: { es: 'Hexad de Gamificación (Andrzej Marczewski)', en: 'Gamification Hexad (Andrzej Marczewski)' },
		core: {
			es: '6 tipos de usuario (Triunfadores, Sociales, Filántropos, Espíritus Libres, Jugadores, Disruptores) motivados por vectores intrínsecos y extrínsecos.',
			en: '6 User Types (Achievers, Socializers, Philanthropists, Free Spirits, Players, Disruptors) motivated by intrinsic/extrinsic vectors.'
		},
		praise: {
			es: 'Muy centrado en el usuario. Reconoce que las personas no son monolíticas y combinan distintas motivaciones (autonomía, vinculación, propósito). Perfecto para perfilar audiencias.',
			en: 'Highly user-centric. Acknowledges that individuals are not monolithic and display varying combinations of motivations (autonomy, relatedness, purpose). Perfect for persona profiling.'
		},
		critique: {
			es: 'Se centra sobre todo en categorizar jugadores. No da a los diseñadores los bucles de ingeniería estructural — cómo las acciones se conectan al estado del sistema y a los códigos de feedback — que hacen falta para construir el software mismo.',
			en: 'Focuses heavily on categorizing players. It does not provide designers with the structural engineering loops (how actions connect to system state and feedback codes) required to build the software itself.'
		},
		resolution: {
			es: 'BEM conecta el perfilamiento de jugadores con la arquitectura del sistema. Mapea la gramática GFR (Metas, Feedback, Recompensa), traduciendo arquetipos de jugador — como el Escalador o el Hacker — en acciones de micro-objetivo concretas e interfaces legibles.',
			en: 'BEM bridges player profiling with system architecture. It maps the GFR (Goals, Feedback, Rewards) grammar, converting player archetypes (e.g. Climber, Hacker) directly into micro-objective actions and legible interfaces.'
		},
		integration: {
			es: 'Perfila a tus usuarios con las escalas del Hexad durante el análisis de audiencia. Después, mapea esos tipos directamente a los 7 motivadores intrínsecos de BEM para construir objetivos a la medida de cada uno.',
			en: 'Profile your users using the Hexad scales during target audience analysis. Then, map Hexad user types directly to BEM’s 7 Intrinsic Motivators to build custom objectives tailored to each type.'
		},
		synergy: {
			es: 'El Hexad garantiza que sepas *para quién* diseñas, mientras que BEM garantiza que tu software ofrezca las *micro-conversaciones* y la gramática de puntos exactas que esos usuarios necesitan para prosperar.',
			en: 'Hexad guarantees you know *who* you are designing for, while BEM guarantees your software provides the exact *micro-conversations* and points grammar that those users require to thrive.'
		}
	},
	addie: {
		slug: 'addie',
		name: { es: 'Modelo ADDIE (Diseño Instruccional)', en: 'ADDIE Model (Instructional Design)' },
		core: {
			es: 'Ciclo educativo lineal de 5 fases: Análisis, Diseño, Desarrollo, Implementación, Evaluación.',
			en: 'Linear 5-phase educational cycle: Analysis, Design, Development, Implementation, Evaluation.'
		},
		praise: {
			es: 'Un rigor pedagógico y estructural formidable. Excelente para mapear matrices curriculares completas y establecer estándares de aprendizaje claros.',
			en: 'Incredible pedagogical and structural rigor. Excellent for mapping out comprehensive curricular matrices and establishing clear learning standards.'
		},
		critique: {
			es: 'Muy rígido y monolítico. Opera bajo pistas de progreso lineales donde se espera que todos los alumnos avancen de forma sincrónica, sin los ciclos lúdicos de prueba, fallo manejable e iteración rápida.',
			en: 'Very rigid and monolithic. Operates under linear progress tracks where all students are expected to move synchronously, lacking the play-based cycles of trial, manageable failure, and rapid iteration.'
		},
		resolution: {
			es: 'BEM introduce "Ciclos Lúdicos de Aprendizaje" (micro-conversaciones de 1 a 5 minutos) y una "Medición Universal". Normaliza el error como un driver central, permitiendo rutas no lineales de exploración y maestría a ritmo propio.',
			en: 'BEM introduces "Ludic Learning Cycles" (1-5 min micro-conversations) and "Universal Measurement". It normalizes error as a core driver, allowing non-linear paths of exploration and self-paced mastery.'
		},
		integration: {
			es: 'Conserva el macro-modelo ADDIE para el cumplimiento organizacional y la planeación de hitos, pero sustituye las fases de "Diseño" y "Desarrollo" por bucles lúdicos BEM, micro-objetivos y ciclos de andamiaje.',
			en: 'Keep the macro-ADDIE model for organizational compliance and milestone planning, but replace the "Design" and "Development" phases with BEM ludic loops, micro-objectives, and scaffolding cycles.'
		},
		synergy: {
			es: 'ADDIE aporta la gobernanza educativa de alto nivel y la validez académica, mientras que BEM inyecta el engagement interactivo a nivel micro que mantiene a los estudiantes participando de verdad.',
			en: 'ADDIE provides the high-level educational governance and academic validity, while BEM injects the micro-level interactive engagement that keeps students actively participating.'
		}
	},
	hook: {
		slug: 'hook',
		name: { es: 'Modelo Hook (Nir Eyal)', en: 'Hook Model (Nir Eyal)' },
		core: {
			es: 'Bucle de formación de hábito en 4 pasos: Disparador, Acción, Recompensa Variable, Inversión.',
			en: '4-step habit-forming loop: Trigger, Action, Variable Reward, Investment.'
		},
		praise: {
			es: 'Muy eficaz para construir hábitos de producto y engagement a corto plazo. Excelente para alinear los ganchos del producto con el comportamiento automático del usuario.',
			en: 'Highly effective at building product habits and short-term engagement. Excellent at aligning product hooks with automatic user behavior.'
		},
		critique: {
			es: 'Depende en gran medida de esquemas de recompensa variable (que imitan a las máquinas tragamonedas). Esta manipulación extrínseca puede degradar la autonomía intrínseca, causando fatiga, erosión de confianza y comportamientos adictivos.',
			en: 'Relies heavily on variable reward schedules (which mimic gambling slot machines). This extrinsic manipulation can degrade intrinsic autonomy, causing user fatigue, trust decay, and addictive behaviors.'
		},
		resolution: {
			es: 'BEM rechaza el soborno de recompensa variable manipuladora. Se alinea con la Teoría de la Integración Organísmica (OIT) para diseñar "objetivos integrados". Las recompensas no son zanahorias externas; son multiplicadores funcionales que enriquecen el juego siguiente.',
			en: 'BEM rejects manipulative variable bribes. It aligns with Organismic Integration Theory (OIT) to design "integrated objectives". Rewards are not external carrots; they are functional multipliers that enrich subsequent play.'
		},
		integration: {
			es: 'Usa los disparadores del Hook para invitar a las primeras acciones de onboarding, pero sustituye los esquemas de recompensa variable por la taxonomía de BEM de "Puntos como Gramática" (como Puntajes de Habilidad y de Exploración) para fomentar la Competencia.',
			en: 'Use Hook’s triggers to invite initial onboarding actions, but replace variable reward schedules with BEM’s "Points as Grammar" taxonomy (like Skill Scores and Exploration Scores) to foster Competence.'
		},
		synergy: {
			es: 'Hook crea la entrada inmediata al bucle y los hábitos de enganche, mientras que BEM transforma ese hábito en maestría voluntaria profunda, sentido y retención no adictiva a largo plazo.',
			en: 'Hook creates the immediate loop entry and habit hooks, while BEM transforms that habit into deep, voluntary mastery, meaning, and non-addictive long-term retention.'
		}
	},
	sdt: {
		slug: 'sdt',
		name: {
			es: 'Teoría de la Autodeterminación (Deci & Ryan)',
			en: 'Self-Determination Theory (Deci & Ryan)'
		},
		core: {
			es: 'Marco psicológico que sostiene que el crecimiento humano requiere tres necesidades básicas: Autonomía, Competencia y Vinculación.',
			en: 'Psychological framework asserting that human growth requires three basic needs: Autonomy, Competence, and Relatedness.'
		},
		praise: {
			es: 'El fundamento empírico definitivo de la motivación intrínseca. Basado en décadas de investigación psicológica clínica que valida la necesidad humana de autodeterminación.',
			en: 'The definitive empirical foundation of intrinsic motivation. Grounded in decades of clinical psychological research validating the human need for self-determination.'
		},
		critique: {
			es: 'Un modelo psicológico muy teórico. No traduce estas necesidades psicológicas de alto nivel en estructuras de código concretas, variables de interfaz ni acciones de juego específicas para quienes desarrollan software.',
			en: 'A highly theoretical psychology model. It does not translate these high-level psychological needs into practical code structures, UI variables, or concrete game actions for software developers.'
		},
		resolution: {
			es: 'BEM funciona como un puente operativo. Traduce la Competencia en "curvas de Maestría", la Autonomía en "arquitectura de decisiones de sandbox" y la Vinculación en "vectores de confianza social entre pares", convirtiendo la psicología en ingeniería de software.',
			en: 'BEM serves as an operational bridge. It translates Competence into "Mastery curves", Autonomy into "Sandbox choice architecture", and Relatedness into "Social peer trust vectors", tokenizing psychology into software engineering.'
		},
		integration: {
			es: 'Usa la SDT como tu norte psicológico para justificar y auditar el sistema. Usa BEM para implementar la gramática de puntos exacta, los estados visuales de interfaz y los algoritmos de encadenamiento de objetivos.',
			en: 'Use SDT as your psychological North Star to justify and audit the system. Use BEM to implement the exact points grammar, visual interface states, and objective-chaining algorithms.'
		},
		synergy: {
			es: 'La SDT aporta la validación científica de los objetivos intrínsecos de BEM, mientras que BEM aporta los planos de ingeniería para desplegar realmente la SDT dentro de plataformas digitales modernas.',
			en: 'SDT provides the scientific validation of BEM’s intrinsic goals, while BEM provides the engineering blueprints to actually deploy SDT inside modern digital platforms.'
		}
	}
};
