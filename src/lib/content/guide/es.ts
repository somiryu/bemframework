/* Guía de diseño BEM en español. Las notas del cerebro de donde sale cada
   tema están en ./index.ts. Reglas de vocabulario: «recompensa» sólo para el
   efecto neurológico; lo que entrega el sistema son premios o feedback. Las
   mecánicas se presentan como hipótesis que se prueban. */
import type { GuideSlug, GuideText } from './types';

export const guideEs: Record<GuideSlug, GuideText> = {
	goals: {
		nav: 'Metas',
		title: '¿Cómo se diseña una meta que mueva a la gente?',
		desc: 'Las tres preguntas que una persona se hace antes de empezar, las siete palancas para responderlas y la diferencia entre pedir acciones y pedir resultados.',
		answer:
			'Una meta mueve cuando la persona responde que sí a tres preguntas: ¿puedo lograrlo?, ¿me importa?, ¿vale lo que me va a costar? Si una falla, las otras no la compensan. El diseño influye en esas respuestas con siete palancas: deseabilidad, progreso visible, dificultad, plazo, medición, agencia y esfuerzo.',
		lab: {
			title: 'Arregla esta meta',
			intro: 'Es una meta típica de oficina y nadie quiere empezarla. Activa las palancas una por una y mira cómo cambian las tres respuestas.'
		},
		sections: [
			{
				q: '¿Es mejor pedir una acción o un resultado?',
				body: 'Por defecto, un resultado. «Haz 50 llamadas» dice cómo trabajar y se puede cumplir marcando números al azar. «Consigue 10 citas con clientes nuevos» deja que cada quien decida el camino y es más difícil de falsear. BEM llama a lo primero meta de acción y a lo segundo meta de estado.',
				table: {
					head: ['', 'Meta de acción', 'Meta de estado'],
					rows: [
						['Ejemplo', 'Haz 50 llamadas', 'Consigue 10 citas con clientes nuevos'],
						['Quién decide el cómo', 'El sistema', 'La persona'],
						['Riesgo', 'Cumplir sin aportar', 'Dejar a alguien sin saber por dónde empezar'],
						['Cuándo usarla', 'Para instalar una rutina corta y limitada', 'Para casi todo lo demás']
					]
				}
			},
			{
				q: '¿Cuándo sí conviene una meta de acción?',
				body: 'Cuando se cumplen tres condiciones a la vez: la acción se repite sin exigir juicio y tiene un tope claro, sirve para instalar una rutina, y vale por sí misma. Una lección diaria de idiomas las cumple. Un protocolo de seguridad también: ahí el cómo es justamente lo importante.'
			},
			{
				q: '¿Qué mueve a la persona frente a la meta?',
				body: 'Depende de dos cosas: si quiere eso y si ya lo tiene. Al cruzarlas aparecen cuatro situaciones, cada una con su emoción. Las que juegan con la pérdida suelen activar a más gente en el corto plazo. Las de adquisición construyen una relación mejor con el sistema en el largo.',
				table: {
					head: ['Situación', 'Lo que busca', 'Emoción'],
					rows: [
						['Lo quiero y no lo tengo', 'Adquirirlo', 'Esperanza'],
						['Lo tengo y no lo quiero', 'Quitármelo de encima', 'Alivio'],
						['Lo tengo y lo quiero', 'Conservarlo', 'Miedo a perderlo'],
						['No lo tengo ni lo quiero', 'Evitar que llegue', 'Prudencia']
					]
				}
			},
			{
				q: '¿Sirve una fecha límite para motivar?',
				body: 'Produce cumplimiento, no participación. La actividad se queda quieta y se dispara el último día, con la calidad mínima para entregar. La fecha funciona bien como cierre de la historia: delimita, da sentido al final y vuelve creíble la escasez. No funciona como motor.',
				points: [
					{ term: 'Señal de alerta', text: 'El sistema recuerda la fecha más veces de las que muestra el avance.' },
					{ term: 'La prueba', text: 'Quita la fecha. Si nadie tendría razones para actuar hoy, falta diseño.' }
				]
			}
		],
		check: [
			'¿La persona anticipa algo que quiere vivir o conseguir?',
			'¿Ve cuánto le falta en cada momento?',
			'¿Puede fallar y volver a intentar?',
			'¿Hay un primer paso que quepa en hoy?',
			'¿Puede predecir cómo se va a juzgar su resultado?',
			'¿Decide ella el cómo?'
		],
		faq: [
			{
				q: '¿Todas las metas tienen que ser voluntarias?',
				a: 'No. Las metas principales pueden ser obligatorias: dan dirección al sistema. Las secundarias son siempre voluntarias. Lo que vuelve tóxica una obligación es su consecuencia: que sea real, que no se pueda corregir y que genere ansiedad.'
			},
			{
				q: '¿Las siete palancas se puntúan?',
				a: 'No. Cada una describe una tendencia entre dos extremos, y a veces conviene apartarse del extremo habitual. Un evento con fecha fija necesita esa fecha. La percepción real se comprueba con las personas que van a usar el sistema.'
			}
		]
	},

	feedback: {
		nav: 'Feedback',
		title: '¿Cuándo debe llegar el feedback?',
		desc: 'Inmediato, diferido o programado: por qué tardar no siempre es llegar tarde, qué decir cuando alguien falla y cuándo interrumpir.',
		answer:
			'Cuando la persona todavía pueda usarlo. El feedback puede ser inmediato, diferido a propósito para crear expectativa, o programado para crear una rutina. Los tres sirven. Lo que no sirve es el feedback tardío: el que llega cuando ya no se puede corregir nada o hay que hacer memoria para entenderlo.',
		lab: {
			title: 'Lanza el mismo dado tres veces',
			intro: 'La probabilidad es siempre la misma. Sólo cambia cuándo llega el resultado. Fíjate en qué haces mientras esperas.'
		},
		sections: [
			{
				q: '¿Qué hace que un feedback sea útil?',
				body: 'Que tenga una sola lectura posible. Si una luz roja puede significar «te queda poco tiempo» o «te equivocaste», la persona gasta su atención en interpretar la señal. Cada estado del sistema necesita una señal propia, con un significado que no cambie de un día a otro.',
				points: [
					{ term: 'La prueba', text: 'Alguien nuevo debería poder decir qué significa la señal sin consultar nada más.' }
				]
			},
			{
				q: '¿Qué se le dice a alguien que falló?',
				body: 'Qué salió mal y por qué, nunca la respuesta. Entregar la solución le quita a la persona el momento en que la descubre. Una pista reduce la incertidumbre y deja el último paso en sus manos. Al principio se explica más; cuando ya domina el tema, tanta explicación estorba y conviene retirarla.',
				table: {
					head: ['Lo que se dice', 'Lo que provoca'],
					rows: [
						['«Incorrecto»', 'Un novato no sabe qué cambiar'],
						['«La respuesta era 42»', 'Copia el dato y no aprende el camino'],
						['«Sumaste antes de multiplicar. Revisa el orden»', 'Entiende el error y vuelve a intentar']
					]
				}
			},
			{
				q: '¿Cuándo conviene interrumpir con una notificación?',
				body: 'Cuando ignorarla tiene consecuencias serias y responder toma menos de un minuto. Todo aviso cobra atención, así que se compara el esfuerzo que pide con lo que se pierde al ignorarlo.',
				table: {
					head: ['', 'Importa mucho', 'Importa poco'],
					rows: [
						['Toma un minuto', 'Aviso directo, con la acción en el mismo mensaje', 'Señal discreta: un punto en el ícono'],
						['Toma días', 'Siempre a la vista, con avisos sólo en los momentos críticos', 'Se elimina o se vuelve pequeña']
					]
				}
			},
			{
				q: '¿Un mensaje de ánimo reemplaza una buena explicación?',
				body: 'No. Son dos vías distintas. El apoyo emocional ayuda a tolerar el error, y la explicación ayuda a corregirlo. Una medalla no compensa un mensaje confuso, y un buen análisis no consuela a nadie. Se diseñan por separado y cada una con su medida.'
			}
		],
		check: [
			'¿Cada señal tiene un solo significado?',
			'¿Llega cuando todavía se puede hacer algo con ella?',
			'¿El mensaje de error dice qué revisar?',
			'¿Quien ya domina el tema recibe menos explicación?',
			'¿Cada notificación vale la interrupción?'
		],
		faq: [
			{
				q: '¿El feedback inmediato siempre es mejor?',
				a: 'No. Es indispensable en decisiones rápidas y para confirmar que algo funcionó. Pero el resultado que se hace esperar un poco crea expectativa, y el que llega a una hora fija crea rutina. Si la espera se alarga demasiado, la expectativa se vuelve ansiedad.'
			},
			{
				q: '¿Cuál es la diferencia entre feedback y evaluación?',
				a: 'La evaluación juzga un resultado. El feedback informa el cambio de estado que produjo una acción y permite la siguiente. Una nota final sin explicación evalúa, pero no da feedback.'
			}
		]
	},

	loops: {
		nav: 'Bucles',
		title: '¿Por qué la gente se va después de ganar?',
		desc: 'La diferencia entre un premio que cierra el ciclo y uno que abre el siguiente, los bucles que sostienen un sistema y la prueba para saber cuál tienes.',
		answer:
			'Porque el premio cerró el ciclo. Un diploma, una medalla o un café gratis terminan la historia: después de recibirlos no hay nada nuevo que hacer. Un bucle funciona al revés: el resultado de una acción cambia lo que la persona puede hacer, y eso le da una razón para volver.',
		lab: {
			title: 'Resuelve casos en dos sistemas',
			intro: 'El trabajo es el mismo. A la izquierda cada caso te da una medalla. A la derecha, algo que puedes usar en el siguiente.'
		},
		sections: [
			{
				q: '¿Qué tipos de bucle hay?',
				body: 'BEM distingue varios según lo que devuelven. Un sistema sano combina bucles cortos y largos. El problema más frecuente es apoyarse sólo en el de trabajo, porque es el más fácil de programar.',
				points: [
					{ term: 'De trabajo', text: 'Repites una acción para acumular algo que después cambias. Alarga el camino, y se cierra cuando compras.' },
					{ term: 'Funcional', text: 'Lo que obtienes te vuelve capaz de hacer mejor la misma acción.' },
					{ term: 'De progreso', text: 'Lo que ganas abre retos que antes no podías enfrentar.' },
					{ term: 'De aprendizaje', text: 'Lo que cambia no está en el sistema: ahora entiendes algo que no entendías.' }
				]
			},
			{
				q: '¿Un bucle puede crecer sin control?',
				body: 'Sí. Hay retroalimentación que amplifica: quien va ganando recibe ventajas y se aleja del resto. Y hay retroalimentación que equilibra: el sistema ayuda a quien va atrás o complica a quien va adelante. La primera acelera y da emoción. La segunda mantiene la partida abierta. Casi siempre hacen falta las dos.'
			},
			{
				q: '¿Cada cuánto debería volver una persona?',
				body: 'Al ritmo natural de la actividad. Una herramienta de trabajo diario admite bucles por jornada. Una que se usa dos veces al año no tiene ciclo que aprovechar, y ahí el juego debe caber en una sola sesión. Forzar una racha diaria sobre algo ocasional produce avisos, no hábito.',
				points: [
					{ term: 'La pregunta que abre opciones', text: 'El ritmo de hoy no es una condena. ¿Se puede partir una tarea larga en varias conversaciones cortas, cada una con algo de valor?' }
				]
			}
		],
		check: [
			'Después del premio, ¿la persona puede hacer algo que antes no podía?',
			'¿Hay una razón para volver mañana que no sea el aviso?',
			'¿El bucle corto alimenta uno más largo?',
			'¿Quien va atrás tiene cómo acercarse?',
			'¿La frecuencia corresponde al uso real?'
		],
		faq: [
			{
				q: '¿Entonces los diplomas y las medallas no sirven?',
				a: 'Sirven para cerrar. Un curso, una temporada o un evento necesitan un final claro. El error es esperar que un cierre produzca continuidad: para eso hay que diseñar qué se abre después.'
			},
			{
				q: '¿Un bucle no es lo mismo que una adicción?',
				a: 'No debería serlo. La prueba es quién gana con la repetición. Si cada vuelta deja a la persona más capaz o más cerca de algo que le importa, es un bucle con sentido. Si sólo sube el tiempo de uso, es un patrón oscuro.'
			}
		]
	},

	points: {
		nav: 'Puntos',
		title: '¿Cuándo sirven los puntos, las insignias y las tablas?',
		desc: 'Los puntos son un lenguaje: qué puede decir cada tipo, por qué no conviene mezclar moneda con progreso y qué pasa con los números pequeños.',
		answer:
			'Cuando comunican algo que la persona necesita saber. En BEM los puntos, las insignias y las tablas son un lenguaje para dar feedback, no la mecánica. Por eso se diseñan al final: primero se decide qué estados debe conocer la persona, y después qué señal comunica cada uno sin ambigüedad.',
		lab: {
			title: 'Dos puntos de diferencia',
			intro: 'Mateo le lleva siempre dos puntos a Luna. Mueve el control para que ambos acumulen más y mira cómo cambia la distancia.'
		},
		sections: [
			{
				q: '¿Qué diferencia hay entre un punto y un marcador?',
				body: 'El punto hace algo dentro del sistema: se gasta, desbloquea o limita. El marcador sólo informa. Confundirlos es el error clásico de los programas de lealtad: si el mismo número es moneda y también estatus, la gente no lo gasta por miedo a perder nivel.',
				table: {
					head: ['Tipo', 'Qué comunica', 'Regla'],
					rows: [
						['Experiencia', 'El camino recorrido', 'Nunca se pierde y no compite en tablas'],
						['Desempeño', 'La calidad de esta ejecución', 'Informa; no castiga'],
						['Moneda', 'Lo que puedes gastar', 'Se limita a un uso y se controla cuánta se emite'],
						['Persistencia', 'Cuánto has insistido', 'Se cuenta en positivo, no como fallos'],
						['Apuesta', 'Qué tan seguro estás de tu respuesta', 'Muestra la distancia entre creer y saber'],
						['Exploración', 'Cuánto del mapa conoces', 'Premia la amplitud, no la velocidad']
					]
				}
			},
			{
				q: '¿Cómo se nombra un punto?',
				body: 'Por lo que mide. «Ganaste 10 puntos» no dice nada. «10 puntos de análisis crítico» conecta la acción con su sentido y enseña qué valora el sistema. También se le pueden poner puntos a las cosas: un error con resistencia 3, una sala con 8 de armonía.'
			},
			{
				q: '¿Por qué las tablas de posiciones desaniman?',
				body: 'Porque casi todos van perdiendo. Para el primero es un trofeo; para quien está de 200, un recordatorio diario de que esforzarse no cambia nada. Si vas a comparar, compara entre pares de nivel parecido y muestra cuánto falta para el siguiente, no para el primero.'
			},
			{
				q: '¿Más puntos y más insignias motivan más?',
				body: 'No. Son factores higiénicos: si faltan, la gente se pierde y se frustra; si sobran, no aumenta el compromiso. Lo que sostiene la participación son las decisiones con consecuencias, la emoción, la autonomía y una historia que importe.'
			}
		],
		check: [
			'¿Cada marcador responde a una pregunta que la persona se hace?',
			'¿Su nombre dice qué mide?',
			'¿La moneda está separada del nivel?',
			'¿Las insignias reconocen algo difícil, o premian el trámite?',
			'¿La escala hace que las distancias se sientan como quieres?'
		],
		faq: [
			{
				q: '¿BEM está en contra de los puntos y las insignias?',
				a: 'No. Eliminarlos sería como prohibir el vocabulario porque alguien escribió un mal texto con él. BEM está en contra de pegarlos sobre una actividad y esperar que eso la vuelva interesante.'
			},
			{
				q: '¿Se arregla la brecha multiplicando todo por diez?',
				a: 'No. Entre 10 y 20 se siente el mismo «me dobla» que entre 1 y 2. Lo que cambia la percepción es el tamaño del incremento frente al total acumulado. Ayuda empezar a todos con una base o esperar a comparar hasta que haya puntos suficientes.'
			}
		]
	},

	incentives: {
		nav: 'Incentivos',
		title: '¿Cuándo conviene dar un premio?',
		desc: 'Cinco preguntas para decidir si una acción admite premio, cuáles nunca se deben premiar y cómo diseñar incentivos que no dependan del dinero.',
		answer:
			'Cuando la tarea es repetitiva, el plazo es corto y no hay forma de subir el número sin hacer lo que importa. Fuera de eso, el premio desplaza el motivo original: la gente hace lo mínimo que paga y para cuando se acaba. Y hay acciones que nunca se premian: las que alguien hace por ayudar.',
		lab: {
			title: '¿Se puede premiar esta acción?',
			intro: 'Escoge una acción y responde cinco preguntas. Son las mismas que usamos para revisar un diseño antes de ponerle premios.'
		},
		sections: [
			{
				q: '¿Por qué no se debe premiar a quien ayuda?',
				body: 'Porque el premio cambia el significado del gesto. Quien reportaba un accidente para cuidar a otros empieza a reportar para sumar, y cuando los puntos aburren ya no queda otra razón. Esas acciones se estimulan mostrando a quién le sirvieron, no pagando por hacerlas.'
			},
			{
				q: '¿Qué se decide al diseñar un incentivo?',
				body: 'Mucho más que cuánto cuesta. BEM lo revisa desde seis ejes, y casi siempre hay más margen en los otros cinco que en el dinero.',
				points: [
					{ term: 'Atractivo', text: 'Si engancha rápido y se gasta, o si pide más y deja algo que dura.' },
					{ term: 'Duración', text: 'Si se usa una vez, vence o se queda.' },
					{ term: 'Relación con el sistema', text: 'Si sirve dentro de la actividad, alrededor de ella o fuera.' },
					{ term: 'A quién llega', text: 'A mí, a mi equipo, a la comunidad o a desconocidos.' },
					{ term: 'Motivo', text: 'A cuál driver le habla, y si es el mismo de la actividad.' },
					{ term: 'Qué cambia', text: 'Las reglas, la información disponible o nada: una meta externa.' }
				]
			},
			{
				q: '¿Cómo se ve un incentivo rediseñado?',
				body: 'Un programa de caminatas paga un bono por llegar a 10.000 pasos. La gente cuelga el teléfono de un ventilador. En la versión rediseñada los pasos del equipo suman para sembrar árboles, y quien camina ve qué ruta lleva el grupo. Es un ejemplo ilustrativo: cambian el destinatario, el sentido y lo que se gana al hacer trampa.'
			},
			{
				q: '¿Qué puedo ofrecer si no hay presupuesto?',
				body: 'Acceso, voz, reconocimiento y estatus. Cuestan poco y no generan una deuda que crece con cada usuario.',
				points: [
					{ term: 'Acceso anticipado', text: 'Conocer algo antes que los demás.' },
					{ term: 'Voto que cuenta', text: 'Decidir un sabor, una función o el tema del próximo mes. Se entrega de forma escasa, para que nadie vote por votar.' },
					{ term: 'Construir contigo', text: 'Probar prototipos y ver el propio comentario incorporado.' },
					{ term: 'Reconocimiento curado', text: 'Aparecer con nombre propio por algo concreto que hizo.' }
				]
			}
		],
		check: [
			'Si quitamos el premio mañana, ¿queda algún motivo?',
			'¿El sistema dice «esto es lo que hiciste» o «esto es lo que ganaste»?',
			'¿Lo que se acumula sirve para algo dentro de la actividad?',
			'¿Alguien podría ganar sin hacer lo que importa?',
			'¿Estamos pagando algo que la gente ya hacía por gusto?'
		],
		faq: [
			{
				q: '¿BEM está en contra de los premios?',
				a: 'No. Un premio corto y acotado funciona en tareas repetitivas. El problema es usarlo como único motor, por tiempo indefinido o sobre acciones que piden criterio, creatividad o generosidad.'
			},
			{
				q: '¿Por qué ocho semanas?',
				a: 'Es una referencia práctica, no una ley. Los sistemas apoyados sólo en premios suelen sostener la conducta unos tres meses como máximo. Por eso conviene planear la salida del premio antes de lanzarlo.'
			}
		]
	},

	failure: {
		nav: 'Fallo seguro',
		title: '¿Cómo se diseña un error que enseñe?',
		desc: 'Los cinco pilares del fallo inteligente: qué debe llevarse alguien de cada intento fallido y por qué la dificultad y el castigo van en direcciones opuestas.',
		answer:
			'Haciendo que cada intento fallido deje algo: una pista, un punto de regreso cercano o una herramienta nueva. Fallar sin información es ruido, y fallar con un costo irreversible es castigo. Si alguien abandona frustrado, BEM no lo lee como falta de voluntad: lo lee como una falla del diseño.',
		lab: {
			title: 'Abre tres candados, dos veces',
			intro: 'El reto es el mismo en las dos rondas. Sólo cambia lo que pasa cuando te equivocas.'
		},
		sections: [
			{
				q: '¿Cuáles son los cinco pilares del fallo inteligente?',
				body: 'Son cinco decisiones que convierten perder en avanzar. Aplican a retos. Si equivocarse tiene una consecuencia real e irreversible, primero hay que preguntarse por qué eso sigue siendo una obligación.',
				points: [
					{ term: 'Reduce la incertidumbre', text: 'Después de fallar se entiende mejor cómo funciona el sistema.' },
					{ term: 'Dice qué intentar', text: 'El mensaje señala la causa y la siguiente dirección, sin dar la respuesta.' },
					{ term: 'Calibra la pérdida', text: 'Se pierde lo suficiente para que importe y no tanto como para irse.' },
					{ term: 'Trae algo nuevo', text: 'El siguiente intento cambia en algo: datos, contexto o ángulo.' },
					{ term: 'Entrega poder', text: 'Perder también abre una ayuda, una herramienta o una parte de la historia.' }
				]
			},
			{
				q: '¿Entre más difícil el reto, mayor el castigo?',
				body: 'Al revés. En los buenos juegos, el jefe más difícil te devuelve a la puerta de su sala, no al inicio del juego. Si además del esfuerzo se pierde el avance, la gente deja de intentar justo donde más valía insistir.'
			},
			{
				q: '¿Conviene empezar con victorias fáciles o con un fracaso?',
				body: 'Depende de lo que se enseña y de quién llega. No es una preferencia del diseñador.',
				table: {
					head: ['Situación', 'Estrategia', 'Cómo se ve'],
					rows: [
						['Contenido ordenado, paso a paso', 'Victorias tempranas', 'Metas pequeñas que dan confianza'],
						['Terreno incierto, sin una sola respuesta', 'Fallar rápido', 'Hipótesis baratas con señal inmediata'],
						['Gente que cree dominar el tema', 'Disonancia', 'Una contradicción que enciende la pregunta']
					]
				}
			},
			{
				q: '¿Qué es la indefensión aprendida?',
				body: 'Es dejar de intentar porque la experiencia enseñó que nada cambia el resultado. En un sistema aparece por tablas con brechas imposibles, castigos sin salida, resultados que ignoran lo que la persona decidió y retos sin preparación. Se corrige devolviendo control: metas pequeñas, explicación clara y comparación entre pares.'
			}
		],
		check: [
			'¿Qué sabe la persona después de fallar que antes no sabía?',
			'¿Desde dónde vuelve a empezar?',
			'¿El costo del error se queda dentro del sistema?',
			'¿El segundo intento es distinto del primero?',
			'¿Alguien puede fallar tres veces seguidas y todavía tener una salida?'
		],
		faq: [
			{
				q: '¿Fallar siempre enseña?',
				a: 'No. El fracaso sin apoyo ni información no enseña nada, sólo cansa. Enseña cuando la persona puede ver la causa, probar algo distinto y volver pronto.'
			},
			{
				q: '¿Se puede usar en cursos con nota?',
				a: 'Sí, separando la práctica de la calificación. Se falla mucho y barato en la práctica, se entregan avances que se pueden corregir y la nota mide lo último que la persona logra hacer, no el promedio de sus tropiezos.'
			}
		]
	},

	onboarding: {
		nav: 'Onboarding',
		title: '¿Cómo se enseña un sistema nuevo sin aburrir?',
		desc: 'Onboarding no es lo mismo que tutorial. Cómo decidir la entrada según la complejidad, quién llega y qué cuesta equivocarse.',
		answer:
			'Separando dos preguntas que suelen mezclarse. La primera es por qué alguien querría entrar y quedarse. La segunda, cómo aprende a manejar lo básico sin ayuda. El onboarding termina en un momento que se puede comprobar: la persona completa el ciclo sola y elige su siguiente meta.',
		lab: {
			title: 'Diseña la entrada de tu sistema',
			intro: 'Responde cuatro preguntas y sale una propuesta de entrada, con un videojuego que la usa. Es un punto de partida para probar.'
		},
		sections: [
			{
				q: '¿Qué decisiones hay detrás de una buena entrada?',
				body: 'Tres, y se combinan. Salen del análisis de 72 videojuegos de siete familias; su traducción a otros contextos es una hipótesis que cada proyecto debe probar.',
				points: [
					{ term: 'El recorrido', text: 'Cómo se abre el espacio: un túnel que desemboca en el mundo, funciones que aparecen de a una, intentos cortos que se repiten.' },
					{ term: 'El encuadre', text: 'Qué se planta en los primeros minutos: una identidad, una probada de lo que viene, una contradicción.' },
					{ term: 'El canal', text: 'Quién enseña: el propio entorno, un mentor, otras personas o una ayuda que aparece cuando hace falta.' }
				]
			},
			{
				q: '¿Cuánta ayuda hay que dar?',
				body: 'La mínima, y con fecha de salida. Un apoyo es andamiaje cuando se ajusta a lo que la persona sabe, se retira poco a poco y termina dejando el control en sus manos. Si nunca se retira, es una muleta. Una buena regla: que la ayuda aparezca cuando la mayoría ya resolvió. Así sólo la ve quien la necesita.'
			},
			{
				q: '¿Vale la pena hacer un tutorial?',
				body: 'Sólo si el sistema es complejo. Un estudio con más de 45.000 personas en tres juegos encontró que los tutoriales aumentaron el tiempo de juego hasta 29 % en el más complejo, y que no hubo mejora clara en los dos más simples. Midió tiempo de juego, no aprendizaje.'
			},
			{
				q: '¿Se puede empezar con una derrota?',
				body: 'Sí, y bien hecha es memorable: un caso que fracasa el primer día y que el grupo resuelve en el último. Tiene condiciones: que no toque la nota, el sueldo ni la reputación, que muestre un error propio del oficio, que se vea cómo se va a recuperar y que ocurra una vez, no todas.'
			}
		],
		check: [
			'¿Está claro por qué querría entrar alguien que no tiene que hacerlo?',
			'¿Se aprende haciendo desde el primer minuto?',
			'¿Entra una regla nueva a la vez?',
			'¿Quien ya sabe puede saltarse la explicación?',
			'¿Sabemos en qué momento exacto dejó de necesitar ayuda?'
		],
		faq: [
			{
				q: '¿Onboarding y andamiaje son lo mismo?',
				a: 'No. El onboarding lleva a alguien de estar afuera a participar por su cuenta. El andamiaje es el apoyo temporal para hacer algo que todavía no puede hacer sola, y reaparece cada vez que entra algo nuevo. Se cruzan al principio.'
			},
			{
				q: '¿Sirve para la inducción de empleados?',
				a: 'Sí, con cuidado, porque ahí la participación no es voluntaria. Funcionan una responsabilidad nueva por semana, un entorno de práctica con casos ficticios y el acompañamiento de pares.'
			}
		]
	},

	learning: {
		nav: 'Aprendizaje',
		title: '¿Cómo se diseña una clase en la que la gente aprende haciendo?',
		desc: 'El ciclo de seis etapas del modelo de aprendizaje BEM, los objetivos de reto y las cinco fases de una sesión.',
		answer:
			'Pensándola como una conversación y no como una transmisión. En el modelo de aprendizaje BEM, la unidad mínima es un ciclo corto: una meta, una invitación a decidir, lo que la persona piensa, lo que hace, cómo responde el sistema y qué cambia. Una clase es una sucesión de esos ciclos.',
		lab: {
			title: 'Un ciclo completo, paso a paso',
			intro: 'Ejemplo: alguien de ventas practica cómo responder a una objeción. Toca cada etapa para ver quién actúa y qué se diseña ahí.'
		},
		sections: [
			{
				q: '¿Cuál es la diferencia entre un objetivo de aprendizaje y uno de reto?',
				body: 'El primero orienta a quien enseña; el segundo, a quien aprende. «Comprenderá las estructuras» no le dice a nadie qué hacer. «Construye un puente que resista tres kilos» se puede intentar, medir y repetir sin esperar a que alguien lo califique.',
				points: [
					{ term: 'Concreto', text: 'Se sabe sin duda si se logró.' },
					{ term: 'Medible por cualquiera', text: 'La persona comprueba su resultado sin esperar a nadie.' },
					{ term: 'Tolera el error', text: 'Equivocarse da información y se puede repetir.' },
					{ term: 'Dan ganas', text: 'Anticipa algo que vale la pena vivir.' }
				]
			},
			{
				q: '¿Cómo se organiza una sesión?',
				body: 'En cinco fases. Dentro de la tercera deben ocurrir varios ciclos completos. Si en toda la sesión cada persona actuó una vez y recibió una respuesta, no hubo práctica: hubo una tarea con introducción.',
				points: [
					{ term: 'Enganche', text: 'Dónde estamos y qué está en juego.' },
					{ term: 'Tensión', text: 'Una pregunta que todavía no pueden responder.' },
					{ term: 'Descubrimiento', text: 'Prueban, fallan y reciben señales. Es el centro.' },
					{ term: 'Integración', text: 'Lo conectan con un caso propio.' },
					{ term: 'Cierre', text: 'Queda dicho qué cambió y qué viene.' }
				]
			},
			{
				q: '¿Gamificar un curso es lo mismo que usar videojuegos en clase?',
				body: 'No. BEM se ubica entre dos caminos conocidos: agregar puntos a las tareas de siempre, que es barato y dura poco, y construir o adoptar un videojuego, que es caro y lento. La tercera vía es rediseñar la clase misma como un sistema de reglas con el que se interactúa.'
			},
			{
				q: '¿Qué pasa si sólo tengo la plataforma de la institución?',
				body: 'Se empieza por auditarla, porque decide qué ciclos son posibles. Seis preguntas bastan: ¿puede responder distinto según lo que se elige?, ¿recuerda lo que hizo cada quien?, ¿abre contenido por avance y no sólo por fecha?, ¿permite declarar qué tan seguro se está?, ¿deja reintentar?, ¿se ve el trabajo de los demás?'
			}
		],
		check: [
			'¿Cuántas veces decide algo cada persona en una hora?',
			'¿Se puede comprobar el logro sin esperar a quien enseña?',
			'¿Está claro qué es obligatorio y qué es opcional?',
			'¿El avance abre algo útil, o sólo suma?',
			'¿Seguiría sirviendo la actividad si no llevara nota?'
		],
		faq: [
			{
				q: '¿Qué ve el sistema y qué no ve?',
				a: 'Ve lo que la persona hace, no lo que piensa. Por eso, si importa su razonamiento, hay que diseñar una acción que lo muestre: elegir, ordenar, apostar cuánta seguridad tiene, explicar por qué.'
			},
			{
				q: '¿Está mal ofrecer salir temprano por hacer la tarea?',
				a: 'Enseña que aprender es el castigo. En lugar de un premio ajeno, el logro puede abrir algo que mejore el siguiente intento: una fórmula, una guía, un caso más interesante.'
			}
		]
	},

	competition: {
		nav: 'Competencia',
		title: '¿Cuándo sirve poner a la gente a competir?',
		desc: 'Tres tipos de competencia: la amistosa, la de alto rendimiento y la destructiva. Cómo reconocer cuándo una se convierte en otra.',
		answer:
			'Cuando nadie sale perdiendo fuera del juego. BEM separa tres tipos. La amistosa crea vínculo y no tiene consecuencias reales. La de alto rendimiento lleva al límite, y sólo entra quien quiere. La destructiva hace que el éxito de uno dependa del fracaso de otro: esa no se ajusta, se desmonta.',
		lab: {
			title: 'El mismo esfuerzo en dos tablas',
			intro: 'Eres Nico y llegaste hace un mes. Esfuérzate tres semanas y mira qué te dice cada tabla.'
		},
		sections: [
			{
				q: '¿Qué distingue a los tres tipos?',
				body: 'El riesgo, la voluntad de entrar y con quién se compara a cada persona.',
				table: {
					head: ['', 'Amistosa', 'Alto rendimiento', 'Destructiva'],
					rows: [
						['Para qué', 'Crear vínculo', 'Llevar la habilidad al límite', 'No tiene un para qué legítimo'],
						['Quién entra', 'Cualquiera, con poco en juego', 'Sólo quien lo elige', 'Todos, sin que se les pregunte'],
						['Con quién compite', 'Pares parecidos', 'Rivales de nivel similar, por ligas', 'Todos contra todos'],
						['Si pierdes', 'No pasa nada', 'Bajas de liga y vuelves', 'Quedas expuesto o pierdes algo real']
					]
				}
			},
			{
				q: '¿Cómo se sabe que dejó de ser amistosa?',
				body: 'Cuando sale del juego. Un área le oculta información a otra, alguien se niega a colaborar o dos colegas dejan de hablarse. En ese punto no importa cuánta participación genere: la mecánica se rediseña o se quita.',
				points: [
					{ term: 'Posición pública y permanente', text: 'Todos ven quién va último, todo el tiempo.' },
					{ term: 'Suma cero', text: 'El premio de uno se le quita al otro.' },
					{ term: 'Sin elección', text: 'Se compite por obligación y con consecuencias reales.' }
				]
			},
			{
				q: '¿Colaborar o competir dentro de una empresa?',
				body: 'Las dos, en lugares distintos. Dentro de un área conviene una meta compartida. Entre áreas puede haber competencia amistosa si el tamaño y el contexto son comparables: un equipo de cinco no debería estar en la misma tabla que uno de cincuenta.'
			},
			{
				q: '¿Cómo se mantiene pareja una competencia?',
				body: 'Con ligas que cambian según el desempeño reciente, puntos que rinden menos cuando ya se va muy adelante y temporadas con principio y fin. Nada de eso le quita mérito a quien gana. Evita que el resultado esté decidido desde la segunda semana.'
			}
		],
		check: [
			'¿Quién perdería algo real si queda de último?',
			'¿Todos los que compiten eligieron hacerlo?',
			'¿Se enfrentan personas o equipos comparables?',
			'¿Quien va atrás tiene una meta alcanzable esta semana?',
			'¿Sabremos si la rivalidad se está saliendo del juego?'
		],
		faq: [
			{
				q: '¿Las tablas de posiciones están prohibidas?',
				a: 'No. Lo que se evita es la tabla única, pública y sin salida. Con grupos pequeños de nivel parecido y reinicio por temporada, comparar puede ser divertido.'
			},
			{
				q: '¿Y si mi equipo pide competir en serio?',
				a: 'Entonces aplica el modelo deportivo: inscripción voluntaria, rivales de nivel similar y ligas. Las tres condiciones van juntas. Si falta una, se acerca a la competencia destructiva.'
			},
			{
				q: '¿Sirve mostrarle a cada persona el promedio del grupo?',
				a: 'Con cuidado. En un experimento de campo sobre consumo de energía en hogares, quienes gastaban más que sus vecinos bajaron el consumo, pero quienes gastaban menos lo subieron hacia el promedio. Un mensaje de aprobación junto al dato evitó ese efecto. Quien ya va bien necesita saber que va bien.'
			}
		]
	},

	metrics: {
		nav: 'Medición',
		title: '¿Cómo se sabe si la gamificación funciona?',
		desc: 'Energía, persistencia y dirección: qué medir además de los clics, por qué el promedio engaña y cómo evitar que la métrica reemplace al objetivo.',
		answer:
			'Mirando tres cosas además de los clics: cuánta energía pone la gente, cuánto dura la conducta antes de apagarse y hacia dónde va, porque también se puede participar para sabotear. A eso se suma una métrica propia por cada driver que el diseño quiere activar. Un solo puntaje no explica nada.',
		lab: {
			title: '¿Ya aprendió? Pregúntale a dos gráficas',
			intro: 'Son treinta días de intentos de una misma persona. Mueve el día y compara lo que dice el promedio de siempre con lo que dicen los últimos cinco días. Datos ilustrativos.'
		},
		sections: [
			{
				q: '¿Qué se mide en cualquier sistema?',
				body: 'Tres señales de motivación. Los clics y las visitas pueden acompañarlas, pero sólo dicen que alguien estuvo ahí.',
				points: [
					{ term: 'Energía', text: 'Cuánto esfuerzo y cuidado hay en lo que se entrega, no sólo si se entregó.' },
					{ term: 'Persistencia', text: 'Cuánto tarda la conducta en apagarse. Los sistemas sostenidos sólo con premios suelen durar tres meses como máximo.' },
					{ term: 'Dirección', text: 'Si la gente busca la meta, la esquiva o la ignora. Son tres problemas distintos.' }
				]
			},
			{
				q: '¿Qué pasa cuando la métrica se vuelve el objetivo?',
				body: 'La gente mejora el número y no lo que el número representaba. Es la ley de Goodhart, y no es trampa: es lo que hace cualquiera ante una regla visible. Una buena métrica no se puede subir sin producir lo que de verdad importa.',
				table: {
					head: ['Si cuentas…', 'Obtienes…', 'Prueba con…'],
					rows: [
						['Entregas a tiempo', 'Entregas vacías a tiempo', 'Entregas que otro pudo usar'],
						['Tareas cerradas', 'Tareas partidas en pedazos', 'Problemas que no volvieron a abrirse'],
						['Cursos completados', 'Videos corriendo solos', 'Decisiones distintas en el trabajo']
					]
				}
			},
			{
				q: '¿Cómo se mide lo que no da un número?',
				body: 'Con dos fuentes que se contrastan. La directa es preguntar; la indirecta, leer patrones de uso. Preguntar tiene ruido, porque la gente responde lo que queda bien o pide cosas que le quitarían la gracia. Si el esfuerzo sube cada vez que la barra está por llenarse, eso también habla.',
				points: [
					{ term: 'Placer', text: 'Qué tan agradable se siente la experiencia, más allá de terminarla.' },
					{ term: 'Propósito', text: 'Si la persona siente que esto se parece a lo que le importa.' }
				]
			},
			{
				q: '¿Dónde se mira cuando algo no funciona?',
				body: 'En cada punto de contacto, con tres lentes a la vez. Un incentivo bien pensado puede fracasar porque llegó en mal momento o con un tono que avergüenza.',
				points: [
					{ term: 'Motivación', text: '¿Por qué actuaría alguien aquí?' },
					{ term: 'Atención', text: '¿Qué ve primero y cuándo le llega?' },
					{ term: 'Emoción', text: '¿Cómo se siente al recibirlo?' }
				]
			}
		],
		check: [
			'¿Cada métrica dice a qué driver responde?',
			'¿Se puede subir el número sin producir valor?',
			'¿Medimos por ventanas de tiempo y no sólo el acumulado?',
			'¿Sabemos cuántas personas ignoran la invitación?',
			'¿Acordamos antes de lanzar qué resultado nos haría parar?'
		],
		faq: [
			{
				q: '¿Cuánto debe durar un piloto?',
				a: 'Lo que tarde en verse lo que quieres comprobar. Una meta corta se valida en pocas semanas. Si la pregunta es si la conducta se sostiene sin premios, el piloto tiene que durar más que el entusiasmo inicial. En los dos casos conviene revisar cada semana.'
			},
			{
				q: '¿Sirve tener un índice único de engagement?',
				a: 'Sólo si se puede abrir. Un índice que sube o baja sin mostrar sus partes no dice qué cambiar.'
			}
		]
	},

	'ai-adoption': {
		nav: 'Adopción de IA',
		title: '¿Por qué un equipo no adopta la IA aunque funcione?',
		desc: 'La resistencia rara vez es técnica. Qué amenaza una herramienta nueva, qué es la adopción simbólica y cómo se diseña un cambio que cuide el papel de cada quien.',
		answer:
			'Porque la utilidad no es lo único que se evalúa. Una herramienta puede ahorrar horas y a la vez quitarle a alguien la parte del trabajo que lo hace sentir competente. Cuando pasa eso, la gente dice que sí y sigue igual. El cambio avanza cuando la IA amplía el papel de la persona en lugar de encogerlo.',
		lab: {
			title: 'Presenta la herramienta a tu equipo',
			intro: 'Tu equipo de análisis va a recibir un asistente de IA. Escoge cómo lo anuncias y mira qué escucha la gente. Situación ilustrativa.'
		},
		sections: [
			{
				q: '¿Qué amenaza una herramienta que hace mi trabajo?',
				body: 'El papel, más que el empleo. Das Narayandas y Shunyuan Zhang, de Harvard Business School, llaman autodisruptivas a las tecnologías que mejoran a la organización y a la vez reducen la autoridad, el criterio o el control de quien debe aprobarlas. Proponen que el proveedor las acompañe de reglas y roles que permitan decir que sí sin perder la identidad profesional.'
			},
			{
				q: '¿Qué es la adopción simbólica?',
				body: 'Es cuando todos aprueban el cambio en público y nada cambia en privado. Se ve en licencias activas sin uso real, pilotos que nunca terminan y reportes de uso que se llenan para cumplir. Una tabla que premie la cantidad de uso la empeora, porque ahora hay una razón para aparentar.'
			},
			{
				q: '¿Qué puede aportar la gamificación?',
				body: 'Volver el cambio un reto con sentido, no una vigilancia. Estas son hipótesis de diseño para probar en un piloto, no garantías.',
				points: [
					{ term: 'Mostrar el problema antes que la solución', text: 'Si la gente cree que todo funciona bien, ningún beneficio la convence.' },
					{ term: 'Darle a la persona el papel de estratega', text: 'La herramienta propone y ella decide, corrige y responde por el resultado.' },
					{ term: 'Que el grupo ponga las reglas', text: 'El equipo prueba, comparte lo que sirve y acuerda qué uso es aceptable.' },
					{ term: 'Un espacio para equivocarse', text: 'Practicar con casos que no tienen consecuencias antes de usarla en serio.' }
				]
			},
			{
				q: '¿Se debe medir quién usa más la IA?',
				body: 'Medirlo para entender, sí. Premiarlo, no. Contar uso invita a producir uso. Conviene mirar qué problema se resolvió mejor, qué decisión cambió y qué dejó de hacerse. Entre nuestros casos públicos está el de una empresa que hizo tablas de consumo de IA.'
			}
		],
		check: [
			'¿El equipo reconoce el problema que esto resuelve?',
			'¿Qué parte de su oficio siente que pierde cada persona?',
			'¿Quién tiene la última palabra cuando la herramienta se equivoca?',
			'¿Hay dónde practicar sin que cuente?',
			'¿Estamos midiendo resultados o clics?'
		],
		faq: [
			{
				q: '¿Conviene que sea obligatorio?',
				a: 'Si el cambio ya es obligatorio, el juego no debe sumar presión ni vigilancia. Su trabajo ahí es ayudar a que la persona encuentre valor propio. Entre más obligatorio el sistema, más visible debe ser la participación de quienes lideran.'
			},
			{
				q: '¿Es un problema de capacitación?',
				a: 'A veces. Pero un taller sobre botones no responde a quien se pregunta qué va a quedar de su trabajo. Primero se aclara el papel y después se enseña la herramienta.'
			}
		]
	}
};
