/* =========================================================================
   BEM frente a otros frameworks
   =========================================================================
   Investigado el 2026-12-22: textos de los autores cuando son públicos,
   resúmenes y abstracts en el resto (cada ficha lista sus fuentes).

   Reglas:
   · Cada modelo se describe como lo describe su autor, no como lo resume su
     crítica. `myth` corrige la lectura injusta más común.
   · Los límites llevan fuente, o se marcan como lectura de BEM.
   · `bridge` traduce conceptos a drivers. Octalysis y SDT siguen
     01_conceptos_core/mapeo_adjetivos.md del BEM Brain; las de MDA y
     Hexad las aprobó Javier Velásquez el 2026-12-22.
   · `brief` es un encargo ilustrativo, el mismo para todos.
   · «Recompensa» sólo en sentido neurológico. El «variable reward» de Eyal se
     cita con su nombre original.
   ========================================================================= */
import type { DriverSlug } from './drivers';

export type CompareSlug = 'octalysis' | 'hexad' | 'werbach' | 'mda' | 'sdt' | 'hook' | 'addie';
export type T = { es: string; en: string };

export const COMPARE_REVIEWED_AT = '2026-12-22';

export interface Bridge {
	theirs: T;
	bem: T;
	drivers?: DriverSlug[];
}

export interface CompareEntry {
	slug: CompareSlug;
	name: T;
	short: string;
	author: string;
	year: string;
	/** Qué clase de herramienta es. */
	kind: T;
	/** La pregunta que ayuda a responder. */
	question: T;
	/** Definición citable. */
	core: T;
	strengths: T[];
	limits: T[];
	myth: { claim: T; fact: T };
	evidence: T;
	/** Resumen de una línea para la tabla. */
	evidenceShort: T;
	missing: T;
	useWhen: T[];
	bemWhen: T[];
	together: T[];
	brief: T;
	bridge: Bridge[];
	bridgeNote?: T;
	sources: { label: string; url: string }[];
}

const t = (es: string, en: string): T => ({ es, en });

export const compareOrder: CompareSlug[] = ['octalysis', 'hexad', 'werbach', 'mda', 'sdt', 'hook', 'addie'];

export const compareEntries: Record<CompareSlug, CompareEntry> = {
	octalysis: {
		slug: 'octalysis',
		name: t('Octalysis', 'Octalysis'),
		short: 'Octalysis',
		author: 'Yu-kai Chou',
		year: '2012',
		kind: t('Mapa de motivaciones para auditar y proponer', 'A motivation map for auditing and ideation'),
		question: t('¿Qué impulsos activa este producto y cuáles ignora?', 'Which drives does this product trigger, and which does it ignore?'),
		core: t(
			'Octalysis es un framework de Yu-kai Chou que ubica ocho impulsos motivacionales en un octágono. Los de arriba (White Hat) hacen sentir capaz a la persona, los de abajo (Black Hat) la presionan. El lado izquierdo apunta a metas externas y el derecho al disfrute de la actividad.',
			'Octalysis is Yu-kai Chou’s framework that places eight motivational drives on an octagon. The upper ones (White Hat) make people feel capable, the lower ones (Black Hat) put pressure on them. The left side points to external goals and the right side to enjoyment of the activity.'
		),
		strengths: [
			t('Un diagnóstico visual que un equipo entiende en una reunión.', 'A visual diagnosis a team can grasp in one meeting.'),
			t('Distingue motivar de presionar, y le pone nombre a esa diferencia.', 'It separates motivating from pressuring, and gives that difference a name.'),
			t('Un catálogo de más de cien elementos de juego asociados a los impulsos.', 'A catalogue of over a hundred game elements mapped to the drives.')
		],
		limits: [
			t(
				'Un estudio de la Universidad de Siegen (2022) encontró que suele usarse de forma simplificada, que puede abrumar a quien empieza y que aún necesita validación empírica.',
				'A University of Siegen study (2022) found that it is often used in simplified form, can overwhelm newcomers and still needs empirical validation.'
			),
			t(
				'En ese mismo estudio, varios estudiantes creyeron que sumar elementos a cada impulso mejora la experiencia. El framework no lo dice, pero el octágono invita a «llenarlo».',
				'In the same study, several students assumed that adding elements to every drive improves the experience. The framework does not say so, but the octagon invites you to “fill it in”.'
			),
			t(
				'Lectura de BEM: dice qué impulso falta, y deja al diseñador la secuencia de metas, señales y decisiones que lo haría aparecer.',
				'BEM’s reading: it tells you which drive is missing, and leaves the designer to work out the sequence of goals, signals and decisions that would bring it about.'
			)
		],
		myth: {
			claim: t('«Octalysis promueve la manipulación.»', '“Octalysis promotes manipulation.”'),
			fact: t(
				'Chou separa a propósito los impulsos que empoderan de los que presionan, para que el diseñador sepa cuáles está usando. El riesgo está en usar los segundos sin decirlo.',
				'Chou deliberately separates the drives that empower from those that pressure, so designers know which ones they are using. The risk lies in using the latter without admitting it.'
			)
		},
		evidence: t(
			'Muy usado en la práctica. El estudio de Siegen revisó 78 trabajos que lo mencionan, lo probó con diez estudiantes de maestría y pidió validación empírica. Su propio alcance es pequeño.',
			'Widely used in practice. The Siegen study reviewed 78 papers that mention it, tried it with ten master’s students and called for empirical validation. Its own scope is small.'
		),
		evidenceShort: t('Práctica extendida, falta validación empírica', 'Widespread practice, empirical validation pending'),
		missing: t('Cómo se conectan metas, señales y decisiones', 'How goals, signals and decisions connect'),
		useWhen: [
			t('Tienes un producto andando y quieres saber por qué no engancha.', 'You have a live product and want to know why it does not engage.'),
			t('Necesitas muchas ideas en poco tiempo.', 'You need many ideas in little time.')
		],
		bemWhen: [
			t('Ya sabes qué motivación buscas y tienes que diseñar el sistema.', 'You know which motivation you are after and have to design the system.'),
			t('El resultado debe durar cuando se acaben los premios.', 'The result has to last once the prizes run out.')
		],
		together: [
			t('Audita el producto con el octágono.', 'Audit the product with the octagon.'),
			t('Traduce los impulsos fuertes y débiles a drivers BEM.', 'Translate the strong and weak drives into BEM drivers.'),
			t('Diseña el ciclo de meta y feedback del driver que elegiste.', 'Design the goal and feedback cycle for the driver you chose.')
		],
		brief: t(
			'Muestra que el curso vive de la pérdida: «si no lo haces, te sancionan». Falta todo lo que está arriba en el octágono.',
			'It shows the course runs on loss: “skip it and you get sanctioned”. Everything on the upper half of the octagon is missing.'
		),
		bridge: [
			{ theirs: t('Significado épico y llamado', 'Epic Meaning & Calling'), bem: t('El motivo de largo plazo: contribuir a algo mayor.', 'The long-term reason: contributing to something larger.'), drivers: ['identity'] },
			{ theirs: t('Desarrollo y logro', 'Development & Accomplishment'), bem: t('Progreso que se nota en lo que ahora puedes hacer.', 'Progress you can see in what you are now able to do.'), drivers: ['mastery'] },
			{ theirs: t('Creatividad y feedback', 'Empowerment of Creativity & Feedback'), bem: t('Probar, combinar y ver qué pasa.', 'Trying, combining and seeing what happens.'), drivers: ['discovery'] },
			{ theirs: t('Propiedad y posesión', 'Ownership & Possession'), bem: t('Decidir sobre lo propio y darle forma.', 'Deciding over what is yours and shaping it.'), drivers: ['empowerment'] },
			{ theirs: t('Influencia social', 'Social Influence & Relatedness'), bem: t('Confianza y cuidado, además de comparación.', 'Trust and care, beyond comparison.'), drivers: ['relatedness'] },
			{ theirs: t('Escasez e impaciencia', 'Scarcity & Impatience'), bem: t('Administrar un recurso limitado.', 'Managing a limited resource.'), drivers: ['efficiency'] },
			{ theirs: t('Imprevisibilidad y curiosidad', 'Unpredictability & Curiosity'), bem: t('La incertidumbre que invita a explorar.', 'The uncertainty that invites exploration.'), drivers: ['discovery'] },
			{ theirs: t('Pérdida y evasión', 'Loss & Avoidance'), bem: t('Proteger lo invertido.', 'Protecting what you have invested.'), drivers: ['efficiency'] }
		],
		bridgeNote: t(
			'Chou menciona además un noveno impulso «oculto», la sensación. En BEM ese lugar lo ocupa Placer, un driver visible como los demás.',
			'Chou also mentions a ninth “hidden” drive, sensation. In BEM that place belongs to Pleasure, a driver as visible as the rest.'
		),
		sources: [
			{ label: 'Yu-kai Chou · The Octalysis Framework', url: 'https://yukaichou.com/gamification-examples/octalysis-complete-gamification-framework/' },
			{ label: 'Weber, Grönewald y Ludwig (2022) · GamiFIN', url: 'https://ceur-ws.org/Vol-3147/paper8.pdf' }
		]
	},

	hexad: {
		slug: 'hexad',
		name: t('Hexad', 'Hexad'),
		short: 'Hexad',
		author: 'Andrzej Marczewski',
		year: '2012',
		kind: t('Modelo de usuarios con cuestionario', 'User model with a questionnaire'),
		question: t('¿Para quiénes estoy diseñando y a quién dejo por fuera?', 'Who am I designing for, and who am I leaving out?'),
		core: t(
			'Hexad describe seis orientaciones motivacionales presentes en casi cualquier grupo: filántropo, socializador, espíritu libre, triunfador, jugador y disruptor. Lo creó Andrzej Marczewski, y tiene una escala publicada para medirlas.',
			'Hexad describes six motivational orientations found in almost any group: philanthropist, socialiser, free spirit, achiever, player and disruptor. It was created by Andrzej Marczewski, and there is a published scale to measure them.'
		),
		strengths: [
			t('Es el modelo de esta lista hecho para gamificación con mejor instrumento de medición.', 'Of the gamification-specific models on this list, it has the best measuring instrument.'),
			t('Le recuerda al diseñador que no todos se parecen a él.', 'It reminds designers that not everyone is like them.'),
			t('Separa ayudar a otros de estar con otros, dos cosas que se diseñan distinto.', 'It separates helping others from being with others, two things you design for differently.')
		],
		limits: [
			t(
				'La medición no funciona igual en todas partes: un estudio con adolescentes neerlandeses no confirmó la validez de la escala, y otro con adultos brasileños recomendó ajustes.',
				'Measurement does not hold equally everywhere: a study with Dutch adolescents could not confirm the scale’s validity, and one with Brazilian adults recommended adjustments.'
			),
			t(
				'El propio autor señala que el disruptor es la subescala menos estable.',
				'The author himself notes that disruptor is the least stable subscale.'
			),
			t(
				'Lectura de BEM: conocer la mezcla de personas no define qué pasa en el minuto uno, en la primera semana o después de un error.',
				'BEM’s reading: knowing the mix of people does not define what happens in minute one, in the first week or after a mistake.'
			)
		],
		myth: {
			claim: t('«Hexad clasifica a la gente en seis tipos.»', '“Hexad sorts people into six types.”'),
			fact: t(
				'Marczewski lo presenta como orientaciones, no como tipos de personalidad: casi la mitad de quienes toman su test no encaja con claridad en una sola.',
				'Marczewski presents them as orientations, not personality types: almost half of those who take his test do not fit cleanly into just one.'
			)
		},
		evidence: t(
			'Escala de 24 ítems publicada en 2016 y validada en inglés y español en 2019. La versión corta, Hexad-12 (2023), se probó con 1.101 personas y ajusta mejor que la original. Las réplicas en otras poblaciones son mixtas.',
			'A 24-item scale published in 2016 and validated in English and Spanish in 2019. The short version, Hexad-12 (2023), was tested with 1,101 people and fits better than the original. Replications in other populations are mixed.'
		),
		evidenceShort: t('Escala validada, réplicas mixtas', 'Validated scale, mixed replications'),
		missing: t('Qué vive cada persona a lo largo del tiempo', 'What each person goes through over time'),
		useWhen: [
			t('Vas a investigar una audiencia grande y necesitas datos comparables.', 'You are researching a large audience and need comparable data.'),
			t('Sospechas que tu sistema sólo le habla a un tipo de usuario.', 'You suspect your system only speaks to one kind of user.')
		],
		bemWhen: [
			t('La misma persona cambia de motivo según el momento, y el diseño debe acompañarla.', 'The same person changes motives as things unfold, and the design has to keep up.'),
			t('Necesitas pasar del perfil a metas, señales y consecuencias.', 'You need to go from profile to goals, signals and consequences.')
		],
		together: [
			t('Aplica Hexad-12 a una muestra de tu audiencia.', 'Run Hexad-12 with a sample of your audience.'),
			t('Convierte la mezcla en una hipótesis: qué drivers pesan más y en qué momento.', 'Turn the mix into a hypothesis: which drivers matter most, and when.'),
			t('Prueba esa hipótesis con un prototipo. Lo que la gente hace corrige lo que dijo.', 'Test that hypothesis with a prototype. What people do corrects what they said.')
		],
		brief: t(
			'Descubre que entre los operarios hay veteranos con ganas de enseñar. Hoy el curso no les da ningún papel.',
			'It reveals that some operators are veterans who want to teach. Today the course gives them no role.'
		),
		bridge: [
			{ theirs: t('Filántropo', 'Philanthropist'), bem: t('Ayudar por convicción. Pagar esa ayuda puede dañarla.', 'Helping out of conviction. Paying for that help can damage it.'), drivers: ['identity'] },
			{ theirs: t('Socializador', 'Socialiser'), bem: t('Pertenecer y ser visto por otros.', 'Belonging and being seen by others.'), drivers: ['relatedness'] },
			{ theirs: t('Espíritu libre', 'Free Spirit'), bem: t('Explorar a su manera: curiosidad y autonomía a la vez.', 'Exploring their own way: curiosity and autonomy at once.'), drivers: ['discovery', 'empowerment'] },
			{ theirs: t('Triunfador', 'Achiever'), bem: t('Volverse más capaz.', 'Becoming more capable.'), drivers: ['mastery'] },
			{ theirs: t('Jugador', 'Player'), bem: t('Calcular si el esfuerzo vale lo que entrega.', 'Working out whether the effort is worth what it yields.'), drivers: ['efficiency'] },
			{ theirs: t('Disruptor', 'Disruptor'), bem: t('Cambiar el sistema. Necesita una vía legítima para influir.', 'Changing the system. They need a legitimate way to influence it.'), drivers: ['empowerment', 'identity'] }
		],
		sources: [
			{ label: 'Marczewski · Hexad', url: 'https://www.gamified.uk/user-types/' },
			{ label: 'Tondello et al. (2019) · inglés y español', url: 'https://uwspace.uwaterloo.ca/items/9211e9ec-d7c9-40f1-8073-fabf2c98e7eb' },
			{ label: 'Krath et al. (2023) · Hexad-12', url: 'https://cris.fau.de/publications/307386040' },
			{ label: 'Validación en Brasil, adultos (2022)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8940910/' },
			{ label: 'Validación en Brasil, adolescentes (2023)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10616289/' }
		]
	},

	werbach: {
		slug: 'werbach',
		name: t('6D de Werbach y Hunter', 'Werbach & Hunter’s 6D'),
		short: '6D',
		author: 'Kevin Werbach, Dan Hunter',
		year: '2012',
		kind: t('Proceso de diseño en seis pasos', 'A six-step design process'),
		question: t('¿En qué orden llevo un proyecto de gamificación?', 'In what order do I run a gamification project?'),
		core: t(
			'6D es el proceso de seis pasos del libro «For the Win», de Kevin Werbach y Dan Hunter: definir objetivos de negocio, delinear conductas, describir a los jugadores, diseñar ciclos de actividad, no olvidar la diversión y escoger las herramientas.',
			'6D is the six-step process from the book “For the Win” by Kevin Werbach and Dan Hunter: define business objectives, delineate target behaviours, describe your players, devise activity loops, don’t forget the fun, and deploy the appropriate tools.'
		),
		strengths: [
			t('Empieza por el objetivo y deja las herramientas para el final.', 'It starts with the objective and leaves the tools for last.'),
			t('Fácil de explicar a un comité: cada paso tiene un entregable.', 'Easy to explain to a committee: each step has a deliverable.'),
			t('Su «pirámide de elementos» ordena dinámicas, mecánicas y componentes.', 'Its “pyramid of elements” sorts dynamics, mechanics and components.')
		],
		limits: [
			t(
				'Una revisión sistemática de 2017 partió de 2.314 trabajos y analizó 40 frameworks de diseño: existen muchos procesos, y escoger el adecuado para el contexto sigue siendo decisivo.',
				'A 2017 systematic review started from 2,314 works and analysed 40 on design frameworks: there are many processes, and choosing the right one for the context remains decisive.'
			),
			t(
				'Lectura de BEM: «no olvides la diversión» aparece como paso cinco. En BEM la experiencia que se quiere provocar se define antes que cualquier mecánica.',
				'BEM’s reading: “don’t forget the fun” comes in as step five. In BEM, the experience you want to create is defined before any mechanic.'
			)
		],
		myth: {
			claim: t('«Es el modelo de puntos, insignias y tablas.»', '“It is the points, badges and leaderboards model.”'),
			fact: t(
				'Werbach ha dicho lo contrario: en un buen juego, los puntos y las tablas no son lo que importa.',
				'Werbach has said the opposite: in a good game, points and leaderboards are not what really matters.'
			)
		},
		evidence: t(
			'Lo respaldan un libro de Wharton y un curso en línea muy difundido. No encontramos un estudio que mida el efecto de seguir los seis pasos.',
			'It is backed by a Wharton book and a widely taken online course. We found no study measuring the effect of following the six steps.'
		),
		evidenceShort: t('Muy enseñado, efecto sin medir', 'Widely taught, effect unmeasured'),
		missing: t('Cómo se diseña la experiencia que sostiene cada paso', 'How to design the experience behind each step'),
		useWhen: [
			t('Es tu primer proyecto y necesitas un orden claro.', 'It is your first project and you need a clear order.'),
			t('Tienes que alinear a varias áreas antes de diseñar.', 'You have to align several departments before designing.')
		],
		bemWhen: [
			t('Ya hiciste los pasos y el sistema se siente como una tarea con puntos.', 'You followed the steps and the system feels like a chore with points.'),
			t('Necesitas criterio para escoger un ciclo y descartar otro.', 'You need criteria to pick one loop and discard another.')
		],
		together: [
			t('Usa los tres primeros pasos como carta del proyecto.', 'Use the first three steps as your project charter.'),
			t('En el cuarto, diseña cada ciclo con la gramática GFR y un driver explícito.', 'In the fourth, design each loop with the GFR grammar and an explicit driver.'),
			t('Antes del sexto, apaga los premios en el prototipo y mira qué queda.', 'Before the sixth, switch off the prizes in the prototype and see what remains.')
		],
		brief: t(
			'Obliga a decir qué se busca: ¿certificados completos, o menos incidentes? Son dos proyectos distintos.',
			'It forces you to say what you want: completed certificates, or fewer incidents? Those are two different projects.'
		),
		bridge: [
			{ theirs: t('1 · Definir objetivos de negocio', '1 · Define business objectives'), bem: t('Coincide: sin resultado esperado no hay diseño.', 'Same starting point: no expected result, no design.') },
			{ theirs: t('2 · Delinear conductas', '2 · Delineate target behaviours'), bem: t('Behavior: ¿por qué lo haría alguien por voluntad propia?', 'Behavior: why would anyone do this of their own free will?') },
			{ theirs: t('3 · Describir a los jugadores', '3 · Describe your players'), bem: t('Hipótesis de drivers, que cambian con el momento.', 'Driver hypotheses, which change as things unfold.') },
			{ theirs: t('4 · Diseñar ciclos de actividad', '4 · Devise activity loops'), bem: t('Experience: la gramática GFR de metas y feedback.', 'Experience: the GFR grammar of goals and feedback.') },
			{ theirs: t('5 · No olvidar la diversión', '5 · Don’t forget the fun'), bem: t('Pasa al principio: la emoción buscada guía lo demás.', 'Moves to the start: the intended emotion guides the rest.') },
			{ theirs: t('6 · Escoger herramientas', '6 · Deploy the tools'), bem: t('También al final. Se suma Meaning: qué queda después.', 'Also last. Meaning is added: what remains afterwards.') }
		],
		sources: [
			{ label: 'Wharton · For the Win', url: 'https://knowledge.wharton.upenn.edu/article/for-the-win/' },
			{ label: 'Los seis pasos, resumidos en Game Developer', url: 'https://www.gamedeveloper.com/design/gamification-design-framework-the-sma-model' },
			{ label: 'Mora, Riera, González y Arnedo-Moreno (2017)', url: 'https://openaccess.uoc.edu/handle/10609/70085' }
		]
	},

	mda: {
		slug: 'mda',
		name: t('MDA', 'MDA'),
		short: 'MDA',
		author: 'Robin Hunicke, Marc LeBlanc, Robert Zubek',
		year: '2004',
		kind: t('Lente formal de diseño de juegos', 'A formal lens for game design'),
		question: t('¿Cómo pasan las reglas a convertirse en emoción?', 'How do rules turn into emotion?'),
		core: t(
			'MDA analiza un juego en tres capas: mecánicas (las reglas), dinámicas (lo que ocurre cuando alguien juega) y estéticas (la emoción que aparece). El diseñador construye desde las reglas; el jugador vive primero la emoción.',
			'MDA analyses a game in three layers: mechanics (the rules), dynamics (what happens when someone plays) and aesthetics (the emotion that emerges). Designers build from the rules; players meet the emotion first.'
		),
		strengths: [
			t('Explica por qué un cambio pequeño en una regla altera toda la experiencia.', 'It explains why a small rule change alters the whole experience.'),
			t('Invita a partir de la experiencia y no de la lista de funciones.', 'It encourages starting from the experience, not the feature list.'),
			t('Cambia la palabra «divertido» por ocho formas concretas de disfrute.', 'It replaces the word “fun” with eight concrete kinds of enjoyment.')
		],
		limits: [
			t(
				'Wolfgang Walk, diseñador de juegos, sostiene que no ofrece lugar para el diseño narrativo. Con Görlich y Barrett propuso una revisión llamada DDE (2017).',
				'Game designer Wolfgang Walk argues it leaves no place for narrative design. With Görlich and Barrett he proposed a revision called DDE (2017).'
			),
			t(
				'Lectura de BEM: nació para juegos que la gente elige jugar. En una empresa o un aula hay que resolver antes por qué alguien querría entrar.',
				'BEM’s reading: it was made for games people choose to play. In a company or a classroom you first have to solve why anyone would want in.'
			)
		],
		myth: {
			claim: t('«MDA dice que hay que empezar por las mecánicas.»', '“MDA says you should start with mechanics.”'),
			fact: t(
				'El artículo original pide mirar en los dos sentidos y empieza su propio análisis por las estéticas. BEM toma ese camino y lo vuelve regla.',
				'The original paper asks you to look in both directions and starts its own analysis with aesthetics. BEM takes that path and makes it a rule.'
			)
		},
		evidence: t(
			'Es un marco conceptual, no una teoría que prediga resultados. Se enseña en escuelas de diseño de juegos desde hace dos décadas.',
			'It is a conceptual framework, not a theory that predicts results. It has been taught in game design schools for two decades.'
		),
		evidenceShort: t('Marco conceptual, base de la disciplina', 'Conceptual framework, a cornerstone of the discipline'),
		missing: t('Por qué alguien entraría si no es un juego', 'Why anyone would join when it is not a game'),
		useWhen: [
			t('Diseñas un juego, digital o de mesa, y quieres ajustar reglas.', 'You are designing a game, digital or tabletop, and want to tune rules.'),
			t('El equipo discute mecánicas sin acordar qué debe sentirse.', 'The team argues about mechanics without agreeing on how it should feel.')
		],
		bemWhen: [
			t('El sistema vive fuera de un juego: trabajo, estudio, salud, servicio.', 'The system lives outside a game: work, study, health, service.'),
			t('Tienes que sostener la experiencia durante meses.', 'You have to sustain the experience for months.')
		],
		together: [
			t('Define la estética: qué debería sentir la persona y con qué driver.', 'Define the aesthetics: what the person should feel, and through which driver.'),
			t('Traza la dinámica: cómo evoluciona desde el inicio hasta el uso experto.', 'Map the dynamics: how it evolves from first contact to expert use.'),
			t('Escoge al final las mecánicas, y descarta las que rompen ese driver.', 'Pick mechanics last, and drop those that break that driver.')
		],
		brief: t(
			'Cambia la pregunta de «¿qué quiz ponemos?» a «¿qué debe sentir alguien frente a una válvula mal cerrada?».',
			'It shifts the question from “which quiz do we add?” to “what should someone feel in front of a badly closed valve?”.'
		),
		bridge: [
			{ theirs: t('Sensación', 'Sensation'), bem: t('Placer sensorial.', 'Sensory pleasure.'), drivers: ['hedonism'] },
			{ theirs: t('Fantasía', 'Fantasy'), bem: t('Ser alguien dentro de otro mundo.', 'Being someone in another world.'), drivers: ['identity'] },
			{ theirs: t('Narrativa', 'Narrative'), bem: t('Una historia en la que tu papel importa.', 'A story in which your role matters.'), drivers: ['identity'] },
			{ theirs: t('Reto', 'Challenge'), bem: t('Superar algo difícil y alcanzable.', 'Overcoming something hard but within reach.'), drivers: ['mastery'] },
			{ theirs: t('Compañerismo', 'Fellowship'), bem: t('El vínculo se diseña con verbos: intercambiar, aliarse.', 'Bonds are designed through verbs: trading, allying.'), drivers: ['relatedness'] },
			{ theirs: t('Descubrimiento', 'Discovery'), bem: t('Territorio por revelar.', 'Territory to reveal.'), drivers: ['discovery'] },
			{ theirs: t('Expresión', 'Expression'), bem: t('Crear algo propio.', 'Making something of your own.'), drivers: ['discovery', 'empowerment'] },
			{ theirs: t('Sumisión (pasatiempo)', 'Submission (pastime)'), bem: t('Descansar en una actividad cómoda.', 'Resting in a comfortable activity.'), drivers: ['hedonism'] }
		],
		bridgeNote: t(
			'MDA no propone equivalente para Eficiencia. En el trabajo suele ser el driver más presente, y por eso BEM lo nombra.',
			'MDA offers no equivalent for Efficiency. At work it is often the most common driver, which is why BEM names it.'
		),
		sources: [
			{ label: 'Hunicke, LeBlanc y Zubek (2004)', url: 'https://users.cs.northwestern.edu/~hunicke/MDA.pdf' },
			{ label: 'Walk (2015) · From MDA to DDE', url: 'https://www.gamedeveloper.com/design/from-mda-to-dde' },
			{ label: 'Walk, Görlich y Barrett (2017)', url: 'https://link.springer.com/10.1007/978-3-319-53088-8_3' }
		]
	},

	sdt: {
		slug: 'sdt',
		name: t('Teoría de la Autodeterminación', 'Self-Determination Theory'),
		short: 'SDT',
		author: 'Edward Deci, Richard Ryan',
		year: '1985',
		kind: t('Teoría psicológica de la motivación', 'A psychological theory of motivation'),
		question: t('¿Qué necesita una persona para moverse por voluntad propia?', 'What does a person need to act of their own free will?'),
		core: t(
			'La Teoría de la Autodeterminación (SDT), de Edward Deci y Richard Ryan, sostiene que la motivación de mejor calidad aparece cuando el entorno apoya tres necesidades: autonomía, competencia y relación con otros.',
			'Self-Determination Theory (SDT), by Edward Deci and Richard Ryan, holds that the best-quality motivation appears when the environment supports three needs: autonomy, competence and relatedness.'
		),
		strengths: [
			t('Es la base científica más sólida de esta lista, y uno de los cimientos de BEM.', 'It is the strongest scientific foundation on this list, and one of BEM’s cornerstones.'),
			t('Explica cuándo un premio ayuda y cuándo estropea el interés.', 'It explains when a prize helps and when it spoils interest.'),
			t('Describe grados: algo impuesto puede volverse propio con el tiempo.', 'It describes degrees: something imposed can become one’s own over time.')
		],
		limits: [
			t(
				'Es una teoría, no un método de diseño. Dice qué apoyar, y deja abierto cómo se ve eso en una pantalla o en una reunión.',
				'It is a theory, not a design method. It says what to support, and leaves open what that looks like on a screen or in a meeting.'
			),
			t(
				'Aplicarla en gamificación no garantiza el efecto: un metaanálisis de 35 intervenciones encontró una mejora pequeña en motivación intrínseca (g = 0,26) y un impacto mínimo en la sensación de competencia.',
				'Applying it in gamification does not guarantee the effect: a meta-analysis of 35 interventions found a small gain in intrinsic motivation (g = 0.26) and minimal impact on perceived competence.'
			)
		],
		myth: {
			claim: t('«SDT dice que toda motivación externa es mala.»', '“SDT says all extrinsic motivation is bad.”'),
			fact: t(
				'La teoría describe un continuo: una razón externa puede interiorizarse hasta sentirse propia. Esa parte se llama Teoría de la Integración Orgánica (OIT), y BEM se apoya en ella.',
				'The theory describes a continuum: an external reason can be internalised until it feels like your own. That part is called Organismic Integration Theory (OIT), and BEM builds on it.'
			)
		},
		evidence: t(
			'Décadas de investigación. Un metaanálisis de 128 estudios (1999) concluyó que los premios tangibles pueden debilitar la motivación intrínseca, un resultado que otros autores han discutido.',
			'Decades of research. A 1999 meta-analysis of 128 studies concluded that tangible prizes can undermine intrinsic motivation, a finding other authors have disputed.'
		),
		evidenceShort: t('Décadas de investigación experimental', 'Decades of experimental research'),
		missing: t('Cómo se traduce a decisiones de diseño', 'How it translates into design decisions'),
		useWhen: [
			t('Quieres evaluar si un sistema respeta a las personas.', 'You want to assess whether a system respects people.'),
			t('Vas a investigar o publicar, y necesitas una teoría contrastada.', 'You are going to research or publish, and need a tested theory.')
		],
		bemWhen: [
			t('Tienes que convertir «apoyar la autonomía» en decisiones concretas.', 'You have to turn “support autonomy” into concrete decisions.'),
			t('Necesitas distinguir motivos que la SDT agrupa o deja por fuera, como placer o eficiencia.', 'You need to tell apart motives that SDT groups together or leaves out, such as pleasure or efficiency.')
		],
		together: [
			t('Usa las tres necesidades como control de calidad: ¿cuál estamos frustrando?', 'Use the three needs as quality control: which one are we thwarting?'),
			t('Escoge el driver BEM que atiende la necesidad débil.', 'Choose the BEM driver that addresses the weak need.'),
			t('Diseña feedback que informe sin controlar, y mide otra vez.', 'Design feedback that informs without controlling, and measure again.')
		],
		brief: t(
			'Señala que obligar, repetir y vigilar frustra la autonomía y la competencia a la vez.',
			'It points out that mandating, repeating and policing thwart autonomy and competence at once.'
		),
		bridge: [
			{ theirs: t('Autonomía', 'Autonomy'), bem: t('Decidir con consecuencias reales.', 'Making decisions with real consequences.'), drivers: ['empowerment'] },
			{ theirs: t('Competencia', 'Competence'), bem: t('Notar que ahora puedes hacer algo que antes no.', 'Noticing you can now do something you could not before.'), drivers: ['mastery'] },
			{ theirs: t('Relación con otros', 'Relatedness'), bem: t('Confianza, empatía y cooperación.', 'Trust, empathy and cooperation.'), drivers: ['relatedness'] }
		],
		bridgeNote: t(
			'Propósito, Descubrir, Eficiencia y Placer amplían el mapa. En BEM son lentes de diseño; no se proponen como nuevas necesidades psicológicas.',
			'Purpose, Discovery, Efficiency and Pleasure widen the map. In BEM they are design lenses; they are not proposed as new psychological needs.'
		),
		sources: [
			{ label: 'Center for Self-Determination Theory', url: 'https://selfdeterminationtheory.org/theory/' },
			{ label: 'Deci, Koestner y Ryan (1999)', url: 'https://pubmed.ncbi.nlm.nih.gov/10589297/' },
			{ label: 'Metaanálisis de gamificación y SDT (2023)', url: 'https://link.springer.com/article/10.1007/s11423-023-10337-7' }
		]
	},

	hook: {
		slug: 'hook',
		name: t('Modelo Hook', 'Hook Model'),
		short: 'Hook',
		author: 'Nir Eyal',
		year: '2014',
		kind: t('Ciclo de formación de hábitos', 'A habit-forming loop'),
		question: t('¿Cómo logro que alguien vuelva sin que se lo recuerde?', 'How do I get someone to come back without a reminder?'),
		core: t(
			'El Modelo Hook, de Nir Eyal, describe cuatro fases que forman un hábito de uso: un disparador, una acción sencilla, un resultado variable («variable reward») y una inversión que hace más valioso el producto la próxima vez.',
			'Nir Eyal’s Hook Model describes four phases that build a usage habit: a trigger, a simple action, a variable reward and an investment that makes the product more valuable next time.'
		),
		strengths: [
			t('Corto, claro y pensado para productos digitales de uso frecuente.', 'Short, clear and made for frequently used digital products.'),
			t('La fase de inversión explica por qué la gente no se cambia de herramienta.', 'The investment phase explains why people do not switch tools.'),
			t('Obliga a reducir la fricción del primer paso.', 'It forces you to reduce friction in the first step.')
		],
		limits: [
			t(
				'Busca crear deseo mediante la variabilidad, y el mismo Eyal menciona tragamonedas y loterías como ejemplos clásicos.',
				'It seeks to create desire through variability, and Eyal himself mentions slot machines and lotteries as classic examples.'
			),
			t(
				'Lectura de BEM: mide si la persona vuelve, no si avanza. Un hábito fuerte puede dejarla exactamente donde estaba.',
				'BEM’s reading: it measures whether people return, not whether they progress. A strong habit can leave them exactly where they were.'
			)
		],
		myth: {
			claim: t('«Eyal ignora el problema ético.»', '“Eyal ignores the ethical problem.”'),
			fact: t(
				'Propuso una «matriz de manipulación» con dos preguntas para el creador: ¿usarías tú este producto? y ¿mejora de verdad la vida de quien lo usa? Sus críticos responden que eso deja la decisión en manos del mismo diseñador.',
				'He proposed a “Manipulation Matrix” with two questions for the maker: would you use this product yourself, and does it materially improve the user’s life? Critics reply that this leaves the decision with the designer.'
			)
		},
		evidence: t(
			'Se construyó a partir de patrones que Eyal observó en videojuegos y publicidad en línea. Es un modelo de práctica, no un resultado experimental.',
			'It was built from patterns Eyal observed in video games and online advertising. It is a practice-based model, not an experimental result.'
		),
		evidenceShort: t('Observación de productos, sin validación propia', 'Product observation, no validation of its own'),
		missing: t('Si el hábito le sirve a la persona', 'Whether the habit serves the person'),
		useWhen: [
			t('El uso frecuente ya es bueno para la persona, como registrar una medicina.', 'Frequent use is already good for the person, like logging a medicine.'),
			t('El producto se abandona en el primer minuto por fricción.', 'People drop the product in the first minute because of friction.')
		],
		bemWhen: [
			t('Lo que importa es que la persona aprenda, decida mejor o cambie.', 'What matters is that people learn, decide better or change.'),
			t('Volver por costumbre no basta: tiene que haber un motivo propio.', 'Returning out of habit is not enough: there has to be a reason of one’s own.')
		],
		together: [
			t('Usa el disparador y la acción sencilla para el primer contacto.', 'Use the trigger and the simple action for first contact.'),
			t('Haz que la sorpresa revele algo útil. En BEM, la incertidumbre alimenta Descubrir.', 'Make the surprise reveal something useful. In BEM, uncertainty feeds Discovery.'),
			t('Decide cuándo debe terminar el ciclo. Un buen sistema también sabe soltar.', 'Decide when the loop should end. A good system also knows when to let go.')
		],
		brief: t(
			'Puede lograr que abran la app todos los días. No dice si reconocen un riesgo cuando lo tienen enfrente.',
			'It can get them to open the app every day. It does not tell you whether they recognise a hazard when it is in front of them.'
		),
		bridge: [
			{ theirs: t('Disparador', 'Trigger'), bem: t('Una meta que da dirección, además de un aviso.', 'A goal that gives direction, beyond a notification.') },
			{ theirs: t('Acción', 'Action'), bem: t('Una decisión con consecuencias, además de un clic fácil.', 'A decision with consequences, beyond an easy click.') },
			{ theirs: t('Resultado variable', 'Variable reward'), bem: t('Feedback que informa. La sorpresa cabe si enseña algo.', 'Feedback that informs. Surprise fits if it teaches something.'), drivers: ['discovery', 'hedonism'] },
			{ theirs: t('Inversión', 'Investment'), bem: t('Construir algo propio que la persona pueda llevarse.', 'Building something of one’s own that people can take with them.'), drivers: ['empowerment'] }
		],
		sources: [
			{ label: 'Nir Eyal · The Hooked Model', url: 'https://www.nirandfar.com/how-to-manufacture-desire/' },
			{ label: 'Nir Eyal · The Morality of Manipulation', url: 'https://www.nirandfar.com/the-art-of-manipulation/' },
			{ label: 'Per Axbom · crítica ética', url: 'https://axbom.com/nir-eyal-habit-danger/' }
		]
	},

	addie: {
		slug: 'addie',
		name: t('ADDIE', 'ADDIE'),
		short: 'ADDIE',
		author: 'Florida State University',
		year: '1975',
		kind: t('Proceso de diseño instruccional', 'An instructional design process'),
		question: t('¿Cómo organizo la producción de un curso?', 'How do I organise the production of a course?'),
		core: t(
			'ADDIE nombra las cinco fases del diseño instruccional: análisis, diseño, desarrollo, implementación y evaluación. Sus conceptos vienen de un modelo hecho en Florida State University para las fuerzas armadas de Estados Unidos a mediados de los setenta.',
			'ADDIE names the five phases of instructional design: analysis, design, development, implementation and evaluation. Its concepts come from a model made at Florida State University for the US armed forces in the mid-1970s.'
		),
		strengths: [
			t('Es el idioma común de las áreas de formación.', 'It is the shared language of training departments.'),
			t('Pone el análisis de necesidades antes del contenido.', 'It puts needs analysis before content.'),
			t('Deja trazabilidad para auditorías y acreditaciones.', 'It leaves a trail for audits and accreditation.')
		],
		limits: [
			t(
				'Sus críticos señalan que, aplicado en secuencia estricta, los errores graves aparecen al final, cuando corregirlos cuesta más.',
				'Critics point out that, applied in strict sequence, serious flaws surface at the end, when fixing them costs most.'
			),
			t(
				'Lectura de BEM: organiza el trabajo de quien enseña. No dice qué siente ni qué decide quien aprende.',
				'BEM’s reading: it organises the work of those who teach. It does not say what learners feel or decide.'
			)
		],
		myth: {
			claim: t('«ADDIE es lineal y rígido.»', '“ADDIE is linear and rigid.”'),
			fact: t(
				'Michael Molenda, que rastreó su origen, encontró que se entiende como un proceso en secuencia y también iterativo. Además concluyó que ADDIE es una etiqueta para una familia de modelos, sin un autor único.',
				'Michael Molenda, who traced its origins, found it is understood as sequential but also iterative. He also concluded that ADDIE is a label for a family of models, with no single author.'
			)
		},
		evidence: t(
			'Medio siglo de uso. Al ser una etiqueta genérica, no hay una sola versión que se pueda poner a prueba.',
			'Half a century of use. Being a generic label, there is no single version to put to the test.'
		),
		evidenceShort: t('Medio siglo de uso, sin versión única', 'Half a century of use, no single version'),
		missing: t('Qué vive y decide quien aprende', 'What learners experience and decide'),
		useWhen: [
			t('Produces formación a escala, con varios equipos y proveedores.', 'You produce training at scale, with several teams and vendors.'),
			t('Debes demostrar cumplimiento ante un tercero.', 'You must demonstrate compliance to a third party.')
		],
		bemWhen: [
			t('La gente termina el curso y nada cambia en el trabajo.', 'People finish the course and nothing changes at work.'),
			t('Quieres que el error enseñe en lugar de restar nota.', 'You want mistakes to teach instead of lowering a grade.')
		],
		together: [
			t('Conserva ADDIE como plan del proyecto.', 'Keep ADDIE as your project plan.'),
			t('En el diseño, sustituye la lista de temas por decisiones que alguien debe tomar.', 'In design, replace the topic list with decisions someone has to make.'),
			t('Prueba un prototipo jugable antes de producir, y evalúa lo que la gente hace.', 'Test a playable prototype before production, and evaluate what people do.')
		],
		brief: t(
			'Ordena quién produce qué y cuándo. El curso sale a tiempo, y puede seguir siendo el mismo curso.',
			'It sets who produces what and when. The course ships on time, and it may still be the same course.'
		),
		bridge: [
			{ theirs: t('Análisis', 'Analysis'), bem: t('Se suma una pregunta: ¿qué motivo propio tendría la persona?', 'One more question: what reason of their own would people have?') },
			{ theirs: t('Diseño', 'Design'), bem: t('Objetivos convertidos en metas, decisiones y feedback.', 'Objectives turned into goals, decisions and feedback.') },
			{ theirs: t('Desarrollo', 'Development'), bem: t('Prototipos que se juegan antes de producir.', 'Prototypes people play before production.') },
			{ theirs: t('Implementación', 'Implementation'), bem: t('La experiencia cambia desde el inicio hasta el uso experto.', 'The experience changes from first contact to expert use.') },
			{ theirs: t('Evaluación', 'Evaluation'), bem: t('Ocurre dentro del juego: cada error es información.', 'It happens inside the game: every mistake is information.') }
		],
		sources: [
			{ label: 'Molenda (2003) · In Search of the Elusive ADDIE Model', url: 'https://doi.org/10.1002/pfi.4930420508' },
			{ label: 'ATD · In Defense of ADDIE', url: 'https://www.td.org/atd-blog/in-defense-of-addie' }
		]
	}
};

/* ── BEM visto con las mismas preguntas ───────────────────────────────── */
export const bemRow = {
	kind: t('Disciplina de diseño de sistemas', 'A systems design discipline'),
	question: t('¿Qué sistema haría que alguien quiera seguir sin premios?', 'What system would make someone want to go on without prizes?'),
	evidenceShort: t('Apoyado en SDT y en más de diez años de práctica', 'Built on SDT and over ten years of practice'),
	missing: t('No es un test ni garantiza resultados: propone hipótesis que se prueban', 'It is not a test and guarantees nothing: it offers hypotheses to be tested'),
	brief: t(
		'Diseña una ronda donde alguien busca el accidente antes de que ocurra, decide, ve la consecuencia y quiere intentarlo otra vez.',
		'It designs a round where someone looks for the accident before it happens, decides, sees the consequence and wants another try.'
	)
};

export const briefText = t(
	'Una planta tiene un curso de seguridad obligatorio. Todos lo terminan, casi nadie lo recuerda.',
	'A plant runs a mandatory safety course. Everyone finishes it, hardly anyone remembers it.'
);

/* ── «¿Qué necesitas resolver?» ───────────────────────────────────────── */
export const needs: { need: T; pick: CompareSlug | 'bem'; why: T }[] = [
	{ need: t('Saber por qué mi producto no engancha', 'Find out why my product does not engage'), pick: 'octalysis', why: t('Audita rápido y muestra qué motivaciones faltan.', 'It audits quickly and shows which motivations are missing.') },
	{ need: t('Conocer mejor a mi audiencia', 'Understand my audience better'), pick: 'hexad', why: t('Tiene un cuestionario corto y validado.', 'It has a short, validated questionnaire.') },
	{ need: t('Organizar mi primer proyecto', 'Organise my first project'), pick: 'werbach', why: t('Seis pasos claros, del objetivo a las herramientas.', 'Six clear steps, from the objective to the tools.') },
	{ need: t('Ajustar las reglas de un juego', 'Tune the rules of a game'), pick: 'mda', why: t('Conecta cada regla con la emoción que produce.', 'It connects each rule with the emotion it produces.') },
	{ need: t('Justificar el diseño con ciencia', 'Back my design with science'), pick: 'sdt', why: t('Es la teoría con más investigación detrás.', 'It is the theory with the most research behind it.') },
	{ need: t('Crear una costumbre de uso', 'Build a usage habit'), pick: 'hook', why: t('Sirve si el uso frecuente ya beneficia a la persona.', 'It works if frequent use already benefits the person.') },
	{ need: t('Producir un curso con varios equipos', 'Produce a course with several teams'), pick: 'addie', why: t('Ordena fases, responsables y entregables.', 'It sorts phases, owners and deliverables.') },
	{ need: t('Lograr que la gente siga cuando se acaben los premios', 'Keep people going once the prizes run out'), pick: 'bem', why: t('Diseña metas, feedback y sentido como un solo sistema.', 'It designs goals, feedback and meaning as a single system.') }
];

export const compareFaq: { q: T; a: T }[] = [
	{
		q: t('¿Cuál es el mejor framework de gamificación?', 'What is the best gamification framework?'),
		a: t(
			'Depende de la pregunta. Octalysis sirve para auditar motivaciones, Hexad para conocer audiencias, 6D para ordenar un proyecto, MDA para analizar juegos y SDT para fundamentar el diseño. BEM sirve para diseñar el sistema completo: metas, feedback y lo que queda cuando se apagan los premios.',
			'It depends on the question. Octalysis is good for auditing motivations, Hexad for understanding audiences, 6D for organising a project, MDA for analysing games and SDT for grounding the design. BEM is for designing the whole system: goals, feedback and what remains when the prizes are switched off.'
		)
	},
	{
		q: t('¿En qué se diferencian BEM y Octalysis?', 'How do BEM and Octalysis differ?'),
		a: t(
			'Octalysis identifica qué motivaciones activa un producto. BEM parte de una motivación y diseña el ciclo de metas y feedback que la sostiene. Se pueden usar juntos: primero la auditoría, después el diseño.',
			'Octalysis identifies which motivations a product triggers. BEM starts from a motivation and designs the cycle of goals and feedback that sustains it. They can be used together: audit first, design second.'
		)
	},
	{
		q: t('¿BEM reemplaza a la Teoría de la Autodeterminación?', 'Does BEM replace Self-Determination Theory?'),
		a: t(
			'No. BEM se apoya en ella. La SDT explica qué necesita una persona para actuar por voluntad propia, y BEM ayuda a convertir esa explicación en decisiones de diseño.',
			'No. BEM builds on it. SDT explains what people need to act of their own free will, and BEM helps turn that explanation into design decisions.'
		)
	},
	{
		q: t('¿Se pueden combinar varios frameworks?', 'Can you combine several frameworks?'),
		a: t(
			'Sí, y suele ser lo mejor, porque resuelven problemas distintos. Conviene que uno solo gobierne el diseño del sistema y los demás informen decisiones puntuales.',
			'Yes, and it is usually the best option, because they solve different problems. It helps to let a single one govern the system design while the others inform specific decisions.'
		)
	}
];
