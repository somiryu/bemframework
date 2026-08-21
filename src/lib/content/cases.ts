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
				'Posicionar a una escuela de negocios ante decanos y directores de programa, con un único bloque oficial de 3 horas dentro de un congreso de 3 días — y sin competir con la agenda del anfitrión.',
			approach:
				'Una capa de misterio e investigación corriendo en paralelo al congreso. Siete roles, cada uno anclado a un driver distinto, para que perfiles de directivo muy diferentes encontraran su propia vía de entrada a la misma narrativa.',
			insight:
				'Cuando el tiempo oficial de contacto es mínimo, extender el bucle motivacional a los momentos no oficiales — pausas, pasillos — sostiene el enganche sin invadir la agenda de nadie.',
			status: 'Diseñado y ejecutado. Dos iteraciones documentadas.',
			detail: {
				context:
					'Una escuela de negocios y sus aliados querían posicionarse como referentes en gamificación organizacional dentro de un congreso sectorial, y generar networking B2B de alto valor. El problema: el congreso era de otro, la agenda estaba llena, y sólo tenían un bloque oficial de tres horas dentro de un evento de tres días.',
				audience:
					'Directivos de escuelas de negocios — decanos, vicedecanos y directores de programa. Audiencia de alta autoridad, tiempo muy limitado y bajo apetito por dinámicas infantilizadas.',
				blocks: [
					{
						label: 'Restricciones que definieron el diseño',
						items: [
							'Operar “por debajo” de una agenda ajena, sin interferir en sesiones de terceros.',
							'Diferenciarse frente a otras escuelas presentes en el mismo congreso.',
							'Evento internacional con limitaciones de viaje y logística, resuelto con un nivel de producción intermedio en lugar de infraestructura pesada.'
						]
					},
					{
						label: 'Arquitectura',
						items: [
							'Meta-estructura de juego de realidad alternativa: una capa de misterio e investigación en paralelo a la agenda oficial, con metáforas organizacionales y cifrados.',
							'Siete roles de participante, cada uno anclado a un driver distinto — de criptoarqueólogos a diplomáticos de la red — para que cada perfil de directivo encontrara su propia vía de enganche.',
							'Bucle asíncrono fuera del bloque oficial: desclasificar expedientes narrativos resolviendo retos ligados a los patrocinadores, con feedback cualitativo (fragmentos de historia) en vez de barras de progreso numéricas.',
							'Bucle inmersivo dentro del bloque de tres horas: co-creación en talleres progresivamente segmentados, con fallo no punitivo en cada iteración.'
						]
					},
					{
						label: 'La segunda iteración',
						items: [
							'Una revisión posterior simplificó el sistema original de puesto fijo y tres canales a un modelo más ligero: dos agentes de campo móviles, tarjetas de misión física y un árbol de progresión visual.',
							'Redujo la fricción logística sin perder la narrativa ni los roles ligados a driver — un ejemplo documentado de cómo iterar un diseño BEM en producción sin rehacer su arquitectura motivacional.'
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
				'Un evento interno de varios días en una multinacional de bebidas, con formato tradicional de conferencias y fatiga evidente, que debía generar compromiso real con el legado y los valores de la compañía.',
			approach:
				'Una expedición arqueológica narrativa: cuatro Órdenes atadas a valores corporativos y drivers distintos, pasaporte físico con coleccionables, y cinco capítulos que cierran en una ceremonia colectiva.',
			insight:
				'Un solo esquema narrativo fuerte con cuatro roles por driver permite que quien busca conexión humana y quien busca dominar la historia de marca se enganchen sin fragmentar el evento en actividades paralelas.',
			status: 'Diseño completo documentado como GDD. Ejecutado en el evento real.',
			detail: {
				context:
					'Un evento corporativo interno de varios días que tradicionalmente seguía el formato de compliance: agenda pesada de conferencias y asistencia pasiva. El encargo era convertirlo en una experiencia que registrara participación activa y aprendizaje real sobre la historia y los valores de la compañía.',
				audience:
					'Empleados y equipos internos de una multinacional de bebidas, reunidos en un formato presencial e híbrido de varios días.',
				blocks: [
					{
						label: 'Arquitectura',
						items: [
							'Género elegido: exploración arqueológica y aventura. Los participantes asumen el rol de agentes en una expedición de descubrimiento y protección del legado corporativo.',
							'Cuatro “Órdenes” narrativas, cada una vinculada a un valor de la compañía y a un driver distinto.',
							'Sobres confidenciales con pistas cifradas que exigían colaboración entre áreas para decodificarse.',
							'Emblemas de validación entregados entre participantes tras completar retos conjuntos — el reconocimiento venía de pares, no del sistema.'
						]
					},
					{
						label: 'Bucles',
						items: [
							'Bucle corto: reto físico o digital → validación in situ → calcomanía de progreso.',
							'Bucle largo: acumulación de coleccionables a lo largo de cinco capítulos narrativos alineados a los valores corporativos, culminando en un cierre ceremonial colectivo.',
							'Sistema físico-digital: pasaporte impreso de registro, calcomanías categorizadas por tipo, y una aplicación web para desbloquear fragmentos narrativos.'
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
				'Una plataforma de venta de boletos necesitaba un plan de afiliados para influenciadores sin caer en el modelo de comisión por venta, que ya estaba generando fatiga y desgastando la confianza de sus audiencias.',
			approach:
				'Los siete drivers mapeados a subarquetipos de afiliado, cada uno con metas y feedback propios: desde paneles limpios para el perfil estético hasta misiones de impacto social para quien se mueve por causa antes que por comisión.',
			insight:
				'El mismo comportamiento visible puede nacer de motivaciones opuestas. Descomponer al afiliado “genérico” por driver cambió por completo qué tipo de feedback resultaba efectivo con cada uno.',
			status:
				'Brief de diseño completo con matriz driver por driver. Implementación del cliente pendiente.',
			detail: {
				context:
					'Una plataforma de venta de boletos de conciertos quería un plan de afiliados que evitara el modelo transaccional genérico de comisión por venta. Ese modelo ya estaba produciendo fatiga en los creadores y deteriorando la confianza de sus audiencias.',
				audience:
					'Influenciadores y creadores de contenido de tamaños de audiencia muy distintos, actuando como afiliados de venta.',
				blocks: [
					{
						label: 'Los siete drivers, mapeados a perfiles de afiliado',
						items: [
							'Hedonismo — paneles limpios y plantillas visuales personalizables.',
							'Eficiencia — señales de comisión inmediata y tableros de conversión.',
							'Vinculación — metas colaborativas entre afiliados y feedback social humano, no automatizado.',
							'Maestría — retos calibrados y fallo interactivo con sugerencias, en vez de castigo por bajo desempeño.',
							'Descubrimiento — acceso anticipado a información exclusiva y herramientas tipo sandbox.',
							'Empoderamiento — clasificaciones segmentadas por nicho y desbloqueo de autonomía operativa: fijar descuentos propios, crear sub-redes.',
							'Identidad — misiones de impacto social, apoyo a artistas locales y causas, para quien se mueve por propósito antes que por comisión.'
						]
					},
					{
						label: 'La salvaguarda',
						items: [
							'El brief incorporó explícitamente la Ley de Goodhart: si el sistema medía sólo volumen bruto de clics, el diseño incentivaría spam.',
							'La mitigación fue combinar comisión directa con reputación y acceso exclusivo, para sostener comportamiento honesto en el tiempo en lugar de premiar el pico.'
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
				'Position a business school in front of deans and programme directors, with a single official 3-hour slot inside a 3-day conference — without competing against the host’s agenda.',
			approach:
				'A layer of mystery and investigation running parallel to the conference. Seven roles, each anchored to a different driver, so very different executive profiles could find their own way into the same narrative.',
			insight:
				'When official contact time is minimal, extending the motivational loop into unofficial moments — breaks, hallways — sustains engagement without invading anyone’s agenda.',
			status: 'Designed and executed. Two documented iterations.',
			detail: {
				context:
					'A business school and its partners wanted to position themselves as references in organisational gamification inside a sector conference, and generate high-value B2B networking. The problem: the conference was someone else’s, the agenda was full, and they had a single official three-hour block inside a three-day event.',
				audience:
					'Business school executives — deans, vice-deans and programme directors. High-authority audience, very limited time and low appetite for infantilised activities.',
				blocks: [
					{
						label: 'Constraints that shaped the design',
						items: [
							'Operate “underneath” someone else’s agenda, without interfering with third-party sessions.',
							'Stand out against other schools present at the same conference.',
							'International event with travel and logistics limits, solved with a mid-tier production level instead of heavy infrastructure.'
						]
					},
					{
						label: 'Architecture',
						items: [
							'Alternate reality game meta-structure: a layer of mystery and investigation parallel to the official agenda, using organisational metaphors and ciphers.',
							'Seven participant roles, each anchored to a different driver — from crypto-archaeologists to network diplomats — so each executive profile found their own way in.',
							'Asynchronous loop outside the official block: declassifying narrative files by solving sponsor-linked challenges, with qualitative feedback (story fragments) instead of numeric progress bars.',
							'Immersive loop inside the three-hour block: co-creation in progressively segmented workshops, with non-punitive failure at each iteration.'
						]
					},
					{
						label: 'The second iteration',
						items: [
							'A later revision simplified the original fixed-booth, three-channel system into something lighter: two mobile field agents, physical mission cards and a visual progression tree.',
							'It cut logistical friction without losing the narrative or the driver-bound roles — a documented example of iterating a BEM design in production without rebuilding its motivational architecture.'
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
				'A multi-day internal event at a beverage multinational, in traditional conference format with visible fatigue, that had to generate genuine commitment to the company’s legacy and values.',
			approach:
				'A narrative archaeological expedition: four Orders tied to corporate values and distinct drivers, a physical passport with collectibles, and five chapters closing in a collective ceremony.',
			insight:
				'One strong narrative frame with four driver-bound roles let the person seeking human connection and the person seeking to master the brand story both engage, without splitting the event into disconnected parallel activities.',
			status: 'Full design documented as a GDD. Executed at the real event.',
			detail: {
				context:
					'A multi-day internal corporate event that traditionally ran in compliance format: heavy conference agenda and passive attendance. The brief was to turn it into an experience that registered active participation and real learning about the company’s history and values.',
				audience:
					'Employees and internal teams of a beverage multinational, gathered in an on-site and hybrid multi-day format.',
				blocks: [
					{
						label: 'Architecture',
						items: [
							'Genre chosen: archaeological exploration and adventure. Participants act as agents on an expedition to discover and protect the corporate legacy.',
							'Four narrative “Orders”, each tied to a company value and a different driver.',
							'Confidential envelopes with ciphered clues that required cross-area collaboration to decode.',
							'Validation emblems handed between participants after completing joint challenges — recognition came from peers, not from the system.'
						]
					},
					{
						label: 'Loops',
						items: [
							'Short loop: physical or digital challenge → on-site validation → progress sticker.',
							'Long loop: accumulating collectibles across five narrative chapters aligned to corporate values, culminating in a collective closing ceremony.',
							'Physical-digital system: printed registration passport, stickers categorised by type, and a web app to unlock narrative fragments.'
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
				'A concert ticketing platform needed an affiliate plan for influencers without falling into the commission-per-sale model, which was already causing fatigue and eroding their audiences’ trust.',
			approach:
				'The seven drivers mapped to affiliate sub-archetypes, each with its own goals and feedback: from clean dashboards for the aesthetic profile to social-impact missions for those moved by cause before commission.',
			insight:
				'The same visible behaviour can come from opposite motivations. Breaking the “generic” affiliate down by driver completely changed what kind of feedback worked with each one.',
			status: 'Complete design brief with a driver-by-driver matrix. Client implementation pending.',
			detail: {
				context:
					'A concert ticketing platform wanted an affiliate plan that avoided the generic commission-per-sale model. That model was already producing creator fatigue and eroding their audiences’ trust.',
				audience:
					'Influencers and content creators with very different audience sizes, acting as sales affiliates.',
				blocks: [
					{
						label: 'The seven drivers, mapped to affiliate profiles',
						items: [
							'Hedonism — clean dashboards and customisable visual templates.',
							'Efficiency — immediate commission signals and conversion boards.',
							'Relatedness — collaborative goals between affiliates and human, non-automated social feedback.',
							'Mastery — calibrated challenges and interactive failure with suggestions, instead of punishment for low performance.',
							'Discovery — early access to exclusive information and sandbox-style tools.',
							'Empowerment — niche-segmented rankings and unlocking operational autonomy: setting own discounts, building sub-networks.',
							'Identity — social-impact missions supporting local artists and causes, for those moved by purpose before commission.'
						]
					},
					{
						label: 'The safeguard',
						items: [
							'The brief explicitly built in Goodhart’s Law: if the system measured only raw click volume, the design would incentivise spam.',
							'The mitigation was combining direct commission with reputation and exclusive access, to sustain honest behaviour over time instead of rewarding the spike.'
						]
					}
				]
			}
		}
	]
};
