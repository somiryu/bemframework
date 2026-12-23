/* Páginas por dominio, español. Fuente: las siete metodologías del BEM Brain
   (metodologia_producto_digital_saas, metodologia_rrhh_bem,
   metodologia_clases_gamificadas, gamified_events_methodology,
   metodologia_mercadeo_bem, metodologia_lealtad_bem,
   gamified_webinars_methodology). Son hipótesis de diseño, sin cifras de
   resultados ni nombres de clientes. */
import type { DomainPage, DomainSlug } from './types';

export const domainEs: Record<DomainSlug, DomainPage> = {
	'producto-saas': {
		title: '¿Cómo gamificar una app o un SaaS sin volverlo pesado?',
		desc: 'Cómo gamificamos productos digitales con BEM: cada cuánto te necesita la gente, qué acciones vale la pena señalar y por qué una racha diaria no le sirve a cualquiera.',
		answer:
			'Lo primero que preguntamos es cada cuánto necesita la gente tu producto. Duolingo te puede pedir que entres todos los días porque un idioma se aprende así, pero si una app para declarar impuestos hiciera lo mismo la borrarías. Cuando tenemos claro ese ritmo, buscamos las acciones que ya le sirven a la persona y diseñamos el progreso alrededor de ellas.',
		choice: {
			title: '¿Cada cuánto te necesita la gente?',
			intro: 'Escoge el que más se parezca a tu producto, porque lo que recomendamos cambia bastante de uno a otro.',
			options: [
				{
					label: 'Mientras hace su trabajo',
					head: 'Sigue el ritmo del trabajo',
					text: 'Es lo que pasa con un CRM o un editor de código. La persona entra porque tiene una venta por cerrar o un error por arreglar, así que el progreso debería contarse en ventas y en errores, que es como ya cuenta su día.',
					do: ['Celebra la tarea terminada y olvídate de los días de conexión', 'Cuando cierre una tarea, muéstrale la función que le habría ahorrado pasos', 'Deja por fuera las rachas diarias, que la gente tiene fines de semana'],
					topic: 'loops'
				},
				{
					label: 'Un rato todos los días',
					head: 'Haz que valga la pena volver',
					text: 'Es el caso de los idiomas o del ejercicio, donde la constancia sí hace el trabajo. Aquí una racha tiene sentido, siempre que cada visita deje algo y que perder un día no se sienta como perderlo todo.',
					do: ['Diseña sesiones cortas que terminen en algún momento', 'Cuéntale si volvió a tiempo para repasar, que dice más que decirle que volvió', 'Si falta un día, que pueda seguir desde donde iba'],
					topic: 'feedback'
				},
				{
					label: 'De vez en cuando, para resolver algo',
					head: 'Déjala terminar rápido',
					text: 'Nadie quiere pasar la tarde reservando un hotel. La mejor visita es la más corta, y el diseño de juegos ayuda a que la persona sepa cuánto le falta y pueda decidir sin dar tantas vueltas.',
					do: ['Muestra cuánto falta dentro de la misma visita', 'Ofrece sólo opciones que se puedan comparar entre sí', 'Resiste la tentación de pedirle que vuelva mañana'],
					topic: 'goals'
				},
				{
					label: 'De vez en cuando, para crear',
					head: 'Dale por dónde retomar',
					text: 'Si llevas meses sin abrir tu partida de Civilization, lo más difícil es acordarte de qué estabas haciendo. Con un editor de video o una pizarra colaborativa pasa igual, y ayuda mucho que el sistema te ubique y te muestre algo que todavía no has probado.',
					do: ['Ofrece un punto de partida según lo último que hizo', 'Muestra una posibilidad nueva en cada sesión', 'Deja ver lo que otras personas hicieron con las mismas herramientas'],
					topic: 'onboarding'
				}
			]
		},
		phasesTitle: 'Así trabajamos un producto digital',
		phases: [
			{ name: 'Miramos cómo se usa hoy', text: 'Antes de proponer una sola mecánica revisamos los datos para saber cada cuánto entra la gente y a qué. A veces el equipo cree que tiene un producto diario y los datos cuentan otra historia.' },
			{ name: 'Buscamos qué vale la pena señalar', text: 'Los puntos por repetición funcionan con cosas que la persona haría de todas formas. Con la ayuda entre usuarios los evitamos, porque un favor pagado con cinco puntos se empieza a sentir como un trámite.' },
			{ name: 'Escogemos la unidad', text: 'Puede ser la sesión, el día o la tarea terminada. Si la escogemos mal, el sistema termina celebrando algo que a nadie le sirve.' },
			{ name: 'Le damos sentido a cada punto', text: 'La persona tiene que poder decir por qué lo ganó. En una app de aprendizaje, por ejemplo, repasar justo antes de olvidar vale más que acumular minutos.' },
			{ name: 'Armamos el ciclo completo', text: 'Ponemos menos información en cada pantalla y más cosas para hacer. Y cuando el producto interrumpe a alguien con un aviso, que sea para contarle algo que quería saber.' }
		],
		avoid: [
			{ term: 'La racha para todo el mundo', text: 'Funciona en un producto diario. En uno que se necesita dos veces al mes, le llama la atención justo a la persona que lo está usando bien.' },
			{ term: 'El «te extrañamos»', text: 'La persona abre la app porque sonó el celular y no encuentra nada nuevo. A la tercera vez silencia los avisos, incluidos los que sí le importaban.' },
			{ term: 'Los puntos que no llevan a ninguna parte', text: 'Un número sube y nadie sabe para qué. Hace falta una meta a la que se acerquen, o algo que se pueda hacer con ellos.' }
		],
		faq: [
			{ q: '¿Conviene darle algo a la gente por entrar todos los días?', a: 'Sólo si entrar todos los días le sirve. En una app de idiomas suele ser así. En una de facturación vas a conseguir más visitas y el mismo número de facturas, y el equipo va a creer que el producto mejoró.' },
			{ q: '¿Puedo dar puntos a los usuarios que ayudan a otros?', a: 'Te recomendamos que no. Quien responde dudas en una comunidad lo hace porque le gusta sentirse útil o porque ese grupo le importa, y ponerle precio puede dañar justo eso. Nos parece mejor contarle a quién le sirvió su respuesta.' },
			{ q: 'Mi producto ya está en el mercado, ¿por dónde empiezo?', a: 'Por mirar en qué momento se va la gente. Puede que se pierda al entrar, que se vaya después de lograr algo o que ya no te necesite. Los dos primeros casos se pueden trabajar con diseño, y el tercero es una conversación sobre el producto.' }
		]
	},
	rrhh: {
		title: '¿Cómo gamificar la cultura de una empresa sin que la gente se sienta vigilada?',
		desc: 'Cómo trabajamos con recursos humanos: qué papel juegan los líderes, qué dejamos voluntario, cuándo comparamos áreas y cómo evitar que un tablero termine dando miedo.',
		answer:
			'Empezamos por los líderes y por lo que la gente puede decidir. Un tablero que muestra quién va atrasado, en una oficina donde nadie puede cambiar cómo trabaja, se siente como una cámara. Por eso proponemos que participar sea voluntario, que cada área reconozca las metas como suyas y que todo empiece con una prueba corta en la que ya acordamos qué vamos a mirar.',
		choice: {
			title: '¿Qué van a hacer los líderes?',
			intro: 'En una guild de World of Warcraft, quien dirige la incursión pelea al lado de los demás. En las empresas no siempre pasa, y es lo que más cambia el diseño.',
			options: [
				{
					label: 'Dirigen el juego',
					head: 'Prepáralos y dales margen',
					text: 'Es el mejor escenario, y necesita jefes que conozcan de cerca el trabajo de su equipo. Hacen algo parecido a un director de juego: proponen retos, miran cómo reacciona la gente y ajustan sobre la marcha.',
					do: ['Enséñales a conducir el juego antes del lanzamiento', 'Déjalos cambiar un reto sin pedirle permiso a nadie', 'Mantén esto lejos de la evaluación anual'],
					topic: 'ai-adoption'
				},
				{
					label: 'Juegan con su área',
					head: 'Que sus metas se vean primero',
					text: 'Cuando el equipo ve que la jefa también tiene una meta, y que también se le complica, el programa deja de sentirse como algo que les hacen a los de abajo.',
					do: ['Publica las metas de los líderes antes que las demás', 'Escoge cosas que dependan de ellos, como quitar un obstáculo', 'Cuenta también cuando no las cumplen'],
					topic: 'goals'
				},
				{
					label: 'Apoyan desde afuera',
					head: 'Empieza con algo pequeño',
					text: 'Salen en la foto del lanzamiento y vuelven para la premiación. La gente se da cuenta y le mete al programa más o menos el mismo esfuerzo. Todavía puedes hacer algo corto y ligero que funcione bien.',
					do: ['Reduce el alcance de la primera prueba', 'Pídeles una decisión que se note, como liberar dos horas a la semana', 'Ajusta lo que esperas a ese nivel de compromiso'],
					topic: 'metrics'
				},
				{
					label: 'No participan',
					head: 'Haz algo individual y opcional',
					text: 'Si el programa es obligatorio y los líderes no aparecen, el mensaje es que el problema lo tienen los demás. Un reto personal, que cada quien toma si quiere, sí puede vivir sin ellos.',
					do: ['Que sea voluntario de verdad', 'Olvídate de las tablas entre áreas', 'Muéstrale el avance sólo a cada persona'],
					topic: 'competition'
				}
			]
		},
		phasesTitle: 'Así trabajamos con recursos humanos',
		phases: [
			{ name: 'Hablamos con quien lidera', text: 'Queremos saber cuánto va a participar y qué va a hacer distinto. Si nadie nos puede responder eso, todavía es muy pronto para dibujar mecánicas.' },
			{ name: 'Ordenamos las metas y los tableros', text: 'Un buen tablero quita dudas, y para muchos equipos ya es una mejora enorme. Eso sí, por sí solo no motiva a nadie, y hay que cuidar que no trate a los adultos como niños de primaria.' },
			{ name: 'Damos opciones que valgan la pena', text: 'Lo que la gente gana se puede cambiar por autonomía: escoger un turno, un proyecto o un tema de formación. Procuramos que alcance para muchos y que el primer puesto no se quede con todo.' },
			{ name: 'Decidimos si hay competencia', text: 'Dentro de un área preferimos que colaboren, un poco como en Pandemic, donde ganan todos o no gana nadie. Entre áreas se puede competir si se parecen, porque un equipo de cinco contra uno de cincuenta no tiene ninguna gracia.' },
			{ name: 'Probamos con un grupo pequeño', text: 'Antes de empezar dejamos escrito qué vamos a mirar y quién decide si la prueba sigue, cambia o se cierra.' }
		],
		avoid: [
			{ term: 'El látigo electrónico', text: 'Es la pantalla que muestra en público a los más lentos. Puede que suba la velocidad, pero la gente empieza a trabajar con miedo.' },
			{ term: 'Contar clics', text: 'Si mides conexiones y consultas, vas a tener más conexiones y más consultas. El trabajo seguirá más o menos donde estaba.' },
			{ term: 'El premio para tres', text: 'En la segunda semana ya todo el mundo sabe quién va a ganar, y los demás siguen con su vida.' }
		],
		faq: [
			{ q: '¿La participación debería ser obligatoria?', a: 'En general, no. La excepción son las herramientas que todos tienen que usar para trabajar, como un sistema nuevo. Ahí el juego sirve para acompañar el aprendizaje, y hay que cuidar que no se use para vigilar ni para castigar a quien va más despacio.' },
			{ q: '¿Sirve una tabla de posiciones entre áreas?', a: 'Puede servir si las áreas tienen un tamaño y un trabajo parecidos, y si se compara lo de esta semana en lugar del acumulado del año. Cuando siempre gana la misma, es hora de cambiarla por una meta compartida.' },
			{ q: '¿Cuánto debería durar una prueba piloto?', a: 'Depende de cuánto se demore en aparecer lo que quieres ver. Un cambio en la forma de saludar se nota en días, y uno en la forma de dar feedback puede tomar meses. Lo que sí definimos antes es qué vamos a mirar y quién decide después.' }
		]
	},
	formacion: {
		title: '¿Cómo gamificar un curso para que la gente de verdad aprenda?',
		desc: 'Cómo diseñamos cursos gamificados con BEM: qué revisar en tu plataforma, qué dejar opcional, cuánto dejar fallar y por qué el juego no debería tocar la nota.',
		answer:
			'Para gamificar un curso con BEM empezamos por lo que tu estudiante debería poder hacer al terminar, y por lo que tendría que practicar (y fallar) para llegar ahí. De eso salen las misiones, los retos y la historia del curso. Los puntos y las insignias, que suelen ser lo primero que nos piden, los dejamos para el final, si es que hacen falta.',
		choice: {
			title: 'Empecemos por tu plataforma',
			intro: 'Moodle, Canvas o la que use tu institución decide buena parte de lo que vas a poder diseñar. ¿Cuál de estos problemas te suena?',
			options: [
				{
					label: 'Sólo hay un intento',
					head: 'Abre un espacio para equivocarse',
					text: 'En Celeste te mueres cientos de veces y vuelves a la misma pantalla en un segundo, por eso te atreves a saltar. Si en tu curso cada intento vale nota, tus estudiantes van a escoger siempre el camino seguro.',
					do: ['Pon un ensayo sin nota antes de cada entrega', 'Cuando alguien falle, dale una pista y déjalo volver', 'Califica la última versión en lugar de promediar los intentos'],
					topic: 'failure'
				},
				{
					label: 'Todos ven lo mismo',
					head: 'Mete las decisiones en la actividad',
					text: 'Cuando la plataforma no permite rutas distintas, el curso termina pareciéndose a una presentación muy larga con un quiz al final. Pero la decisión puede estar en el caso que les planteas o en el rol que le toca a cada quien, y para eso te alcanza con un PDF.',
					do: ['Plantea casos con dos salidas que se puedan defender', 'Pide que escojan antes de explicarles la teoría', 'Si necesitas un simulador, constrúyelo por fuera y enlázalo'],
					topic: 'learning'
				},
				{
					label: 'Cada semana arranca de cero',
					head: 'Que construyan algo que crezca',
					text: 'Lo rico de un juego de rol es abrir la hoja de tu personaje y ver todo lo que ha cambiado desde la primera sesión. Un proyecto al que cada semana se le agrega algo hace ese mismo trabajo, aunque la plataforma no guarde nada.',
					do: ['Escoge un producto que arranque la primera semana y se entregue en la última', 'Haz que cada unidad le agregue una pieza', 'Al final, pídeles que vuelvan a mirar su primera versión'],
					topic: 'loops'
				},
				{
					label: 'Nadie ve lo que hacen los demás',
					head: 'Abre un taller',
					text: 'Mucho de lo que uno aprende diseñando juegos lo aprende viendo cómo otra persona resolvió el mismo problema. Revisa tu plataforma, que seguramente trae una herramienta de taller o de revisión entre pares que está ahí sin usar.',
					do: ['Muestra las soluciones después de que lo hayan intentado', 'Pide un comentario útil sobre el trabajo de alguien más', 'Recoge los errores más comunes y llévalos a clase sin decir de quién son'],
					topic: 'feedback'
				}
			]
		},
		phasesTitle: 'Así diseñamos un curso',
		phases: [
			{ name: 'Revisamos la plataforma', text: 'Antes de prometer nada averiguamos qué aguanta: si permite rutas distintas, si recuerda lo que hizo cada quien, si deja reintentar, si abre contenidos según lo que ya hiciste, si puede preguntarte qué tan seguro estás de una respuesta y si deja ver el trabajo de otros.' },
			{ name: 'Convertimos el programa en misiones', text: 'Los objetivos del curso pasan a ser las misiones principales, las que hay que cumplir para aprobar. Las secundarias son opcionales de verdad y, como en cualquier RPG, en pantalla se ve cuál es cuál.' },
			{ name: 'Le armamos un mundo al contenido', text: 'Los conceptos se vuelven lugares, personajes o fuerzas que quieren cosas distintas. En un curso de ética, por ejemplo, cada corriente podría ser una facción que intenta quedarse contigo.' },
			{ name: 'Subimos la dificultad de a poco', text: 'Portal te enseña con salas muy simples y, cuando te das cuenta, estás resolviendo cosas que al comienzo te habrían parecido imposibles. Buscamos esa misma curva, con ejercicios cortos al principio, decisiones encadenadas después y cada vez menos ayuda.' },
			{ name: 'Diseñamos cada sesión', text: 'Arrancamos con un problema que enganche y dejamos que la tensión suba. La teoría entra cuando el grupo ya la está necesitando, y el cierre sirve para amarrar lo que pasó.' },
			{ name: 'Definimos cómo se evalúa', text: 'La nota sale de la rúbrica que ya tienes. Aparte, cada estudiante recibe información que le sirve para saber qué mejorar antes de la siguiente entrega.' },
			{ name: 'Lo jugamos en distintos zapatos', text: 'Recorremos el curso como alguien que va ganando, como alguien que acaba de fallar y como alguien que desapareció dos semanas. A cada quien hay que hablarle distinto.' }
		],
		avoid: [
			{ term: 'Ponerle puntos a la misma clase', text: 'El estudiante sigue sentado escuchando, igual que antes, y ahora además le toca llevar la cuenta.' },
			{ term: 'Lo opcional que no era opcional', text: 'Dices que la actividad es voluntaria, pero sin ella nadie saca cinco. Se dan cuenta muy rápido, y después cuesta mucho que te vuelvan a creer.' },
			{ term: 'Diseñar sin mirar la plataforma', text: 'Se promete un curso con rutas, decisiones y consecuencias, y a las dos semanas alguien descubre que el sistema de la institución no permite nada de eso.' }
		],
		faq: [
			{ q: '¿Tengo que cambiar de plataforma?', a: 'Casi nunca. Muchas plataformas institucionales ya dejan abrir contenidos por condiciones, permitir reintentos y mostrar trabajos entre compañeros, así que primero le sacamos el jugo a lo que hay. Construimos algo por fuera cuando la práctica lo pide, por ejemplo un simulador que haga cálculos en vivo.' },
			{ q: '¿En qué se diferencia de un webinar?', a: 'En un webinar tienes una hora para que alguien descubra algo y quiera saber más. En un curso tienes semanas para que aprenda a hacer algo que antes no podía, y eso toca practicarlo varias veces, cada vez un poco más difícil. Por eso las mecánicas de uno rara vez le sirven al otro.' },
			{ q: '¿Las misiones opcionales pueden dar puntos extra en la nota?', a: 'Nosotros no lo hacemos. Apenas una misión suma nota, quien está preocupado por el promedio siente que le toca hacerla. Nos funciona mejor que abra algo: un caso más difícil, una conversación con el docente o un material que los demás no han visto.' },
			{ q: '¿Qué pasa si mi institución exige rúbrica y nota?', a: 'Las usamos tal como están, con sus criterios y sus pesos. Lo que cambia es que cada criterio se le muestra al estudiante como un marcador aparte, para que además del número final vea en qué va bien y qué tiene que practicar.' },
			{ q: '¿Cuántos errores son normales en un curso?', a: 'Depende de lo que estés enseñando y del grupo. Quien aprende a calcular dosis tiene que terminar casi sin fallar, mientras que quien aprende a diagnosticar se va a equivocar siempre un poco. Hacemos un diagnóstico sin nota y, con ese resultado, le contamos al grupo cuánto esperamos que falle en cada etapa.' }
		]
	},
	eventos: {
		title: '¿Cómo gamificar un evento sin pelear con la agenda?',
		desc: 'Cómo diseñamos juegos para congresos, ferias, lanzamientos y team building: qué estructura le sirve a cada evento, cómo se opera en vivo y qué queda una semana después.',
		answer:
			'Diseñamos el juego encima de la agenda que ya tienes. Miramos qué debería estar haciendo la gente en cada momento (conocerse, preguntar, descansar) y escogemos una estructura según el tipo de evento. Las reglas se tienen que entender en un minuto, porque nadie va a leer un manual con el café en la mano, y siempre hay alguien del equipo en la sala para ayudar.',
		choice: {
			title: '¿Qué tipo de evento es?',
			intro: 'Para escoger la estructura miramos sobre todo cuánto dura y cómo se mueve la gente.',
			options: [
				{
					label: 'Varios días',
					head: 'Un misterio en los pasillos',
					text: 'La intriga vive en los descansos, en las filas y en los pasillos. Quien quiera la sigue, y quien vino sólo por las charlas no se pierde de nada.',
					do: ['Deja pistas que se resuelvan entre dos personas que no se conocen', 'Pon un hallazgo por día y un final para todos', 'Que ninguna charla dependa de haber jugado'],
					topic: 'goals'
				},
				{
					label: 'Un grupo cerrado',
					head: 'Una aventura por capítulos',
					text: 'Sirve para integraciones y jornadas internas, y se parece mucho a una partida de Dungeons & Dragons: todos viven la misma historia, y en cada capítulo el equipo practica algo que le hacía falta.',
					do: ['Con tres o cuatro capítulos es suficiente, si en cada uno cambia algo', 'Reparte roles que se necesiten entre sí', 'Guarda tiempo al final para que el grupo cuente lo que vivió'],
					topic: 'learning'
				},
				{
					label: 'Ventas o lanzamiento',
					head: 'Un torneo corto',
					text: 'Hay energía, poco tiempo y mucha gente a la que le encanta ganar. Piensa en Mario Kart, donde quien va de último en la recta final todavía cree que puede pasar algo.',
					do: ['Haz rondas breves con equipos parejos', 'Que la última ronda todavía pueda cambiar el resultado', 'Agrega un reconocimiento que no dependa del marcador'],
					topic: 'competition'
				},
				{
					label: 'Feria o exposición',
					head: 'Un mundo abierto',
					text: 'La gente entra, sale y se distrae, como en Zelda cuando ibas para el castillo y terminaste cocinando. El juego puede ayudarle a escoger qué ver y a tropezarse con algo que no estaba buscando.',
					do: ['Dale un pasaporte que siempre tenga a la vista, en papel o en el celular', 'Pon retos que se puedan empezar en cualquier punto', 'En las estaciones, pide conversar en vez de escanear'],
					topic: 'points'
				}
			]
		},
		phasesTitle: 'Así diseñamos un evento',
		phases: [
			{ name: 'Leemos la agenda', text: 'Pedimos la agenda, el plano del lugar y la lista de quienes van. Con eso marcamos qué debería pasar en cada franja, incluidas las filas y los almuerzos.' },
			{ name: 'Escribimos la historia y los roles', text: 'Definimos quién es la persona dentro del evento y qué vive desde que recibe la invitación hasta una semana después de volver a la casa.' },
			{ name: 'Diseñamos lo que se ve', text: 'El pasaporte, las señales y las pantallas tienen que explicarse solos. Si se arma una fila para preguntar cómo se juega, el error fue nuestro.' },
			{ name: 'Ajustamos la dificultad', text: 'Queremos que la gente se esfuerce en los retos. El código que no abre y el wifi caído son otro tipo de dificultad, y esa la quitamos.' },
			{ name: 'Preparamos al equipo', text: 'Dejamos listos los retos, los tiempos y a quienes van a dirigir el juego en la sala. También un plan para seguir jugando cuando se caiga internet, porque se va a caer.' }
		],
		avoid: [
			{ term: 'El juego que compite con las charlas', text: 'La gente tiene una sola cabeza. Si el reto pasa durante la conferencia, alguien se va a quedar hablando solo.' },
			{ term: 'La cacería de códigos QR', text: 'Todo el mundo corre de puesto en puesto escaneando y casi nadie conversa. En el informe se ve increíble.' },
			{ term: 'Terminar en la premiación', text: 'Aplausos, foto y a la semana nadie se acuerda. Lo que se llevan a la casa hay que diseñarlo desde el comienzo.' }
		],
		faq: [
			{ q: '¿Necesito una aplicación?', a: 'Muchas veces no. Un pasaporte de papel bien hecho no se queda sin batería, se ve sobre la mesa y hace que alguien pregunte qué es. La aplicación tiene sentido cuando hay que calcular algo en vivo o mostrar lo que está haciendo todo el público.' },
			{ q: '¿Y quien no quiere jugar?', a: 'Tiene que poder disfrutar el evento completo sin sentir que se perdió de algo. Si para entrar a una charla o a un almuerzo hay que haber jugado, ya lo volviste obligatorio.' },
			{ q: '¿Cuántas personas necesito para operarlo?', a: 'Depende del espacio y de cuántos retos haya al mismo tiempo. Como mínimo hace falta alguien que explique, resuelva dudas y pueda cambiar el ritmo, porque ningún evento sale exactamente como se planeó.' }
		]
	},
	marketing: {
		title: '¿Cómo gamificar una campaña para que la gente quiera jugarla?',
		desc: 'Cómo trabajamos campañas con BEM: qué juego cabe en cada canal, qué busca cada persona en la misma campaña y por qué no pagamos por compartir.',
		answer:
			'Miramos primero en qué canal está tu público y qué está haciendo ahí, porque nadie abre el correo con la misma cabeza con la que abre TikTok. Después escogemos un juego que quepa en ese momento y que además enseñe algo de tu producto. Si hay un premio, lo atamos a algo que valga, como una compra real. Compartir lo dejamos libre, para que quien comparta lo haga porque le gustó.',
		choice: {
			title: '¿Dónde está tu público?',
			intro: 'Un juego que funciona muy bien en un canal puede ser insoportable en otro. ¿Dónde vas a buscar a tu gente?',
			options: [
				{
					label: 'Instagram o TikTok',
					head: 'Un misterio de cinco segundos',
					text: 'La gente viene pasando el dedo y tú eres el siguiente video. Tiene que entender la pregunta de una mirada y querer saber la respuesta.',
					do: ['Haz una pregunta que se resuelva mirando', 'Pon a votar algo que de verdad cambie la siguiente pieza', 'Olvídate de los puntos, que aquí nadie los va a contar'],
					topic: 'feedback'
				},
				{
					label: 'YouTube',
					head: 'Un caso para resolver',
					text: 'Quien busca un video de veinte minutos quiere aprender a hacer algo. Ponle el problema al frente y déjalo escoger antes de mostrarle tu respuesta.',
					do: ['Plantea el caso y pide que pausen el video', 'Muestra dos soluciones y qué cambia entre ellas', 'Deja el siguiente nivel para el próximo video'],
					topic: 'learning'
				},
				{
					label: 'LinkedIn',
					head: 'Una decisión difícil',
					text: 'Aquí la gente quiere hacer mejor su trabajo y, seamos sinceros, también quiere que se note. Un caso corto en el que toca escoger entre dos males le da las dos cosas.',
					do: ['Usa una decisión real de su cargo, que cueste algo por los dos lados', 'Dale un resultado que pueda discutir con su equipo', 'Pide los datos después de haberle dado algo útil'],
					topic: 'goals'
				},
				{
					label: 'Correo',
					head: 'Una respuesta en un clic',
					text: 'Al correo uno entra para salir lo más rápido posible. Un juego que respeta eso cabe en una pregunta, y lo divertido es ver qué te contesta.',
					do: ['Haz una sola pregunta con respuesta inmediata', 'Usa lo que escogió para decidir qué le mandas después', 'Dile desde el comienzo cuántos correos son'],
					topic: 'loops'
				},
				{
					label: 'Foros y reseñas',
					head: 'Dales de qué hablar',
					text: 'Quien escribe buenas reseñas se juega su reputación en esa comunidad cada vez que publica. Le sirve mucho más un dato que nadie tenga que cualquier regalo tuyo.',
					do: ['Comparte pruebas o datos que no estén en la ficha', 'Responde las críticas con detalle', 'Nunca pagues por una opinión'],
					topic: 'incentives'
				}
			]
		},
		phasesTitle: 'Así trabajamos una campaña',
		phases: [
			{ name: 'Escogemos dónde va a vivir', text: 'Puede ser en redes, en una comunidad, en una conversación con una IA o en una plataforma propia. Revisamos quién la va a administrar y si el margen del producto da para eso.' },
			{ name: 'Leemos el canal', text: 'Miramos qué hace la gente ahí cuando nadie le está vendiendo nada, y qué le molesta. Muchas mecánicas se descartan en este punto.' },
			{ name: 'Separamos atraer de convencer', text: 'Para que alguien se detenga sirve algo sencillo y sorprendente. Para que confíe hay que dejarlo probar, comparar y sacar sus propias conclusiones.' },
			{ name: 'Definimos el recorrido', text: 'Una compra de impulso se decide en minutos. Una compra entre empresas pasa por varias personas durante varias semanas, y el juego tiene que aguantar todo ese camino.' },
			{ name: 'Escribimos la historia', text: 'El público influye y puede verlo. Si vota el lunes, la pieza del jueves tiene que haber cambiado.' },
			{ name: 'Pensamos en cada jugador', text: 'Quien compra, quien recomienda y quien publica están jugando cosas distintas dentro de la misma campaña.' },
			{ name: 'Hacemos cuentas', text: 'Si el premio cuesta dinero usamos un sorteo, y a quien más aporta le damos reconocimiento. Los referidos cuentan cuando hay una compra confirmada.' }
		],
		avoid: [
			{ term: 'Pagar por compartir', text: 'Te llenas de publicaciones de gente que quiere el sorteo. Y quien ya te recomendaba gratis empieza a preguntarse por qué no le han pagado.' },
			{ term: 'El juego que no habla del producto', text: 'Todo el mundo se divierte y nadie recuerda de quién era. Después de jugar, la persona debería saber algo más de lo que vendes.' },
			{ term: 'La ruleta de descuentos', text: 'Es muy fácil de poner, y a la segunda visita la gente ya sabe que basta con esperar el próximo giro para no pagar el precio completo.' }
		],
		faq: [
			{ q: '¿Cómo sé si el juego de una campaña vale la pena?', a: 'Hazte una pregunta: ¿alguien que no piensa comprarte nada lo jugaría? Si la respuesta es sí, ya tienes algo. Después toca mirar si quienes jugaron entienden mejor el producto y si compran más que quienes no lo hicieron.' },
			{ q: '¿Sirven los programas de referidos?', a: 'Sirven cuando el beneficio llega porque la otra persona compró y se quedó. Si pagas por contacto, te van a llegar contactos (y poco más). También hay que cuidar a quien recomienda, que quiere quedar bien con su amigo sin parecer vendedor.' },
			{ q: '¿Se puede usar una IA como canal de juego?', a: 'Sí. La marca comparte una instrucción y la persona juega una historia dentro de su propio asistente. Pide bastante más esfuerzo que ver un video, así que lo usaríamos con públicos que ya disfrutan trastear con estas herramientas.' }
		]
	},
	lealtad: {
		title: '¿Cómo diseñar un programa de lealtad que no dependa del descuento?',
		desc: 'Cómo diseñamos programas de lealtad con BEM: puntos que se gastan, niveles que no se pierden, beneficios que no son plata y temporadas que no le borran nada a nadie.',
		answer:
			'Separamos dos cosas que casi siempre vienen mezcladas: los puntos, que se gastan, y el nivel, que se queda contigo porque cuenta tu historia con la marca. Después armamos un catálogo corto donde haya algo más que rebajas, le damos a la gente razones para volver entre una compra y otra, y organizamos temporadas con cosas nuevas en las que nadie pierde lo que ya tenía.',
		choice: {
			title: '¿Qué te dicen tus clientes?',
			intro: 'Escoge la queja que más escuchas y te contamos por dónde empezaríamos.',
			options: [
				{
					label: '«Nunca alcanzo nada»',
					head: 'Acerca la primera meta',
					text: 'En un buen videojuego subes de nivel a los pocos minutos, y por eso le das una oportunidad. En muchos programas toca comprar durante meses antes de ver el primer beneficio, y para entonces ya nadie se acuerda de la tarjeta.',
					do: ['Pon un primer canje que se alcance en pocas compras', 'Muestra pedazos de lo que viene mientras se acerca', 'Dile cuánto le falta en compras, que los puntos no dicen nada'],
					topic: 'goals'
				},
				{
					label: '«No hay nada que quiera»',
					head: 'Ofrece algo que no sea plata',
					text: 'Entrar antes que los demás, votar una decisión, que te contesten rápido o crear algo con la marca. Muchas de estas cosas cuestan menos que un descuento, y a la competencia le queda más difícil copiarlas.',
					do: ['Escoge dos o tres que tu equipo pueda cumplir siempre', 'Pregúntales a tus clientes antes de producirlas', 'Si pones algo a votación, haz caso del resultado'],
					topic: 'incentives'
				},
				{
					label: '«Son demasiadas opciones»',
					head: 'Pon menos y ordénalas mejor',
					text: 'Comparar una licuadora con un bono de cine y unas maletas da pereza. Con cien artículos en el catálogo, mucha gente cierra la página y deja los puntos quietos.',
					do: ['Deja pocas opciones en cada rango de puntos', 'Agrúpalas según para qué sirven', 'Ten siempre algo útil para quien tiene poco'],
					topic: 'points'
				},
				{
					label: '«Sólo compran con descuento»',
					head: 'Dale otra razón para volver',
					text: 'Si lo único que ofrece el programa son rebajas, la gente aprende a esperarlas (yo haría lo mismo). El nivel puede dar prioridad, acceso y reconocimiento, que son cosas que ninguna rebaja da.',
					do: ['Guarda el dinero para unos pocos momentos especiales', 'Dale al nivel beneficios que no se puedan comprar', 'Mide cuántos vuelven cuando no hay promoción'],
					topic: 'metrics'
				}
			]
		},
		phasesTitle: 'Así diseñamos un programa de lealtad',
		phases: [
			{ name: 'Buscamos dónde se traba', text: 'Revisamos tres cosas: si hay demasiadas opciones, si no hay nada que provoque y si falta una eternidad para el primer canje.' },
			{ name: 'Armamos el catálogo', text: 'Usamos los siete drivers para revisar que haya algo para gente que busca cosas distintas. Sirven para ordenar el catálogo, y a los clientes no les ponemos etiqueta.' },
			{ name: 'Separamos la moneda del nivel', text: 'La moneda se gasta y el nivel se queda. Procuramos no pasar de tres monedas, porque a partir de ahí toca explicar el sistema con un diagrama.' },
			{ name: 'Llenamos la espera', text: 'Entre una compra y la siguiente pueden pasar semanas. Ir mostrando por partes lo que viene mantiene viva la conversación.' },
			{ name: 'Organizamos temporadas', text: 'Funcionan como en Fortnite: cada una trae cosas nuevas, tiene su propio puntaje y se acaba. Los puntos que la gente ya tenía siguen ahí.' },
			{ name: 'Usamos el azar con cuidado', text: 'Mostramos las probabilidades, no dejamos que nadie gaste sin límite y garantizamos un resultado después de cierto número de intentos (los videojuegos con sorteos lo llaman pity).' }
		],
		avoid: [
			{ term: 'Bajar a la gente de nivel', text: 'Imagina que vuelves a tu juego favorito después de unas vacaciones y tu personaje perdió diez niveles. Lo cierras, y eso que venías con ganas de volver.' },
			{ term: 'Los puntos que vencen sin avisar', text: 'Consigues una compra apurada y un cliente bravo. Si algo se va a acabar, dilo con tiempo.' },
			{ term: 'El sorteo sin reglas claras', text: 'La primera vez emociona. A la quinta, sin saber qué probabilidad tenía, la gente empieza a sospechar que nadie gana.' }
		],
		faq: [
			{ q: '¿Cuántos niveles debería tener mi programa?', a: 'Los que tus clientes puedan recordar sin mirar la página. Nos fijamos sobre todo en que cada uno cambie algo que se note en cómo tratas a la persona, porque si lo único distinto es el color de la tarjeta, nadie va a tener afán por subir.' },
			{ q: '¿Los puntos deberían vencerse?', a: 'Preferimos que no. Si necesitas que la gente vuelva a interesarse, usa temporadas con un puntaje aparte. Así hay un final emocionante cada tanto y a nadie se le borra lo que ya ganó.' },
			{ q: '¿Sirven los premios al azar?', a: 'Pueden agregar emoción si las probabilidades están a la vista, nadie puede gastar sin límite y después de varios intentos hay algo asegurado. Antes de lanzarlos revisa la ley de tu país, que cambia mucho de un lugar a otro.' }
		]
	},
	webinars: {
		title: '¿Cómo hacer un webinar en el que la gente no apague la cámara y se vaya?',
		desc: 'Cómo diseñamos webinars y clases en vivo con BEM: una pregunta que sorprenda, episodios cortos que escoge el público y un cierre que siempre alcanza a pasar.',
		answer:
			'Diseñamos el webinar para que la gente descubra algo y quede con ganas de más, porque en una hora no alcanza a aprenderlo todo. Abrimos con una pregunta cuya respuesta casi nadie espera. Después el público escoge qué ver entre varios episodios de unos doce minutos, un poco como en los libros de «elige tu propia aventura», y en cada uno toma una decisión y ve qué pasa. El tiempo del cierre queda apartado desde el comienzo.',
		choice: {
			title: '¿Qué se lleva quien se queda hasta el final?',
			intro: 'De eso dependen la herramienta que vas a usar y la forma de cerrar. ¿Qué le serviría más a tu público?',
			options: [
				{
					label: 'Su propio diagnóstico',
					head: 'Constrúyelo con sus respuestas',
					text: 'Cada decisión que toma durante la sesión va armando un perfil, y al final recibe algo que habla de su caso. Es difícil irse a la mitad cuando falta tu resultado.',
					do: ['Haz pocas preguntas, y que todas cambien el resultado', 'Cuéntale desde el comienzo qué va a recibir', 'Explica qué datos guardas y para qué'],
					topic: 'feedback'
				},
				{
					label: 'Una herramienta',
					head: 'Que la use antes de llevársela',
					text: 'Todos tenemos una carpeta llena de plantillas que nunca abrimos. Si la persona ya la probó con un ejemplo durante la sesión, es mucho más probable que la vuelva a usar.',
					do: ['Úsala en vivo con un caso sencillo', 'Entrégala lista para que cada quien ponga el suyo', 'Propón un primer paso que tome menos de diez minutos'],
					topic: 'learning'
				},
				{
					label: 'Algo para todos',
					head: 'Que lo desbloqueen en grupo',
					text: 'Cuando hay trescientas personas conectadas, uno siente que su respuesta da igual. Una meta común, como llegar a cierto número de votos, hace que cada respuesta cuente.',
					do: ['Pon una meta que se pueda alcanzar con la gente que va a llegar', 'Muestra el avance en pantalla', 'Ten pensado qué pasa si no se logra'],
					topic: 'goals'
				}
			]
		},
		phasesTitle: 'Así diseñamos un webinar',
		phases: [
			{ name: 'Buscamos la sorpresa', text: 'Tiene que ser algo que tu público da por cierto y que puede comprobar, ahí mismo, que no es tan así.' },
			{ name: 'Definimos qué se llevan', text: 'Puede ser un diagnóstico, una herramienta o un beneficio para todo el grupo. Lo anunciamos al comienzo y lo cumplimos.' },
			{ name: 'Repartimos el tiempo', text: 'En una hora caben tres episodios de unos doce minutos, a veces cuatro. Los últimos ocho o diez minutos son para el cierre y no los tocamos, así vayamos tarde.' },
			{ name: 'Escogemos la herramienta', text: 'Encuestas, chat, pizarra o una plataforma propia. Cada una permite hacer cosas distintas, así que la escogemos antes de inventar la dinámica.' },
			{ name: 'Diseñamos cada episodio', text: 'Planteamos un dilema, la gente decide, todos ven el resultado y lo explicamos en corto. Con eso escogen el siguiente.' }
		],
		avoid: [
			{ term: 'Una sola dinámica para toda la hora', text: 'Si no engancha en los primeros minutos, te quedan cincuenta y cinco con una sala que ya está mirando el correo.' },
			{ term: 'El guion en fila', text: 'Arrancas diez minutos tarde y lo que se pierde es el final, que era lo mejor. Con episodios quitas uno y el cierre queda completo.' },
			{ term: 'Querer enseñarlo todo', text: 'Una hora alcanza para que a alguien le den ganas de aprender algo. Para que lo domine necesitas un curso.' }
		],
		faq: [
			{ q: '¿Cada cuánto hay que pedirle algo al público?', a: 'En cada episodio de unos doce minutos ponemos al menos una decisión con un resultado que todos ven. Lo que hay que cuidar es que la respuesta cambie algo de lo que sigue, porque hacer clic por hacer clic cansa tanto como una presentación larga.' },
			{ q: '¿Y si nadie escoge el episodio más importante?', a: 'Pasa, y por eso la idea que nadie se puede perder la ponemos en dos episodios distintos. Así aparece aunque el público se vaya por otro lado, y quien vea los dos la va a entender mejor.' },
			{ q: '¿Funciona con poca gente?', a: 'Sí, y se conversa mucho más. Con diez personas una votación dice poco, así que es mejor preguntarles por qué escogieron lo que escogieron. Con cien, ver cómo se mueve la gráfica ya es parte del espectáculo.' }
		]
	}
};
