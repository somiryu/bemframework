/* Contenido propio de la página de cursos: la regla de la nota, cuánto se
   espera que falle la gente, misiones voluntarias por driver y plan de prueba.
   Fuente: metodologia_clases_gamificadas del BEM Brain (pasos 2.4, 4.4 y 6.4,
   y sección 3.1), aprobado el 2026-12-23. Las cantidades de los ejercicios son
   ilustrativas y lo dicen en pantalla. Sin nombres de instituciones. */
import type { DriverSlug } from '../drivers';

/** o: acertó · x: falló · d: falló, pero ya había dicho que dudaba */
export type Attempts = string;

export interface CompetenceType {
	name: string;
	what: string;
	example: string;
	start: string;
	end: string;
	measure: string;
	/** Sin intentos cuando no hay aciertos que contar (creación). */
	attempts?: [Attempts, Attempts];
}

export interface CourseMethod {
	grade: {
		title: string;
		rule: string;
		ruleBy: string;
		lab: {
			title: string;
			ask: string;
			who: [string, string];
			outOf: string;
			practise: string;
			reveal: string;
			wait: string;
			/** Según cuántas acertó: ninguna, una, las dos. */
			result: [string, string, string];
			end: string;
			again: string;
			note: string;
			weak: string;
		};
		/** Las dos primeras son también las opciones para practicar. */
		criteria: { name: string; weight: number; scores: [number, number] }[];
		fitsTitle: string;
		fits: string[];
		notTitle: string;
		not: string[];
		checkTitle: string;
		check: string;
	};
	fail: {
		title: string;
		intro: string;
		types: CompetenceType[];
		labels: { start: string; end: string; measure: string; ok: string; no: string; doubt: string; note: string; noteCreation: string };
		rateTitle: string;
		rate: { name: string; text: string }[];
		lossTitle: string;
		loss: { name: string; text: string }[];
	};
	missions: {
		title: string;
		intro: string;
		list: { driver: DriverSlug; name: string; text: string; care: string }[];
		care: string;
		/** Según cuántas se escojan: 0, 1, 2 o 3, 4 o más. */
		say: [string, string, string, string];
		rules: { name: string; text: string }[];
	};
	test: {
		title: string;
		intro: string;
		stages: { name: string; items: string[] }[];
		limit: string;
		runningTitle: string;
		running: { name: string; text: string }[];
	};
}

const es: CourseMethod = {
	grade: {
		title: '¿El juego debería contar para la nota?',
		rule: 'En un curso BEM, el juego nunca da ni quita nota. Puede abrirte otro intento, y ese intento se califica con la misma rúbrica.',
		ruleBy: 'La pregunta sale mucho. Mientras más pesan las consecuencias reales de un juego, más difícil es dejarse llevar por él, así que preferimos que la nota siga su propio camino.',
		lab: {
			title: 'Vera e Iván sacaron 3,7',
			ask: 'Tienes una hora de tutoría con cada uno y lo único que sabes es la nota. ¿Qué los pondrías a practicar?',
			who: ['Vera', 'Iván'],
			outOf: 'de 5,0',
			practise: 'Practicar',
			reveal: 'Ver cómo les fue por criterio',
			wait: 'Escoge algo para cada uno',
			result: [
				'Ninguna de las dos. No te preocupes, con un 3,7 pelado nadie podría saberlo.',
				'Una de dos, más o menos lo que habrías sacado lanzando una moneda.',
				'¡Las dos! Aunque, siendo honestos, con la nota sola estabas adivinando.'
			],
			end: 'Fíjate en que la rúbrica, los pesos y el 3,7 siguen iguales. Lo nuevo es que ahora sabes que a Vera le conviene trabajar las pruebas y a Iván el argumento, y ellos también lo saben.',
			again: 'Volver a empezar',
			note: 'Vera, Iván y su rúbrica son inventados.',
			weak: 'por practicar'
		},
		criteria: [
			{ name: 'Argumento', weight: 30, scores: [5, 2] },
			{ name: 'Pruebas', weight: 30, scores: [2, 5] },
			{ name: 'Claridad', weight: 20, scores: [4, 4] },
			{ name: 'Formato', weight: 20, scores: [4, 4] }
		],
		fitsTitle: 'Esto sí lo hacemos',
		fits: ['Dar un segundo intento de la misma entrega', 'Dejar corregir un trabajo y volverlo a calificar'],
		notTitle: 'Esto lo evitamos',
		not: ['Puntos extra por participar', 'Insignias que suben la nota', 'Descuentos para quien no quiso jugar', 'Una «vida» que borra la peor nota'],
		checkTitle: 'Cómo saber si te pasaste',
		check: 'Imagina que mañana apagas los marcadores, las insignias y los personajes. Si a alguien le cambiaría la nota, el juego se metió donde no debía y toca corregirlo antes de abrir el curso.'
	},
	fail: {
		title: '¿Cuánto debería fallar un estudiante?',
		intro: 'En un juego uno cuenta con perder varias veces antes de que algo salga bien. En un curso debería pasar lo mismo, aunque la cantidad cambia mucho según lo que estés enseñando. Escoge lo que más se parezca al tuyo.',
		types: [
			{
				name: 'Procedimiento crítico',
				what: 'Si te equivocas, alguien puede salir lastimado.',
				example: 'Calcular la dosis de un medicamento',
				start: 'Se equivoca muchísimo, pero dentro de una simulación.',
				end: 'Ya casi no falla, y ahí es cuando puede pasar a un caso real.',
				measure: 'Cuántos aciertos seguidos logra en varios intentos',
				attempts: ['xxoxxxoxxx', 'xooooooooo']
			},
			{
				name: 'Fluidez',
				what: 'Hay una respuesta correcta y tiene que salir rápido.',
				example: 'Convertir unidades',
				start: 'Falla a cada rato y vuelve a intentarlo enseguida.',
				end: 'Acierta casi siempre, y sin que nadie le ayude.',
				measure: 'El porcentaje de aciertos de cada semana, sin promediarlo con las anteriores',
				attempts: ['xoxxoxoxxo', 'ooooxooooo']
			},
			{
				name: 'Criterio',
				what: 'Toca decidir sin tener toda la información.',
				example: 'Diagnosticar un caso',
				start: 'Se equivoca, y te explica por qué escogió lo que escogió.',
				end: 'Se sigue equivocando de vez en cuando, como cualquier experto, pero ya reconoce cuándo está dudando.',
				measure: 'Si acierta más en las que dijo tener claras',
				attempts: ['xoxoxxoxox', 'ooodooodoo']
			},
			{
				name: 'Creación',
				what: 'Cada quien llega a una respuesta distinta.',
				example: 'Un proyecto, un ensayo, un prototipo',
				start: 'La primera versión casi siempre tiene problemas serios.',
				end: 'La última versión resuelve lo que salió mal en las pruebas.',
				measure: 'Qué tanto mejoró el trabajo de una versión a la siguiente'
			}
		],
		labels: {
			start: 'Al comienzo',
			end: 'Al final',
			measure: 'Qué medir',
			ok: 'Acertó',
			no: 'Falló',
			doubt: 'Falló, aunque ya había avisado que tenía dudas',
			note: 'Son diez intentos de ejemplo. Los números de tu curso salen del diagnóstico que le hagas al grupo.',
			noteCreation: 'Aquí contar aciertos no tiene mucho sentido. Miramos si los problemas de la primera versión quedaron resueltos en la última.'
		},
		rateTitle: 'Cómo calcularlo para tu grupo',
		rate: [
			{ name: 'Haz un diagnóstico sin nota', text: 'Ponles un ejercicio parecido a los del curso y mira cuánto aciertan hoy. Ese es tu punto de partida, y cambia de un grupo a otro.' },
			{ name: 'Decide cuánto esperas que fallen en cada etapa', text: 'Usa varios intentos para medirlo, porque con uno solo no sabes si alguien aprendió o tuvo suerte.' },
			{ name: 'Cuéntaselo', text: 'Algo como «en estas dos semanas lo normal es fallar unos 6 de cada 10 ejercicios, y los pueden repetir las veces que quieran». Saber que fallar estaba en los planes le quita un peso de encima a mucha gente.' },
			{ name: 'Lleva los errores a clase', text: 'Empieza la sesión con los que más se repitieron en la semana. Quien creía ser la única persona perdida del salón descubre que media clase estaba igual.' }
		],
		lossTitle: 'Mientras más difícil el reto, más barato debería salir fallar',
		loss: [
			{ name: 'Pérdida blanda', text: 'Das una pista y la persona vuelve a intentarlo ahí mismo, como en Celeste. Es la que usamos para los ejercicios.' },
			{ name: 'Pérdida calibrada', text: 'Se repite sólo la parte que salió mal, y lo que ya estaba aprobado queda a salvo. Funciona bien en los proyectos.' },
			{ name: 'Pérdida dura', text: 'Un error y lo pierdes todo, como cuando te eliminan de Risk a las dos horas y te toca irte a la cocina a hacer los sánduches. Para aprender no la usamos.' }
		]
	},
	missions: {
		title: 'Ocho misiones opcionales que puedes usar',
		intro: 'En un juego de rol nadie te obliga a hacer las misiones secundarias, y muchas veces son las que uno más recuerda. Estas ocho sirven para un curso, y cada una le habla a una motivación distinta. ¿Cuál le gustaría más a tu grupo?',
		list: [
			{ driver: 'mastery', name: 'Herramienta avanzada', text: 'Una lectura sobre una herramienta más exigente, que después pueden usar en el reto principal.', care: 'Si el reto no se puede resolver sin ella, ya dejó de ser opcional.' },
			{ driver: 'mastery', name: 'Caso experto', text: 'Quien resuelve un caso difícil entra al banco de casos expertos.', care: 'El banco tiene que existir, y tener casos por los que valga la pena el esfuerzo.' },
			{ driver: 'empowerment', name: 'Campo vecino', text: 'Cada quien investiga un tema que le interese y busca cómo conectarlo con su proyecto.', care: 'Deja que lo escojan ellos. Con una lista cerrada se pierde toda la gracia.' },
			{ driver: 'relatedness', name: 'Objetivos secretos', text: 'Un reto corto en equipos al azar, donde cada persona recibe un objetivo que el resto no conoce, al estilo de Dead of Winter.', care: 'En Dead of Winter puede haber un traidor. Aquí no: ningún objetivo puede ser sabotear al equipo.' },
			{ driver: 'identity', name: 'Misión trascendental', text: 'Conectar el proyecto con una causa que le importe a la persona y que vaya más allá del curso.', care: 'La causa que escoja nunca se califica.' },
			{ driver: 'hedonism', name: 'Boceto de interfaz', text: 'Diseñar cómo se ve o cómo suena el proyecto.', care: 'Fíjate en la intención que hay detrás, que nadie se quede por fuera porque no sabe dibujar.' },
			{ driver: 'discovery', name: 'Mapa con niebla', text: 'Un mapa de conceptos que el grupo va destapando a medida que avanza, como el de Civilization.', care: 'Tiene que notarse que hay algo escondido, o nadie lo va a ir a buscar.' },
			{ driver: 'efficiency', name: 'Racha sin pistas', text: 'Un contador de ejercicios resueltos sin ayuda, que no tiene nada que ver con la nota.', care: 'Pedir una pista no cuesta nada, y si alguien falla un día la racha baja un escalón en vez de volver a cero.' }
		],
		care: 'Ojo con esto',
		say: [
			'Antes de escoger, piensa en los dos drivers más fuertes de tu curso.',
			'Para empezar, con una tienes de sobra. Revisa que complemente los dos drivers principales del curso.',
			'Agregar otra tiene sentido si viste que a una parte del grupo la primera no le dijo nada.',
			'Ya son muchas. Quien quiere completarlo todo (siempre hay alguien) se va a saturar, y lo opcional se le va a volver tarea. Yo me quedaría con una.'
		],
		rules: [
			{ name: 'Di desde el primer día cuánto es suficiente', text: 'Un curso puede ofrecer 17 niveles de profundización y pedir sólo 5 como mínimo, siempre que todo el mundo lo sepa antes de empezar.' },
			{ name: 'Revisa que lo opcional sea opcional', text: '¿Alguien que ignoró todas las misiones puede sacar la nota más alta? Si la respuesta es no, tienes una misión principal disfrazada.' }
		]
	},
	test: {
		title: 'Pruébalo antes de abrirlo',
		intro: 'Antes de sacar un juego, uno sienta a alguien a jugarlo y se queda callado mirando qué pasa. Con un curso puedes hacer lo mismo, y te basta con media hora y un puñado de personas.',
		stages: [
			{
				name: 'Antes',
				items: [
					'Escribe qué tendría que pasar para que digas que funcionó. Si lo dejas para después, te vas a convencer de cualquier cosa.',
					'Busca entre 3 y 5 personas, y que al menos una sea de las que participan poco o se enredan fácil.',
					'Reserva entre 20 y 40 minutos, contando la entrevista del final.',
					'Que participar sea voluntario, y usa códigos en vez de nombres. Si hay menores de edad, pide las autorizaciones.'
				]
			},
			{
				name: 'Durante',
				items: [
					'Aguántate las ganas de explicar. Si alguien te pregunta cómo funciona, ahí tienes tu primer hallazgo.',
					'Ayuda sólo si alguien lleva más de dos minutos sin poder avanzar, y anótalo.',
					'Escribe por un lado lo que la persona hizo y por otro lo que tú crees que significa.',
					'Al terminar pregúntale: «¿lo volverías a hacer si no fuera obligatorio? ¿Por qué?».'
				]
			},
			{
				name: 'Después',
				items: [
					'Empieza por lo que les pasó a dos personas o más.',
					'Cambia una sola cosa y vuelve a probar, o te quedas sin saber qué fue lo que sirvió.',
					'Si hay mucho por arreglar, ordénalo por impacto, por esfuerzo y por qué tan clara fue la evidencia.'
				]
			}
		],
		limit: 'Con cinco personas ya aparecen los problemas más evidentes del diseño. Si después quieres comprobar cuánto aprendieron, vas a necesitar un grupo más grande y algo con qué compararlo.',
		runningTitle: 'Y cuando el curso ya esté andando',
		running: [
			{ name: 'Avisa si cambias las reglas', text: 'Nadie debería perder algo que ya se ganó, ni pagar por una regla que no existía.' },
			{ name: 'Pregúntales qué tal va el juego', text: 'Al menos una vez por unidad. Te van a contar cosas que en los datos no se ven.' },
			{ name: 'Cambia los retos cada tanto', text: 'Hasta el mejor sistema cansa. Puedes trabajar por temporadas, con retos nuevos y el mismo propósito de fondo.' },
			{ name: 'Deja todo escrito', text: 'Si el próximo semestre lo dicta otra persona, tendría que poder hacerlo funcionar sin llamarte.' }
		]
	}
};

const en: CourseMethod = {
	grade: {
		title: 'Should the game count towards the grade?',
		rule: 'In a BEM course, the game never gives or takes away marks. It can open another attempt for you, and that attempt is assessed with the same rubric.',
		ruleBy: 'We get this question a lot. The heavier the real consequences of a game, the harder it is to get carried away by it, so we would rather leave the grade alone.',
		lab: {
			title: 'Vera and Iván got a 3.7',
			ask: 'You have an hour of tutoring with each of them, and the grade is all you know. What would you have them practise?',
			who: ['Vera', 'Iván'],
			outOf: 'out of 5.0',
			practise: 'Practise',
			reveal: 'See how they did by criterion',
			wait: 'Pick something for each of them',
			result: [
				'Neither of them. Don’t worry, nobody could tell from a bare 3.7.',
				'One out of two, which is roughly what you’d get by flipping a coin.',
				'Both of them! Although, to be honest, with only the grade you were guessing.'
			],
			end: 'Notice that the rubric, the weights and the 3.7 are still the same. The new part is that now you know Vera should work on her evidence and Iván on his argument, and they know it too.',
			again: 'Start again',
			note: 'Vera, Iván and their rubric are made up.',
			weak: 'to practise'
		},
		criteria: [
			{ name: 'Argument', weight: 30, scores: [5, 2] },
			{ name: 'Evidence', weight: 30, scores: [2, 5] },
			{ name: 'Clarity', weight: 20, scores: [4, 4] },
			{ name: 'Format', weight: 20, scores: [4, 4] }
		],
		fitsTitle: 'What we do',
		fits: ['Give a second attempt at the same assignment', 'Let people correct their work and grade it again'],
		notTitle: 'What we stay away from',
		not: ['Extra marks for taking part', 'Badges that raise the grade', 'Deductions for anyone who didn’t want to play', 'A “life” that wipes out the worst grade'],
		checkTitle: 'How to tell if you went too far',
		check: 'Imagine you switch off the scores, the badges and the characters tomorrow. If anyone’s grade would change, the game has gone where it shouldn’t, and you need to fix that before opening the course.'
	},
	fail: {
		title: 'How often should a student fail?',
		intro: 'When you play a game you expect to lose a few times before something works out. A course should feel the same, although how much depends a lot on what you are teaching. Pick the one that looks most like yours.',
		types: [
			{
				name: 'Critical procedure',
				what: 'If you get it wrong, someone can get hurt.',
				example: 'Working out the dose of a drug',
				start: 'Gets it wrong all the time, but inside a simulation.',
				end: 'Hardly ever fails any more, and that is when they can move on to a real case.',
				measure: 'How many times in a row they get it right over several attempts',
				attempts: ['xxoxxxoxxx', 'xooooooooo']
			},
			{
				name: 'Fluency',
				what: 'There is one right answer and it has to come out fast.',
				example: 'Converting units',
				start: 'Fails every other time and goes straight back in.',
				end: 'Gets it right almost always, with nobody helping.',
				measure: 'The success rate of each week, without averaging it with the previous ones',
				attempts: ['xoxxoxoxxo', 'ooooxooooo']
			},
			{
				name: 'Judgement',
				what: 'You have to decide without having all the information.',
				example: 'Diagnosing a case',
				start: 'Gets it wrong, and can tell you why they chose what they chose.',
				end: 'Still gets it wrong now and then, like any expert, but can tell when they are in doubt.',
				measure: 'Whether they are right more often when they say they feel sure',
				attempts: ['xoxoxxoxox', 'ooodooodoo']
			},
			{
				name: 'Creation',
				what: 'Everyone ends up with a different answer.',
				example: 'A project, an essay, a prototype',
				start: 'The first version almost always has serious problems.',
				end: 'The last version solves what went wrong in the tests.',
				measure: 'How much the work improved from one version to the next'
			}
		],
		labels: {
			start: 'At the start',
			end: 'By the end',
			measure: 'What to measure',
			ok: 'Got it right',
			no: 'Got it wrong',
			doubt: 'Got it wrong, but had already said they weren’t sure',
			note: 'These are ten sample attempts. The numbers for your course come from the diagnostic you run with your group.',
			noteCreation: 'Counting right answers doesn’t make much sense here. We look at whether the problems of the first version were solved in the last one.'
		},
		rateTitle: 'How to work it out for your group',
		rate: [
			{ name: 'Run an ungraded diagnostic', text: 'Give them an exercise like the ones in the course and see how much they get right today. That is your starting point, and it changes from one group to the next.' },
			{ name: 'Decide how much failure you expect at each stage', text: 'Use several attempts to measure it, because with just one you can’t tell whether someone learned or got lucky.' },
			{ name: 'Tell them', text: 'Something like “over these two weeks it’s normal to fail about 6 out of 10 exercises, and you can repeat them as often as you like”. Knowing that failure was part of the plan takes a weight off many people.' },
			{ name: 'Bring the mistakes to class', text: 'Open the session with the ones that came up most during the week. Whoever thought they were the only lost person in the room finds out half the class was in the same place.' }
		],
		lossTitle: 'The harder the challenge, the cheaper it should be to fail',
		loss: [
			{ name: 'Soft loss', text: 'You give a hint and the person tries again right there, as in Celeste. This is the one we use for exercises.' },
			{ name: 'Calibrated loss', text: 'Only the part that went wrong is repeated, and whatever was already passed is safe. It works well for projects.' },
			{ name: 'Hard loss', text: 'One mistake and you lose everything, like being knocked out of Risk two hours in and having to go and make the sandwiches. We don’t use it for learning.' }
		]
	},
	missions: {
		title: 'Eight optional missions you can use',
		intro: 'Nobody forces you to do the side quests in a role-playing game, and often they are the ones you remember best. These eight work for a course, and each one speaks to a different motivation. Which one would your group enjoy most?',
		list: [
			{ driver: 'mastery', name: 'Advanced tool', text: 'A reading about a more demanding tool, which they can later use in the main challenge.', care: 'If the challenge can’t be solved without it, it stopped being optional.' },
			{ driver: 'mastery', name: 'Expert case', text: 'Whoever solves a hard case gets into the bank of expert cases.', care: 'The bank has to exist, and its cases have to be worth the effort.' },
			{ driver: 'empowerment', name: 'Neighbouring field', text: 'Each person researches a topic they care about and looks for a way to connect it with their project.', care: 'Let them choose. With a closed list, all the fun is gone.' },
			{ driver: 'relatedness', name: 'Secret goals', text: 'A short challenge in random teams where each person gets a goal nobody else knows about, Dead of Winter style.', care: 'Dead of Winter can have a traitor. Here you can’t: no goal may involve sabotaging the team.' },
			{ driver: 'identity', name: 'Transcendent mission', text: 'Connect the project with a cause the person cares about and that goes beyond the course.', care: 'The cause they choose is never graded.' },
			{ driver: 'hedonism', name: 'Interface sketch', text: 'Design what the project looks or sounds like.', care: 'Look at the intention behind it, so that nobody is left out because they can’t draw.' },
			{ driver: 'discovery', name: 'Map with fog', text: 'A concept map the group uncovers as it moves forward, like the one in Civilization.', care: 'It has to be obvious that something is hidden, or nobody will go looking for it.' },
			{ driver: 'efficiency', name: 'No-hints streak', text: 'A counter of exercises solved without help, which has nothing to do with the grade.', care: 'Asking for a hint costs nothing, and if someone misses a day the streak drops one step instead of going back to zero.' }
		],
		care: 'Watch out',
		say: [
			'Before you choose, think of the two strongest drivers in your course.',
			'One is plenty to start with. Check that it complements the two main drivers of the course.',
			'Adding another makes sense if you saw that the first one said nothing to part of the group.',
			'That’s a lot already. Whoever wants to complete everything (there’s always someone) will get overloaded, and the optional part will turn into homework. I would keep just one.'
		],
		rules: [
			{ name: 'Say how much is enough from day one', text: 'A course can offer 17 levels of depth and ask for only 5 as a minimum, as long as everybody knows it before they start.' },
			{ name: 'Check that optional means optional', text: 'Can someone who ignored every mission get the top grade? If the answer is no, you have a main mission in disguise.' }
		]
	},
	test: {
		title: 'Test it before you open it',
		intro: 'Before releasing a game, you sit someone down to play it and you keep quiet while you watch. You can do the same with a course, and half an hour with a handful of people is enough.',
		stages: [
			{
				name: 'Before',
				items: [
					'Write down what would have to happen for you to say it worked. If you leave that for later, you will talk yourself into anything.',
					'Find 3 to 5 people, and make sure at least one of them tends to stay quiet or get tangled up.',
					'Set aside 20 to 40 minutes, including the interview at the end.',
					'Keep it voluntary, and use codes instead of names. If there are minors, ask for the authorisations.'
				]
			},
			{
				name: 'During',
				items: [
					'Resist the urge to explain. If someone asks you how it works, there you have your first finding.',
					'Help only if someone has been stuck for more than two minutes, and write it down.',
					'Write what the person did on one side, and what you think it means on the other.',
					'When they finish, ask: “would you do it again if it weren’t compulsory? Why?”'
				]
			},
			{
				name: 'After',
				items: [
					'Start with whatever happened to two people or more.',
					'Change one single thing and test again, or you will never know which change did the work.',
					'If there is a lot to fix, sort it by impact, by effort and by how clear the evidence was.'
				]
			}
		],
		limit: 'Five people are enough for the most obvious problems in the design to show up. If you later want to check how much they learned, you will need a bigger group and something to compare it with.',
		runningTitle: 'And once the course is up and running',
		running: [
			{ name: 'Say so if you change the rules', text: 'Nobody should lose something they had already earned, or pay for a rule that didn’t exist.' },
			{ name: 'Ask them how the game is going', text: 'At least once per unit. They will tell you things the data doesn’t show.' },
			{ name: 'Change the challenges every so often', text: 'Even the best system gets tiring. You can work in seasons, with new challenges and the same purpose underneath.' },
			{ name: 'Leave everything written down', text: 'If someone else teaches it next semester, they should be able to run it without calling you.' }
		]
	}
};

export const courseMethod: Record<'es' | 'en', CourseMethod> = { es, en };
