/* =========================================================================
   Contenido de las piezas interactivas (src/lib/components/experience/*)
   =========================================================================
   Fuente: BEM Brain
     · 15_antipatrones/*                          (expedientes)
     · 02_drivers/*                               (mecánicas y fricciones)
     · 01_conceptos_core/mapeo_producto_drivers.md (el caso del libro)

   Reglas:
   · Los expedientes nombran empresas: cada hecho lleva fuente pública y se
     separa lo reportado (`happened`) de la lectura BEM (`lens`).
   · Los ejemplos de `contrasts` y `spectrum` son ilustrativos y la interfaz
     lo dice. No son clientes ni resultados medidos.
   · «Recompensa» sólo en sentido neurológico.
   ========================================================================= */

import type { DriverSlug } from './drivers';

type T = { es: string; en: string };

/* ── Expedientes jugables ─────────────────────────────────────────────── */

export interface CaseOption {
	label: T;
	/** Qué suele provocar ese camino, en términos BEM. */
	effect: T;
}

export interface CaseFile {
	id: string;
	name: string;
	place: T;
	situation: T;
	question: T;
	options: CaseOption[];
	happened: T;
	lens: T;
	alternative: T;
	principle: T;
	sources: { label: string; url: string }[];
}

export const caseFiles: CaseFile[] = [
	{
		id: 'uber',
		name: 'Uber',
		place: { es: 'Equipos de ingeniería · 2026', en: 'Engineering teams · 2026' },
		situation: {
			es: 'Uber quiere que sus ingenieros empiecen a programar con IA. La dirección cree que mientras más la usen, más productivos van a ser, y suena razonable. Falta decidir cómo animar a la gente.',
			en: 'Uber wants its engineers to start coding with AI. Leadership believes that the more they use it, the more productive they will be, and that sounds reasonable. What is left is deciding how to get people going.'
		},
		question: { es: '¿Qué pondrías en marcha?', en: 'What would you launch?' },
		options: [
			{
				label: { es: 'Una tabla de posiciones por uso de IA', en: 'A leaderboard of AI usage' },
				effect: {
					es: 'El uso sube rápido y es facilísimo de medir. El problema es que la tabla premia el gasto, así que para subir basta con gastar más, hayas producido algo útil o no.',
					en: 'Usage climbs fast and is very easy to measure. The problem is that the board prizes spending, so all you need to climb is to spend more, whether or not you produced anything useful.'
				}
			},
			{
				label: { es: 'Una meta corta: usarla en tres tareas esta semana', en: 'A short goal: use it on three tasks this week' },
				effect: {
					es: 'Como tiene un límite, la gente la prueba, descubre dónde le sirve y no gana nada por usarla de más. Después va a hacer falta otra señal, que ya hable de resultados.',
					en: 'Since it has a limit, people try it, find out where it helps and gain nothing from overusing it. Later on you will need another signal, one that talks about results.'
				}
			},
			{
				label: { es: 'Mostrar a cada equipo qué cambió en su trabajo', en: 'Show each team what changed in its work' },
				effect: {
					es: 'El feedback habla de lo que le importa al equipo: errores resueltos, tiempo de ciclo. Es más lento de construir, y antes hay que ponerse de acuerdo en qué significa «productivo».',
					en: 'The feedback talks about what the team cares about: bugs solved, cycle time. It takes longer to build, and first you all have to agree on what “productive” means.'
				}
			}
		],
		happened: {
			es: 'Uber usó una tabla interna que ordenaba a los equipos por su uso total de IA. Según contó su director de tecnología, el presupuesto de 2026 para dos de esas herramientas se agotó en cuatro meses. En mayo, el director de operaciones cuestionó en público si el gasto se notaba en el producto. En agosto, la empresa dio por terminada esa etapa.',
			en: 'Uber ran an internal leaderboard ranking teams by total AI usage. According to its CTO, the 2026 budget for two of those tools ran out in four months. In May the COO publicly questioned whether the spending showed in the product. In August the company called that phase over.'
		},
		lens: {
			es: 'Aquí nadie hizo trampa, la gente jugó el juego que le pusieron. La tabla contaba consumo y la empresa quería producir mejor. En cuanto una medida se convierte en la meta, deja de servir para medir.',
			en: 'Nobody cheated here, people played the game they were given. The board counted consumption and the company wanted better work. As soon as a measure becomes the goal, it is no longer any good for measuring.'
		},
		alternative: {
			es: 'Pondríamos una meta de arranque con límite y después señales atadas a resultados que se puedan verificar. También haríamos que quien diseña el incentivo vea lo que está costando.',
			en: 'We would set a starter goal with a limit and, after that, signals tied to results that can be verified. We would also make sure that whoever designs the incentive sees what it is costing.'
		},
		principle: { es: 'Ley de Goodhart', en: 'Goodhart’s law' },
		sources: [
			{ label: 'Fortune, mayo 2026', url: 'https://fortune.com/2026/05/26/uber-coo-ai-spending-tokens-claude-code/' },
			{ label: 'Fortune, agosto 2026', url: 'https://fortune.com/2026/08/07/uber-ai-spending-tokenmaxxing-is-over-cto' }
		]
	},
	{
		id: 'waze',
		name: 'Waze',
		place: { es: 'App de navegación', en: 'Navigation app' },
		situation: {
			es: 'Waze funciona porque los conductores avisan de choques, huecos y retenes. Avisar ayuda a los demás, aunque le pide algo de atención a quien conduce. Necesitas que lo sigan haciendo.',
			en: 'Waze works because drivers report crashes, potholes and checkpoints. Reporting helps everyone else, although it asks the driver for some attention. You need them to keep doing it.'
		},
		question: { es: '¿Cómo haces para que sigan avisando?', en: 'How do you keep them reporting?' },
		options: [
			{
				label: { es: 'Puntos, niveles y una tabla por reportar', en: 'Points, levels and a leaderboard for reporting' },
				effect: {
					es: 'Al principio todo el mundo reporta más. Con el tiempo, avisar se va pareciendo menos a ayudar y más a sumar puntos, y el día en que los puntos aburren ya no queda otra razón para hacerlo.',
					en: 'At first everyone reports more. Over time, reporting feels less like helping and more like scoring, and the day the points get boring there is no other reason left to do it.'
				}
			},
			{
				label: { es: 'Decirle a cada quien a cuántos ayudó', en: 'Tell each person how many they helped' },
				effect: {
					es: 'Ves que tu aviso le cambió la ruta a alguien, y eso le habla al vínculo, que era la razón por la que avisabas.',
					en: 'You see that your report changed someone’s route, and that speaks to relatedness, which was the reason you were reporting.'
				}
			},
			{
				label: { es: 'Pedir el reporte de forma obligatoria', en: 'Make reporting mandatory' },
				effect: {
					es: 'Lo que hacías por amabilidad se vuelve una tarea más. La gente cumple con lo mínimo, o reporta cualquier cosa para que la dejen seguir.',
					en: 'What you did out of kindness becomes one more chore. People do the minimum, or report anything at all just to be allowed to move on.'
				}
			}
		],
		happened: {
			es: 'Waze usó puntos, niveles y tabla de posiciones durante años. Después sacó la tabla de la app y la dejó en una página web aparte. La empresa lo explicó como un paso hacia un sistema nuevo, así que no hay que leerlo como un fracaso.',
			en: 'Waze used points, levels and a leaderboard for years. It later took the board out of the app and left it on a separate web page. The company described this as a step towards a new system, so it shouldn’t be read as a failure.'
		},
		lens: {
			es: 'Nuestra lectura es que a algo que la gente hacía por los demás le pusieron encima el molde de un videojuego. En un sistema colaborativo el valor está en aportar, y acumular puntos lo va desgastando.',
			en: 'Our reading is that something people did for others had a video game template put on top of it. In a collaborative system the value is in contributing, and piling up points wears it down.'
		},
		alternative: {
			es: 'Daríamos el feedback dentro del mismo viaje: cuánto tiempo ahorraste, a quién le sirvió tu aviso y qué avisos de otros te sirvieron a ti.',
			en: 'We would give the feedback within the same trip: how much time you saved, who your report helped and which reports from others helped you.'
		},
		principle: { es: 'Sobrejustificación', en: 'Overjustification' },
		sources: [
			{ label: 'Waze: retiro de la tabla', url: 'https://www.waze.com/discuss/t/we-plan-to-remove-the-scoreboard-page/350893' },
			{ label: 'Waze: la nueva tabla web', url: 'https://www.waze.com/discuss/t/new-leaderboard-now-live/329759' }
		]
	},
	{
		id: 'disney',
		name: 'Disneyland',
		place: { es: 'Lavandería de los hoteles · reportado en 2011', en: 'Hotel laundry · reported in 2011' },
		situation: {
			es: 'Los hoteles quieren mejorar el ritmo de su lavandería. Hasta ahora la productividad se anotaba en papel. Te piden instalar unas pantallas y tienes que decidir qué va a salir en ellas.',
			en: 'The hotels want to improve the pace of their laundry. Until now, productivity was tracked on paper. You are asked to install some screens and have to decide what goes on them.'
		},
		question: { es: '¿Qué pones en la pantalla?', en: 'What goes on the screen?' },
		options: [
			{
				label: { es: 'El ritmo de cada persona, con nombre y color', en: 'Each person’s pace, with name and colour' },
				effect: {
					es: 'Todos ven quién va en rojo, todo el día. Quien no alcanza al más rápido aprende que esforzarse no cambia nada, y empieza a recortar por donde no debería.',
					en: 'Everyone sees who is in red, all day long. People who can’t catch up with the fastest learn that trying harder changes nothing, and start cutting corners where they shouldn’t.'
				}
			},
			{
				label: { es: 'El avance del turno completo', en: 'The progress of the whole shift' },
				effect: {
					es: 'La meta es de todos y nadie queda expuesto. Eso sí, falta algo que le diga a cada quien cómo va.',
					en: 'The goal belongs to everyone and nobody is exposed. That said, something is missing to tell each person how they are doing.'
				}
			},
			{
				label: { es: 'Nada público: cada quien ve su propia mejora', en: 'Nothing public: each person sees their own progress' },
				effect: {
					es: 'Te comparas contigo. Sabes cómo vas sin que nadie te castigue, y si tuviste un mal día lo puedes recuperar.',
					en: 'You compare yourself with yourself. You know how you are doing without being punished for it, and you can make up for a bad day.'
				}
			}
		],
		happened: {
			es: 'Las pantallas mostraban a cada trabajador frente a sus compañeros: verde si cumplía el ritmo, amarillo si bajaba, rojo si iba atrás. Los empleados lo llamaron «el látigo electrónico». Representantes sindicales contaron que había gente que se saltaba las pausas para ir al baño y que aumentaron las lesiones.',
			en: 'The screens compared each worker with their colleagues: green for keeping pace, yellow for slowing down, red for falling behind. Employees called it “the electronic whip”. Union organisers said people were skipping bathroom breaks and that injuries went up.'
		},
		lens: {
			es: 'Una tabla pública que nunca se apaga termina midiendo quién va de último, y castigándolo. Si fuera un juego, esa persona se iría. Como es su trabajo, se queda y busca atajos peligrosos.',
			en: 'A public board that is never switched off ends up measuring who comes last, and punishing them. If it were a game, that person would leave. Since it is their job, they stay and look for dangerous shortcuts.'
		},
		alternative: {
			es: 'Compararíamos a cada persona con su propio historial, en privado, entre grupos con condiciones parecidas y siempre con una forma de recuperarse.',
			en: 'We would compare each person with their own history, in private, among groups with similar conditions and always with a way to recover.'
		},
		principle: { es: 'Indefensión aprendida', en: 'Learned helplessness' },
		sources: [
			{ label: 'Fast Company', url: 'https://www.fastcompany.com/90260703/the-dark-side-of-gamifying-work' },
			{ label: 'Consumerist, 2011', url: 'https://consumerist.com/2011/10/21/disneyland-hotel-workers-face-electronic-whip/' }
		]
	}
];

/* ── Rueda de drivers ─────────────────────────────────────────────────── */

export interface DriverDetail {
	short: T;
	/** Pregunta con la que alguien se reconoce en el driver. */
	voice: T;
	/** El caso canónico del libro: la misma categoría recorre los siete. */
	book: T;
	design: T;
	breaks: T;
}

export const driverDetails: Record<DriverSlug, DriverDetail> = {
	identity: {
		short: { es: 'Propósito', en: 'Purpose' },
		voice: { es: '«Esto es más grande que yo.»', en: '“This is bigger than me.”' },
		book: { es: 'Un ensayo político, religioso o cultural.', en: 'A political, religious or cultural essay.' },
		design: {
			es: 'Prueba con misiones comunes, en las que el esfuerzo de todos desbloquea algo, y con roles que signifiquen algo dentro de la historia.',
			en: 'Try shared missions, where everyone’s effort unlocks something, and roles that mean something within the story.'
		},
		breaks: {
			es: 'Se daña cuando el sistema te pide actuar en contra de lo que crees.',
			en: 'It is spoiled when the system asks you to act against what you believe.'
		}
	},
	discovery: {
		short: { es: 'Descubrir', en: 'Discovery' },
		voice: { es: '«¿Qué habrá detrás de esto?»', en: '“I wonder what is behind this.”' },
		book: { es: 'Una crónica o un libro de datos curiosos.', en: 'A travel chronicle or a book of curious facts.' },
		design: {
			es: 'Prueba con mapas que se van revelando, acertijos en los que haya que deducir y herramientas para crear.',
			en: 'Try maps that reveal themselves bit by bit, puzzles that call for deduction and tools to create with.'
		},
		breaks: {
			es: 'Se daña cuando todo es predecible, y también cuando hay tantas opciones que nadie sabe por dónde empezar.',
			en: 'It is spoiled when everything is predictable, and also when there are so many options that nobody knows where to start.'
		}
	},
	empowerment: {
		short: { es: 'Control', en: 'Control' },
		voice: { es: '«Aquí decido yo.»', en: '“This is my call.”' },
		book: { es: 'Un manual de «cómo hacerlo tú mismo».', en: 'A do-it-yourself manual.' },
		design: {
			es: 'Prueba con decisiones que tengan consecuencias a la vista, votaciones que cambien el entorno y herramientas por desbloquear.',
			en: 'Try decisions with consequences people can see, votes that change the environment and tools to unlock.'
		},
		breaks: {
			es: 'Se daña cuando la competencia es injusta o cuando da lo mismo qué escojas.',
			en: 'It is spoiled when the competition is unfair or when it makes no difference what you choose.'
		}
	},
	mastery: {
		short: { es: 'Maestría', en: 'Mastery' },
		voice: { es: '«Ayer no me salía. Hoy sí.»', en: '“Yesterday I couldn’t. Today I can.”' },
		book: { es: 'Un tratado para dominar un tema a fondo.', en: 'A treatise for mastering a subject in depth.' },
		design: {
			es: 'Prueba con retos que crezcan con la persona, feedback que le diga qué ajustar y capacidades nuevas que se ganen practicando.',
			en: 'Try challenges that grow with people, feedback that tells them what to adjust and new abilities they earn by practising.'
		},
		breaks: {
			es: 'Se daña cuando ya no ves tu progreso, o cuando te tratan como novato y llevas años en esto.',
			en: 'It is spoiled when you can no longer see your progress, or when they treat you like a beginner and you have been at it for years.'
		}
	},
	relatedness: {
		short: { es: 'Vínculo', en: 'Bonds' },
		voice: { es: '«No quiero fallarles.»', en: '“I don’t want to let them down.”' },
		book: { es: 'Una guía para entenderse mejor con otros.', en: 'A guide to getting along better with others.' },
		design: {
			es: 'Prueba con retos que necesiten roles distintos, regalos entre personas y metas de toda la comunidad.',
			en: 'Try challenges that need different roles, gifts between people and goals for the whole community.'
		},
		breaks: {
			es: 'Se daña cuando el sistema pone a pelear a quienes deberían ayudarse, o cuando deja a la gente sola.',
			en: 'It is spoiled when the system sets people who should be helping each other against one another, or leaves them on their own.'
		}
	},
	efficiency: {
		short: { es: 'Eficiencia', en: 'Efficiency' },
		voice: { es: '«Lo mismo, en la mitad del tiempo.»', en: '“Same result, half the time.”' },
		book: { es: '«Cómo hacerse millonario en poco tiempo».', en: '“How to get rich fast.”' },
		design: {
			es: 'Prueba con recursos limitados que haya que administrar, automatizaciones que se ganen y caminos cortos.',
			en: 'Try limited resources to manage, automations to earn and short paths.'
		},
		breaks: {
			es: 'Se daña cuando lo que acumulaste pierde valor, o cuando la métrica se vuelve la meta.',
			en: 'It is spoiled when what you built up loses its value, or when the metric becomes the goal.'
		}
	},
	hedonism: {
		short: { es: 'Placer', en: 'Pleasure' },
		voice: { es: '«Qué gusto da usar esto.»', en: '“This just feels good to use.”' },
		book: { es: 'Un libro de arte o para colorear.', en: 'An art book or a colouring book.' },
		design: {
			es: 'Prueba cuidando el movimiento, el sonido y el tacto, y con espacios que la gente pueda decorar u ordenar porque sí.',
			en: 'Try taking care of motion, sound and touch, and offer spaces people can decorate or tidy just because.'
		},
		breaks: {
			es: 'Se daña con el ruido y la saturación. Además el placer se gasta, así que hay que renovarlo.',
			en: 'It is spoiled by noise and clutter. Pleasure also wears off, so you have to renew it.'
		}
	}
};

/* ── Espectro MCPFT: la misma actividad, cinco sentidos ───────────────── */

export const spectrum: {
	stages: { key: string; name: T; note: T }[];
	activities: { id: string; name: T; scenes: T[] }[];
} = {
	stages: [
		{ key: 'M', name: { es: 'Misión', en: 'Mission' }, note: { es: 'Lo haces porque te importa.', en: 'You do it because you care.' } },
		{ key: 'C', name: { es: 'Reto', en: 'Challenge' }, note: { es: 'Es difícil, pero crees que puedes.', en: 'It is hard, but you think you can.' } },
		{ key: 'P', name: { es: 'Placer', en: 'Pleasure' }, note: { es: 'Lo haces porque te gusta.', en: 'You do it because you like it.' } },
		{ key: 'F', name: { es: 'Farming', en: 'Farming' }, note: { es: 'Lo haces por lo que te deja.', en: 'You do it for what it gets you.' } },
		{ key: 'T', name: { es: 'Tarea', en: 'Task' }, note: { es: 'Lo haces para evitarte un problema.', en: 'You do it to stay out of trouble.' } }
	],
	activities: [
		{
			id: 'cocinar',
			name: { es: 'Cocinar', en: 'Cooking' },
			scenes: [
				{ es: 'Preparas la olla comunitaria del barrio. Nadie te lo pidió.', en: 'You make the neighbourhood community meal. Nobody asked you to.' },
				{ es: 'Es tu cuarto intento de croissant. El hojaldre por fin está subiendo.', en: 'It is your fourth try at croissants. The pastry is finally rising.' },
				{ es: 'Domingo, música y una pasta sin receta.', en: 'Sunday, music on and pasta without a recipe.' },
				{ es: 'Haces sesenta porciones iguales para venderlas mañana.', en: 'You make sixty identical portions to sell tomorrow.' },
				{ es: 'Son las nueve, estás agotado y alguien tiene que hacer la cena.', en: 'It is nine o’clock, you are exhausted and someone has to make dinner.' }
			]
		},
		{
			id: 'curso',
			name: { es: 'Tomar un curso', en: 'Taking a course' },
			scenes: [
				{ es: 'Aprendes lengua de señas para poder hablar con tu sobrina.', en: 'You learn sign language so you can talk with your niece.' },
				{ es: 'Tienes tres intentos para resolver el caso final, y te falta poco.', en: 'You have three tries at the final case, and you are nearly there.' },
				{ es: 'Ves una clase de astronomía porque te encanta.', en: 'You watch an astronomy class because you love it.' },
				{ es: 'Acumulas certificados para subir de escalafón.', en: 'You collect certificates to move up a pay grade.' },
				{ es: 'Es el curso anual obligatorio. Dejas el video corriendo en otra pestaña.', en: 'It is the mandatory yearly course. You leave the video running in another tab.' }
			]
		}
	]
};

/* ── Con puntos / con BEM ─────────────────────────────────────────────── */

export interface Contrast {
	id: string;
	name: T;
	points: { goal: T; feedback: T; feels: T };
	bem: { goal: T; feedback: T; feels: T };
}

export const contrasts: Contrast[] = [
	{
		id: 'curso',
		name: { es: 'Curso de seguridad', en: 'Safety training' },
		points: {
			goal: { es: 'Termina los 12 módulos y gana 500 puntos.', en: 'Finish all 12 modules and earn 500 points.' },
			feedback: { es: '«¡Muy bien! +40». Igual si entendiste o si adivinaste.', en: '“Well done! +40.” The same whether you understood or guessed.' },
			feels: { es: '¿Cuánto falta para terminar?', en: 'How much longer is this?' }
		},
		bem: {
			goal: { es: 'Hay un accidente por ocurrir en esta planta. Encuéntralo antes de que pase.', en: 'An accident is about to happen in this plant. Find it before it does.' },
			feedback: { es: 'Eliges y ves la consecuencia: qué detalle viste a tiempo y cuál se te escapó.', en: 'You choose and see the consequence: which detail you caught in time and which one you missed.' },
			feels: { es: 'Se me pasó la válvula. Quiero intentarlo otra vez.', en: 'I missed the valve. I want another go.' }
		}
	},
	{
		id: 'app',
		name: { es: 'App para aprender', en: 'Learning app' },
		points: {
			goal: { es: 'No pierdas tu racha de 47 días.', en: 'Don’t lose your 47-day streak.' },
			feedback: { es: 'Una llama encendida. Si fallas un día, se apaga.', en: 'A burning flame. Miss a day and it goes out.' },
			feels: { es: 'Hago la lección más corta para que no se apague.', en: 'I do the shortest lesson so it stays lit.' }
		},
		bem: {
			goal: { es: 'El viernes vas a pedir la comida en portugués.', en: 'On Friday you will order your meal in Portuguese.' },
			feedback: { es: '«Ya te entienden en el mercado. Te cuesta el pasado: practiquémoslo contando tu fin de semana.»', en: '“You can get by at the market. The past tense is hard for you: let’s practise by telling me about your weekend.”' },
			feels: { es: 'Pedí yo. Me entendieron.', en: 'I ordered. They understood me.' }
		}
	},
	{
		id: 'lealtad',
		name: { es: 'Programa de lealtad', en: 'Loyalty programme' },
		points: {
			goal: { es: 'Junta 10 sellos y el siguiente café es gratis.', en: 'Collect 10 stamps and the next coffee is free.' },
			feedback: { es: 'Llevas 7 de 10.', en: 'You have 7 out of 10.' },
			feels: { es: 'Si el de al lado da el café con 8 sellos, me voy allá.', en: 'If the place next door gives a coffee for 8 stamps, I’m going there.' }
		},
		bem: {
			goal: { es: 'Encuentra tu café: cuatro orígenes, cuatro perfiles.', en: 'Find your coffee: four origins, four profiles.' },
			feedback: { es: '«Te gustan los ácidos y frutales. Este mes llegó uno que se parece al de Nariño que elegiste.»', en: '“You like them bright and fruity. This month we got one similar to the Nariño you picked.”' },
			feels: { es: 'Aquí saben lo que me gusta. Y yo también lo sé ahora.', en: 'They know what I like here. And now so do I.' }
		}
	}
];
