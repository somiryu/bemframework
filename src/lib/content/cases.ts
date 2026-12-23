/* =========================================================================
   Casos de estudio
   =========================================================================
   Fuente: bem-mcp/bem-brain/wiki_brain/14_case_studies/

   Dos reglas que no se rompen:

   1. Ninguna cifra de resultado sin medición real detrás. Estos proyectos
      no tienen métricas publicables, así que el campo `status` dice hasta
      dónde llegó cada uno — incluido "implementación pendiente". Decir la
      verdad sobre el alcance es más creíble que un porcentaje inventado.
   2. Los clientes van anonimizados según lo acordado con ellos, aunque
      Javier sí pueda nombrarlos en su trayectoria general (ver `clients`
      en site.ts). Una cosa es "he trabajado con X" y otra "este diseño
      concreto es de X".

   `summary` alimenta la portada; `detail` la página /cases.
   ========================================================================= */

export interface CaseDetailBlock {
	label: string;
	items: string[];
}

export interface CaseStudy {
	slug: string;
	domain: string;
	title: string;
	/* Resumen para la portada */
	challenge: string;
	approach: string;
	insight: string;
	status: string;
	/* Profundidad para /cases */
	detail: {
		context: string;
		audience: string;
		blocks: CaseDetailBlock[];
	};
}

export const cases: Record<'es' | 'en', CaseStudy[]> = {
	es: [
		{
			slug: 'arg-congreso-b2b',
			domain: 'Eventos',
			title: 'Un juego de realidad alternativa dentro de un congreso ajeno',
			challenge:
				'Una escuela de negocios quería que la conocieran los decanos y directores de programa que iban a un congreso de tres días. Tenía un solo espacio oficial, de tres horas, y no podía competir con la agenda del anfitrión.',
			approach:
				'Armamos un misterio que corría en paralelo al congreso. Había siete roles, uno por cada driver, para que un decano muy analítico y otro que sólo quería conversar pudieran entrar a la misma historia por puertas distintas.',
			insight:
				'Si tienes muy poco tiempo oficial, las pausas y los pasillos son tuyos. Ahí siguió vivo el juego, sin quitarle un minuto a la agenda de nadie.',
			status: 'Lo diseñamos y se jugó. Hicimos dos versiones.',
			detail: {
				context:
					'Una escuela de negocios y sus aliados querían que en el congreso del sector los vieran como los que más saben de gamificación organizacional, y de paso conocer a mucha gente. El problema es que el congreso era de otro, la agenda ya estaba llena y tenían un solo espacio de tres horas en tres días.',
				audience:
					'Decanos, vicedecanos y directores de programa de escuelas de negocios. Gente con mucha autoridad, muy poco tiempo y ninguna paciencia para que la pongan a hacer una ronda de aplausos.',
				blocks: [
					{
						label: 'Con qué limitaciones empezamos',
						items: [
							'El juego tenía que correr por debajo de una agenda ajena, sin interrumpir las sesiones de nadie.',
							'Había otras escuelas en el mismo congreso, y la nuestra tenía que notarse.',
							'Era un evento internacional, con límites de viaje y de logística, así que escogimos una producción intermedia en lugar de montar algo pesado.'
						]
					},
					{
						label: 'Lo que construimos',
						items: [
							'Un juego de realidad alternativa que corría en paralelo al congreso, con un misterio, mensajes cifrados y metáforas sobre las organizaciones.',
							'Siete roles, uno por driver, que iban desde criptoarqueólogos hasta diplomáticos de la red, para que cada quien encontrara el suyo.',
							'Fuera del espacio oficial, la gente desclasificaba expedientes resolviendo retos ligados a los patrocinadores. El avance se veía en los pedazos de la historia que iban descubriendo, sin barras de progreso.',
							'En las tres horas oficiales hicimos talleres de cocreación en grupos cada vez más específicos, donde equivocarse servía para la siguiente ronda.'
						]
					},
					{
						label: 'La segunda versión',
						items: [
							'La primera versión tenía un puesto fijo y tres canales, y operarla era muy pesado. La cambiamos por dos agentes que se movían por el congreso, tarjetas de misión en papel y un árbol donde se veía el progreso.',
							'Quedó mucho más fácil de operar, y la historia y los siete roles siguieron intactos.'
						]
					}
				]
			}
		},
		{
			slug: 'evento-corporativo-narrativo',
			domain: 'Eventos',
			title: 'Convertir un evento de compliance en una expedición',
			challenge:
				'Una multinacional de bebidas tenía un evento interno de varios días, de esos con una conferencia detrás de otra, y a la gente ya se le notaba el cansancio. Querían que los asistentes conectaran de verdad con la historia y los valores de la compañía.',
			approach:
				'Lo volvimos una expedición arqueológica. Los asistentes se repartieron en cuatro Órdenes, cada una ligada a un valor de la empresa y a un driver, con un pasaporte físico, coleccionables y cinco capítulos que terminaban en una ceremonia entre todos.',
			insight:
				'Con una sola historia bien armada y cuatro roles alcanzó para gente muy distinta. Quien quería conocer a otras personas y quien quería saberse toda la historia de la marca jugaron el mismo juego, sin partir el evento en actividades sueltas.',
			status: 'Lo diseñamos completo y se jugó en el evento.',
			detail: {
				context:
					'La compañía hacía cada tanto un evento interno de varios días, con una agenda pesada de conferencias en la que la gente se sentaba a escuchar. Nos pidieron convertirlo en algo donde participaran de verdad y salieran conociendo la historia y los valores de la empresa.',
				audience:
					'Empleados de distintas áreas de una multinacional de bebidas, unos en el lugar y otros conectados.',
				blocks: [
					{
						label: 'Lo que construimos',
						items: [
							'Una aventura arqueológica, al estilo de Indiana Jones. Los participantes eran agentes de una expedición que tenía que encontrar y proteger el legado de la compañía.',
							'Cuatro Órdenes, cada una con un valor de la compañía y un driver distinto.',
							'Sobres confidenciales con pistas cifradas que sólo se podían resolver con gente de otras áreas.',
							'Emblemas que los participantes se entregaban entre ellos después de superar un reto juntos, de manera que el reconocimiento venía de un compañero.'
						]
					},
					{
						label: 'Cómo se jugaba',
						items: [
							'Cada reto, físico o digital, se validaba ahí mismo y dejaba una calcomanía en el pasaporte.',
							'Las calcomanías y los coleccionables se iban juntando durante cinco capítulos, hasta llegar a una ceremonia final con todo el grupo.',
							'El pasaporte era impreso, las calcomanías venían por categorías y una aplicación web iba abriendo pedazos de la historia.'
						]
					}
				]
			}
		},
		{
			slug: 'afiliados-conciertos',
			domain: 'Marketing y Demanda',
			title: 'Un plan de afiliados que no depende de la comisión',
			challenge:
				'Una plataforma de venta de boletas para conciertos necesitaba un plan de afiliados para influenciadores. El modelo de comisión por venta ya los tenía cansados, y sus audiencias empezaban a desconfiar.',
			approach:
				'Diseñamos un perfil de afiliado para cada uno de los siete drivers, con metas y feedback propios. A quien le importa la estética le tocó un panel limpio y bonito, y a quien se mueve por una causa, misiones de impacto social.',
			insight:
				'Dos influenciadores pueden publicar exactamente lo mismo por razones opuestas. Cuando dejamos de hablar del «afiliado» en general y los separamos por driver, cambió todo el feedback que les habíamos diseñado.',
			status:
				'Entregamos el diseño completo, driver por driver. Falta que el cliente lo implemente.',
			detail: {
				context:
					'Una plataforma de venta de boletas para conciertos quería un plan de afiliados distinto a la típica comisión por venta. Los creadores ya estaban cansados de ese modelo, y sus seguidores empezaban a desconfiar de cada recomendación.',
				audience:
					'Influenciadores y creadores de contenido con audiencias de tamaños muy distintos.',
				blocks: [
					{
						label: 'Qué le dimos a cada tipo de afiliado',
						items: [
							'Hedonismo: un panel limpio y plantillas que cada quien puede dejar a su gusto.',
							'Eficiencia: ver la comisión al instante y un tablero con lo que está convirtiendo.',
							'Vinculación: metas entre varios afiliados y mensajes escritos por personas.',
							'Maestría: retos a su nivel y, cuando algo no sale, sugerencias para el siguiente intento.',
							'Descubrimiento: información antes que nadie y herramientas para experimentar.',
							'Empoderamiento: clasificaciones dentro de su propio nicho y más libertad a medida que avanza, como fijar sus descuentos o armar su propia red.',
							'Identidad: misiones para apoyar a artistas locales y causas sociales, pensadas para quien necesita creer en lo que recomienda.'
						]
					},
					{
						label: 'Lo que quisimos evitar',
						items: [
							'Si sólo contábamos clics, íbamos a recibir spam. Es la famosa Ley de Goodhart: cuando una medida se vuelve la meta, deja de servir como medida.',
							'Por eso combinamos la comisión con reputación y acceso exclusivo, que se construyen con meses de recomendaciones honestas y se pierden con una semana de spam.'
						]
					}
				]
			}
		}
	],

	en: [
		{
			slug: 'arg-congreso-b2b',
			domain: 'Events',
			title: 'An alternate reality game inside someone else’s conference',
			challenge:
				'A business school wanted to be noticed by the deans and programme directors attending a three-day conference. It had one official slot of three hours, and it couldn’t compete with the host’s agenda.',
			approach:
				'We put together a mystery that ran alongside the conference. There were seven roles, one for each driver, so that a very analytical dean and another who just wanted to chat could walk into the same story through different doors.',
			insight:
				'If you have very little official time, the breaks and the hallways are yours. That is where the game stayed alive, without taking a minute from anybody’s agenda.',
			status: 'We designed it and it was played. We made two versions.',
			detail: {
				context:
					'A business school and its partners wanted people at their sector’s conference to see them as the ones who know most about gamification in organisations, and to meet a lot of people along the way. The trouble was that the conference belonged to someone else, the agenda was already full and they had a single three-hour slot in three days.',
				audience:
					'Deans, vice-deans and programme directors from business schools. People with a lot of authority, very little time and no patience at all for being asked to do a clapping circle.',
				blocks: [
					{
						label: 'The constraints we started with',
						items: [
							'The game had to run underneath someone else’s agenda, without interrupting anybody’s sessions.',
							'There were other schools at the same conference, and ours had to be noticed.',
							'It was an international event, with limits on travel and logistics, so we chose a mid-range production instead of building something heavy.'
						]
					},
					{
						label: 'What we built',
						items: [
							'An alternate reality game that ran alongside the conference, with a mystery, coded messages and metaphors about organisations.',
							'Seven roles, one per driver, that went from crypto-archaeologists to network diplomats, so that everyone could find their own.',
							'Outside the official slot, people declassified files by solving challenges linked to the sponsors. Progress showed in the pieces of the story they uncovered, with no progress bars.',
							'In the three official hours we ran co-creation workshops in more and more specific groups, where getting it wrong was useful for the next round.'
						]
					},
					{
						label: 'The second version',
						items: [
							'The first version had a fixed booth and three channels, and running it was hard work. We replaced it with two agents who moved around the conference, paper mission cards and a tree that showed progress.',
							'It became much easier to run, and the story and the seven roles stayed as they were.'
						]
					}
				]
			}
		},
		{
			slug: 'evento-corporativo-narrativo',
			domain: 'Events',
			title: 'Turning a compliance event into an expedition',
			challenge:
				'A beverage multinational had an internal event lasting several days, the kind with one talk after another, and people were visibly tired. They wanted attendees to really connect with the history and values of the company.',
			approach:
				'We turned it into an archaeological expedition. Attendees were split into four Orders, each tied to a company value and to a driver, with a physical passport, collectibles and five chapters that ended in a ceremony with everyone together.',
			insight:
				'One well-built story with four roles was enough for very different people. Those who wanted to meet others and those who wanted to know everything about the brand’s history played the same game, without splitting the event into loose activities.',
			status: 'We designed all of it and it was played at the event.',
			detail: {
				context:
					'The company held an internal event lasting several days, with a heavy agenda of talks where people sat and listened. They asked us to turn it into something where people really took part and left knowing the history and values of the company.',
				audience:
					'Employees from different areas of a beverage multinational, some on site and some connected.',
				blocks: [
					{
						label: 'What we built',
						items: [
							'An archaeological adventure, Indiana Jones style. Participants were agents on an expedition that had to find and protect the company’s legacy.',
							'Four Orders, each with a company value and a different driver.',
							'Confidential envelopes with coded clues that could only be solved with people from other areas.',
							'Emblems that participants gave each other after beating a challenge together, so the recognition came from a colleague.'
						]
					},
					{
						label: 'How it was played',
						items: [
							'Every challenge, physical or digital, was validated on the spot and left a sticker in the passport.',
							'Stickers and collectibles added up over five chapters, all the way to a final ceremony with the whole group.',
							'The passport was printed, the stickers came in categories and a web app opened up pieces of the story.'
						]
					}
				]
			}
		},
		{
			slug: 'afiliados-conciertos',
			domain: 'Marketing and Demand',
			title: 'An affiliate plan that does not depend on commission',
			challenge:
				'A concert ticketing platform needed an affiliate plan for influencers. The commission-per-sale model had already worn them out, and their audiences were starting to lose trust.',
			approach:
				'We designed an affiliate profile for each of the seven drivers, with its own goals and feedback. Those who care about aesthetics got a clean, good-looking dashboard, and those who are moved by a cause got social impact missions.',
			insight:
				'Two influencers can post exactly the same thing for opposite reasons. Once we stopped talking about “the affiliate” in general and separated them by driver, all the feedback we had designed for them changed.',
			status: 'We delivered the full design, driver by driver. The client still has to implement it.',
			detail: {
				context:
					'A concert ticketing platform wanted an affiliate plan different from the usual commission per sale. Creators were already tired of that model, and their followers were starting to distrust every recommendation.',
				audience:
					'Influencers and content creators with audiences of very different sizes.',
				blocks: [
					{
						label: 'What we gave each type of affiliate',
						items: [
							'Hedonism: a clean dashboard and templates everyone can adapt to their own taste.',
							'Efficiency: seeing the commission instantly, and a board with what is converting.',
							'Relatedness: goals shared by several affiliates and messages written by people.',
							'Mastery: challenges at their level and, when something doesn’t work out, suggestions for the next attempt.',
							'Discovery: information before anyone else and tools to experiment with.',
							'Empowerment: rankings within their own niche and more freedom as they move forward, like setting their discounts or building their own network.',
							'Identity: missions to support local artists and social causes, meant for people who need to believe in what they recommend.'
						]
					},
					{
						label: 'What we wanted to avoid',
						items: [
							'If we only counted clicks, we were going to get spam. It is the famous Goodhart’s Law: when a measure becomes the goal, it stops being a good measure.',
							'That is why we combined commission with reputation and exclusive access, which take months of honest recommendations to build and one week of spam to lose.'
						]
					}
				]
			}
		}
	]
};
