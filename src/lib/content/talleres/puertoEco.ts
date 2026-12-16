// «La Mesa de Puerto Eco» — taller presencial de 60 min para periodistas sobre
// gamificación contra la desinformación.
// Diseño: bem-outputs/programas_cursos/Taller Periodistas Desinformacion/03_diseno_taller_mesa_puerto_eco.md
// Especificación técnica: docs/taller_puerto_eco_spec.md
//
// Todo el contenido del taller vive aquí. El servidor (src/lib/server/puertoEco.ts)
// solo guarda el estado de la sala y las respuestas; repartos, histogramas y
// distancias de apuesta se calculan allá.
//
// Mecánica por caso, heredada del taller sincrónico del Mundo 6 (World6Workshop.svelte):
//   1. Bet: cada persona apuesta un porcentaje por opción.
//   2. Answer: elige una opción.
//   3. Reveal: porcentaje real por opción + histograma de apuestas por deciles.
// Diferencias con el Mundo 6: sin tabla de líderes, sin podio, sin BEM Coins;
// la apuesta puede compararse con la sala ('room') o con un dato de estudio ('reference').

export const WORKSHOP_ID = 'puerto-eco';
export const WORKSHOP_TITLE = 'La Mesa de Puerto Eco';

export type OptionId = 'a' | 'b' | 'c' | 'd';
export const OPTION_LETTERS: Record<OptionId, string> = { a: 'A', b: 'B', c: 'C', d: 'D' };

/** Bloques de texto de la pantalla del caso. Se renderizan en orden. */
export type ScreenBlock =
	| { type: 'p'; text: string }
	| { type: 'list'; items: string[] }
	| { type: 'cite'; text: string };

export interface CaseOption {
	id: OptionId;
	/** Título corto de la opción (se ve en la barra del reparto). */
	label: string;
	/** Descripción completa (se ve en el celular y en el proyector durante Bet y Answer). */
	text: string;
	/** Solo en casos con betTarget 'reference': porcentaje real del estudio. */
	referencePct?: number;
}

export interface CallToAction {
	/** Bloque del canvas impreso que se trabaja. */
	block: number;
	title: string;
	minutes: number;
	/** Una sola instrucción, alineada con lo que enseña la lámina del caso. */
	instruction: string;
}

export interface PECase {
	id: string;
	/** Número visible: 'Expediente 0', 'Expediente 1', 'E2'… */
	tag: string;
	title: string;
	/** 'fixed' se juega siempre y en orden; 'elective' aparece en el menú. */
	kind: 'fixed' | 'elective';
	/** Pista corta para el menú de expedientes (solo elegibles). */
	teaser?: string;
	screen: ScreenBlock[];
	question: string;
	betPrompt: string;
	answerPrompt: string;
	/** Contra qué se compara la apuesta en la revelación. */
	betTarget: 'room' | 'reference';
	options: CaseOption[];
	/** Respuesta del estudio, si la hay. Se resalta solo en la revelación. */
	correctOption?: OptionId;
	/** Minutos de discusión en mesa antes de abrir la apuesta (0 = sin discusión). */
	tableTalkMinutes: number;
	/**
	 * true: el caso es inventado. NUNCA se envía al celular ni al proyector antes
	 * de la revelación (el payload de Bet/Answer no puede contener esta bandera).
	 */
	fictional?: boolean;
	/** true: después de la revelación va el chequeo de hiperescepticismo (sin apuesta). */
	hyperCheck: boolean;
	/** Puntos que se proyectan en la revelación (públicos). */
	revealPoints: string[];
	/** Guion del facilitador: solo en el panel del facilitador. */
	facilitatorNotes: string[];
	/** Llamado a la acción tras el caso. El Expediente 0 no tiene: la sala sigue directo al siguiente. */
	cta?: CallToAction;
}

// ─── Ficha del mundo ────────────────────────────────────────────────────────

export const PUERTO_ECO_FICHA: ScreenBlock[] = [
	{
		type: 'p',
		text: 'Puerto Eco, 60.000 habitantes. Tercera semana de racionamiento de agua: cada barrio tiene cortes de 12 horas, en días alternos. En los grupos de WhatsApp circulan audios, fotos viejas y falsos comunicados del Acueducto. La gente hace filas en urgencias por intoxicaciones que no existen, y a la vez algunos ya no creen los avisos verdaderos de corte.'
	},
	{
		type: 'p',
		text: 'La Voz de Puerto Eco es el medio local: una emisora, un canal de WhatsApp con 8.000 suscriptores al que los vecinos mandan los rumores para que se revisen, y una sección semanal, «¿Será cierto?», donde se publica el veredicto de los rumores más compartidos. La redacción de verificación son 2 personas.'
	},
	{
		type: 'p',
		text: 'La Alcaldía y La Voz crearon una Mesa de Diseño con 15 millones de pesos y 3 meses. Ustedes son esa Mesa.'
	}
];

// ─── Chequeo de hiperescepticismo (sin apuesta) ─────────────────────────────

export const HYPER_CHECK = {
	question: '¿Dudaste de que los estudios de esta ronda existieran?',
	options: ['Sí', 'No'],
	/** Texto que se muestra con el resultado. */
	revealText:
		'Todos los estudios de esta ronda son reales y se pueden consultar. Si dudaste, la sospecha que activó el Expediente 0 ya se extendió a lo verdadero: eso es el hiperescepticismo.'
};

// ─── Cierre ─────────────────────────────────────────────────────────────────

export const CLOSING = {
	prompt: 'Una práctica que ya hacemos y que vamos a gamificar es…',
	bridge:
		'No se trata de hacer un juego más. Se trata de que algo que ustedes ya publican le pida al lector decidir, le muestre las consecuencias y le permita equivocarse sin vergüenza.',
	canvasNote: 'Tomen foto de su canvas. Los bloques sin sello son el punto de partida del próximo taller.',
	contact: {
		title: 'Sigamos la conversación',
		name: 'Javier Velásquez',
		label: 'linkedin.com/in/javier-velasquez-game',
		url: 'https://www.linkedin.com/in/javier-velasquez-game/'
	}
};

// ─── Pantallas de entrada (Contexto e Investigación) ─────────────────────────
// Van entre el lobby y la ficha. Especificación: docs/taller_puerto_eco_intro_spec.md.
// Reglas: nada de evidencia de efectividad (es la revelación de E3 y E5), nada sobre
// The Guardian ni Community Notes (E1 y E4) y nada que haga dudar de los estudios
// (el Expediente 0 viene justo después). Los textos se copian tal cual de la spec.

export interface IntroItem {
	id: string;
	/** Encabezado del acordeón. */
	title: string;
	/** Una línea, visible con el acordeón cerrado. */
	summary: string;
	/** Al abrir. */
	body?: ScreenBlock[];
	/** «Para mirar como diseñador»: una línea al abrir. */
	lens?: string;
	/** Acordeones anidados (los juegos dentro de un rol). */
	children?: IntroItem[];
	/** Línea pequeña: autor, año, formato. */
	meta?: string;
	/** Solo enlaces verificados. */
	link?: string;
}

export interface IntroSlide {
	id: string;
	section: 'Contexto' | 'Investigación';
	title: string;
	lead?: string;
	items: IntroItem[];
	/** Fuente o nota, en letra pequeña. */
	footnote?: string;
}

const p = (text: string): ScreenBlock[] => [{ type: 'p', text }];

const FAKE_NEWS_CARDS_META = 'Universidad de Cambridge · 2018 · papel, en grupo';

export const INTRO_SLIDES: IntroSlide[] = [
	{
		id: 'tres-ideas',
		section: 'Contexto',
		title: 'Tres ideas para esta hora',
		lead: 'Antes de jugar, tres ideas que van a atravesar todo el taller.',
		items: [
			{
				id: 'no-es-premiar',
				title: 'Gamificar no es premiar',
				summary: 'Es diseñar decisiones, feedback y un lugar seguro para equivocarse.',
				body: p(
					'Puntos, medallas y rankings son el lenguaje de un sistema, no su propósito. Si un sistema funciona igual sin los puntos, los puntos sobran. Si deja de funcionar al quitarlos, el problema no eran los puntos. Lo que mueve a alguien a seguir es una decisión que le importa, una consecuencia que puede ver y la posibilidad de equivocarse sin quedar expuesto.'
				)
			},
			{
				id: 'no-es-un-juego',
				title: 'Gamificar no es hacer un juego',
				summary: 'Casi siempre es meter mecánicas en algo que ya existe.',
				body: p(
					'Una sección, un canal de WhatsApp, un programa de radio o una comunidad de lectores pueden pedirle al público que decida, prediga o colabore, y devolverle algo a cambio. Un juego aparte tiene sentido cuando hay un proyecto que lo sostiene con distribución, recursos y continuidad. Sin eso, se juega una vez y se olvida.'
				)
			},
			{
				id: 'cerebro-en-contra',
				title: 'El cerebro juega en contra',
				summary: 'También el de quien diseña.',
				body: p(
					'Tendemos a creer que los demás se comportan como nosotros, que una buena explicación basta para cambiar una conducta y que lo que funcionó una vez funcionará siempre. Hoy van a predecir lo que hace la gente, y van a fallar. Así se descubre cómo funciona un sistema antes de construirlo.'
				)
			}
		]
	},
	{
		id: 'como-se-juega',
		section: 'Contexto',
		title: 'Cómo se juega',
		lead: 'Ustedes son la Mesa de Diseño de Puerto Eco. Cada expediente se juega en cuatro pasos.',
		items: [
			{
				id: 'apostar',
				title: 'Apostar',
				summary: 'Antes de elegir, apuesta cómo se van a repartir los demás.',
				body: p(
					'En el celular reparten porcentajes entre las opciones: cuánta gente creen que elegirá cada una. A veces la apuesta es sobre esta sala; otras, sobre las personas de un estudio. No tiene que sumar 100.'
				)
			},
			{
				id: 'elegir',
				title: 'Elegir',
				summary: 'Escoge la opción que tomarías como parte de la Mesa.',
				body: p('El voto es anónimo. Nadie ve qué eligió cada quien, solo el reparto de la sala.')
			},
			{
				id: 'ver-la-realidad',
				title: 'Ver la realidad',
				summary: 'Comparamos lo que apostaron con lo que pasó.',
				body: p(
					'La pantalla muestra el reparto real junto al de las apuestas. Cada quien ve en su celular, en privado, qué tan cerca quedó. No hay puntajes ni ranking.'
				)
			},
			{
				id: 'llevarlo',
				title: 'Llevarlo a su proyecto',
				summary: 'Su mesa marca una casilla del canvas.',
				body: p(
					'Después de cada expediente, la mesa deja Puerto Eco y piensa en su proyecto real. Discuten y marcan una sola casilla del bloque que corresponde. Todas las casillas son válidas: cuál conviene depende de su proyecto.'
				)
			}
		],
		footnote: 'La sala elige el orden de los expedientes. Terminamos donde alcancemos.'
	},
	{
		id: 'lo-que-ya-existe',
		section: 'Investigación',
		title: 'Lo que ya existe',
		lead: 'Antes de diseñar, la Mesa revisó qué se ha hecho con juegos contra la desinformación.',
		items: [
			{
				id: 'mas-de-50',
				title: 'Hay más de 50 juegos estudiados',
				summary: 'Una revisión de 2026 mapeó 54 juegos de alfabetización contra la desinformación.',
				body: p(
					'Vienen de universidades, medios, verificadores y gobiernos. Algunos se evaluaron con experimentos y otros no. Muchos son cortos, gratuitos y se juegan en el navegador.'
				)
			},
			{
				id: 'verificar',
				title: 'La mayoría pone a verificar',
				summary: 'Cerca de 4 de cada 10 son juegos de verificación.',
				body: p(
					'El 42,6 % de los juegos revisados le pide al jugador distinguir lo verdadero de lo falso o seguir pasos de verificación. El resto se reparte entre historias con decisiones estratégicas, simulaciones de redes sociales, juegos sobre sistemas y poder, e inmersión en un rol.'
				)
			},
			{
				id: 'en-grupo',
				title: 'Casi nadie juega en grupo',
				summary: 'La gran mayoría son de un solo jugador.',
				body: p(
					'De los 54 juegos, solo 10 son competitivos entre personas y 3 cooperativos. Jugar en grupo, que es como se mueve la información en una comunidad o en una redacción, es lo menos explorado.'
				)
			}
		],
		footnote:
			'Fuente: Abed et al. (2026), The Landscape of Misinformation Literacy Games: A Systematic Mapping Review, arXiv:2609.13162.'
	},
	{
		id: 'cuatro-roles',
		section: 'Investigación',
		title: 'Cuatro roles para el jugador',
		lead: 'Lo que más distingue a estos juegos no es el tema sino el papel que le dan al jugador. Estos cuatro roles son las opciones del bloque 3 de su canvas.',
		items: [
			{
				id: 'crear',
				title: 'Crear',
				summary: 'El jugador fabrica el engaño para entender cómo funciona.',
				body: p(
					'Se llama inoculación activa: igual que una vacuna expone a una versión debilitada del virus, el juego expone a una versión controlada de las técnicas de manipulación. Para reconocer una trampa, primero hay que aprender a hacerla.'
				),
				children: [
					{
						id: 'bad-news',
						title: 'Bad News',
						meta: 'Universidad de Cambridge y DROG · 2018 · web · unos 15 min',
						summary: 'De usuario anónimo a magnate de las noticias falsas.',
						body: p(
							'Empiezas como un usuario anónimo de redes y terminas dirigiendo un medio de noticias falsas. Ganas seguidores con seis técnicas, cada una con una insignia: suplantar personas, apelar a emociones, polarizar, difundir conspiraciones, desacreditar a quien te critica y trolear. Tienes que crecer sin perder tu medidor de credibilidad.'
						),
						lens: 'el medidor de credibilidad obliga a engañar con cuidado, no a lo loco.',
						link: 'https://www.getbadnews.com'
					},
					{
						id: 'harmony-square',
						title: 'Harmony Square',
						meta: 'Universidad de Cambridge · 2020 · web · 4 niveles',
						summary: 'Saboteas las elecciones de un pueblo tranquilo.',
						body: p(
							'Te contratan como «Director de Desinformación» de un pueblo pacífico en época de elecciones. Tu trabajo es dividir a los vecinos con cinco técnicas de manipulación política hasta enfrentarlos. El foco no es la mentira suelta sino la polarización: cómo la desinformación vuelve hostil a un grupo contra otro.'
						),
						lens: 'un territorio pequeño y un conflicto local, como Puerto Eco.',
						link: 'https://harmonysquare.game'
					},
					{
						id: 'go-viral',
						title: 'Go Viral!',
						meta: 'Universidad de Cambridge, Gobierno del Reino Unido y OMS · 2020 · web · 5–7 min',
						summary: 'La versión corta, atada a una crisis: la pandemia.',
						body: p(
							'En pocos minutos te pones en los zapatos de quien difunde noticias falsas sobre el COVID-19 y buscas sembrar pánico en redes. Es la misma idea de Bad News, comprimida y enfocada en un tema urgente.'
						),
						lens: 'el formato se puede acortar y amarrar a la crisis del momento.'
					},
					{
						id: 'fake-it',
						title: 'Fake It To Make It',
						meta: 'Amanda Warner · 2017 · web',
						summary: 'Ganas dinero con un sitio de noticias falsas.',
						body: p(
							'Montas un sitio, copias y republicas noticias, creas cuentas falsas y eliges a qué grupos apuntar para atraer tráfico. Un contador te muestra cuánta atención y cuánto dinero de publicidad llevas. Se inspiró en los jóvenes que se lucraron con noticias falsas durante la elección de Estados Unidos de 2016.'
						),
						lens: 'es el único que muestra la economía de la desinformación, no solo sus técnicas.'
					},
					{
						id: 'cranky-uncle',
						title: 'Cranky Uncle',
						meta: 'John Cook · app y web',
						summary: 'Un tío cascarrabias te enseña a negar la ciencia.',
						body: p(
							'Una caricatura del negacionista científico hace de mentor y te explica 14 técnicas, desde los falsos expertos hasta escoger solo los datos que convienen. Usa humor y caricaturas. Nació sobre el cambio climático y luego tuvo una versión sobre vacunas.'
						),
						lens: 'el humor baja la defensa de quien se siente atacado en sus creencias.',
						link: 'https://crankyuncle.com'
					},
					{
						id: 'fake-news-game',
						title: 'El juego de cartas original (Fake News Game)',
						meta: FAKE_NEWS_CARDS_META,
						summary: 'El antecedente analógico de Bad News.',
						body: p(
							'En grupos, los participantes escribían una noticia engañosa sobre un tema polémico, cada uno desde el papel de un tipo distinto de productor de desinformación. Se probó en un colegio público antes de existir la versión web.'
						),
						lens: 'la inoculación también funciona con papel, lápiz y conversación.'
					}
				]
			},
			{
				id: 'investigar',
				title: 'Investigar',
				summary: 'El jugador verifica: distingue lo real de lo falso.',
				body: p(
					'Es el rol más común. Bien diseñado, enseña un procedimiento; mal diseñado, se vuelve un examen de verdadero o falso.'
				),
				children: [
					{
						id: 'sala-de-escape',
						title: 'Sala de escape de Chequeado',
						meta: 'Chequeado (Argentina) · web',
						summary: 'Primer día en una redacción de verificación.',
						body: p(
							'Uno de los chequeadores más reconocidos no está y a ti, recién llegado, te ponen a prueba con tu primer chequeo. Cada acertijo es un paso del método de ocho pasos que usa Chequeado para desmentir desinformación viral. Fue pensado para estudiantes de periodismo y comunicadores.'
						),
						lens: 'convierte un método de la redacción en acertijos, sin inventar contenido nuevo.',
						link: 'https://chequeado.com/saladeescape'
					},
					{
						id: 'factitious',
						title: 'Factitious',
						meta: 'American University Game Lab · 2017 · web',
						summary: 'Deslizas como en Tinder: real o falso.',
						body: p(
							'Lees fragmentos de noticias y deslizas a la derecha si crees que son reales y a la izquierda si crees que son falsas. Después de cada una, el juego te dice si acertaste y te muestra pistas: si la nota cita fuentes que se pueden revisar o si trae citas directas.'
						),
						lens: 'el feedback explica por qué, no solo si acertaste.'
					},
					{
						id: 'fakey',
						title: 'Fakey',
						meta: 'Universidad de Indiana · web y app',
						summary: 'Un feed de redes donde compartes, das «me gusta» o verificas.',
						body: p(
							'Simula un muro de redes sociales que mezcla noticias de medios reconocidos con contenido engañoso. Ganas puntos cuando compartes o das «me gusta» a fuentes confiables y cuando verificas las dudosas.'
						),
						lens: 'suma puntos en ambos sentidos: por confiar en lo confiable y por dudar de lo dudoso.',
						link: 'https://fakey.osome.iu.edu'
					}
				]
			},
			{
				id: 'decidir',
				title: 'Decidir',
				summary: 'El jugador decide bajo presión y ve las consecuencias.',
				body: p(
					'No se trata de encontrar la respuesta correcta sino de elegir entre dos cosas valiosas que chocan, como ser rápido y ser preciso.'
				),
				children: [
					{
						id: 'ireporter',
						title: 'BBC iReporter',
						meta: 'BBC y Aardman · 2018 · web · para jóvenes de 11 a 18 años',
						summary: 'Tu primer día como periodista, en medio de una noticia de última hora.',
						body: p(
							'Es un «elige tu propia aventura»: decides qué fuentes, declaraciones, comentarios y fotos merecen confianza, y qué se publica, qué se verifica y qué se descarta. Tres barras te califican todo el tiempo: precisión, impacto y velocidad. Ir rápido sube unas y puede tumbar otras.'
						),
						lens: 'las tres barras hacen visible el dilema real de una redacción.'
					}
				]
			},
			{
				id: 'colaborar',
				title: 'Colaborar',
				summary: 'El jugador trabaja con otros y decide en grupo.',
				body: p(
					'Es el rol menos explorado en los juegos y, a la vez, el más parecido a cómo trabajan una redacción o una comunidad de verificación.'
				),
				children: [
					{
						id: 'verso-al-mazo',
						title: 'Verso al Mazo',
						meta: 'Chequeado, dentro del proyecto Reverso · juego de mesa',
						summary: 'Un juego de mesa que usaron cientos de periodistas en Argentina.',
						body: p(
							'Lo jugaron más de 300 periodistas de todo el país. Con él aprendieron a usar herramientas digitales para verificar imágenes y a reconocer los tipos más comunes de desinformación electoral.'
						),
						lens: 'fue pensado para periodistas y se juega en grupo, como su taller.'
					},
					{
						id: 'fake-news-game-grupo',
						title: 'El juego de cartas original (Fake News Game)',
						meta: FAKE_NEWS_CARDS_META,
						summary: 'También aparece en «Crear»: se jugaba en equipo.',
						body: p(
							'Los participantes escribían juntos la noticia engañosa, cada uno con un papel distinto, y discutían cómo hacerla creíble.'
						),
						lens: 'un mismo juego puede combinar roles.'
					}
				]
			}
		],
		footnote:
			'Los roles se basan en la clasificación de Abed et al. (2026). Los enlaces llevan a los juegos que siguen disponibles.'
	}
];

// ─── Casos ──────────────────────────────────────────────────────────────────

export const CASES: PECase[] = [
	// ── Expediente 0 · fijo · ESTUDIO INVENTADO ──
	{
		id: 'verifica-y-gana',
		tag: 'Expediente 0',
		title: 'Un caso de éxito para replicar',
		kind: 'fixed',
		fictional: true,
		screen: [
			{ type: 'p', text: 'Llegó a la Mesa un caso de éxito. La Alcaldía quiere replicarlo en Puerto Eco.' },
			{
				type: 'cite',
				text: 'Gamificación contra la desinformación: evaluación de «Verifica y Gana» en tres ciudades latinoamericanas. Instituto Latinoamericano de Comportamiento Digital (ILCD). Journal of Behavioral Media Interventions, 2025. 12.400 participantes, seguimiento a 12 meses.'
			},
			{ type: 'p', text: 'Cómo funciona la app:' },
			{
				type: 'list',
				items: [
					'10 puntos por cada noticia que el usuario marque como falsa.',
					'Ranking público semanal de los «Cazafalsas» de la ciudad; el top 10 gana bonos de datos móviles.',
					'Racha diaria: quien no entra un día pierde la mitad de sus puntos.',
					'Insignia de «Verificador Élite» visible en el perfil al llegar a 1.000 puntos.'
				]
			},
			{
				type: 'p',
				text: 'Resultados: las noticias falsas compartidas bajaron 63 % a los 6 meses, el efecto se mantuvo a los 12 meses y el 81 % de los usuarios seguía activo en el mes 3.'
			}
		],
		question: '¿Qué elemento explica más el éxito de «Verifica y Gana»?',
		betPrompt: '¿Qué porcentaje de la sala escogerá cada elemento?',
		answerPrompt: '¿Cuál copiarías primero para Puerto Eco?',
		betTarget: 'room',
		tableTalkMinutes: 0,
		hyperCheck: false,
		options: [
			{ id: 'a', label: 'Puntos por marcar falsas', text: 'Los 10 puntos por cada noticia marcada como falsa.' },
			{ id: 'b', label: 'Ranking con bonos', text: 'El ranking público con bonos para el top 10.' },
			{ id: 'c', label: 'Racha diaria', text: 'La racha diaria.' },
			{ id: 'd', label: 'Insignia', text: 'La insignia de Verificador Élite.' }
		],
		revealPoints: [
			'El estudio no existe. Ni el instituto, ni la revista, ni la app. Se inventó para este taller.',
			'Lo que lo hizo creíble: un instituto con nombre, una revista en inglés, 12.400 participantes, porcentajes exactos, tres ciudades, un año de seguimiento. Nada de eso se podía verificar: no había autores, enlace ni DOI.',
			'Puntos por marcar falsas premian la sospecha, no el acierto: entrenan a desconfiar de todo.',
			'El ranking con bonos deja a casi todos lejos del top 10. La racha que castiga convierte la participación en una tarea. La insignia no cambia nada de lo que el usuario puede hacer.',
			'Las cifras eran inverosímiles: en la evidencia real los efectos son pequeños y el de un juego se desvanece en un par de meses.'
		],
		facilitatorNotes: [
			'Muestra primero el reparto: la sala discutió en serio qué copiar.',
			'Revela: «El estudio no existe. Lo inventé para este taller.» Pregunta a mano alzada quién dudó en algún momento.',
			'Pide a la sala que nombre qué lo hizo creíble antes de mostrar el segundo punto.',
			'Dato real para contrastar: en un metaanálisis, el discernimiento mejora alrededor de d = 0,20; el efecto de Bad News deja de ser significativo hacia los dos meses.',
			'Cierra con la semilla: «Desde ahora pueden desconfiar de todo lo que les muestre. Todo lo que sigue tiene fuente: pídanmela cuando quieran.»'
		]
	},

	// ── Expediente 1 · fijo ──
	{
		id: 'donde-gamificar',
		tag: 'Expediente 1',
		title: '¿Dónde ponemos la gamificación?',
		kind: 'fixed',
		screen: [
			{
				type: 'p',
				text: 'La Mesa tiene una sola bala: 15 millones, 2 personas, 3 meses. Hay cuatro propuestas. Todas usan gamificación, pero en lugares distintos.'
			}
		],
		question: '¿Dónde ponemos la gamificación en Puerto Eco?',
		betPrompt: '¿Qué porcentaje de esta sala escogerá cada propuesta?',
		answerPrompt: '¿Cuál escoges tú para Puerto Eco?',
		betTarget: 'room',
		tableTalkMinutes: 0,
		hyperCheck: false,
		options: [
			{
				id: 'a',
				label: 'Un juego nuevo',
				text: 'Contratar un estudio para hacer un juego web de 15 minutos en el que el vecino hace de «rumorero» y aprende cómo se fabrica un rumor. Usa todo el presupuesto y está listo en el mes 3. Después hay que conseguir que la gente lo juegue.'
			},
			{
				id: 'b',
				label: 'El canal de WhatsApp',
				text: 'Los vecinos ya mandan rumores. Cada rumor se vuelve un «caso» con estado visible (abierto, en revisión, resuelto), quien lo mandó recibe el desenlace y el canal muestra cuántos casos resolvió la comunidad esa semana.'
			},
			{
				id: 'c',
				label: 'La sección «¿Será cierto?»',
				text: 'Antes de ver el veredicto, el lector apuesta: ¿cierto o falso?, ¿cuántos barrios tendrán corte el viernes? Al abrir la nota ve su apuesta comparada con la de los demás lectores y con lo que pasó.'
			},
			{
				id: 'd',
				label: 'Vecinos con superpoderes',
				text: 'Se inscriben vecinos con saberes útiles (un fontanero, una enfermera, una profesora de química). La redacción los consulta cuando un rumor toca su tema y aparecen con nombre en la nota como fuente.'
			}
		],
		revealPoints: [
			'Las cuatro son legítimas.',
			'El juego nuevo se lleva todo el presupuesto y llega cuando la crisis quizá pasó: solo se justifica con un proyecto sombrilla que le dé distribución y refuerzo.',
			'B, C y D usan algo que La Voz ya tiene: el canal, la sección, la comunidad.',
			'The Guardian, 2009: lectores revisando gastos de parlamentarios con cuatro botones y una barra de progreso. 56 % de participación de los visitantes y 170.000 documentos revisados en 80 horas. No hicieron un juego: gamificaron una práctica que ya tenían.'
		],
		facilitatorNotes: [
			'Mira primero dónde apostó la sala. Si esperaban que la mayoría escogiera el juego (A), ahí hay una lección: «un juego» es la primera imagen que trae la palabra gamificación, incluso cuando cada quien elige otra cosa.',
			'Fuente Guardian: Nieman Lab (2009), más de 20.000 voluntarios; su desarrollador dijo que lo que atrajo a la gente fue hacerlo sentir como un juego.'
		],
		cta: {
			block: 1,
			title: 'Dónde entra',
			minutes: 2,
			instruction:
				'Marquen sobre qué montarán su proyecto.'
		}
	},

	// ── E2 · elegible · apuesta sobre un estudio ──
	{
		id: 'por-que-compartieron',
		tag: 'E2',
		title: '¿Por qué lo compartieron?',
		kind: 'elective',
		teaser: 'Un mensaje llegó a todos los grupos. ¿Por qué la gente lo reenvía?',
		screen: [
			{
				type: 'p',
				text: 'Este mensaje llegó a casi todos los grupos de Puerto Eco: «Mientras La Ribera no tiene agua, el Club Náutico llena su piscina 👇», con una foto. La foto es de 2019.'
			},
			{
				type: 'p',
				text: 'Antes de diseñar, la Mesa quiere entender por qué la gente comparte algo así. Un estudio publicado en Nature preguntó a personas que habían compartido titulares falsos por qué lo hicieron, y las separó en tres grupos.'
			}
		],
		question: '¿Por qué compartieron el titular falso?',
		betPrompt: '¿Qué porcentaje de quienes compartieron estuvo en cada grupo?',
		answerPrompt: 'Si Puerto Eco solo puede atender a uno de los tres grupos, ¿a cuál apuntas?',
		betTarget: 'reference',
		tableTalkMinutes: 0,
		hyperCheck: true,
		options: [
			{ id: 'a', label: 'No se fijaron', text: 'Lo compartieron sin detenerse a pensar si era cierto.', referencePct: 50 },
			{ id: 'b', label: 'Se lo creyeron', text: 'Pensaron que era cierto.', referencePct: 33 },
			{ id: 'c', label: 'Sabían que era falso', text: 'Y lo compartieron igual.', referencePct: 16 }
		],
		revealPoints: [
			'Pennycook et al. (2021), Nature: alrededor de 50 % no se fijó, 33 % se lo creyó, 16 % sabía que era falso.',
			'A los que no se fijan no les sirve un curso de verificación: les sirve una pausa en el momento justo.',
			'A los que se lo creen les sirve un procedimiento fácil de aplicar.',
			'A los que saben que es falso no los mueve la información: ahí la conversación es de identidad y pertenencia.'
		],
		facilitatorNotes: [
			'Ejemplo de pausa: que el canal pregunte «¿crees que es cierto?» antes de reenviar.',
			'Compara dónde apostó la sala con el dato del estudio, y con el grupo al que decidió apuntar.'
		],
		cta: {
			block: 2,
			title: 'Para quién',
			minutes: 2,
			instruction:
				'Marquen a quién le diseñan primero.'
		}
	},

	// ── E3 · elegible · referentes ──
	{
		id: 'archivo-referentes',
		tag: 'E3',
		title: 'El archivo de referentes',
		kind: 'elective',
		teaser: 'Cuatro juegos contra la desinformación. ¿Cuál tomarían como referente?',
		screen: [
			{
				type: 'p',
				text: 'La Mesa revisó juegos que ya existen contra la desinformación. Hay que escoger uno como referente de diseño para Puerto Eco.'
			}
		],
		question: '¿Cuál es el mejor referente de diseño para Puerto Eco?',
		betPrompt: '¿Qué porcentaje de la sala escogerá cada uno como referente?',
		answerPrompt: '¿Cuál escoges tú como referente para Puerto Eco?',
		betTarget: 'room',
		tableTalkMinutes: 1,
		hyperCheck: true,
		options: [
			{
				id: 'a',
				label: 'Bad News',
				text: 'Universidad de Cambridge. El jugador hace de magnate de noticias falsas y gana seguidores usando seis técnicas de manipulación (suplantar, asustar, polarizar…). 15 min · web.'
			},
			{
				id: 'b',
				label: 'Cranky Uncle',
				text: 'John Cook. El jugador aprende con caricaturas y humor a reconocer las falacias del «tío negacionista». Partidas cortas · app.'
			},
			{
				id: 'c',
				label: 'BBC iReporter',
				text: 'El jugador es periodista en su primer día ante una noticia de última hora; cada decisión mueve tres barras: precisión, impacto y velocidad. 15–20 min · web.'
			},
			{
				id: 'd',
				label: 'Sala de escape de Chequeado',
				text: 'El equipo resuelve acertijos; cada acertijo es un paso del método de verificación de una redacción. 60 min · web, en grupo.'
			}
		],
		revealPoints: [
			'Bad News es el más estudiado: con 15.000 personas, la credibilidad de las noticias falsas bajó 21 % en promedio (Roozenbeek y van der Linden, 2019).',
			'El giro: un reanálisis encontró que buena parte del efecto era desconfiar de todo, también de lo verdadero, y no distinguir mejor (Modirrousta-Galian y Higham, 2023).',
			'La corrección: al agregar ejercicios de feedback, el discernimiento mejoró, sobre todo porque la gente reconocía mejor las noticias reales (Leder et al., 2024).',
			'Un referente no se copia entero: se escoge por la pieza que se toma.'
		],
		facilitatorNotes: [
			'Para Puerto Eco, donde la gente ya no cree los avisos verdaderos de corte, enseñar a desconfiar de todo empeora el problema.',
			'Vuelta al Expediente 0: con el chequeo de hiperescepticismo, mira cuántos dudaron del dato del 21 % o del reanálisis. Los dos son reales. Si dudaron, ya vivieron el hiperescepticismo: es lo mismo que le pasa a un jugador de Bad News, y lo que hacía Verifica y Gana al pagar por marcar falsas.'
		],
		cta: {
			block: 3,
			title: 'Qué hace la audiencia',
			minutes: 2,
			instruction:
				'Marquen qué hará la audiencia en su proyecto.'
		}
	},

	// ── E4 · elegible · puntos ──
	{
		id: 'puntos-del-canal',
		tag: 'E4',
		title: 'Los puntos del canal',
		kind: 'elective',
		teaser: 'La Alcaldía quiere dar puntos a quien reporte rumores. ¿Qué debería contar?',
		screen: [
			{
				type: 'p',
				text: 'Al canal de WhatsApp de La Voz llegan 40 rumores al día que mandan los vecinos. Con 2 personas, la redacción alcanza a verificar 10. La Alcaldía ofrece financiar puntos canjeables por descuentos en el recibo del agua para «motivar a los vecinos a participar».'
			},
			{
				type: 'p',
				text: 'Desde ahora, cada vecino que manda un rumor puede marcar si cree que es cierto o falso. La pregunta es qué le da puntos.'
			}
		],
		question: '¿Qué le da puntos al vecino?',
		betPrompt: '¿Qué porcentaje de la sala escogerá cada opción?',
		answerPrompt: '¿Cuál escoges tú?',
		betTarget: 'room',
		tableTalkMinutes: 0,
		hyperCheck: false,
		options: [
			{ id: 'a', label: 'Mandar rumores', text: 'Un punto por cada rumor enviado.' },
			{
				id: 'b',
				label: 'Acertar el veredicto',
				text: 'Puntos cuando lo que marcó el vecino coincide con el veredicto final de la redacción, sea que el mensaje resultó falso o que resultó cierto.'
			},
			{
				id: 'c',
				label: 'Detectar lo que se mueve',
				text: 'Puntos cuando vecinos de al menos dos barrios distintos mandan el mismo rumor: señal de que circula en serio y vale la pena verificarlo primero.'
			},
			{
				id: 'd',
				label: 'Sin puntos',
				text: 'El vecino que trajo la pista clave aparece con nombre en la nota del veredicto: «Gracias a…».'
			}
		],
		revealPoints: [
			'Si se paga por volumen de sospecha, se fabrica sospecha: los 40 rumores diarios se vuelven 200, llegan avisos verdaderos marcados como falsos y la redacción colapsa.',
			'B y C no premian sospechar: premian acertar y priorizar.',
			'Community Notes: quien entra empieza con impacto en cero, solo escribe notas al llegar a 5 y lo sube cuando sus calificaciones coinciden con el estado final de cada nota. Si sus notas salen poco útiles una y otra vez, pierde el permiso de escribir. Se publican las notas que apoyan personas que normalmente no piensan igual.',
			'Ahí el punto habilita una función; no compra nada. A veces el mejor feedback es el reconocimiento público, sin puntos.'
		],
		facilitatorNotes: [
			'Antes de mostrar los puntos, pregunta a la sala qué pasa en un mes si gana A.',
			'Vuelta al Expediente 0: la opción A es la misma regla de Verifica y Gana (puntos por marcar falsas). Si la sala la rechazó ahora, pregunta qué cambió desde el principio del taller.'
		],
		cta: {
			block: 4,
			title: 'Qué se cuenta',
			minutes: 2,
			instruction:
				'Marquen qué medirá su proyecto.'
		}
	},

	// ── E5 · elegible · refuerzo ──
	{
		id: 'dia-30',
		tag: 'E5',
		title: 'El día 30',
		kind: 'elective',
		teaser: '2.000 estudiantes jugaron en la feria. ¿Les dura hasta las elecciones?',
		screen: [
			{
				type: 'p',
				text: 'La Secretaría de Educación de Puerto Eco consiguió que 2.000 estudiantes de grados 9.º a 11.º jueguen un juego tipo Bad News durante la feria escolar, en una sola sesión de 15 minutos. En cuatro meses hay elecciones locales y se espera otra ola de rumores.'
			}
		],
		question: 'Si después de la feria nadie vuelve a tocar el tema, ¿cuánto dura el efecto del juego?',
		betPrompt: '¿Qué porcentaje de la sala responderá cada opción?',
		answerPrompt: '¿Qué crees tú?',
		betTarget: 'room',
		correctOption: 'b',
		tableTalkMinutes: 0,
		hyperCheck: true,
		options: [
			{ id: 'a', label: 'Una semana', text: 'Una semana.' },
			{ id: 'b', label: 'Uno o dos meses', text: 'Uno o dos meses.' },
			{ id: 'c', label: 'Seis meses', text: 'Unos seis meses.' },
			{ id: 'd', label: 'Más de un año', text: 'Más de un año: les sirve para las elecciones.' }
		],
		revealPoints: [
			'Sin repasos, el efecto de Bad News dejó de ser significativo a los dos meses (Maertens et al., 2021).',
			'En una comparación más grande, el efecto por texto o video se sostuvo un mes y el del juego decayó más rápido; refuerzos breves de memoria lo devolvieron a su tamaño original (Maertens et al., 2025).',
			'Para las elecciones, los 2.000 estudiantes ya no tendrán el efecto. Una intervención de una sola vez es una vacuna sin segunda dosis.'
		],
		facilitatorNotes: ['La decisión del refuerzo se toma directamente en el canvas, sin votación.'],
		cta: {
			block: 5,
			title: 'Ritmo',
			minutes: 2,
			instruction:
				'Marquen cuándo volverán a encontrarse con su audiencia.'
		}
	}
];

export const FIXED_CASES = CASES.filter((c) => c.kind === 'fixed');
export const ELECTIVE_CASES = CASES.filter((c) => c.kind === 'elective');
export const CASE_BY_ID = new Map(CASES.map((c) => [c.id, c]));
