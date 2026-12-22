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
			es: 'Uber quiere que sus ingenieros adopten herramientas de programación con IA. La dirección parte de una idea razonable: si la gente las usa más, será más productiva. Falta decidir cómo impulsar el cambio.',
			en: 'Uber wants its engineers to adopt AI coding tools. Leadership starts from a reasonable idea: the more people use them, the more productive they will be. What is left is deciding how to drive the change.'
		},
		question: { es: '¿Qué pondrías en marcha?', en: 'What would you launch?' },
		options: [
			{
				label: { es: 'Una tabla de posiciones por uso de IA', en: 'A leaderboard of AI usage' },
				effect: {
					es: 'La adopción sube rápido y es fácil de medir. Pero la tabla premia el consumo: quien quiera subir sólo tiene que gastar más, produzca algo útil o no.',
					en: 'Adoption climbs fast and is easy to measure. But the board prizes consumption: to move up you only have to spend more, whether or not you produce anything useful.'
				}
			},
			{
				label: { es: 'Una meta corta: usarla en tres tareas esta semana', en: 'A short goal: use it on three tasks this week' },
				effect: {
					es: 'Tiene techo. La gente prueba, descubre dónde le sirve y no gana nada por usarla de más. Después hace falta otra señal que hable de resultados.',
					en: 'It has a ceiling. People try it, find out where it helps and gain nothing from overusing it. Afterwards you need another signal, one about results.'
				}
			},
			{
				label: { es: 'Mostrar a cada equipo qué cambió en su trabajo', en: 'Show each team what changed in its work' },
				effect: {
					es: 'El feedback habla de lo que importa: errores resueltos, tiempo de ciclo. Es más lento de construir, y obliga a definir antes qué significa «productivo».',
					en: 'Feedback speaks about what matters: bugs solved, cycle time. It is slower to build, and it forces you to define “productive” first.'
				}
			}
		],
		happened: {
			es: 'Uber usó una tabla interna que ordenaba a los equipos por su uso total de IA. Según contó su director de tecnología, el presupuesto de 2026 para dos de esas herramientas se agotó en cuatro meses. En mayo, el director de operaciones cuestionó en público si el gasto se notaba en el producto. En agosto, la empresa dio por terminada esa etapa.',
			en: 'Uber ran an internal leaderboard ranking teams by total AI usage. According to its CTO, the 2026 budget for two of those tools ran out in four months. In May the COO publicly questioned whether the spending showed in the product. In August the company called that phase over.'
		},
		lens: {
			es: 'Nadie hizo trampa: la gente jugó el juego que le pusieron. Cuando una medida se vuelve la meta, deja de medir. La tabla contaba consumo y el objetivo era producir mejor.',
			en: 'Nobody cheated: people played the game they were given. When a measure becomes the goal, it stops measuring. The board counted consumption, and the aim was to produce better work.'
		},
		alternative: {
			es: 'Una meta de arranque con techo y, después, señales atadas a resultados que se puedan verificar. Y que quien diseña el incentivo vea también lo que cuesta.',
			en: 'A starter goal with a ceiling and, after that, signals tied to results that can be verified. And whoever designs the incentive should also see what it costs.'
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
			es: 'Waze funciona porque los conductores avisan de choques, huecos y retenes. Avisar ayuda a otros y le cuesta atención a quien conduce. Necesitas que la gente lo siga haciendo.',
			en: 'Waze works because drivers report crashes, potholes and checkpoints. Reporting helps others and costs the driver some attention. You need people to keep doing it.'
		},
		question: { es: '¿Cómo sostienes los reportes?', en: 'How do you keep the reports coming?' },
		options: [
			{
				label: { es: 'Puntos, niveles y una tabla por reportar', en: 'Points, levels and a leaderboard for reporting' },
				effect: {
					es: 'Al principio todo el mundo reporta más. Con el tiempo, avisar deja de sentirse como ayudar y pasa a sentirse como puntuar. Si los puntos aburren, ya no queda otro motivo.',
					en: 'At first everyone reports more. Over time, reporting stops feeling like helping and starts feeling like scoring. If the points get boring, no other motive is left.'
				}
			},
			{
				label: { es: 'Decirle a cada quien a cuántos ayudó', en: 'Tell each person how many they helped' },
				effect: {
					es: 'El aviso conserva su sentido: ves que tu reporte cambió la ruta de alguien. Apoya el vínculo, que era el motivo original.',
					en: 'The report keeps its meaning: you see that yours changed someone’s route. It supports relatedness, which was the original motive.'
				}
			},
			{
				label: { es: 'Pedir el reporte de forma obligatoria', en: 'Make reporting mandatory' },
				effect: {
					es: 'Lo que era un gesto se vuelve una tarea. La gente cumple con lo mínimo o reporta cualquier cosa para poder seguir.',
					en: 'What was a gesture becomes a chore. People do the minimum, or report anything just to move on.'
				}
			}
		],
		happened: {
			es: 'Waze usó puntos, niveles y tabla de posiciones durante años. Después sacó la tabla de la app y la dejó en una página web aparte. La empresa lo explicó como un paso hacia un sistema nuevo, no como un fracaso.',
			en: 'Waze used points, levels and a leaderboard for years. It later took the board out of the app and left it on a separate web page. The company described this as a step towards a new system, not as a failure.'
		},
		lens: {
			es: 'Nuestra lectura: a una acción que se hacía por los demás se le puso encima el molde de un videojuego. En un sistema colaborativo el valor nace de aportar, y la lógica de acumular lo desgasta.',
			en: 'Our reading: an action people did for others had a video game template placed on top of it. In a collaborative system value comes from contributing, and the logic of accumulating wears it down.'
		},
		alternative: {
			es: 'Feedback dentro del mismo viaje: cuánto tiempo ahorraste, a quién le sirvió tu aviso y qué avisos de otros te sirvieron a ti.',
			en: 'Feedback within the same trip: how much time you saved, who your report helped and which reports from others helped you.'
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
			es: 'En la lavandería de los hoteles se quiere mejorar el ritmo de trabajo. Hasta ahora la productividad se anotaba en papel. Vas a instalar pantallas y debes decidir qué muestran.',
			en: 'The hotel laundry wants to improve its working pace. Until now, productivity was tracked on paper. You are about to install screens and must decide what they show.'
		},
		question: { es: '¿Qué pones en la pantalla?', en: 'What goes on the screen?' },
		options: [
			{
				label: { es: 'El ritmo de cada persona, con nombre y color', en: 'Each person’s pace, with name and colour' },
				effect: {
					es: 'Todos ven quién va en rojo, todo el día. Quien no alcanza el ritmo del más rápido aprende que esforzarse no cambia nada, y recorta por donde no debe.',
					en: 'Everyone sees who is in red, all day long. Those who cannot match the fastest learn that effort changes nothing, and cut corners where they should not.'
				}
			},
			{
				label: { es: 'El avance del turno completo', en: 'The progress of the whole shift' },
				effect: {
					es: 'La meta es compartida y nadie queda expuesto. Falta una señal personal para que cada quien sepa cómo va.',
					en: 'The goal is shared and nobody is exposed. A personal signal is still missing, so each person knows how they are doing.'
				}
			},
			{
				label: { es: 'Nada público: cada quien ve su propia mejora', en: 'Nothing public: each person sees their own progress' },
				effect: {
					es: 'La comparación es contigo mismo. Informa sin castigar y deja una vía para recuperarse de un mal día.',
					en: 'You compare yourself with yourself. It informs without punishing and leaves a way to recover from a bad day.'
				}
			}
		],
		happened: {
			es: 'Las pantallas mostraban a cada trabajador frente a sus compañeros: verde si cumplía el ritmo, amarillo si bajaba, rojo si iba atrás. Los empleados lo llamaron «el látigo electrónico». Representantes sindicales contaron que había gente que se saltaba las pausas para ir al baño y que aumentaron las lesiones.',
			en: 'The screens compared each worker with their colleagues: green for keeping pace, yellow for slowing down, red for falling behind. Employees called it “the electronic whip”. Union organisers said people were skipping bathroom breaks and that injuries went up.'
		},
		lens: {
			es: 'Una tabla pública y permanente no mide productividad: mide y castiga la posición. En un juego la gente se va. En un trabajo no puede irse, así que compensa con atajos peligrosos.',
			en: 'A public, permanent board does not measure productivity: it measures and punishes position. In a game, people leave. At work they cannot, so they compensate with dangerous shortcuts.'
		},
		alternative: {
			es: 'Comparar a cada persona con su propio historial, en privado, entre grupos de condiciones parecidas y siempre con una forma de recuperarse.',
			en: 'Compare each person with their own history, in private, among groups with similar conditions and always with a way to recover.'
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
			es: 'Misiones comunes en las que el esfuerzo de todos desbloquea un hito, y roles con significado dentro de la historia.',
			en: 'Shared missions where everyone’s effort unlocks a milestone, and roles that mean something within the story.'
		},
		breaks: {
			es: 'Se rompe cuando el sistema pide actuar en contra de los propios valores.',
			en: 'It breaks when the system asks people to act against their own values.'
		}
	},
	discovery: {
		short: { es: 'Descubrir', en: 'Discovery' },
		voice: { es: '«¿Qué habrá detrás de esto?»', en: '“I wonder what is behind this.”' },
		book: { es: 'Una crónica o un libro de datos curiosos.', en: 'A travel chronicle or a book of curious facts.' },
		design: {
			es: 'Mapas que se revelan poco a poco, acertijos que piden deducir y herramientas para crear.',
			en: 'Maps revealed little by little, puzzles that call for deduction and tools to create with.'
		},
		breaks: {
			es: 'Se rompe cuando todo es predecible. También cuando hay tantas opciones que nadie sabe por dónde empezar.',
			en: 'It breaks when everything is predictable. Also when there are so many options that nobody knows where to start.'
		}
	},
	empowerment: {
		short: { es: 'Control', en: 'Control' },
		voice: { es: '«Aquí decido yo.»', en: '“This is my call.”' },
		book: { es: 'Un manual de «cómo hacerlo tú mismo».', en: 'A do-it-yourself manual.' },
		design: {
			es: 'Decisiones con consecuencias visibles, votaciones que cambian el entorno y herramientas que se desbloquean.',
			en: 'Choices with visible consequences, votes that change the environment and tools to unlock.'
		},
		breaks: {
			es: 'Se rompe cuando la competencia es injusta o cuando elegir no cambia nada.',
			en: 'It breaks when competition is unfair or when choosing changes nothing.'
		}
	},
	mastery: {
		short: { es: 'Maestría', en: 'Mastery' },
		voice: { es: '«Ayer no me salía. Hoy sí.»', en: '“Yesterday I couldn’t. Today I can.”' },
		book: { es: 'Un tratado para dominar un tema a fondo.', en: 'A treatise for mastering a subject in depth.' },
		design: {
			es: 'Retos que crecen contigo, feedback que dice qué ajustar y capacidades nuevas que se ganan con práctica.',
			en: 'Challenges that grow with you, feedback that says what to adjust and new abilities earned through practice.'
		},
		breaks: {
			es: 'Se rompe cuando se deja de ver el progreso, o cuando se trata a un experto como novato.',
			en: 'It breaks when progress can no longer be seen, or when an expert is treated like a novice.'
		}
	},
	relatedness: {
		short: { es: 'Vínculo', en: 'Bonds' },
		voice: { es: '«No quiero fallarles.»', en: '“I don’t want to let them down.”' },
		book: { es: 'Una guía para entenderse mejor con otros.', en: 'A guide to getting along better with others.' },
		design: {
			es: 'Retos que sólo salen con roles distintos, regalos entre personas y metas de comunidad.',
			en: 'Challenges that need different roles, gifts between people and community goals.'
		},
		breaks: {
			es: 'Se rompe cuando el sistema enfrenta a quienes debían ayudarse, o deja a la gente sola.',
			en: 'It breaks when the system pits people against those they should be helping, or leaves them alone.'
		}
	},
	efficiency: {
		short: { es: 'Eficiencia', en: 'Efficiency' },
		voice: { es: '«Lo mismo, en la mitad del tiempo.»', en: '“Same result, half the time.”' },
		book: { es: '«Cómo hacerse millonario en poco tiempo».', en: '“How to get rich fast.”' },
		design: {
			es: 'Recursos limitados que administrar, automatizaciones que se ganan y caminos cortos sin fricción.',
			en: 'Limited resources to manage, automations to earn and short paths without friction.'
		},
		breaks: {
			es: 'Se rompe cuando lo acumulado pierde valor o cuando la métrica se vuelve la meta.',
			en: 'It breaks when what was accumulated loses value, or when the metric becomes the goal.'
		}
	},
	hedonism: {
		short: { es: 'Placer', en: 'Pleasure' },
		voice: { es: '«Qué gusto da usar esto.»', en: '“This just feels good to use.”' },
		book: { es: 'Un libro de arte o para colorear.', en: 'An art book or a colouring book.' },
		design: {
			es: 'Movimiento, sonido y tacto cuidados; espacios que se decoran o se ordenan por el puro gusto.',
			en: 'Careful motion, sound and touch; spaces to decorate or tidy for the sheer pleasure of it.'
		},
		breaks: {
			es: 'Se rompe con ruido y saturación. Y el placer se gasta: hay que renovarlo.',
			en: 'It breaks with noise and clutter. And pleasure wears off: it has to be renewed.'
		}
	}
};

/* ── Espectro MCPFT: la misma actividad, cinco sentidos ───────────────── */

export const spectrum: {
	stages: { key: string; name: T; note: T }[];
	activities: { id: string; name: T; scenes: T[] }[];
} = {
	stages: [
		{ key: 'M', name: { es: 'Misión', en: 'Mission' }, note: { es: 'Voluntaria y con propósito.', en: 'Voluntary and purposeful.' } },
		{ key: 'C', name: { es: 'Reto', en: 'Challenge' }, note: { es: 'Difícil, pero al alcance.', en: 'Hard, but within reach.' } },
		{ key: 'P', name: { es: 'Placer', en: 'Pleasure' }, note: { es: 'Se hace por gusto.', en: 'Done for its own sake.' } },
		{ key: 'F', name: { es: 'Farming', en: 'Farming' }, note: { es: 'Se hace por lo que deja.', en: 'Done for what it yields.' } },
		{ key: 'T', name: { es: 'Tarea', en: 'Task' }, note: { es: 'Se hace para evitar un problema.', en: 'Done to avoid trouble.' } }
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
