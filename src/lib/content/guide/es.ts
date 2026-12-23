/* Guía de diseño BEM en español. Las notas del cerebro de donde sale cada
   tema están en ./index.ts. Reglas de vocabulario: «recompensa» sólo para el
   efecto neurológico; lo que entrega el sistema son premios o feedback. Las
   mecánicas se presentan como hipótesis que se prueban. */
import type { GuideSlug, GuideText } from './types';

export const guideEs: Record<GuideSlug, GuideText> = {
	goals: {
		nav: 'Metas',
		title: '¿Cómo se diseña una meta que mueva a la gente?',
		desc: 'Las tres preguntas que nos hacemos antes de empezar algo, las siete palancas para responderlas y en qué se diferencia pedir acciones de pedir resultados.',
		answer:
			'Antes de empezar cualquier cosa nos preguntamos tres: si podemos lograrla, si nos importa y si vale lo que nos va a costar. Con un solo «no» la gente se queda quieta, aunque las otras dos respuestas sean buenísimas. Al diseñar movemos esas respuestas con siete palancas: deseabilidad, progreso visible, dificultad, plazo, medición, agencia y esfuerzo.',
		lab: {
			title: 'Arregla esta meta',
			intro: 'Esta es una meta típica de oficina y nadie quiere empezarla. Activa las palancas una por una y mira cómo cambian las tres respuestas.'
		},
		sections: [
			{
				q: '¿Es mejor pedir una acción o un resultado?',
				body: 'Casi siempre, un resultado. «Haz 50 llamadas» le dice a la persona cómo trabajar, y se puede cumplir marcando números al azar. «Consigue 10 citas con clientes nuevos» deja que cada quien busque su camino, y es más difícil hacer trampa. A la primera la llamamos meta de acción y a la segunda, meta de estado.',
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
				body: 'Cuando pasan tres cosas a la vez: la acción se repite sin que haya que pensarla mucho y tiene un tope claro, ayuda a instalar una rutina, y vale la pena por sí misma. Una lección diaria de idiomas cumple con las tres. Un protocolo de seguridad también, porque ahí el cómo importa muchísimo.'
			},
			{
				q: '¿Qué mueve a la persona frente a la meta?',
				body: 'Depende de si lo quiere y de si ya lo tiene. Al cruzar esas dos preguntas salen cuatro situaciones, cada una con su emoción. Las que juegan con la pérdida suelen mover a más gente en el corto plazo, y las de conseguir algo construyen una mejor relación con el sistema con el tiempo.',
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
				body: 'Sirve para que la gente cumpla, que es distinto de querer participar. Todos conocemos la escena: no pasa nada durante semanas y el último día llega todo junto, con la calidad justa para entregar. Donde la fecha sí funciona muy bien es como final de la historia, porque marca un cierre y hace creíble la escasez.',
				points: [
					{ term: 'Señal de alerta', text: 'El sistema te recuerda la fecha más veces de las que te muestra tu avance.' },
					{ term: 'La prueba', text: 'Imagina que quitas la fecha. Si hoy nadie tendría razones para actuar, falta diseño.' }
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
				a: 'No. Las metas principales pueden ser obligatorias, porque le dan dirección al sistema. Las secundarias son siempre voluntarias. Una obligación se vuelve tóxica por su consecuencia: cuando es real, no se puede corregir y genera ansiedad.'
			},
			{
				q: '¿Las siete palancas se puntúan?',
				a: 'No. Cada palanca va de un extremo al otro, y a veces toca irse al lado que normalmente evitaríamos. Un evento con fecha fija, por ejemplo, necesita esa fecha. Lo que la gente percibe de verdad lo sabes cuando se lo preguntas a quienes van a usar el sistema.'
			}
		]
	},

	feedback: {
		nav: 'Feedback',
		title: '¿Cuándo debe llegar el feedback?',
		desc: 'Inmediato, diferido o programado: por qué a veces vale la pena hacer esperar, qué decirle a alguien que falló y cuándo interrumpir.',
		answer:
			'Cuando la persona todavía pueda usarlo. Puede llegar de inmediato, un poco después para crear expectativa, o a una hora fija para crear una rutina, y las tres formas sirven. El que llega tarde ya no le ayuda a nadie: cuando aparece no hay nada que corregir, o hay que hacer memoria para entenderlo.',
		lab: {
			title: 'Lanza el mismo dado tres veces',
			intro: 'La probabilidad es siempre la misma y lo único que cambiamos es cuándo llega el resultado. Fíjate en qué haces mientras esperas.'
		},
		sections: [
			{
				q: '¿Qué hace que un feedback sea útil?',
				body: 'Que se entienda de una sola manera. Si una luz roja puede ser «te queda poco tiempo» o «te equivocaste», la persona gasta su atención tratando de adivinar. Dale a cada estado del sistema su propia señal, y no le cambies el significado de un día para otro.',
				points: [
					{ term: 'La prueba', text: 'Muéstrasela a alguien nuevo. Debería poder decirte qué significa sin consultar nada más.' }
				]
			},
			{
				q: '¿Qué se le dice a alguien que falló?',
				body: 'Cuéntale qué salió mal y por qué, y guárdate la respuesta. Si se la das, le quitas el momento de descubrirla, que es lo más rico. Con una pista le bajas la incertidumbre y le dejas el último paso. Al comienzo explica más, y cuando ya domine el tema ve quitando explicaciones, porque empiezan a estorbar.',
				table: {
					head: ['Lo que se dice', 'Lo que provoca'],
					rows: [
						['«Incorrecto»', 'Si está empezando, no sabe qué cambiar'],
						['«La respuesta era 42»', 'Copia el dato y no aprende el camino'],
						['«Sumaste antes de multiplicar. Revisa el orden»', 'Entiende el error y vuelve a intentar']
					]
				}
			},
			{
				q: '¿Cuándo conviene interrumpir con una notificación?',
				body: 'Cuando ignorarla sale caro y atenderla toma menos de un minuto. Cada aviso le cobra atención a la persona, así que compara el esfuerzo que le pides con lo que perdería si no lo ve.',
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
				body: 'No, y tampoco al revés. El apoyo emocional ayuda a aguantar el error, y la explicación ayuda a corregirlo. Una medalla no arregla un mensaje confuso, y un análisis impecable no consuela a nadie. Diseña los dos por separado.'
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
				a: 'No. Lo necesitas en decisiones rápidas y para confirmar que algo funcionó. Pero un resultado que se hace esperar un poco crea expectativa, y uno que llega siempre a la misma hora crea rutina. Eso sí, si la espera se alarga demasiado, la expectativa se vuelve ansiedad.'
			},
			{
				q: '¿Cuál es la diferencia entre feedback y evaluación?',
				a: 'La evaluación juzga un resultado. El feedback te cuenta qué cambió con tu acción y te deja listo para la siguiente. Una nota final sin explicación evalúa, y te deja sin saber qué hacer después.'
			}
		]
	},

	loops: {
		nav: 'Bucles',
		title: '¿Por qué la gente se va después de ganar?',
		desc: 'En qué se diferencia un premio que cierra el ciclo de uno que abre el siguiente, qué bucles mantienen vivo un sistema y cómo saber cuál tienes.',
		answer:
			'Porque el premio cerró la historia. Después del diploma, la medalla o el café gratis no queda nada nuevo por hacer. En un bucle, lo que consigues cambia lo que puedes hacer después, y por eso vuelves. Es la llave que encuentras en un calabozo de Zelda: vale por la puerta que abre.',
		lab: {
			title: 'Resuelve casos en dos sistemas',
			intro: 'El trabajo es el mismo en los dos. A la izquierda, cada caso te da una medalla. A la derecha te da algo que puedes usar en el siguiente.'
		},
		sections: [
			{
				q: '¿Qué tipos de bucle hay?',
				body: 'Los distinguimos por lo que te devuelven, y un sistema sano combina bucles cortos y largos. El problema que más nos encontramos es que todo se apoya en el de trabajo, porque es el más fácil de programar.',
				points: [
					{ term: 'De trabajo', text: 'Repites una acción para acumular algo que después cambias. Alarga el camino, y se acaba cuando compras.' },
					{ term: 'Funcional', text: 'Lo que consigues te ayuda a hacer mejor la misma acción.' },
					{ term: 'De progreso', text: 'Lo que ganas te abre retos que antes no podías enfrentar.' },
					{ term: 'De aprendizaje', text: 'El que cambia eres tú, porque ahora entiendes algo que no entendías.' }
				]
			},
			{
				q: '¿Un bucle puede crecer sin control?',
				body: 'Sí. En Risk, quien tiene más territorios recibe más ejércitos y se va despegando del resto: eso es feedback que amplifica. En Mario Kart, quien va de último recibe los mejores objetos: eso es feedback que equilibra. El primero acelera y emociona, el segundo mantiene viva la partida, y casi siempre necesitas los dos.'
			},
			{
				q: '¿Cada cuánto debería volver una persona?',
				body: 'Al ritmo que ya tiene la actividad. Una herramienta que usas todos los días en el trabajo aguanta bucles diarios. Si es algo que haces dos veces al año, el juego tiene que caber en una sola sesión. Cuando le pones una racha diaria a algo ocasional, lo que la gente aprende es a ignorar tus avisos.',
				points: [
					{ term: 'La pregunta que abre opciones', text: 'El ritmo se puede cambiar. ¿Podrías partir una tarea larga en varias conversaciones cortas, y que cada una deje algo de valor?' }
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
				a: 'Sirven para cerrar. Un curso, una temporada o un evento necesitan un final claro. El problema aparece cuando esperamos que ese final haga volver a la gente. Para eso hay que diseñar qué se abre después.'
			},
			{
				q: '¿Un bucle no es lo mismo que una adicción?',
				a: 'No debería. Pregúntate quién gana con la repetición. Si en cada vuelta la persona queda más capaz, o más cerca de algo que le importa, vas bien. Si lo único que sube es el tiempo de uso, tienes un patrón oscuro.'
			}
		]
	},

	points: {
		nav: 'Puntos',
		title: '¿Cuándo sirven los puntos, las insignias y las tablas?',
		desc: 'Qué puede decir cada tipo de punto, por qué no conviene que tu moneda sea también tu nivel y qué pasa con los números pequeños.',
		answer:
			'Cuando le dicen a la persona algo que necesita saber. En BEM los tratamos como un lenguaje para dar feedback, así que los diseñamos al final. Primero decidimos qué tiene que saber la persona en cada momento, y después buscamos la señal que se lo diga sin confusiones, que puede ser un punto, una insignia o ninguna de las dos.',
		lab: {
			title: 'Dos puntos de diferencia',
			intro: 'Mateo siempre le lleva dos puntos a Luna. Mueve el control para que los dos acumulen más, y mira cómo se siente la distancia.'
		},
		sections: [
			{
				q: '¿Qué diferencia hay entre un punto y un marcador?',
				body: 'El punto hace algo dentro del sistema: lo gastas, desbloquea o limita. El marcador sólo te informa. Los programas de lealtad los confunden mucho, y si el mismo número es tu moneda y también tu estatus, no lo gastas para no bajar de nivel (y te quedas sin usar el programa).',
				table: {
					head: ['Tipo', 'Qué comunica', 'Regla'],
					rows: [
						['Experiencia', 'El camino recorrido', 'Nunca se pierde y no compite en tablas'],
						['Desempeño', 'La calidad de esta ejecución', 'Informa; no castiga'],
						['Moneda', 'Lo que puedes gastar', 'Se limita a un uso y se controla cuánta se emite'],
						['Persistencia', 'Cuánto has insistido', 'Cuenta cada intento a favor'],
						['Apuesta', 'Qué tan seguro estás de tu respuesta', 'Muestra la distancia entre creer y saber'],
						['Exploración', 'Cuánto del mapa conoces', 'Reconoce cuánto recorriste, sin contar el tiempo']
					]
				}
			},
			{
				q: '¿Cómo se nombra un punto?',
				body: 'Ponle el nombre de lo que mide. «Ganaste 10 puntos» no te dice nada. Con «10 puntos de análisis crítico» entiendes qué hiciste bien y qué valora el sistema. También puedes ponerles puntos a las cosas, como un error con resistencia 3 o una sala con 8 de armonía.'
			},
			{
				q: '¿Por qué las tablas de posiciones desaniman?',
				body: 'Porque casi todos van perdiendo. Para quien va de primero es un trofeo, y para quien va de 200, un recordatorio diario de que esforzarse no le cambia nada. Si vas a comparar, hazlo entre personas de nivel parecido y muéstrales cuánto les falta para el puesto siguiente.'
			},
			{
				q: '¿Más puntos y más insignias motivan más?',
				body: 'No. Son lo que llamamos factores higiénicos: si faltan, la gente se pierde y se frustra, y si sobran, nadie se compromete más por eso. Uno se queda por las decisiones que tienen consecuencias, por la emoción, por la autonomía y por una historia que le importa.'
			}
		],
		check: [
			'¿Cada marcador responde a una pregunta que la persona se hace?',
			'¿Su nombre dice qué mide?',
			'¿La moneda está separada del nivel?',
			'¿Las insignias reconocen algo difícil, o las entregas por llenar el trámite?',
			'¿La escala hace que las distancias se sientan como quieres?'
		],
		faq: [
			{
				q: '¿BEM está en contra de los puntos y las insignias?',
				a: 'No. Quitarlos sería como prohibir el vocabulario porque alguien escribió un mal texto con él. Lo que no nos gusta es que los peguen encima de una actividad aburrida y esperen que así se vuelva interesante.'
			},
			{
				q: '¿Se arregla la brecha multiplicando todo por diez?',
				a: 'No. Entre 10 y 20 se siente el mismo «me dobla» que entre 1 y 2. Lo que uno percibe es el tamaño del salto frente a lo que ya tiene acumulado. Ayuda empezar a todos con una base, o esperar a comparar hasta que haya puntos suficientes.'
			}
		]
	},

	incentives: {
		nav: 'Incentivos',
		title: '¿Cuándo conviene dar un premio?',
		desc: 'Cinco preguntas para decidir si una acción admite premio, cuáles nunca deberías premiar y cómo diseñar incentivos que no dependan del dinero.',
		answer:
			'Cuando la tarea es repetitiva, el plazo es corto y no hay manera de subir el número sin hacer lo que importa. En los demás casos el premio va reemplazando la razón original: la gente hace lo mínimo que paga, y para cuando se acaba. Lo que alguien hace por ayudar a otros mejor no lo premies nunca.',
		lab: {
			title: '¿Se puede premiar esta acción?',
			intro: 'Escoge una acción y responde cinco preguntas. Son las mismas que usamos para revisar un diseño antes de ponerle premios.'
		},
		sections: [
			{
				q: '¿Por qué no se debe premiar a quien ayuda?',
				body: 'Porque le cambias el sentido a lo que hace. Quien avisaba de un accidente para cuidar a los demás empieza a avisar para sumar, y el día en que los puntos aburren ya no tiene otra razón. Si quieres que siga, muéstrale a quién le sirvió.'
			},
			{
				q: '¿Qué se decide al diseñar un incentivo?',
				body: 'Muchas más cosas que el costo. Lo revisamos desde seis ejes, y casi siempre hay más de dónde escoger en los otros cinco que en el dinero.',
				points: [
					{ term: 'Atractivo', text: 'Puede enganchar rápido y gastarse, o pedir más y dejar algo que dure.' },
					{ term: 'Duración', text: 'Se usa una vez, vence o se queda contigo.' },
					{ term: 'Relación con el sistema', text: 'Sirve dentro de la actividad, alrededor de ella o afuera.' },
					{ term: 'A quién llega', text: 'A mí, a mi equipo, a la comunidad o a gente que no conozco.' },
					{ term: 'Motivo', text: 'A qué driver le habla, y si es el mismo de la actividad.' },
					{ term: 'Qué cambia', text: 'Cambia las reglas, la información que tienes, o nada, y entonces es una meta externa.' }
				]
			},
			{
				q: '¿Cómo se ve un incentivo rediseñado?',
				body: 'Imagina un programa de caminatas que paga un bono por llegar a 10.000 pasos. La gente cuelga el teléfono de un ventilador. En la versión rediseñada los pasos del equipo suman para sembrar árboles, y mientras caminas ves la ruta que lleva el grupo. Es un ejemplo inventado, pero muestra qué se mueve: a quién le llega, qué sentido tiene y qué ganas haciendo trampa.'
			},
			{
				q: '¿Qué puedo ofrecer si no hay presupuesto?',
				body: 'Acceso, voz, reconocimiento y estatus. Cuestan poco, y no te dejan con una deuda que crece con cada usuario nuevo.',
				points: [
					{ term: 'Acceso anticipado', text: 'Enterarse de algo antes que los demás.' },
					{ term: 'Voto que cuenta', text: 'Decidir un sabor, una función o el tema del próximo mes. Dalo de a poquitos, para que nadie vote por votar.' },
					{ term: 'Construir contigo', text: 'Probar prototipos y encontrar tu comentario en la versión siguiente.' },
					{ term: 'Reconocimiento curado', text: 'Aparecer con tu nombre por algo concreto que hiciste.' }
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
				a: 'No. Un premio corto y con límite funciona bien en tareas repetitivas. El problema llega cuando es el único motor, cuando no tiene fecha de salida o cuando se usa para pagar criterio, creatividad o generosidad.'
			},
			{
				q: '¿Por qué ocho semanas?',
				a: 'Es una referencia práctica, así que no la tomes como una ley. Los sistemas que viven sólo de premios suelen mantener la conducta unos tres meses, como mucho. Por eso te conviene planear cómo vas a retirar el premio antes de lanzarlo.'
			}
		]
	},

	failure: {
		nav: 'Fallo seguro',
		title: '¿Cómo se diseña un error que enseñe?',
		desc: 'Los cinco pilares del fallo inteligente: qué debería llevarse alguien de cada intento fallido, y por qué un reto difícil necesita un castigo pequeño.',
		answer:
			'Procura que cada intento fallido te deje algo: una pista, un punto de regreso cercano o una herramienta nueva. En Celeste te caes cientos de veces y siempre vuelves al comienzo de la misma pantalla, así que sigues intentando. Cuando alguien abandona frustrado, en BEM empezamos por revisar el diseño antes de hablar de falta de voluntad.',
		lab: {
			title: 'Abre tres candados, dos veces',
			intro: 'El reto es el mismo en las dos rondas. Cambiamos lo que pasa cuando te equivocas.'
		},
		sections: [
			{
				q: '¿Cuáles son los cinco pilares del fallo inteligente?',
				body: 'Son cinco decisiones para que perder también te haga avanzar. Las usamos en retos. Si equivocarse tiene una consecuencia real que no se puede deshacer, pregúntate primero por qué esa actividad sigue siendo obligatoria.',
				points: [
					{ term: 'Reduce la incertidumbre', text: 'Después de fallar entiendes mejor cómo funciona el sistema.' },
					{ term: 'Dice qué intentar', text: 'El mensaje te muestra la causa y por dónde seguir, sin darte la respuesta.' },
					{ term: 'Calibra la pérdida', text: 'Pierdes lo suficiente para que te importe, y no tanto como para irte.' },
					{ term: 'Trae algo nuevo', text: 'El siguiente intento cambia en algo: los datos, el contexto o el ángulo.' },
					{ term: 'Entrega poder', text: 'Al perder también se te abre una ayuda, una herramienta o una parte de la historia.' }
				]
			},
			{
				q: '¿Entre más difícil el reto, mayor el castigo?',
				body: 'Debería ser al revés. En los buenos juegos, el jefe más difícil te devuelve a la puerta de su sala y conservas todo lo demás. Si además del esfuerzo pierdes el avance, dejas de intentar justo donde más valía la pena insistir.'
			},
			{
				q: '¿Conviene empezar con victorias fáciles o con un fracaso?',
				body: 'Depende de lo que enseñas y de quién llega, así que no lo decidas por gusto. Esta tabla te ayuda a escoger.',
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
				body: 'Es dejar de intentar porque ya aprendiste que nada de lo que hagas cambia el resultado. La causan las tablas con distancias imposibles, los castigos sin salida, los resultados que ignoran lo que decidiste y los retos para los que nadie te preparó. Se corrige devolviéndole el control a la persona, con metas pequeñas, explicaciones claras y comparaciones entre pares.'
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
				a: 'No. Fallar sin apoyo y sin información sólo cansa. Enseña cuando puedes ver la causa, probar algo distinto y volver pronto.'
			},
			{
				q: '¿Se puede usar en cursos con nota?',
				a: 'Sí, si separas la práctica de la calificación. En la práctica se falla mucho y sale barato, los avances se pueden corregir, y la nota mide lo último que la persona logra hacer.'
			}
		]
	},

	onboarding: {
		nav: 'Onboarding',
		title: '¿Cómo se enseña un sistema nuevo sin aburrir?',
		desc: 'Por qué el onboarding va más allá del tutorial, y cómo decidir la entrada según la complejidad, quién llega y qué cuesta equivocarse.',
		answer:
			'Separa dos preguntas que solemos revolver: por qué alguien querría entrar y quedarse, y cómo va a aprender lo básico sin que le ayudes. El onboarding termina en un momento que puedes ver, cuando la persona completa el ciclo sola y escoge su siguiente meta. En ese momento tu trabajo es quitarte del camino.',
		lab: {
			title: 'Diseña la entrada de tu sistema',
			intro: 'Responde cuatro preguntas y te proponemos una entrada, con un videojuego que la usa. Tómala como un punto de partida para probar.'
		},
		sections: [
			{
				q: '¿Qué decisiones hay detrás de una buena entrada?',
				body: 'Tres, y se combinan entre sí. Las sacamos de analizar 72 videojuegos de siete familias. Llevarlas a otros contextos es una hipótesis que cada proyecto tiene que probar.',
				points: [
					{ term: 'El recorrido', text: 'Cómo se te va abriendo el espacio: un túnel que desemboca en el mundo, funciones que aparecen de a una, intentos cortos que se repiten.' },
					{ term: 'El encuadre', text: 'Qué te dan en los primeros minutos: una identidad, una probada de lo que viene, una contradicción.' },
					{ term: 'El canal', text: 'Quién te enseña: el entorno, un mentor, otras personas o una ayuda que aparece cuando la necesitas.' }
				]
			},
			{
				q: '¿Cuánta ayuda hay que dar?',
				body: 'La mínima, y con fecha de salida. Un apoyo es andamiaje cuando se ajusta a lo que la persona ya sabe, se va retirando y termina dejándole el control. Si nunca se retira, es una muleta. Nos sirve mucho esta regla: que la ayuda aparezca cuando la mayoría ya resolvió, así sólo la ve quien la necesita.'
			},
			{
				q: '¿Vale la pena hacer un tutorial?',
				body: 'Sólo si el sistema es complejo. Un estudio con más de 45.000 personas en tres juegos encontró que los tutoriales aumentaron el tiempo de juego hasta en 29 % en el más complejo, y que en los dos más simples no hubo una mejora clara. Ojo, que midió tiempo de juego y no aprendizaje.'
			},
			{
				q: '¿Se puede empezar con una derrota?',
				body: 'Sí, y si la haces bien nadie la olvida. Puede ser un caso que el grupo pierde el primer día y resuelve en el último. Cuida que no toque la nota, el sueldo ni la reputación, que muestre un error propio del oficio, que se vea cómo se van a recuperar y que pase una sola vez.'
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
				a: 'No. El onboarding te lleva de estar afuera a participar por tu cuenta. El andamiaje es una ayuda temporal para hacer algo que todavía no puedes hacer solo, y vuelve cada vez que aparece algo nuevo. Al comienzo se cruzan, y por eso los confundimos.'
			},
			{
				q: '¿Sirve para la inducción de empleados?',
				a: 'Sí, con cuidado, porque ahí la gente no escogió participar. Funcionan bien una responsabilidad nueva por semana, un lugar para practicar con casos ficticios y la compañía de los pares.'
			}
		]
	},

	learning: {
		nav: 'Aprendizaje',
		title: '¿Cómo se diseña una clase en la que la gente aprende haciendo?',
		desc: 'El ciclo de seis etapas del modelo de aprendizaje BEM, los objetivos de reto y las cinco fases de una sesión.',
		answer:
			'Piénsala como una conversación. En el modelo de aprendizaje BEM trabajamos con ciclos cortos: una meta, una invitación a decidir, lo que la persona piensa, lo que hace, cómo responde el sistema y qué cambia. Una clase es una cadena de esos ciclos, y mientras más veces decide cada persona, más practica.',
		lab: {
			title: 'Un ciclo completo, paso a paso',
			intro: 'Alguien de ventas practica cómo responder a una objeción. Toca cada etapa para ver quién actúa y qué se diseña ahí.'
		},
		sections: [
			{
				q: '¿Cuál es la diferencia entre un objetivo de aprendizaje y uno de reto?',
				body: 'El primero le sirve a quien enseña y el segundo, a quien aprende. «Comprenderá las estructuras» no le dice a nadie qué hacer. «Construye un puente que resista tres kilos» lo puedes intentar, medir y repetir sin esperar a que alguien te califique.',
				points: [
					{ term: 'Concreto', text: 'Sabes sin duda si lo lograste.' },
					{ term: 'Medible por cualquiera', text: 'Compruebas tu resultado sin esperar a nadie.' },
					{ term: 'Tolera el error', text: 'Al equivocarte aprendes algo, y puedes repetir.' },
					{ term: 'Dan ganas', text: 'Promete algo que vale la pena vivir.' }
				]
			},
			{
				q: '¿Cómo se organiza una sesión?',
				body: 'En cinco fases, y en la tercera tienen que caber varios ciclos completos. Si en toda la sesión cada persona actuó una vez y recibió una respuesta, tuvieron una tarea con introducción y les faltó practicar.',
				points: [
					{ term: 'Enganche', text: 'Dónde estamos y qué está en juego.' },
					{ term: 'Tensión', text: 'Una pregunta que todavía no pueden responder.' },
					{ term: 'Descubrimiento', text: 'Prueban, fallan y reciben señales. Aquí se va la mayor parte del tiempo.' },
					{ term: 'Integración', text: 'Lo conectan con un caso propio.' },
					{ term: 'Cierre', text: 'Dicen en voz alta qué cambió y qué viene.' }
				]
			},
			{
				q: '¿Gamificar un curso es lo mismo que usar videojuegos en clase?',
				body: 'No. Hay dos caminos conocidos: ponerles puntos a las tareas de siempre, que es barato y dura poco, y construir o adoptar un videojuego, que es caro y lento. Nosotros preferimos un tercero, que es rediseñar la clase misma para que funcione con reglas, decisiones y consecuencias.'
			},
			{
				q: '¿Qué pasa si sólo tengo la plataforma de la institución?',
				body: 'Empieza por revisarla, porque de ella depende qué ciclos puedes armar. Con seis preguntas te alcanza: ¿puede responder distinto según lo que escogiste?, ¿recuerda lo que hizo cada quien?, ¿abre contenido según el avance o sólo por fecha?, ¿te deja decir qué tan seguro estás?, ¿permite reintentar?, ¿se ve el trabajo de los demás?'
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
				a: 'Ve lo que haces y se pierde lo que piensas. Si te importa cómo razona la persona, diseña una acción que lo muestre: escoger, ordenar, apostar qué tan segura está o explicar por qué.'
			},
			{
				q: '¿Está mal ofrecer salir temprano por hacer la tarea?',
				a: 'Le estás enseñando que aprender es el castigo. Mejor que el logro abra algo útil para el siguiente intento, como una fórmula, una guía o un caso más interesante.'
			}
		]
	},

	competition: {
		nav: 'Competencia',
		title: '¿Cuándo sirve poner a la gente a competir?',
		desc: 'Tres tipos de competencia, la amistosa, la de alto rendimiento y la destructiva, y cómo darse cuenta de que una se está convirtiendo en otra.',
		answer:
			'Cuando nadie sale perdiendo fuera del juego. En BEM separamos tres tipos. La amistosa crea vínculo y no tiene consecuencias reales, como una noche de Mario Kart. La de alto rendimiento te lleva al límite, y sólo entra quien quiere. En la destructiva, para que a uno le vaya bien a otro le tiene que ir mal, y ésa la quitamos.',
		lab: {
			title: 'El mismo esfuerzo en dos tablas',
			intro: 'Eres Nico y llegaste hace un mes. Esfuérzate durante tres semanas y mira qué te dice cada tabla.'
		},
		sections: [
			{
				q: '¿Qué distingue a los tres tipos?',
				body: 'Mira cuánto arriesga la persona, si entró porque quiso y con quién se compara.',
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
				body: 'Cuando se sale del juego: un área le esconde información a otra, alguien se niega a colaborar o dos colegas dejan de hablarse. En ese punto da igual cuánta participación tengas, toca rediseñar la mecánica o quitarla. Suele pasar cuando hay alguna de estas tres cosas.',
				points: [
					{ term: 'Posición pública y permanente', text: 'Todos ven quién va último, todo el tiempo.' },
					{ term: 'Suma cero', text: 'El premio de uno se le quita al otro.' },
					{ term: 'Sin elección', text: 'Se compite por obligación y con consecuencias reales.' }
				]
			},
			{
				q: '¿Colaborar o competir dentro de una empresa?',
				body: 'Las dos, en lugares distintos. Dentro de un área funciona mejor una meta compartida. Entre áreas puede haber competencia amistosa si se parecen en tamaño y contexto, porque un equipo de cinco no debería estar en la misma tabla que uno de cincuenta.'
			},
			{
				q: '¿Cómo se mantiene pareja una competencia?',
				body: 'Con ligas que cambian según el desempeño reciente, puntos que rinden menos cuando ya vas muy adelante y temporadas con principio y fin. Quien gana sigue teniendo todo el mérito, y los demás no sienten que todo quedó decidido en la segunda semana.'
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
				a: 'No. Evitamos la tabla única, pública y sin salida. Con grupos pequeños de nivel parecido que se reinician en cada temporada, compararse puede ser muy divertido.'
			},
			{
				q: '¿Y si mi equipo pide competir en serio?',
				a: 'Entonces copia a los deportes: inscripción voluntaria, rivales de nivel similar y ligas. Las tres condiciones van juntas, y si falta una te vas acercando a la competencia destructiva.'
			},
			{
				q: '¿Sirve mostrarle a cada persona el promedio del grupo?',
				a: 'Con cuidado. En un experimento de campo sobre consumo de energía en hogares, quienes gastaban más que sus vecinos bajaron el consumo, y quienes gastaban menos lo subieron hacia el promedio. Con un mensaje de aprobación junto al dato ese efecto desapareció. A quien ya va bien hay que decírselo.'
			}
		]
	},

	metrics: {
		nav: 'Medición',
		title: '¿Cómo se sabe si la gamificación funciona?',
		desc: 'Energía, persistencia y dirección: qué medir además de los clics, por qué el promedio te puede engañar y cómo evitar que la métrica reemplace al objetivo.',
		answer:
			'Además de contar clics, mira tres cosas: cuánta energía le pone la gente, cuánto dura la conducta antes de apagarse y hacia dónde va, porque también se puede participar para sabotear. A eso súmale una métrica propia para cada driver que quieras activar. Un puntaje único te va a decir muy poco.',
		lab: {
			title: '¿Ya aprendió? Pregúntale a dos gráficas',
			intro: 'Son treinta días de intentos de la misma persona. Mueve el día y compara lo que dice el promedio de siempre con lo que dicen los últimos cinco días. Los datos son ilustrativos.'
		},
		sections: [
			{
				q: '¿Qué se mide en cualquier sistema?',
				body: 'Tres señales de motivación. Los clics y las visitas pueden acompañarlas, pero sólo te cuentan que alguien estuvo ahí.',
				points: [
					{ term: 'Energía', text: 'Cuánto esfuerzo y cuidado hay en lo que la gente entrega.' },
					{ term: 'Persistencia', text: 'Cuánto tarda la conducta en apagarse. Los sistemas que viven sólo de premios suelen durar tres meses, como mucho.' },
					{ term: 'Dirección', text: 'La gente puede buscar la meta, esquivarla o ignorarla, y son tres problemas distintos.' }
				]
			},
			{
				q: '¿Qué pasa cuando la métrica se vuelve el objetivo?',
				body: 'La gente mejora el número y se olvida de lo que el número contaba. Es la ley de Goodhart, y todos lo haríamos si nos ponen una regla a la vista. Busca una métrica que no se pueda subir sin producir lo que de verdad te importa.',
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
				body: 'Con dos fuentes, y comparándolas. Puedes preguntar, aunque la gente a veces responde lo que queda bien o pide cosas que le quitarían la gracia al sistema. Y puedes mirar cómo lo usan: si el esfuerzo sube cada vez que la barra está por llenarse, eso también te dice algo.',
				points: [
					{ term: 'Placer', text: 'Qué tan rico se siente hacerlo, además de terminarlo.' },
					{ term: 'Propósito', text: 'Si la persona siente que esto se parece a lo que le importa.' }
				]
			},
			{
				q: '¿Dónde se mira cuando algo no funciona?',
				body: 'En cada punto de contacto, con tres lentes a la vez. Un incentivo muy bien pensado puede fracasar porque llegó en mal momento, o con un tono que avergüenza.',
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
				a: 'Lo que tarde en verse lo que quieres comprobar. Una meta corta la validas en pocas semanas. Si quieres saber si la gente sigue cuando se acaban los premios, el piloto tiene que durar más que el entusiasmo del comienzo. En los dos casos, revísalo cada semana.'
			},
			{
				q: '¿Sirve tener un índice único de engagement?',
				a: 'Sólo si lo puedes abrir. Un índice que sube o baja sin mostrarte sus partes no te dice qué cambiar.'
			}
		]
	},

	'ai-adoption': {
		nav: 'Adopción de IA',
		title: '¿Por qué un equipo no adopta la IA aunque funcione?',
		desc: 'Por qué la resistencia casi nunca es técnica, qué amenaza una herramienta nueva, qué es la adopción simbólica y cómo diseñar un cambio que cuide el papel de cada quien.',
		answer:
			'Porque la gente mira algo más que la utilidad. Una herramienta te puede ahorrar horas y al mismo tiempo quitarte la parte del trabajo en la que te sientes bueno. Cuando pasa eso, uno dice que sí y sigue haciendo lo mismo. El cambio avanza cuando la IA le da a la persona un papel más grande que el que tenía.',
		lab: {
			title: 'Presenta la herramienta a tu equipo',
			intro: 'Tu equipo de análisis va a recibir un asistente de IA. Escoge cómo lo anuncias y mira qué escucha la gente. La situación es inventada.'
		},
		sections: [
			{
				q: '¿Qué amenaza una herramienta que hace mi trabajo?',
				body: 'Sobre todo, el papel que tienes. Das Narayandas y Shunyuan Zhang, de Harvard Business School, llaman autodisruptivas a las tecnologías que mejoran a la organización y a la vez le reducen la autoridad, el criterio o el control a quien debe aprobarlas. Proponen que el proveedor las acompañe de reglas y roles que permitan decir que sí sin perder la identidad profesional.'
			},
			{
				q: '¿Qué es la adopción simbólica?',
				body: 'Es cuando todos aprueban el cambio en la reunión y después nadie cambia nada. Se nota en las licencias activas que nadie usa, en los pilotos que nunca terminan y en los reportes de uso que se llenan por cumplir. Si encima pones una tabla que premie la cantidad de uso, les das una razón para aparentar.'
			},
			{
				q: '¿Qué puede aportar la gamificación?',
				body: 'Puede convertir el cambio en un reto con sentido, y evitar que se sienta como vigilancia. Estas son hipótesis de diseño para probar en un piloto.',
				points: [
					{ term: 'Mostrar el problema antes que la solución', text: 'Si la gente cree que todo está bien, ningún beneficio la va a convencer.' },
					{ term: 'Darle a la persona el papel de estratega', text: 'La herramienta propone, y la persona decide, corrige y responde por el resultado.' },
					{ term: 'Que el grupo ponga las reglas', text: 'El equipo prueba, comparte lo que le sirve y acuerda qué uso le parece aceptable.' },
					{ term: 'Un espacio para equivocarse', text: 'Practicar con casos sin consecuencias antes de usarla en serio.' }
				]
			},
			{
				q: '¿Se debe medir quién usa más la IA?',
				body: 'Mídelo para entender, y no lo premies. Si cuentas uso, te van a producir uso. Mira mejor qué problema se resolvió mejor, qué decisión cambió y qué se dejó de hacer. Entre los casos públicos que analizamos está el de una empresa que hizo tablas de consumo de IA.'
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
				a: 'Si el cambio ya es obligatorio, que el juego no agregue presión ni vigilancia. Ahí te sirve para que cada persona encuentre un valor propio en la herramienta. Y mientras más obligatorio sea el sistema, más se tiene que ver participando a quienes lideran.'
			},
			{
				q: '¿Es un problema de capacitación?',
				a: 'A veces. Pero un taller sobre botones no le responde a quien se está preguntando qué va a quedar de su trabajo. Primero aclara el papel de cada quien, y después enseña la herramienta.'
			}
		]
	}
};
