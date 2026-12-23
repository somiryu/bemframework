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
			'Octalysis es un framework de Yu-kai Chou que ubica ocho impulsos motivacionales en un octágono. Los de arriba (White Hat) hacen que la persona se sienta capaz y los de abajo (Black Hat) la presionan. A la izquierda están los que apuntan a metas externas, y a la derecha los que tienen que ver con disfrutar la actividad.',
			'Octalysis is a framework by Yu-kai Chou that places eight motivational drives on an octagon. The ones at the top (White Hat) make people feel capable and the ones at the bottom (Black Hat) put pressure on them. On the left are those that point to external goals, and on the right those that have to do with enjoying the activity.'
		),
		strengths: [
			t('El dibujo se entiende en una reunión, y a los diez minutos todo el equipo está discutiendo sobre lo mismo.', 'The drawing makes sense within a meeting, and ten minutes later the whole team is discussing the same thing.'),
			t('Separa motivar de presionar, y les pone un nombre que se recuerda fácil.', 'It separates motivating from pressuring, and gives them names that are easy to remember.'),
			t('Trae un catálogo de más de cien elementos de juego asociados a los impulsos, muy útil cuando se acaban las ideas.', 'It comes with a catalogue of over a hundred game elements linked to the drives, very handy when you run out of ideas.')
		],
		limits: [
			t(
				'Un estudio de la Universidad de Siegen (2022) encontró que suele usarse de forma simplificada, que puede abrumar a quien empieza y que aún necesita validación empírica.',
				'A University of Siegen study (2022) found that it is often used in simplified form, can overwhelm newcomers and still needs empirical validation.'
			),
			t(
				'En ese mismo estudio, varios estudiantes creyeron que mientras más elementos le pusieran a cada impulso, mejor sería la experiencia. El framework no dice eso, aunque un octágono con espacios vacíos da muchas ganas de llenarlo.',
				'In that same study, several students believed that the more elements they added to each drive, the better the experience would be. The framework doesn’t say that, although an octagon with empty spaces does make you want to fill it.'
			),
			t(
				'Nuestra lectura: te dice qué impulso falta, y después te toca resolver con qué metas, señales y decisiones hacerlo aparecer.',
				'Our reading: it tells you which drive is missing, and then it is up to you to work out which goals, signals and decisions will bring it out.'
			)
		],
		myth: {
			claim: t('«Octalysis promueve la manipulación.»', '“Octalysis promotes manipulation.”'),
			fact: t(
				'Chou separa a propósito los impulsos que empoderan de los que presionan, para que quien diseña sepa cuáles está usando. El problema aparece cuando alguien usa los segundos y se queda callado.',
				'Chou separates the drives that empower from those that pressure on purpose, so that designers know which ones they are using. The trouble starts when someone uses the second kind and keeps quiet about it.'
			)
		},
		evidence: t(
			'Se usa muchísimo en la práctica. El estudio de Siegen revisó 78 trabajos que lo mencionan, lo probó con diez estudiantes de maestría y pidió más validación empírica. Con diez estudiantes, claro, ese estudio también es pequeño.',
			'It is used a great deal in practice. The Siegen study reviewed 78 papers that mention it, tried it out with ten master’s students and called for more empirical validation. With ten students, of course, that study is small too.'
		),
		evidenceShort: t('Práctica extendida, falta validación empírica', 'Widespread practice, empirical validation pending'),
		missing: t('Cómo se conectan metas, señales y decisiones', 'How goals, signals and decisions connect'),
		useWhen: [
			t('Tienes un producto andando y no entiendes por qué la gente no se engancha.', 'You have a product up and running and can’t work out why people aren’t hooked.'),
			t('Necesitas muchas ideas para mañana.', 'You need a lot of ideas by tomorrow.')
		],
		bemWhen: [
			t('Ya sabes qué motivación buscas y te toca diseñar el sistema.', 'You already know which motivation you are after and it is time to design the system.'),
			t('Quieres que la gente siga cuando se acaben los premios.', 'You want people to stay once the prizes run out.')
		],
		together: [
			t('Revisa el producto con el octágono.', 'Review the product with the octagon.'),
			t('Traduce los impulsos fuertes y los débiles a drivers BEM.', 'Translate the strong and weak drives into BEM drivers.'),
			t('Escoge un driver y diseña su ciclo de metas y feedback.', 'Pick one driver and design its loop of goals and feedback.')
		],
		brief: t(
			'Te muestra que el curso vive de la amenaza: «si no lo haces, te sancionan». Toda la parte de arriba del octágono está vacía.',
			'It shows you that the course lives off a threat: “if you don’t do it, you’ll be penalised”. The whole top half of the octagon is empty.'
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
			t('De los modelos hechos para gamificación que hay en esta lista, es el que mejor se puede medir.', 'Among the models on this list made for gamification, it is the one that can be measured best.'),
			t('Nos recuerda, a quienes diseñamos, que no todo el mundo juega como nosotros.', 'It reminds those of us who design that not everyone plays the way we do.'),
			t('Separa ayudar a otros de estar con otros, que se parecen mucho y se diseñan de maneras muy distintas.', 'It separates helping others from being with others, which look alike and are designed in very different ways.')
		],
		limits: [
			t(
				'La medición no funciona igual en todas partes: un estudio con adolescentes neerlandeses no confirmó la validez de la escala, y otro con adultos brasileños recomendó ajustes.',
				'Measurement does not hold equally everywhere: a study with Dutch adolescents could not confirm the scale’s validity, and one with Brazilian adults recommended adjustments.'
			),
			t(
				'El propio autor cuenta que el disruptor es la subescala menos estable.',
				'The author himself says the disruptor is the least stable subscale.'
			),
			t(
				'Nuestra lectura: saber quiénes son no te dice qué debería pasar en el primer minuto, en la primera semana o justo después de un error.',
				'Our reading: knowing who they are doesn’t tell you what should happen in the first minute, in the first week or right after a mistake.'
			)
		],
		myth: {
			claim: t('«Hexad clasifica a la gente en seis tipos.»', '“Hexad sorts people into six types.”'),
			fact: t(
				'Marczewski habla de orientaciones, y aclara que no son tipos de personalidad. Casi la mitad de quienes toman su test no encaja con claridad en una sola.',
				'Marczewski talks about orientations, and makes it clear that they aren’t personality types. Almost half of the people who take his test don’t fit neatly into just one.'
			)
		},
		evidence: t(
			'Escala de 24 ítems publicada en 2016 y validada en inglés y español en 2019. La versión corta, Hexad-12 (2023), se probó con 1.101 personas y ajusta mejor que la original. Las réplicas en otras poblaciones son mixtas.',
			'A 24-item scale published in 2016 and validated in English and Spanish in 2019. The short version, Hexad-12 (2023), was tested with 1,101 people and fits better than the original. Replications in other populations are mixed.'
		),
		evidenceShort: t('Escala validada, réplicas mixtas', 'Validated scale, mixed replications'),
		missing: t('Qué vive cada persona a lo largo del tiempo', 'What each person goes through over time'),
		useWhen: [
			t('Vas a estudiar una audiencia grande y necesitas datos que se puedan comparar.', 'You are going to study a large audience and need data you can compare.'),
			t('Sospechas que tu sistema sólo le gusta a un tipo de persona (a menudo, a la que lo diseñó).', 'You suspect your system only appeals to one kind of person (often, the one who designed it).')
		],
		bemWhen: [
			t('La misma persona se mueve por razones distintas según el momento, y el diseño tiene que seguirle el paso.', 'The same person is moved by different reasons at different moments, and the design has to keep up.'),
			t('Ya tienes los perfiles y ahora necesitas metas, señales y consecuencias.', 'You already have the profiles and now you need goals, signals and consequences.')
		],
		together: [
			t('Aplica Hexad-12 a una muestra de tu audiencia.', 'Run Hexad-12 with a sample of your audience.'),
			t('Con el resultado arma una hipótesis: qué drivers pesan más y en qué momento.', 'Use the result to build a hypothesis: which drivers weigh more, and when.'),
			t('Ponla a prueba con un prototipo, porque lo que la gente hace suele corregir lo que dijo en la encuesta.', 'Test it with a prototype, because what people do often corrects what they said in the survey.')
		],
		brief: t(
			'Descubre que entre los operarios hay veteranos con muchas ganas de enseñar, a los que el curso nunca les ha pedido nada.',
			'It finds out that among the operators there are veterans who are very keen to teach, and the course has never asked them for anything.'
		),
		bridge: [
			{ theirs: t('Filántropo', 'Philanthropist'), bem: t('Ayudar porque le nace. Si le pagas por eso, puedes dañarlo.', 'Helping because they want to. If you pay for it, you can spoil it.'), drivers: ['identity'] },
			{ theirs: t('Socializador', 'Socialiser'), bem: t('Pertenecer y ser visto por otros.', 'Belonging and being seen by others.'), drivers: ['relatedness'] },
			{ theirs: t('Espíritu libre', 'Free Spirit'), bem: t('Explorar a su manera: curiosidad y autonomía a la vez.', 'Exploring their own way: curiosity and autonomy at once.'), drivers: ['discovery', 'empowerment'] },
			{ theirs: t('Triunfador', 'Achiever'), bem: t('Volverse más capaz.', 'Becoming more capable.'), drivers: ['mastery'] },
			{ theirs: t('Jugador', 'Player'), bem: t('Calcular si lo que recibe vale el esfuerzo.', 'Working out whether what they get is worth the effort.'), drivers: ['efficiency'] },
			{ theirs: t('Disruptor', 'Disruptor'), bem: t('Cambiar el sistema. Le hace falta una forma legítima de hacerlo, o buscará otra.', 'Changing the system. They need a legitimate way to do it, or they will find another one.'), drivers: ['empowerment', 'identity'] }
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
			t('Empieza por el objetivo y deja las herramientas para el final, aunque den ganas de empezar por ahí.', 'It starts with the objective and leaves the tools for the end, tempting as it is to start there.'),
			t('Es fácil de explicar en un comité, porque cada paso tiene un entregable.', 'It is easy to explain to a committee, because each step has a deliverable.'),
			t('Su «pirámide de elementos» ordena dinámicas, mecánicas y componentes.', 'Its “pyramid of elements” sorts dynamics, mechanics and components.')
		],
		limits: [
			t(
				'Una revisión sistemática de 2017 partió de 2.314 trabajos y analizó 40 frameworks de diseño. Procesos hay muchos, y lo difícil sigue siendo escoger el que le sirve a tu contexto.',
				'A 2017 systematic review started from 2,314 papers and analysed 40 design frameworks. There are plenty of processes, and the hard part is still choosing the one that suits your context.'
			),
			t(
				'Nuestra lectura: «no olvides la diversión» llega en el paso cinco. En BEM definimos qué queremos que sienta la persona antes de escoger cualquier mecánica.',
				'Our reading: “don’t forget the fun” arrives at step five. In BEM we define what we want people to feel before choosing any mechanic.'
			)
		],
		myth: {
			claim: t('«Es el modelo de puntos, insignias y tablas.»', '“It is the points, badges and leaderboards model.”'),
			fact: t(
				'Werbach ha dicho lo contrario: que en un buen juego los puntos y las tablas no son lo que importa.',
				'Werbach has said the opposite: that in a good game, points and leaderboards aren’t what matters.'
			)
		},
		evidence: t(
			'Lo respaldan un libro de Wharton y un curso en línea que ha tomado muchísima gente. Buscamos un estudio que midiera el efecto de seguir los seis pasos y no lo encontramos.',
			'It is backed by a Wharton book and an online course that a great many people have taken. We looked for a study measuring the effect of following the six steps and didn’t find one.'
		),
		evidenceShort: t('Muy enseñado, efecto sin medir', 'Widely taught, effect unmeasured'),
		missing: t('Cómo se diseña la experiencia que sostiene cada paso', 'How to design the experience behind each step'),
		useWhen: [
			t('Es tu primer proyecto y quieres saber qué va primero.', 'It is your first project and you want to know what goes first.'),
			t('Tienes que poner de acuerdo a varias áreas antes de diseñar nada.', 'You need to get several areas to agree before designing anything.')
		],
		bemWhen: [
			t('Ya hiciste los seis pasos y el resultado se siente como una tarea con puntos.', 'You have done the six steps and the result feels like homework with points.'),
			t('Tienes tres ciclos posibles y no sabes cuál escoger.', 'You have three possible loops and don’t know which one to choose.')
		],
		together: [
			t('Usa los tres primeros pasos como carta del proyecto.', 'Use the first three steps as your project charter.'),
			t('En el cuarto, diseña cada ciclo con la gramática GFR y un driver explícito.', 'In the fourth, design each loop with the GFR grammar and an explicit driver.'),
			t('Antes del sexto, apaga los premios en el prototipo y mira quién sigue jugando.', 'Before the sixth, switch off the prizes in the prototype and see who keeps playing.')
		],
		brief: t(
			'Te obliga a decir qué estás buscando. Si son certificados completos, es un proyecto, y si son menos accidentes, es otro completamente distinto.',
			'It makes you say what you are after. If it is completed certificates, that is one project, and if it is fewer accidents, it is a completely different one.'
		),
		bridge: [
			{ theirs: t('1 · Definir objetivos de negocio', '1 · Define business objectives'), bem: t('Estamos de acuerdo. Sin saber qué se busca, no hay nada que diseñar.', 'We agree. Without knowing what you are after, there is nothing to design.') },
			{ theirs: t('2 · Delinear conductas', '2 · Delineate target behaviours'), bem: t('Behavior: ¿por qué lo haría alguien por voluntad propia?', 'Behavior: why would anyone do this of their own free will?') },
			{ theirs: t('3 · Describir a los jugadores', '3 · Describe your players'), bem: t('Hipótesis de drivers, que cambian con el momento.', 'Driver hypotheses, which change as things unfold.') },
			{ theirs: t('4 · Diseñar ciclos de actividad', '4 · Devise activity loops'), bem: t('Experience: la gramática GFR de metas y feedback.', 'Experience: the GFR grammar of goals and feedback.') },
			{ theirs: t('5 · No olvidar la diversión', '5 · Don’t forget the fun'), bem: t('La pasamos al principio, porque la emoción que buscamos decide todo lo demás.', 'We move it to the beginning, because the emotion we are after decides everything else.') },
			{ theirs: t('6 · Escoger herramientas', '6 · Deploy the tools'), bem: t('También van al final. Agregamos Meaning: qué se lleva la persona después.', 'They go last for us too. We add Meaning: what the person takes away afterwards.') }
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
			'MDA analiza un juego en tres capas: las mecánicas, que son las reglas; las dinámicas, que son lo que pasa cuando alguien juega; y las estéticas, que son la emoción que aparece. Quien diseña construye desde las reglas, y quien juega se encuentra primero con la emoción.',
			'MDA analyses a game in three layers: mechanics, which are the rules; dynamics, which are what happens when someone plays; and aesthetics, which are the emotion that comes out of it. Designers build from the rules, and players meet the emotion first.'
		),
		strengths: [
			t('Explica por qué cambiar una sola regla puede volver aburrido un juego que funcionaba.', 'It explains why changing a single rule can turn a game that worked into a boring one.'),
			t('Te invita a empezar por la experiencia y a dejar para después la lista de funciones.', 'It invites you to start with the experience and leave the feature list for later.'),
			t('Cambia la palabra «divertido», que cada quien entiende a su manera, por ocho formas concretas de disfrutar.', 'It replaces the word “fun”, which everyone understands in their own way, with eight specific ways of enjoying something.')
		],
		limits: [
			t(
				'Wolfgang Walk, diseñador de juegos, sostiene que no ofrece lugar para el diseño narrativo. Con Görlich y Barrett propuso una revisión llamada DDE (2017).',
				'Game designer Wolfgang Walk argues it leaves no place for narrative design. With Görlich and Barrett he proposed a revision called DDE (2017).'
			),
			t(
				'Nuestra lectura: nació para juegos que la gente escoge jugar. En una empresa o en un salón de clases hay que resolver antes por qué alguien querría entrar.',
				'Our reading: it was made for games people choose to play. In a company or a classroom you first have to work out why anyone would want to come in.'
			)
		],
		myth: {
			claim: t('«MDA dice que hay que empezar por las mecánicas.»', '“MDA says you should start with mechanics.”'),
			fact: t(
				'El artículo original pide mirar en los dos sentidos, y de hecho sus autores empiezan su análisis por las estéticas. BEM tomó ese camino y lo volvió regla.',
				'The original paper asks you to look both ways, and in fact its authors start their analysis with aesthetics. BEM took that path and turned it into a rule.'
			)
		},
		evidence: t(
			'Es una forma de mirar los juegos, y nunca prometió predecir resultados. Lleva dos décadas enseñándose en las escuelas de diseño de juegos.',
			'It is a way of looking at games, and it never promised to predict results. It has been taught in game design schools for two decades.'
		),
		evidenceShort: t('Marco conceptual, base de la disciplina', 'Conceptual framework, a cornerstone of the discipline'),
		missing: t('Por qué alguien entraría si no es un juego', 'Why anyone would join when it is not a game'),
		useWhen: [
			t('Estás diseñando un juego, digital o de mesa, y quieres ajustar las reglas.', 'You are designing a game, digital or tabletop, and want to adjust the rules.'),
			t('El equipo lleva una hora discutiendo mecánicas y nadie ha dicho qué debería sentir la gente.', 'The team has spent an hour arguing about mechanics and nobody has said what people should feel.')
		],
		bemWhen: [
			t('Lo que diseñas pasa por fuera de un juego: en el trabajo, en el estudio, en la salud o en un servicio.', 'What you are designing happens outside a game: at work, in education, in health or in a service.'),
			t('La experiencia tiene que durar meses.', 'The experience has to last for months.')
		],
		together: [
			t('Empieza por la estética: qué debería sentir la persona y con qué driver.', 'Start with the aesthetics: what people should feel, and with which driver.'),
			t('Dibuja la dinámica, desde el primer día hasta que la persona ya es experta.', 'Draw the dynamics, from day one until the person is an expert.'),
			t('Deja las mecánicas para el final, y descarta las que le hagan daño a ese driver.', 'Leave the mechanics for last, and rule out the ones that harm that driver.')
		],
		brief: t(
			'Cambia la pregunta. En vez de «¿qué quiz ponemos?», el equipo empieza a hablar de qué debería sentir alguien frente a una válvula mal cerrada.',
			'It changes the question. Instead of “which quiz shall we use?”, the team starts talking about what someone should feel in front of a badly closed valve.'
		),
		bridge: [
			{ theirs: t('Sensación', 'Sensation'), bem: t('Placer sensorial.', 'Sensory pleasure.'), drivers: ['hedonism'] },
			{ theirs: t('Fantasía', 'Fantasy'), bem: t('Ser alguien dentro de otro mundo.', 'Being someone in another world.'), drivers: ['identity'] },
			{ theirs: t('Narrativa', 'Narrative'), bem: t('Una historia en la que tu papel importa.', 'A story in which your role matters.'), drivers: ['identity'] },
			{ theirs: t('Reto', 'Challenge'), bem: t('Superar algo difícil y alcanzable.', 'Overcoming something hard but within reach.'), drivers: ['mastery'] },
			{ theirs: t('Compañerismo', 'Fellowship'), bem: t('El vínculo, que se diseña con verbos: intercambiar, aliarse.', 'Bonds, which are designed with verbs: trading, allying.'), drivers: ['relatedness'] },
			{ theirs: t('Descubrimiento', 'Discovery'), bem: t('Territorio por revelar.', 'Territory to reveal.'), drivers: ['discovery'] },
			{ theirs: t('Expresión', 'Expression'), bem: t('Crear algo propio.', 'Making something of your own.'), drivers: ['discovery', 'empowerment'] },
			{ theirs: t('Sumisión (pasatiempo)', 'Submission (pastime)'), bem: t('Descansar en una actividad cómoda.', 'Resting in a comfortable activity.'), drivers: ['hedonism'] }
		],
		bridgeNote: t(
			'MDA no tiene un equivalente para Eficiencia. En el trabajo ese driver aparece todo el tiempo, y por eso en BEM tiene nombre propio.',
			'MDA has no equivalent for Efficiency. At work that driver shows up all the time, which is why it has a name of its own in BEM.'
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
			t('Es la base científica más sólida de esta lista, y uno de los cimientos de BEM.', 'It is the most solid scientific base on this list, and one of the foundations of BEM.'),
			t('Explica cuándo un premio ayuda y cuándo le quita el gusto a lo que ya te gustaba.', 'It explains when a prize helps and when it takes the pleasure out of something you already liked.'),
			t('Reconoce que hay grados, y que algo que empezó impuesto se puede volver propio con el tiempo.', 'It recognises that there are degrees, and that something imposed at first can become your own over time.')
		],
		limits: [
			t(
				'Como es una teoría, te dice qué hay que cuidar y deja en tus manos cómo se ve eso en una pantalla o en una reunión.',
				'Being a theory, it tells you what to look after and leaves it to you to work out what that looks like on a screen or in a meeting.'
			),
			t(
				'Usarla en gamificación no garantiza el efecto. Un metaanálisis de 35 intervenciones encontró una mejora pequeña en motivación intrínseca (g = 0,26) y un impacto mínimo en la sensación de competencia.',
				'Using it in gamification doesn’t guarantee the effect. A meta-analysis of 35 interventions found a small improvement in intrinsic motivation (g = 0.26) and a minimal impact on the feeling of competence.'
			)
		],
		myth: {
			claim: t('«SDT dice que toda motivación externa es mala.»', '“SDT says all extrinsic motivation is bad.”'),
			fact: t(
				'La teoría habla de un continuo, en el que una razón externa se puede ir interiorizando hasta sentirse propia. Esa parte se llama Teoría de la Integración Orgánica (OIT), y BEM se apoya en ella.',
				'The theory talks about a continuum, where an external reason can be internalised until it feels like your own. That part is called Organismic Integration Theory (OIT), and BEM builds on it.'
			)
		},
		evidence: t(
			'Tiene décadas de investigación detrás. Un metaanálisis de 128 estudios (1999) concluyó que los premios tangibles pueden debilitar la motivación intrínseca, un resultado que otros autores han discutido.',
			'It has decades of research behind it. A meta-analysis of 128 studies (1999) concluded that tangible rewards can weaken intrinsic motivation, a result other authors have disputed.'
		),
		evidenceShort: t('Décadas de investigación experimental', 'Decades of experimental research'),
		missing: t('Cómo se traduce a decisiones de diseño', 'How it translates into design decisions'),
		useWhen: [
			t('Quieres revisar si un sistema trata bien a la gente.', 'You want to check whether a system treats people well.'),
			t('Vas a investigar o a publicar, y necesitas una teoría bien contrastada.', 'You are going to do research or publish, and need a well-tested theory.')
		],
		bemWhen: [
			t('Alguien escribió «apoyar la autonomía» en la pizarra y ahora toca convertirlo en decisiones.', 'Someone wrote “support autonomy” on the whiteboard and now it has to be turned into decisions.'),
			t('Necesitas distinguir motivos que la SDT agrupa o deja por fuera, como el placer o la eficiencia.', 'You need to tell apart motives that SDT groups together or leaves out, like pleasure or efficiency.')
		],
		together: [
			t('Usa las tres necesidades como control de calidad y pregúntate cuál estás frustrando.', 'Use the three needs as quality control and ask yourself which one you are frustrating.'),
			t('Escoge el driver BEM que atiende la necesidad más débil.', 'Choose the BEM driver that addresses the weakest need.'),
			t('Diseña un feedback que le dé información a la persona sin controlarla, y vuelve a medir.', 'Design feedback that gives people information without controlling them, and measure again.')
		],
		brief: t(
			'Explica por qué el curso se siente tan mal: obligar, repetir y vigilar golpea a la autonomía y a la competencia al mismo tiempo.',
			'It explains why the course feels so bad: forcing, repeating and watching hits autonomy and competence at the same time.'
		),
		bridge: [
			{ theirs: t('Autonomía', 'Autonomy'), bem: t('Decidir con consecuencias reales.', 'Making decisions with real consequences.'), drivers: ['empowerment'] },
			{ theirs: t('Competencia', 'Competence'), bem: t('Notar que ahora puedes hacer algo que antes no.', 'Noticing you can now do something you could not before.'), drivers: ['mastery'] },
			{ theirs: t('Relación con otros', 'Relatedness'), bem: t('Confianza, empatía y cooperación.', 'Trust, empathy and cooperation.'), drivers: ['relatedness'] }
		],
		bridgeNote: t(
			'Propósito, Descubrir, Eficiencia y Placer completan el mapa. En BEM los usamos para diseñar, y no los proponemos como nuevas necesidades psicológicas.',
			'Purpose, Discovery, Efficiency and Pleasure complete the map. In BEM we use them to design, and we don’t propose them as new psychological needs.'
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
			t('Es corto, se entiende rápido y está pensado para productos digitales de uso frecuente.', 'It is short, quick to understand and made for digital products people use often.'),
			t('La fase de inversión explica muy bien por qué da tanta pereza cambiarse de herramienta.', 'The investment phase explains very well why switching tools is such a pain.'),
			t('Te obliga a quitarle fricción al primer paso.', 'It makes you take friction out of the first step.')
		],
		limits: [
			t(
				'Busca crear deseo mediante la variabilidad, y el mismo Eyal menciona tragamonedas y loterías como ejemplos clásicos.',
				'It seeks to create desire through variability, and Eyal himself mentions slot machines and lotteries as classic examples.'
			),
			t(
				'Nuestra lectura: te dice si la persona vuelve, y se queda callado sobre si avanzó. Uno puede tener un hábito fortísimo y estar exactamente donde empezó.',
				'Our reading: it tells you whether people come back, and says nothing about whether they moved forward. You can have an extremely strong habit and be exactly where you started.'
			)
		],
		myth: {
			claim: t('«Eyal ignora el problema ético.»', '“Eyal ignores the ethical problem.”'),
			fact: t(
				'Eyal propuso una «matriz de manipulación» con dos preguntas para quien crea el producto: si lo usaría y si de verdad mejora la vida de la gente. Sus críticos responden que así la decisión queda en manos del mismo diseñador.',
				'Eyal proposed a “manipulation matrix” with two questions for the maker of a product: whether they would use it themselves and whether it really improves people’s lives. His critics reply that this leaves the decision in the hands of that same designer.'
			)
		},
		evidence: t(
			'Eyal lo armó con patrones que observó en videojuegos y en publicidad en línea. Viene de la práctica, y no de un experimento.',
			'Eyal put it together from patterns he observed in video games and online advertising. It comes from practice, and not from an experiment.'
		),
		evidenceShort: t('Observación de productos, sin validación propia', 'Product observation, no validation of its own'),
		missing: t('Si el hábito le sirve a la persona', 'Whether the habit serves the person'),
		useWhen: [
			t('Usarlo seguido ya le hace bien a la persona, como cuando registra una medicina.', 'Using it often is already good for people, as when they log a medicine.'),
			t('La gente abandona el producto en el primer minuto porque entrar es complicado.', 'People drop the product in the first minute because getting in is complicated.')
		],
		bemWhen: [
			t('Quieres que la persona aprenda, decida mejor o cambie algo.', 'You want people to learn, decide better or change something.'),
			t('Que vuelvan por costumbre te sabe a poco.', 'Having them come back out of habit isn’t enough for you.')
		],
		together: [
			t('Usa el disparador y la acción sencilla para el primer contacto.', 'Use the trigger and the simple action for first contact.'),
			t('Haz que la sorpresa le cuente algo útil. En BEM, la incertidumbre alimenta Descubrir.', 'Make the surprise tell them something useful. In BEM, uncertainty feeds Discovery.'),
			t('Decide también cuándo se acaba el ciclo, que un buen sistema sabe despedirse.', 'Decide when the loop ends too, because a good system knows how to say goodbye.')
		],
		brief: t(
			'Puede conseguir que todos abran la app a diario. Nos seguiría faltando saber si reconocen un riesgo cuando lo tienen enfrente.',
			'It can get everyone to open the app every day. We would still need to know whether they recognise a risk when it is right in front of them.'
		),
		bridge: [
			{ theirs: t('Disparador', 'Trigger'), bem: t('Una meta que da dirección, además de un aviso.', 'A goal that gives direction, beyond a notification.') },
			{ theirs: t('Acción', 'Action'), bem: t('Una decisión con consecuencias, además de un clic fácil.', 'A decision with consequences, beyond an easy click.') },
			{ theirs: t('Resultado variable', 'Variable reward'), bem: t('Feedback con información. La sorpresa cabe, si enseña algo.', 'Feedback with information. There is room for surprise, if it teaches something.'), drivers: ['discovery', 'hedonism'] },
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
			t('Es el idioma en el que hablan casi todas las áreas de formación.', 'It is the language almost every training department speaks.'),
			t('Te obliga a entender la necesidad antes de escribir contenido.', 'It makes you understand the need before writing content.'),
			t('Todo queda documentado, y eso se agradece mucho el día de la auditoría.', 'Everything is documented, which you are very grateful for on audit day.')
		],
		limits: [
			t(
				'Sus críticos dicen que, si se sigue en estricto orden, los errores graves aparecen al final, cuando corregirlos cuesta más.',
				'Its critics say that, followed in strict order, serious mistakes show up at the end, when fixing them costs more.'
			),
			t(
				'Nuestra lectura: organiza muy bien el trabajo de quien enseña, y de quien aprende dice poco. ¿Qué siente? ¿Qué decide?',
				'Our reading: it organises the teacher’s work very well, and says little about the learner. What do they feel? What do they decide?'
			)
		],
		myth: {
			claim: t('«ADDIE es lineal y rígido.»', '“ADDIE is linear and rigid.”'),
			fact: t(
				'Michael Molenda, que rastreó su origen, encontró que se entiende como un proceso en secuencia y también iterativo. Y concluyó que ADDIE es la etiqueta de una familia de modelos, sin un autor único.',
				'Michael Molenda, who traced its origin, found that it is understood as a process that is sequential and also iterative. And he concluded that ADDIE is the label for a family of models, with no single author.'
			)
		},
		evidence: t(
			'Lleva medio siglo en uso. Como es una etiqueta genérica, no hay una versión única que se pueda poner a prueba.',
			'It has been in use for half a century. Since it is a generic label, there is no single version that can be put to the test.'
		),
		evidenceShort: t('Medio siglo de uso, sin versión única', 'Half a century of use, no single version'),
		missing: t('Qué vive y decide quien aprende', 'What learners experience and decide'),
		useWhen: [
			t('Produces muchos cursos a la vez, con varios equipos y proveedores.', 'You produce many courses at once, with several teams and vendors.'),
			t('Tienes que demostrarle a un tercero que cumpliste.', 'You have to show a third party that you complied.')
		],
		bemWhen: [
			t('La gente termina el curso, recibe su certificado y en el trabajo todo sigue igual.', 'People finish the course, get their certificate and everything at work stays the same.'),
			t('Quieres que equivocarse le enseñe algo a la persona, sin bajarle la nota.', 'You want getting it wrong to teach people something, without lowering their mark.')
		],
		together: [
			t('Quédate con ADDIE como plan del proyecto.', 'Keep ADDIE as your project plan.'),
			t('En la fase de diseño, cambia la lista de temas por decisiones que alguien tenga que tomar.', 'In the design phase, swap the list of topics for decisions someone has to make.'),
			t('Prueba un prototipo que se pueda jugar antes de producir, y evalúa lo que la gente hace con él.', 'Try a prototype people can play before you produce, and evaluate what they do with it.')
		],
		brief: t(
			'Ordena quién produce qué y cuándo. El curso sale a tiempo, aunque puede seguir siendo el mismo curso que nadie recuerda.',
			'It sorts out who produces what and when. The course comes out on time, although it may still be the same course nobody remembers.'
		),
		bridge: [
			{ theirs: t('Análisis', 'Analysis'), bem: t('Agregamos una pregunta: ¿qué razón propia tendría la persona?', 'We add a question: what reason of their own would people have?') },
			{ theirs: t('Diseño', 'Design'), bem: t('Objetivos convertidos en metas, decisiones y feedback.', 'Objectives turned into goals, decisions and feedback.') },
			{ theirs: t('Desarrollo', 'Development'), bem: t('Prototipos que se juegan antes de producir.', 'Prototypes people play before production.') },
			{ theirs: t('Implementación', 'Implementation'), bem: t('La experiencia cambia desde el inicio hasta el uso experto.', 'The experience changes from first contact to expert use.') },
			{ theirs: t('Evaluación', 'Evaluation'), bem: t('Pasa dentro del mismo juego, porque cada error trae información.', 'It happens inside the game itself, because every mistake brings information.') }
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
	missing: t('No trae un test ni garantiza resultados. Propone hipótesis, y hay que probarlas.', 'It brings no test and guarantees no results. It proposes hypotheses, and they have to be tested.'),
	brief: t(
		'Diseña una ronda en la que alguien busca el accidente antes de que ocurra, decide, ve la consecuencia y pide que lo dejen intentarlo otra vez.',
		'It designs a round where someone looks for the accident before it happens, decides, sees the consequence and asks to be allowed another go.'
	)
};

export const briefText = t(
	'Una planta tiene un curso de seguridad obligatorio. Todo el mundo lo termina y casi nadie se acuerda de lo que decía.',
	'A plant has a compulsory safety course. Everyone finishes it and hardly anyone remembers what it said.'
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
			'Depende de lo que quieras resolver. Octalysis sirve para revisar motivaciones, Hexad para conocer a tu audiencia, 6D para ordenar un proyecto, MDA para analizar juegos y la SDT para darle fundamento al diseño. BEM te sirve cuando ya toca diseñar el sistema completo, con sus metas, su feedback y lo que queda cuando se apagan los premios.',
			'It depends on what you want to solve. Octalysis is good for reviewing motivations, Hexad for getting to know your audience, 6D for putting a project in order, MDA for analysing games and SDT for giving your design a foundation. BEM helps when it is time to design the whole system, with its goals, its feedback and what is left when the prizes are switched off.'
		)
	},
	{
		q: t('¿En qué se diferencian BEM y Octalysis?', 'How do BEM and Octalysis differ?'),
		a: t(
			'Octalysis te ayuda a ver qué motivaciones activa un producto. BEM arranca desde una motivación y diseña el ciclo de metas y feedback que la mantiene viva. Se llevan bien: primero revisas con uno y después diseñas con el otro.',
			'Octalysis helps you see which motivations a product activates. BEM starts from a motivation and designs the loop of goals and feedback that keeps it alive. They get along well: first you review with one and then you design with the other.'
		)
	},
	{
		q: t('¿BEM reemplaza a la Teoría de la Autodeterminación?', 'Does BEM replace Self-Determination Theory?'),
		a: t(
			'No, BEM se apoya en ella. La SDT explica qué necesita una persona para actuar porque quiere, y BEM ayuda a convertir esa explicación en decisiones de diseño.',
			'No, BEM builds on it. SDT explains what people need in order to act because they want to, and BEM helps turn that explanation into design decisions.'
		)
	},
	{
		q: t('¿Se pueden combinar varios frameworks?', 'Can you combine several frameworks?'),
		a: t(
			'Sí, y muchas veces es lo mejor, porque cada uno resuelve un problema distinto. Te recomendamos que uno solo mande en el diseño del sistema y que los demás te ayuden con decisiones puntuales.',
			'Yes, and it is often the best option, because each one solves a different problem. We recommend that only one is in charge of the system’s design and the others help you with specific decisions.'
		)
	}
];
