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
		title: '¿Qué puede hacer el juego con la nota?',
		rule: 'El juego nunca da ni quita nota. Lo que sí puede hacer es abrir otro intento, calificado con la misma rúbrica.',
		ruleBy: 'Regla BEM para cursos',
		lab: {
			title: 'Dos estudiantes sacaron 3,7',
			ask: 'Tienes una hora para ayudar a cada uno. ¿Qué practicarías?',
			who: ['Vera', 'Iván'],
			outOf: 'de 5,0',
			practise: 'Practicar',
			reveal: 'Ver el perfil por criterio',
			wait: 'Escoge algo para cada uno',
			result: ['No acertaste ninguna. La nota no tenía cómo decírtelo.', 'Acertaste una de dos. Con la nota sola, eso es lo que da el azar.', 'Acertaste las dos, pero la nota no te lo decía: fue suerte.'],
			end: 'La rúbrica, los pesos y el 3,7 siguen iguales. El perfil agrega lo que faltaba para ayudar: qué practicar con cada uno.',
			again: 'Volver a empezar',
			note: 'Estudiantes y rúbrica inventados para el ejemplo.',
			weak: 'por practicar'
		},
		criteria: [
			{ name: 'Argumento', weight: 30, scores: [5, 2] },
			{ name: 'Pruebas', weight: 30, scores: [2, 5] },
			{ name: 'Claridad', weight: 20, scores: [4, 4] },
			{ name: 'Formato', weight: 20, scores: [4, 4] }
		],
		fitsTitle: 'Cabe en la regla',
		fits: ['Un segundo intento de la misma entrega', 'Corregir un trabajo para que se vuelva a calificar'],
		notTitle: 'No cabe',
		not: ['Puntos extra por participar', 'Sellos que suben la nota', 'Descuentos por no jugar', 'Una «vida» que borra la peor nota'],
		checkTitle: 'La prueba de apagado',
		check: 'Apaga los marcadores, los sellos y los personajes. Si cambia la nota de alguien, hay algo por corregir antes de publicar el curso.'
	},
	fail: {
		title: '¿Cuánto se espera que falle la gente?',
		intro: 'Depende de lo que esté aprendiendo. Escoge el tipo de competencia que más se parece a la de tu curso.',
		types: [
			{
				name: 'Procedimiento crítico',
				what: 'Un error causa un daño real.',
				example: 'Dosificar un medicamento',
				start: 'Falla mucho, siempre en simulación.',
				end: 'Casi no falla, y sólo entonces pasa a un caso real.',
				measure: 'Aciertos seguidos en varios intentos',
				attempts: ['xxoxxxoxxx', 'xooooooooo']
			},
			{
				name: 'Fluidez',
				what: 'Hay una respuesta correcta y conviene que salga rápido.',
				example: 'Convertir unidades',
				start: 'Falla a menudo y reintenta enseguida.',
				end: 'Acierta casi siempre y sin ayuda.',
				measure: 'Tasa de acierto por semana, no acumulada',
				attempts: ['xoxxoxoxxo', 'ooooxooooo']
			},
			{
				name: 'Criterio',
				what: 'Se decide con información incompleta.',
				example: 'Diagnosticar un caso',
				start: 'Falla y explica por qué eligió eso.',
				end: 'Todavía falla a veces, como cualquier experto, pero sabe cuándo está dudando.',
				measure: 'Relación entre la confianza declarada y el acierto',
				attempts: ['xoxoxxoxox', 'ooodooodoo']
			},
			{
				name: 'Creación',
				what: 'No hay una única respuesta.',
				example: 'Un proyecto, un ensayo, un prototipo',
				start: 'La primera versión casi siempre falla.',
				end: 'La versión final responde a lo que mostró la prueba.',
				measure: 'Calidad del ajuste entre una versión y la siguiente'
			}
		],
		labels: {
			start: 'Al empezar',
			end: 'Al terminar',
			measure: 'Cómo se mide',
			ok: 'Acertó',
			no: 'Falló',
			doubt: 'Falló, y ya había dicho que dudaba',
			note: 'Diez intentos de ejemplo. Las cantidades de tu curso salen de un diagnóstico.',
			noteCreation: 'Aquí no hay aciertos que contar. Se mira si cada problema de la primera versión tuvo respuesta en la última.'
		},
		rateTitle: 'Cómo fijar la tasa de tu curso',
		rate: [
			{ name: 'Haz un diagnóstico sin nota', text: 'No hay un porcentaje que sirva para todos los cursos. Parte de cuánto acierta tu grupo.' },
			{ name: 'Declara lo que esperas en cada etapa', text: 'Mídelo con varios intentos: uno solo no describe una habilidad.' },
			{ name: 'Cuéntaselo a los estudiantes', text: '«En estas dos semanas esperamos que falles 6 de cada 10 ejercicios. Puedes repetirlos sin costo». El 6 es un ejemplo.' },
			{ name: 'Devuelve los errores al grupo', text: 'Los fallos más repetidos de la semana abren la sesión siguiente. Así nadie falla solo.' }
		],
		lossTitle: 'A mayor dificultad, menor penalización',
		loss: [
			{ name: 'Pérdida blanda', text: 'No resta nota, da una pista y deja reintentar enseguida. Es la de los ejercicios.' },
			{ name: 'Pérdida calibrada', text: 'Se repite sólo la fase que falló y lo aprobado queda protegido. Es la de los proyectos.' },
			{ name: 'Pérdida dura', text: 'Un solo fallo lo borra todo. No se usa en retos para aprender.' }
		]
	},
	missions: {
		title: '¿Qué misiones voluntarias caben en un curso?',
		intro: 'Todas son opcionales: si una hace falta para aprobar, es una meta principal. Escoge la que le serviría a tu grupo.',
		list: [
			{ driver: 'mastery', name: 'Herramienta avanzada', text: 'Una lectura con una herramienta más exigente para usar en el reto principal.', care: 'Si el reto no se resuelve sin ella, dejó de ser opcional.' },
			{ driver: 'mastery', name: 'Caso experto', text: 'Resolver un caso difícil abre el banco de casos expertos.', care: 'El banco debe existir y valer la pena.' },
			{ driver: 'empowerment', name: 'Campo vecino', text: 'Investigar un campo de interés propio que enriquezca el proyecto.', care: 'El campo lo elige el estudiante, no una lista cerrada.' },
			{ driver: 'relatedness', name: 'Objetivos secretos', text: 'Un mini reto en un equipo al azar, donde cada quien recibe un objetivo que los demás no conocen.', care: 'El objetivo secreto no puede ser sabotear al equipo.' },
			{ driver: 'identity', name: 'Misión trascendental', text: 'Conectar el proyecto con una historia más grande que el curso.', care: 'No se califica qué causa elige.' },
			{ driver: 'hedonism', name: 'Boceto de interfaz', text: 'Diseñar la pieza visual o sonora del proyecto.', care: 'Se valora la intención, no el talento para dibujar.' },
			{ driver: 'discovery', name: 'Mapa con niebla', text: 'Explorar en grupo un mapa de conceptos que se revela al avanzar.', care: 'Se nota que hay algo oculto, para que dé curiosidad.' },
			{ driver: 'efficiency', name: 'Racha sin pistas', text: 'Un contador de ejercicios resueltos sin ayuda, que no suma a la nota.', care: 'Pedir una pista no resta nada, y perder un día baja un escalón, no toda la racha.' }
		],
		care: 'Cuidado',
		say: [
			'Piensa primero en los dos drivers principales de tu curso.',
			'Con una basta para empezar, si complementa los dos drivers principales de tu curso.',
			'Agregar otra tiene sentido si el grupo mostró un perfil que quedó por fuera.',
			'Son muchas. Quien quiere cumplir con todo se satura, y lo opcional empieza a pesar como una tarea. Deja la que mejor complemente los drivers del curso.'
		],
		rules: [
			{ name: 'Declara el piso y el techo', text: 'Un curso puede ofrecer 17 niveles de profundización y pedir sólo 5 para cumplir el objetivo mínimo.' },
			{ name: 'Haz la prueba del opcional', text: '¿Puede sacar la nota más alta alguien que ignoró todas las misiones? Si no puede, hay una meta principal disfrazada.' }
		]
	},
	test: {
		title: '¿Cómo se prueba antes de abrirlo?',
		intro: 'Con pocas personas, media hora y la disciplina de no explicar nada.',
		stages: [
			{ name: 'Antes', items: ['Escribe los criterios de éxito antes de ver los datos.', 'Busca entre 3 y 5 participantes. Incluye a alguien que suela tener dificultades o participar poco.', 'Calcula entre 20 y 40 minutos, con entrevista incluida.', 'La participación es voluntaria y se usan códigos en vez de nombres. Con menores de edad hacen falta las autorizaciones.'] },
			{ name: 'Durante', items: ['No expliques cómo funciona: si te preguntan, ya tienes un hallazgo.', 'Ayuda sólo si alguien lleva más de dos minutos bloqueado, y anótalo.', 'Registra lo que hace, separado de lo que tú interpretas.', 'Pregunta al final: «¿La volverías a hacer si no fuera obligatoria? ¿Por qué?».'] },
			{ name: 'Después', items: ['Lo que les pasó a dos o más personas pesa más que lo que le pasó a una.', 'Cambia una cosa, mira qué pasa y vuelve a probar.', 'Prioriza por impacto, esfuerzo y solidez de la evidencia.'] }
		],
		limit: 'Con 3 a 5 personas se encuentran problemas del diseño. Demostrar que el curso funciona exige más.',
		runningTitle: 'Cuando el curso ya está en marcha',
		running: [
			{ name: 'Avisa los cambios de reglas', text: 'Sin penalizar hacia atrás ni quitar lo que alguien ya ganó.' },
			{ name: 'Pide que evalúen el sistema', text: 'Al menos una vez por unidad, lo evalúan los estudiantes.' },
			{ name: 'Renueva los desafíos', text: 'Lo novedoso deja de sorprender. El propósito se mantiene y los retos cambian por temporadas.' },
			{ name: 'Documenta cómo funciona', text: 'Otra persona debería poder mantenerlo.' }
		]
	}
};

const en: CourseMethod = {
	grade: {
		title: 'What can the game do to the grade?',
		rule: 'The game never gives or takes away marks. What it can do is open another attempt, assessed with the same rubric.',
		ruleBy: 'BEM rule for courses',
		lab: {
			title: 'Two students got a 3.7',
			ask: 'You have an hour to help each of them. What would you practise?',
			who: ['Vera', 'Iván'],
			outOf: 'out of 5.0',
			practise: 'Practise',
			reveal: 'See the profile by criterion',
			wait: 'Pick something for each of them',
			result: ['You got neither right. The grade had no way of telling you.', 'You got one out of two. With the grade alone, that is what chance gives you.', 'You got both right, but the grade didn’t tell you: it was luck.'],
			end: 'The rubric, the weights and the 3.7 stay the same. The profile adds what was missing in order to help: what to practise with each person.',
			again: 'Start again',
			note: 'Students and rubric invented for this example.',
			weak: 'to practise'
		},
		criteria: [
			{ name: 'Argument', weight: 30, scores: [5, 2] },
			{ name: 'Evidence', weight: 30, scores: [2, 5] },
			{ name: 'Clarity', weight: 20, scores: [4, 4] },
			{ name: 'Format', weight: 20, scores: [4, 4] }
		],
		fitsTitle: 'Fits the rule',
		fits: ['A second attempt at the same assignment', 'Correcting a piece of work so that it is graded again'],
		notTitle: 'Doesn’t fit',
		not: ['Extra marks for taking part', 'Badges that raise the grade', 'Deductions for not playing', 'A “life” that wipes out the worst grade'],
		checkTitle: 'The switch-off test',
		check: 'Switch off the markers, the badges and the characters. If anyone’s grade changes, there is something to fix before you publish the course.'
	},
	fail: {
		title: 'How much should people be expected to fail?',
		intro: 'It depends on what they are learning. Pick the type of competence closest to the one in your course.',
		types: [
			{
				name: 'Critical procedure',
				what: 'A mistake causes real harm.',
				example: 'Working out the dose of a drug',
				start: 'Fails a lot, always in simulation.',
				end: 'Hardly ever fails, and only then moves on to a real case.',
				measure: 'Consecutive successes over several attempts',
				attempts: ['xxoxxxoxxx', 'xooooooooo']
			},
			{
				name: 'Fluency',
				what: 'There is one right answer and it helps if it comes quickly.',
				example: 'Converting units',
				start: 'Fails often and tries again straight away.',
				end: 'Almost always gets it right, without help.',
				measure: 'Success rate per week, not accumulated',
				attempts: ['xoxxoxoxxo', 'ooooxooooo']
			},
			{
				name: 'Judgement',
				what: 'People decide with incomplete information.',
				example: 'Diagnosing a case',
				start: 'Fails and explains why they chose that.',
				end: 'Still fails sometimes, like any expert, but knows when they are in doubt.',
				measure: 'How declared confidence relates to success',
				attempts: ['xoxoxxoxox', 'ooodooodoo']
			},
			{
				name: 'Creation',
				what: 'There is no single answer.',
				example: 'A project, an essay, a prototype',
				start: 'The first version almost always fails.',
				end: 'The final version responds to what the test showed.',
				measure: 'Quality of the adjustment from one version to the next'
			}
		],
		labels: {
			start: 'At the start',
			end: 'By the end',
			measure: 'How to measure it',
			ok: 'Got it right',
			no: 'Failed',
			doubt: 'Failed, and had already said they were in doubt',
			note: 'Ten sample attempts. The figures for your course come from a diagnostic.',
			noteCreation: 'There are no right answers to count here. You check whether each problem in the first version was answered in the last.'
		},
		rateTitle: 'How to set the rate for your course',
		rate: [
			{ name: 'Run an ungraded diagnostic', text: 'No percentage works for every course. Start from how much your group gets right.' },
			{ name: 'Declare what you expect at each stage', text: 'Measure it over several attempts: a single one doesn’t describe a skill.' },
			{ name: 'Tell the students', text: '“Over these two weeks we expect you to fail 6 out of 10 exercises. You can repeat them at no cost.” The 6 is an example.' },
			{ name: 'Give the mistakes back to the group', text: 'The week’s most repeated mistakes open the next session. That way nobody fails alone.' }
		],
		lossTitle: 'The harder the challenge, the lower the penalty',
		loss: [
			{ name: 'Soft loss', text: 'It takes no marks away, gives a hint and allows another try at once. It suits exercises.' },
			{ name: 'Calibrated loss', text: 'Only the failed phase is repeated, and what was passed stays protected. It suits projects.' },
			{ name: 'Hard loss', text: 'One failure wipes out everything. It isn’t used in challenges meant for learning.' }
		]
	},
	missions: {
		title: 'Which voluntary missions fit in a course?',
		intro: 'All of them are optional: if one is needed to pass, it is a main goal. Pick the one that would help your group.',
		list: [
			{ driver: 'mastery', name: 'Advanced tool', text: 'A reading with a more demanding tool to use in the main challenge.', care: 'If the challenge can’t be solved without it, it is no longer optional.' },
			{ driver: 'mastery', name: 'Expert case', text: 'Solving a hard case opens the bank of expert cases.', care: 'The bank has to exist and be worth opening.' },
			{ driver: 'empowerment', name: 'Neighbouring field', text: 'Research a field of your own interest that enriches the project.', care: 'The student chooses the field, not a closed list.' },
			{ driver: 'relatedness', name: 'Secret goals', text: 'A mini challenge in a random team, where each person gets a goal the others don’t know.', care: 'The secret goal can’t be to sabotage the team.' },
			{ driver: 'identity', name: 'Transcendent mission', text: 'Connect the project with a story bigger than the course.', care: 'The cause people choose isn’t graded.' },
			{ driver: 'hedonism', name: 'Interface sketch', text: 'Design the visual or sound piece of the project.', care: 'What counts is the intention, not a talent for drawing.' },
			{ driver: 'discovery', name: 'Map with fog', text: 'Explore, as a group, a concept map that is revealed as you advance.', care: 'People can tell something is hidden, so that they get curious.' },
			{ driver: 'efficiency', name: 'No-hints streak', text: 'A counter of exercises solved without help, which doesn’t add to the grade.', care: 'Asking for a hint costs nothing, and missing a day drops one step, not the whole streak.' }
		],
		care: 'Take care',
		say: [
			'Think first about the two main drivers of your course.',
			'One is enough to start with, if it complements the two main drivers of your course.',
			'Adding another makes sense if the group has shown a profile that was left out.',
			'That is a lot. People who want to complete everything get overloaded, and what was optional starts to weigh like homework. Keep the one that best complements the drivers of the course.'
		],
		rules: [
			{ name: 'Declare the floor and the ceiling', text: 'A course can offer 17 levels of depth and ask for only 5 to meet the minimum goal.' },
			{ name: 'Run the optional test', text: 'Can someone who ignored every mission get the highest grade? If they can’t, there is a main goal in disguise.' }
		]
	},
	test: {
		title: 'How do you test it before opening it?',
		intro: 'With a few people, half an hour and the discipline of explaining nothing.',
		stages: [
			{ name: 'Before', items: ['Write the success criteria before you see the data.', 'Find 3 to 5 participants. Include someone who tends to struggle or take part very little.', 'Allow 20 to 40 minutes, interview included.', 'Taking part is voluntary, and you use codes instead of names. With minors, you need the authorisations.'] },
			{ name: 'During', items: ['Don’t explain how it works: if they ask, you already have a finding.', 'Help only if someone has been stuck for more than two minutes, and write it down.', 'Record what people do, apart from what you interpret.', 'Ask at the end: “Would you do it again if it weren’t compulsory? Why?”'] },
			{ name: 'After', items: ['What happened to two or more people weighs more than what happened to one.', 'Change one thing, see what happens and test again.', 'Prioritise by impact, effort and strength of the evidence.'] }
		],
		limit: 'With 3 to 5 people you find problems in the design. Showing that the course works takes more.',
		runningTitle: 'Once the course is running',
		running: [
			{ name: 'Announce rule changes', text: 'No backdated penalties, and nobody loses what they have already earned.' },
			{ name: 'Ask people to assess the system', text: 'Students assess it at least once per unit.' },
			{ name: 'Renew the challenges', text: 'Novelty wears off. The purpose stays and the challenges change by season.' },
			{ name: 'Document how it works', text: 'Someone else should be able to keep it going.' }
		]
	}
};

export const courseMethod: Record<'es' | 'en', CourseMethod> = { es, en };
