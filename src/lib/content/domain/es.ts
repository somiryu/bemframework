/* Páginas por dominio, español. Fuente: las siete metodologías del BEM Brain
   (metodologia_producto_digital_saas, metodologia_rrhh_bem,
   metodologia_clases_gamificadas, gamified_events_methodology,
   metodologia_mercadeo_bem, metodologia_lealtad_bem,
   gamified_webinars_methodology). Son hipótesis de diseño, sin cifras de
   resultados ni nombres de clientes. */
import type { DomainPage, DomainSlug } from './types';

export const domainEs: Record<DomainSlug, DomainPage> = {
	'producto-saas': {
		title: '¿Cómo se gamifica un producto digital?',
		desc: 'Método BEM para apps y SaaS: tres ritmos de uso, puntos que señalan acciones reales y ciclos que terminan donde termina el trabajo de la persona.',
		answer:
			'Se mira primero cada cuánto necesita la gente el producto. Uno que se usa para trabajar, uno que se usa a diario y uno que se abre dos veces al mes piden diseños distintos. El sistema acompaña acciones que ya existen, hace visible el avance y no inventa visitas que nadie necesita.',
		choice: {
			title: '¿Cada cuánto necesita la gente tu producto?',
			intro: 'Escoge el caso más parecido. La recomendación cambia bastante de uno a otro.',
			options: [
				{
					label: 'Mientras hace su trabajo',
					head: 'Sigue el ciclo del trabajo',
					text: 'Es el caso de un CRM o un editor de código. La persona entra cuando hay una venta, un error o una entrega, y el progreso debe medirse en esas unidades.',
					do: ['Mide por tarea terminada y no por día de conexión', 'Muestra qué función le habría ahorrado pasos en la tarea que acaba de cerrar', 'Deja las rachas diarias por fuera: el fin de semana también existe'],
					topic: 'loops'
				},
				{
					label: 'Un rato todos los días',
					head: 'Cuida el regreso',
					text: 'Es el caso de los idiomas o el ejercicio. La constancia sí produce el resultado, así que tiene sentido señalarla, siempre que cada visita enseñe o resuelva algo.',
					do: ['Sesiones cortas con un final claro', 'Señala que alguien volvió a tiempo para repasar, además de que volvió', 'Perdona una ausencia sin borrar lo construido'],
					topic: 'feedback'
				},
				{
					label: 'De vez en cuando, para resolver algo',
					head: 'Resuelve todo en una sesión',
					text: 'Es el caso de una reserva o un trámite. La mejor visita es corta. Aquí el juego ayuda a decidir y a saber cuánto falta, y no a volver mañana.',
					do: ['Muestra el avance dentro de la misma visita', 'Reduce las opciones a las que se pueden comparar', 'No pidas crear un hábito que no le sirve a nadie'],
					topic: 'goals'
				},
				{
					label: 'De vez en cuando, para crear',
					head: 'Invita a descubrir',
					text: 'Es el caso de una pizarra colaborativa o un editor de video. Entre un uso y otro la persona olvida lo que sabía. El sistema puede devolverle ese terreno y abrirle algo nuevo.',
					do: ['Ofrece un punto de partida según lo último que hizo', 'Muestra una posibilidad nueva por sesión', 'Deja ver lo que otras personas construyeron con lo mismo'],
					topic: 'onboarding'
				}
			]
		},
		phasesTitle: '¿Qué pasos sigue el diseño?',
		phases: [
			{ name: 'Clasificar el uso', text: 'Se define el ritmo real del producto con datos de uso, antes de proponer cualquier mecánica.' },
			{ name: 'Revisar qué se puede señalar', text: 'Los puntos por repetición sólo sirven para acciones que ya existen y que alguien haría de todas formas. Nunca para ayudar a otra persona.' },
			{ name: 'Escoger la medida', text: 'Sesión, día o tarea. Si la medida no coincide con el ritmo de uso, el sistema premia algo que el producto no necesita.' },
			{ name: 'Atar los puntos al recorrido', text: 'Cada punto marca un avance que la persona entiende. En aprendizaje, repasar a tiempo vale más que acumular minutos.' },
			{ name: 'Diseñar el ciclo de uso', text: 'Menos información por pantalla y más interacciones con sentido. Cada aviso trae algo que la persona quería saber.' }
		],
		avoid: [
			{ term: 'La racha obligatoria', text: 'Sirve a un producto diario. En uno de uso ocasional castiga a quien lo usa bien.' },
			{ term: 'La notificación vacía', text: 'Trae a la persona de vuelta sin tener nada que mostrarle. Cada una gasta un poco de confianza.' },
			{ term: 'Los puntos solos', text: 'Señalan repetición, pero no explican para qué. Necesitan una meta y algo que se pueda hacer con lo ganado.' }
		],
		faq: [
			{ q: '¿Conviene premiar que la gente entre todos los días?', a: 'Sólo si entrar a diario produce el resultado que la persona busca. En un producto de idiomas suele ser así. En uno de facturación, la visita diaria no le sirve a nadie y el número termina engañando al equipo.' },
			{ q: '¿Se pueden dar puntos por ayudar a otros usuarios?', a: 'BEM recomienda no hacerlo. Quien ayuda lo hace por sentirse útil o por pertenecer. Un pago pequeño puede convertir ese gesto en un trámite. Es mejor mostrar a quién le sirvió la ayuda.' },
			{ q: '¿Por dónde se empieza si el producto ya está en el mercado?', a: 'Por los datos de uso. Con ellos se ve si la persona se pierde al entrar, después de lograr algo o cuando deja de necesitarlo. Son tres problemas distintos y sólo los dos primeros se arreglan con diseño.' }
		]
	},
	rrhh: {
		title: '¿Cómo se gamifica la cultura de una empresa sin vigilar a la gente?',
		desc: 'Método BEM para recursos humanos: quién lidera, qué es voluntario, cuándo comparar áreas y cómo evitar que un tablero se convierta en látigo.',
		answer:
			'Se empieza por quien lidera y por lo que la gente puede decidir. Un tablero que muestra desempeño sin dar opciones se vive como vigilancia. BEM propone participación voluntaria por defecto, metas que cada área reconoce como suyas, comparaciones entre equipos parecidos y pilotos cortos con medidas acordadas antes de empezar.',
		choice: {
			title: '¿Qué papel va a tener quien lidera?',
			intro: 'Es la decisión que más pesa. Mientras más obligatorio sea el programa, más visible tiene que ser la participación de los líderes.',
			options: [
				{
					label: 'Dirigen el juego',
					head: 'Quien lidera facilita y ajusta',
					text: 'Funciona cuando los jefes conocen el trabajo de cerca. Proponen retos, leen lo que pasa y corrigen el sistema con su equipo.',
					do: ['Enseña a los líderes a conducir antes del lanzamiento', 'Dales margen para cambiar retos sin pedir permiso', 'Separa su papel de juego de la evaluación anual'],
					topic: 'ai-adoption'
				},
				{
					label: 'Juegan con su área',
					head: 'Quien lidera asume metas propias',
					text: 'El equipo ve que la regla es para todos. La meta de quien lidera es distinta y está a la vista.',
					do: ['Publica primero las metas de los líderes', 'Escoge metas que dependan de ellos, como quitar un obstáculo', 'Muestra también cuando no las cumplen'],
					topic: 'goals'
				},
				{
					label: 'Apoyan desde afuera',
					head: 'Cuenta con menor adopción',
					text: 'Aparecen en el lanzamiento y en la premiación. La gente lo nota y ajusta su esfuerzo. Puede servir para algo corto y ligero.',
					do: ['Reduce el alcance del primer piloto', 'Pide al menos una decisión visible, como liberar tiempo', 'No midas como si el compromiso fuera completo'],
					topic: 'metrics'
				},
				{
					label: 'No participan',
					head: 'Sólo si es individual y opcional',
					text: 'Un programa obligatorio sin líderes comunica que el problema es de los demás. Un reto personal y voluntario sí puede vivir sin ellos.',
					do: ['Déjalo por completo voluntario', 'Evita tablas entre áreas', 'Muestra el avance sólo a cada persona'],
					topic: 'competition'
				}
			]
		},
		phasesTitle: '¿Qué pasos sigue el diseño?',
		phases: [
			{ name: 'Acordar el patrocinio', text: 'Quién lidera, cuánto participa y qué va a hacer distinto. Sin esa respuesta no se dibuja ninguna mecánica.' },
			{ name: 'Ordenar metas y tableros', text: 'Un tablero claro es una condición mínima: informa y evita dudas. No motiva por sí solo, y no debe tratar a los adultos como niños.' },
			{ name: 'Dar opciones que valgan', text: 'La gente cambia lo ganado por autonomía: escoger un turno, un proyecto o un tema de formación. Alcanza para muchos y no sólo para el primer lugar.' },
			{ name: 'Decidir cómo se comparan', text: 'Colaboración dentro del área y competencia amistosa entre áreas comparables. Un equipo de cinco no compite con uno de cincuenta.' },
			{ name: 'Probar en ciclos cortos', text: 'Las medidas se acuerdan antes de empezar. También quién decide si el piloto sigue, cambia o se cierra.' }
		],
		avoid: [
			{ term: 'El látigo electrónico', text: 'Una pantalla que señala a los más lentos en público. Puede subir la velocidad, y con ella el miedo.' },
			{ term: 'Premiar la actividad', text: 'Contar conexiones, clics o consultas. La gente produce más clics y el trabajo sigue igual.' },
			{ term: 'El premio para tres', text: 'En la segunda semana ya se sabe quién gana. Los demás dejan de jugar.' }
		],
		faq: [
			{ q: '¿La participación debe ser obligatoria?', a: 'Por defecto, no. La excepción es una herramienta que todos tienen que usar para trabajar. En ese caso el sistema acompaña el aprendizaje, no castiga a quien va más despacio y no se usa para vigilar.' },
			{ q: '¿Sirve una tabla de posiciones entre áreas?', a: 'Sirve cuando las áreas se parecen en tamaño y en tipo de trabajo, y cuando se compara lo logrado esta semana. Si una siempre gana, la tabla deja de informar y conviene cambiarla por metas compartidas.' },
			{ q: '¿Cuánto debe durar un piloto?', a: 'No hay una duración estándar. Depende de cuánto tarda en verse la conducta que interesa. Lo que sí se fija antes es qué se va a mirar, con qué criterio y quién decide el siguiente paso.' }
		]
	},
	formacion: {
		title: '¿Cómo se gamifica un curso para que la gente aprenda a hacer?',
		desc: 'Método BEM para cursos y formación: revisar primero la plataforma, separar lo obligatorio de lo voluntario y diseñar sesiones donde se practica.',
		answer:
			'Un curso BEM se organiza alrededor de lo que la persona debe poder hacer al final. Primero se revisa qué permite la plataforma. Después se separa lo obligatorio de lo voluntario, se construyen sesiones donde se intenta, se falla y se corrige, y se evalúa con señales que explican el avance.',
		status: 'Esta metodología está en construcción. Nació de un curso para docentes que ya se dictó con participantes reales. Eso muestra que se puede llevar a la práctica, no que funcione mejor que otra, y sus pasos más nuevos todavía no se han probado juntos.',
		choice: {
			title: '¿Qué permite tu plataforma?',
			intro: 'La plataforma decide qué prácticas son posibles. Escoge la limitación que más te pesa.',
			options: [
				{
					label: 'No deja reintentar',
					head: 'Crea un lugar donde equivocarse no cueste',
					text: 'Si todo intento vale nota, nadie prueba nada arriesgado. La práctica necesita un espacio aparte de la calificación.',
					do: ['Abre un ensayo sin nota antes de cada entrega', 'Da una pista después del error y permite volver', 'Califica la última versión, no el promedio de los intentos'],
					topic: 'failure'
				},
				{
					label: 'Muestra lo mismo a todos',
					head: 'Pon la decisión en la actividad',
					text: 'Sin caminos distintos, el contenido se lee en fila. La decisión puede vivir en un caso, en un rol o en un material aparte.',
					do: ['Presenta casos con dos salidas defendibles', 'Pide escoger antes de explicar', 'Construye por fuera sólo lo que la práctica exige'],
					topic: 'learning'
				},
				{
					label: 'No recuerda lo que hice',
					head: 'Haz visible el recorrido',
					text: 'Si cada semana empieza en cero, no hay sensación de avance. Un producto que crece durante el curso puede guardar esa memoria.',
					do: ['Define algo que la persona construya de principio a fin', 'Cada unidad le agrega una pieza', 'Vuelve sobre la primera versión al terminar'],
					topic: 'loops'
				},
				{
					label: 'Nadie ve el trabajo de los demás',
					head: 'Abre un espacio de taller',
					text: 'Ver cómo otra persona resolvió lo mismo enseña y acompaña. Muchas plataformas ya traen una herramienta para esto y casi nadie la usa.',
					do: ['Publica soluciones después de intentar, no antes', 'Pide una observación útil sobre una solución ajena', 'Reúne los errores frecuentes sin nombrar a nadie'],
					topic: 'feedback'
				}
			]
		},
		phasesTitle: '¿Qué pasos propone el diseño?',
		phases: [
			{ name: 'Revisar la plataforma', text: 'Seis preguntas: si ramifica, si guarda estado, si condiciona por tiempo y acción, si recoge cuánta confianza tiene la persona, si deja reintentar y si muestra el trabajo de otros.' },
			{ name: 'Convertir el programa en metas', text: 'Una historia que une el curso, metas principales obligatorias y metas secundarias siempre voluntarias. La diferencia se ve en pantalla.' },
			{ name: 'Construir el mundo', text: 'Los conceptos del curso se vuelven lugares, personajes o fuerzas con un conflicto propio.' },
			{ name: 'Escalar la dificultad', text: 'Se entra con ejercicios cortos y de bajo riesgo. Después llegan decisiones que dependen unas de otras, y la ayuda se retira poco a poco.' },
			{ name: 'Diseñar la sesión', text: 'Enganche, tensión, descubrimiento, integración y cierre. La explicación llega cuando la persona ya la necesita.' },
			{ name: 'Evaluar con señales', text: 'La nota sale de la rúbrica de siempre y el juego no la toca. Al lado van medidas que la persona puede usar para mejorar.' },
			{ name: 'Revisar la emoción', text: 'Se comprueba qué siente quien acierta, quien falla y quien vuelve. El mismo mensaje no sirve para los tres.' }
		],
		avoid: [
			{ term: 'El barniz', text: 'La misma clase con puntos encima. La persona sigue escuchando y ahora también cuenta.' },
			{ term: 'El opcional falso', text: 'Una actividad «voluntaria» que termina definiendo la nota. Se descubre una vez y la confianza no vuelve.' },
			{ term: 'La mecánica sin revisar la plataforma', text: 'Se promete una experiencia que el sistema de la institución no puede sostener.' }
		],
		faq: [
			{ q: '¿Hace falta cambiar de plataforma?', a: 'Casi nunca. Muchas plataformas institucionales ya permiten caminos distintos, reintentos y trabajo visible. Conviene revisar eso primero y construir por fuera sólo lo que la práctica necesita, como un simulador con cálculo en vivo.' },
			{ q: '¿En qué se diferencia de un webinar?', a: 'En la meta y en el tiempo. Un webinar busca que alguien descubra algo en una sesión. Un curso busca que al final pueda hacer algo que antes no podía, y eso exige práctica repetida durante semanas.' },
			{ q: '¿Las actividades voluntarias deben dar puntos extra?', a: 'No: en un curso BEM el juego nunca da ni quita nota. Es mejor que abran algo, como un caso más difícil, una conversación o un material. Si dan nota, dejan de ser voluntarias para quien está preocupado por el promedio.' },
			{ q: '¿Qué hago si la institución exige una rúbrica y un número?', a: 'Se respetan tal como están. Cada criterio de la rúbrica se convierte en un marcador con nombre propio, sin tocar su peso, y la nota se entrega con el perfil por criterio. Así dos personas con el mismo número saben qué debe practicar cada una.' },
			{ q: '¿Cuántos errores son normales en un curso?', a: 'No hay un porcentaje que sirva para todos. Depende del tipo de competencia y del grupo: se hace un diagnóstico sin nota, se declara cuánto se espera fallar en cada etapa y se les cuenta a los estudiantes.' }
		]
	},
	eventos: {
		title: '¿Cómo se gamifica un evento sin estorbarle a la agenda?',
		desc: 'Método BEM para congresos, ferias, lanzamientos y team building: cuatro estructuras de juego, cinco momentos y un equipo que lo sostiene en vivo.',
		answer:
			'El juego se construye sobre la agenda y no al lado. Se define qué conducta importa en cada momento, se escoge una estructura según el tipo de evento y se diseña desde la invitación hasta lo que pasa una semana después. Las reglas se entienden en un minuto y alguien las sostiene en la sala.',
		choice: {
			title: '¿Qué tipo de evento es?',
			intro: 'La estructura del juego depende de cuánto dura y de cómo se mueve la gente.',
			options: [
				{
					label: 'Varios días',
					head: 'Un misterio que corre en paralelo',
					text: 'La intriga vive en los descansos y los pasillos. Quien quiere la sigue; quien no, asiste al evento completo sin perderse nada.',
					do: ['Deja pistas que se resuelven entre dos personas', 'Un hallazgo por jornada, con un final compartido', 'Nada del misterio es requisito para una charla'],
					topic: 'goals'
				},
				{
					label: 'Un grupo cerrado',
					head: 'Una aventura por capítulos',
					text: 'Funciona en integración de equipos y jornadas internas. Todos avanzan por la misma historia y cada capítulo pone a prueba algo que el equipo quiere practicar.',
					do: ['Tres o cuatro capítulos con un cambio claro entre uno y otro', 'Roles que se necesitan entre sí', 'Un cierre donde el grupo cuenta lo que pasó'],
					topic: 'learning'
				},
				{
					label: 'Ventas o lanzamiento',
					head: 'Un torneo corto',
					text: 'Hay energía, poco tiempo y gente a la que le gusta medirse. Los equipos deben tener opción de ganar hasta el final.',
					do: ['Rondas breves con equipos parejos', 'Una última ronda que todavía pueda cambiar el resultado', 'Un reconocimiento que no dependa del marcador'],
					topic: 'competition'
				},
				{
					label: 'Feria o exposición',
					head: 'Un mundo abierto',
					text: 'La gente entra y sale cuando quiere. El juego le ayuda a escoger qué ver y a encontrar lo que no estaba buscando.',
					do: ['Un pasaporte siempre visible, en papel o en el celular', 'Retos que se empiezan en cualquier punto', 'Estaciones que piden conversar, no escanear'],
					topic: 'points'
				}
			]
		},
		phasesTitle: '¿Qué pasos sigue el diseño?',
		phases: [
			{ name: 'Leer la agenda', text: 'Agenda, plano del lugar, público y restricciones. De ahí sale qué conducta importa en cada franja.' },
			{ name: 'Escribir la historia y los roles', text: 'Quién es la persona dentro del evento y cómo vive cinco momentos: expectativa, emoción, interacción, cierre y extensión.' },
			{ name: 'Diseñar lo que se ve', text: 'Pasaporte, señales y menús que se entienden sin explicación. Si hay que hacer fila para preguntar cómo se juega, algo falló.' },
			{ name: 'Ajustar metas y ciclos', text: 'La dificultad está en los retos. Nunca en la conexión, el código que no abre o la regla confusa.' },
			{ name: 'Preparar la operación', text: 'Un catálogo de retos, los tiempos y las personas que dirigen el juego en la sala. También un plan para seguir sin internet.' }
		],
		avoid: [
			{ term: 'El juego paralelo', text: 'Compite con las charlas por la misma atención. Uno de los dos pierde.' },
			{ term: 'Coleccionar códigos', text: 'La gente corre de puesto en puesto escaneando sin hablar con nadie. El número de visitas sube y las conversaciones bajan.' },
			{ term: 'Terminar con la premiación', text: 'Una semana después queda poco. La extensión se diseña antes: qué se lleva cada quien y qué puede hacer con eso.' }
		],
		faq: [
			{ q: '¿Hace falta una aplicación?', a: 'No siempre. Un pasaporte de papel bien diseñado funciona sin batería y se ve sobre la mesa. La aplicación se justifica cuando el juego necesita calcular algo en vivo o mostrar lo que hace todo el público.' },
			{ q: '¿Qué pasa con quien no quiere jugar?', a: 'Debe poder vivir el evento completo sin sentirse por fuera. El juego agrega una capa. Si una charla o un almuerzo dependen de participar, la capa dejó de ser voluntaria.' },
			{ q: '¿Cuántas personas se necesitan para operarlo?', a: 'Depende del espacio y del número de retos simultáneos. Lo que no puede faltar es alguien que explique, resuelva dudas y ajuste el ritmo, porque ningún evento ocurre como se planeó.' }
		]
	},
	marketing: {
		title: '¿Cómo se gamifica una campaña sin comprar clics?',
		desc: 'Método BEM para mercadeo: qué juego cabe en cada canal, quién participa además del comprador y qué acciones nunca conviene pagar.',
		answer:
			'Cada canal ya mueve a la gente de una forma y conviene trabajar a favor de eso. BEM define qué emoción y qué acción busca la campaña, escoge un juego que quepa en el canal y ata cualquier premio a algo valioso, como una compra real. Compartir y guardar se inspiran, no se pagan.',
		choice: {
			title: '¿Dónde está tu público?',
			intro: 'El mismo juego no funciona en todas partes. Cada canal tiene un ritmo y una razón para quedarse.',
			options: [
				{
					label: 'Instagram o TikTok',
					head: 'Un misterio de cinco segundos',
					text: 'La gente llega buscando descubrir algo o pasarla bien. La propuesta se entiende de una vez y da una respuesta pronto.',
					do: ['Una pregunta visual que se resuelve mirando', 'Una votación que cambia de verdad la siguiente pieza', 'Ningún sistema de puntos: el canal no lo sostiene'],
					topic: 'feedback'
				},
				{
					label: 'YouTube',
					head: 'Un reto de criterio',
					text: 'Quien busca un video largo quiere aprender a hacer algo. Ponlo a juzgar antes de mostrar la respuesta.',
					do: ['Plantea un caso y pide pausar', 'Muestra dos soluciones y qué cambia entre una y otra', 'Deja el siguiente nivel en el próximo video'],
					topic: 'learning'
				},
				{
					label: 'LinkedIn',
					head: 'Un simulador de decisiones',
					text: 'La gente quiere hacer mejor su trabajo y que se note. Un caso corto con una decisión difícil le da ambas cosas.',
					do: ['Una decisión real de su cargo, con costo en las dos salidas', 'Un resultado que se pueda discutir con el equipo', 'Pide datos después de dar algo útil'],
					topic: 'goals'
				},
				{
					label: 'Correo',
					head: 'Una respuesta en un clic',
					text: 'Nadie abre el correo para jugar. Lo abre para salir de él. El diseño respeta ese afán.',
					do: ['Una sola pregunta con respuesta inmediata', 'Lo que escoge la persona define lo que recibe después', 'Un final claro de la serie'],
					topic: 'loops'
				},
				{
					label: 'Foros y reseñas',
					head: 'Dale con qué lucirse',
					text: 'Quien escribe una buena reseña juega por su reputación en esa comunidad. Tu trabajo es darle información que valga la pena contar.',
					do: ['Comparte datos o pruebas que no estén en la ficha', 'Responde a las críticas con detalle', 'Nunca pagues una opinión'],
					topic: 'incentives'
				}
			]
		},
		phasesTitle: '¿Qué pasos sigue el diseño?',
		phases: [
			{ name: 'Escoger el tipo de interfaz', text: 'Redes, comunidad, conversación con una IA o plataforma propia. El esfuerzo de administrarlo tiene que caber en el margen del producto.' },
			{ name: 'Leer el canal', text: 'Qué busca la gente ahí y qué le molesta. De esa lectura sale la mecánica.' },
			{ name: 'Separar descubrir de confiar', text: 'Para atraer sirve algo sencillo y sorprendente. Para que confíen hace falta poder probar, comparar y juzgar.' },
			{ name: 'Definir la ruta', text: 'Una compra de impulso cabe en minutos. Una compra entre empresas pasa por varias personas y varias semanas.' },
			{ name: 'Escribir la historia', text: 'El público influye y se le nota. Si vota el lunes, la pieza del jueves cambia.' },
			{ name: 'Diseñar para varios jugadores', text: 'Quien compra, quien recomienda y quien publica buscan cosas distintas en la misma campaña.' },
			{ name: 'Cuidar la economía', text: 'Un sorteo si el premio cuesta dinero, reconocimiento para quien más aporta y nada a cambio de compartir. Los referidos se atan a una compra validada.' }
		],
		avoid: [
			{ term: 'Pagar por compartir', text: 'Llegan publicaciones sin convicción y gente interesada en el sorteo. Quien ya compartía por gusto empieza a preguntarse cuánto vale.' },
			{ term: 'El juego que no habla del producto', text: 'Divierte y nadie recuerda quién lo hizo. Jugar debería enseñar algo de lo que se vende.' },
			{ term: 'La ruleta de descuentos', text: 'Enseña a esperar el próximo giro. El precio completo empieza a parecer un error.' }
		],
		faq: [
			{ q: '¿Cómo se sabe si un juego de campaña vale la pena?', a: 'Hay una pregunta útil: si alguien que no piensa comprar ve esto, ¿le dan ganas de jugar? Después se mira si quienes jugaron entienden mejor el producto y si avanzan hacia la compra más que quienes no jugaron.' },
			{ q: '¿Sirven los programas de referidos?', a: 'Sirven cuando el beneficio depende de que la otra persona compre y se quede. Si se paga por cada contacto, llegan contactos. También conviene que quien recomienda quede bien con su amigo, y no como vendedor.' },
			{ q: '¿Se puede usar una IA como canal de juego?', a: 'Sí. La marca comparte una instrucción y la persona juega una historia dentro de su asistente. Exige más esfuerzo que mirar un video, así que funciona mejor con públicos que ya disfrutan explorar.' }
		]
	},
	lealtad: {
		title: '¿Cómo se diseña un programa de lealtad que no dependa del descuento?',
		desc: 'Método BEM para lealtad: separar puntos de nivel, ofrecer beneficios que no son plata y organizar temporadas sin borrarle nada a nadie.',
		answer:
			'Se separan dos cosas que suelen ir mezcladas. Los puntos se gastan y el nivel se conserva, porque cuenta la historia de la persona con la marca. A eso se suma un catálogo corto con beneficios que no son sólo dinero, señales durante la espera y temporadas que traen novedades sin quitar lo ganado.',
		choice: {
			title: '¿Qué le pasa a tu programa?',
			intro: 'Escoge la queja que más escuchas. Cada una apunta a una pieza distinta.',
			options: [
				{
					label: '«Nunca alcanzo nada»',
					head: 'Acorta la primera meta',
					text: 'La gente suma puntos durante meses sin ver nada. Un primer beneficio cercano y señales en el camino sostienen la espera.',
					do: ['Un primer canje alcanzable en pocas compras', 'Muestra pedazos de lo que viene mientras se acerca', 'Di cuánto falta en compras y no en puntos'],
					topic: 'goals'
				},
				{
					label: '«No hay nada que quiera»',
					head: 'Agrega beneficios que no son plata',
					text: 'Acceso anticipado, contenido exclusivo, voz y voto en una decisión, atención directa o crear algo con la marca. Suelen costar menos que un descuento y son más difíciles de copiar.',
					do: ['Escoge dos o tres que tu equipo pueda cumplir siempre', 'Pregunta a tus clientes antes de producirlos', 'Cumple lo prometido: una votación que no cambia nada hace daño'],
					topic: 'incentives'
				},
				{
					label: '«Son demasiadas opciones»',
					head: 'Ofrece menos y mejor ordenado',
					text: 'Un catálogo de cien artículos obliga a comparar cosas que no se parecen. Mucha gente cierra la página y guarda los puntos.',
					do: ['Pocas opciones por rango de puntos', 'Agrupa según para qué sirve cada una', 'Deja siempre algo útil para quien tiene poco'],
					topic: 'points'
				},
				{
					label: '«Sólo compran con descuento»',
					head: 'Deja de premiar el precio',
					text: 'Si lo único que da el programa es rebaja, la gente aprende a esperarla. El nivel puede dar cosas que ninguna rebaja da: prioridad, acceso y reconocimiento.',
					do: ['Reserva el dinero para momentos contados', 'Da al nivel beneficios propios que no se compran', 'Mide si vuelven sin promoción'],
					topic: 'metrics'
				}
			]
		},
		phasesTitle: '¿Qué pasos sigue el diseño?',
		phases: [
			{ name: 'Diagnosticar', text: 'Se buscan tres señales: demasiadas opciones, nada que interese y un camino muy largo hasta el primer canje.' },
			{ name: 'Armar el catálogo', text: 'Se organiza por lo que mueve a la gente. Los drivers ordenan el catálogo y nunca sirven para etiquetar clientes.' },
			{ name: 'Separar moneda y nivel', text: 'La moneda se gasta. El nivel no se gasta ni se pierde. Con más de tres monedas, casi nadie entiende el sistema.' },
			{ name: 'Tender puentes', text: 'Entre una compra y la siguiente hay semanas. Mostrar por partes lo que viene mantiene la conversación.' },
			{ name: 'Organizar temporadas', text: 'Cada temporada trae su propio puntaje y termina. Los puntos acumulados no se borran.' },
			{ name: 'Usar el azar con cuidado', text: 'Probabilidades a la vista, sin gasto directo ilimitado y con un resultado asegurado después de cierto número de intentos.' }
		],
		avoid: [
			{ term: 'Bajar de nivel', text: 'La persona siente que le quitaron algo suyo. Es un motivo para irse justo cuando empezaba a volver.' },
			{ term: 'Los puntos que vencen de sorpresa', text: 'Producen una compra apurada y un cliente molesto. Si algo termina, se anuncia con tiempo.' },
			{ term: 'El sorteo sin reglas', text: 'Cuando nadie sabe qué probabilidad tiene, la emoción dura poco y la desconfianza dura mucho.' }
		],
		faq: [
			{ q: '¿Cuántos niveles debe tener un programa?', a: 'Los que la gente pueda recordar. Importa más que cada uno cambie algo visible en el trato que recibe la persona. Un nivel que sólo cambia de color no da motivos para avanzar.' },
			{ q: '¿Los puntos deben vencer?', a: 'BEM recomienda no reiniciar la moneda. Si hace falta renovar el interés, se usan temporadas con un puntaje aparte. Así hay un cierre y nadie pierde lo que ya ganó.' },
			{ q: '¿Sirven los premios al azar?', a: 'Pueden agregar emoción si las probabilidades están a la vista y nadie gasta sin límite para repetir. También ayuda garantizar un resultado después de varios intentos. Conviene revisar la ley de cada país antes de lanzarlos.' }
		]
	},
	webinars: {
		title: '¿Cómo se mantiene la atención en un webinar?',
		desc: 'Método BEM para webinars y clases en vivo: episodios de doce minutos que escoge el público, un hallazgo temprano y un cierre protegido.',
		answer:
			'Se diseña para descubrir algo y no para enseñarlo todo. Una pregunta con respuesta inesperada abre la sesión. Después el público escoge entre episodios de unos doce minutos, cada uno con una decisión y su resultado. El cierre se reserva desde el comienzo y muestra qué puede hacer cada persona con lo que descubrió.',
		choice: {
			title: '¿Qué se lleva quien llega al final?',
			intro: 'El incentivo define la herramienta y el cierre. Escoge el que mejor va con tu público.',
			options: [
				{
					label: 'Su propio diagnóstico',
					head: 'Las respuestas construyen el resultado',
					text: 'Cada decisión de la sesión alimenta un perfil. Al final la persona recibe algo que habla de su caso.',
					do: ['Haz pocas preguntas, y que todas cambien el resultado', 'Di desde el comienzo qué va a recibir', 'Explica qué datos guardas y para qué'],
					topic: 'feedback'
				},
				{
					label: 'Una herramienta',
					head: 'La usa antes de llevársela',
					text: 'Una plantilla o una calculadora vale más cuando la persona ya la probó con un ejemplo durante la sesión.',
					do: ['Úsala en vivo con un caso sencillo', 'Entrégala lista para el caso propio', 'Muestra un primer paso que tome menos de diez minutos'],
					topic: 'learning'
				},
				{
					label: 'Algo para todos',
					head: 'El grupo lo desbloquea',
					text: 'Una meta común, como llegar a cierto número de respuestas, le da sentido a participar aunque uno sea uno entre cientos.',
					do: ['Una meta que se pueda alcanzar con el público real', 'Muestra el avance en pantalla', 'Ten listo qué pasa si no se logra'],
					topic: 'goals'
				}
			]
		},
		phasesTitle: '¿Qué pasos sigue el diseño?',
		phases: [
			{ name: 'Encontrar la sorpresa', text: 'Algo que el público da por cierto y no lo es. Debe poder comprobarlo durante la sesión.' },
			{ name: 'Definir el incentivo', text: 'Un diagnóstico, una herramienta o un beneficio para el grupo. Se anuncia al comienzo y se cumple.' },
			{ name: 'Repartir el tiempo', text: 'En una hora caben tres episodios de unos doce minutos, a veces cuatro. Los últimos ocho o diez minutos son del cierre y no se negocian.' },
			{ name: 'Escoger la herramienta', text: 'Encuesta, chat, pizarra o plataforma propia. Lo que la herramienta permite define la dinámica.' },
			{ name: 'Diseñar los ciclos', text: 'Un dilema, una decisión, un resultado que todos ven y una explicación corta. Después se escoge el siguiente episodio.' }
		],
		avoid: [
			{ term: 'Una sola dinámica larga', text: 'Si no conecta en los primeros minutos, ya no queda con qué recuperar la sala.' },
			{ term: 'El guion en fila', text: 'Un retraso al comienzo se come el final. Con episodios se quita uno y el cierre queda intacto.' },
			{ term: 'Entrenar antes de tiempo', text: 'Una hora alcanza para que alguien quiera aprender algo. Para dominarlo hace falta un curso.' }
		],
		faq: [
			{ q: '¿Cada cuánto hay que pedir participación?', a: 'Cada episodio de unos doce minutos lleva al menos una decisión con resultado visible. Pedir clics por pedirlos cansa igual que una presentación larga. La respuesta del público tiene que cambiar algo de lo que sigue.' },
			{ q: '¿Qué pasa si el público no escoge el episodio más importante?', a: 'La idea que nadie puede perderse se pone en dos episodios distintos. Así aparece aunque el público tome otro camino, y quien ve los dos la entiende desde otro ángulo.' },
			{ q: '¿Funciona con poca gente?', a: 'Sí, y permite conversar más. Con diez personas las votaciones dicen poco y sirve más pedir una razón. Con cien, el gráfico de respuestas se vuelve parte del espectáculo.' }
		]
	}
};
