<!--
	Una idea por imagen. Cada una muestra lo que dice el texto que acompaña
	(un antes y un después, un proceso, un objeto) con palabras dentro y una
	frase debajo que dice qué se está viendo. Sustituye a las escenas de gente
	alrededor de mesas, que eran bonitas y no explicaban nada.

	Se reproduce una vez al entrar en pantalla y se queda en el estado final,
	que ya cuenta la idea completa: es también lo que ven quienes piden menos
	movimiento y lo que sirve el HTML sin JavaScript.

	Regla de color (codigo_cromatico_drivers): las fichas de persona llevan el
	color de la familia de su driver; todo lo demás, violetas y neutros.
-->
<script lang="ts" module>
	/** Pasos de cada idea. */
	const STEPS: Record<string, number> = {
		cinta: 5, dia90: 3, B: 5, E: 8, M: 5,
		diseno: 5, consultoria: 4, direccion: 5,
		'producto-saas': 3, rrhh: 4, formacion: 5, eventos: 4, marketing: 4, lealtad: 4, webinars: 4,
		'arg-congreso-b2b': 6, 'evento-corporativo-narrativo': 5, 'afiliados-conciertos': 7,
		P1: 5, P2: 3, P3: 5, P4: 5, P5: 5,
		'p-curso': 4, 'p-equipo': 4, 'p-app': 3, 'p-comunidad': 4
	};
	/* p: propósito · c: control/descubrir · v: vínculo/maestría · e: eficiencia/placer */
	const TONE = { p: '#7a6bbd', c: '#5fc06c', v: '#f8b45f', e: '#f0747a', n: '#b7b0cc' };
	const INK = { p: '#4a3d80', c: '#1d6529', v: '#8a4b00', e: '#a3222a', n: '#4f4968' };
	type K = keyof typeof TONE;

	const TEXT = {
		es: {
			again: 'Repetir la animación',
			cinta: { off: ['Se quitan', 'los puntos'], under: 'Lo que había debajo', axis: 'Semanas', cap: 'Cada vez hace falta un premio mayor para lograr el mismo movimiento. Al quitarlo queda lo que había debajo. Esquema ilustrativo.' },
			dia90: { a: 'Sólo premios', b: ['Un motivo', 'propio'], d60: 'Día 60', d90: 'Día 90', off: 'Sin premios', cap: 'El día 60 se apagan los premios. ¿Quién sigue ahí el 90? Esquema ilustrativo.' },
			B: { want: 'Quiero hacer mejor mi trabajo', chips: ['Medallas', 'Ranking', 'Sorteo', 'Ver mi avance'], cap: 'La persona quiere mejorar. Lo que no responde a eso se descarta, aunque esté bien hecho.' },
			E: { loop: ['Actúa', 'Recibe señal', 'Ajusta'], say: ['Muy a la izquierda', 'Casi: sube un poco', '¡En el centro!'], cap: 'Tres intentos: cada señal dice qué corregir, y el siguiente tiro sale mejor.' },
			M: { left: 'El sistema dice', pts: '1.240 puntos', right: 'La persona ya sabe', list: ['Escuchar una objeción', 'Decidir con datos', 'Enseñárselo a otro'], cap: 'El puntaje se queda en el sistema. Lo que la persona aprendió se va con ella.' },
			diseno: { doc: 'Documento de diseño', parts: ['Metas', 'Bucles', 'Feedback', 'Progresión'], done: 'Listo para construir', cap: 'Las cuatro partes del documento que recibe tu equipo.' },
			consultoria: { bars: ['Llega', 'Prueba', 'Practica', 'Vuelve', 'Invita'], brk: 'Aquí se rompe', fix: 'Con un cambio', cap: 'El diagnóstico muestra en qué paso se va la gente y qué cambio la trae de vuelta. Esquema ilustrativo.' },
			talleres: { alt: 'Mesa de trabajo con cartas escritas a mano, fichas hexagonales y cajas de papel con componentes', cap: 'Prototipos hechos a mano por participantes de un taller de diseño de juegos.' },
			direccion: { a: '¿Y un ranking?', b: 'Copiemos esa app', goal: 'Objetivo', cap: 'Cuando el proyecto se desvía detrás de una moda, alguien lo trae de vuelta al objetivo.' },
			'producto-saas': { rows: [['Hoy', 'Logra algo útil'], ['Esta semana', 'Descubre otra función'], ['En un mes', 'Vuelve por su cuenta']], cap: 'Cada momento pide algo distinto: empezar, explorar y quedarse.' },
			rrhh: { a: 'Vigilar', aq: '¿Por qué tardaste?', b: 'Acompañar', bq: '¿Qué te frena?', br: 'Me falta un dato', cap: 'El mismo seguimiento con otra pregunta, y la persona contesta.' },
			formacion: { w: 'Sem.', self: 'A solas', group: 'En grupo', items: ['Leer', 'Probar', 'Corregir', 'Mostrar'], cap: 'Unas semanas a solas y otras en grupo. Cada una prepara la siguiente.' },
			eventos: { m: 'Tu misión', q: 'Encuentra a quien ya resolvió lo que a ti te cuesta', a: '¿Tú cómo hiciste?', ok: 'Misión cumplida', cap: 'Una misión convierte un pasillo de desconocidos en una conversación.' },
			marketing: { spam: ['¡Oferta!', '¡Última hora!', '¡Oferta!'], q: '¿Qué tipo de líder eres?', go: 'Ver mi resultado', cap: 'Un mensaje que se borra, o un reto que dan ganas de abrir.' },
			lealtad: { a: 'Por el descuento', b: 'Porque participa', end: 'Fin del descuento', cap: 'Cada punto es una visita. Cuando se acaba el descuento se ve quién tenía otro motivo. Esquema ilustrativo.' },
			webinars: { q: '¿Qué harías tú?', o: ['Esperar', 'Preguntar'], cap: 'Cada pocos minutos la sala decide algo, y quien presenta responde a eso.' },
			'arg-congreso-b2b': { a: 'Agenda del congreso', b: 'El juego', talk: 'Charla', brk: 'Pausa', clue: 'Pista', live: 'Taller en vivo', cap: 'El juego ocupa las pausas y los pasillos, sin tocar la agenda oficial.' },
			'evento-corporativo-narrativo': { cap: 'Cartas coleccionables diseñadas para este evento.' , alt: 'Cinco cartas ilustradas: una runa flotante, una runa de piedra, un monolito, una brújula y un reloj de bolsillo' },
			'afiliados-conciertos': { act: 'Comparte el enlace', rows: [['p', 'Propósito', 'Hoy ayudaste a una banda local'], ['c', 'Control', 'Ya puedes fijar tu propio descuento'], ['v', 'Vínculo', 'Tu grupo llegó a la meta'], ['e', 'Placer', 'Tu plantilla nueva quedó lista'], ['e', 'Eficiencia', 'Comisión de hoy: ya la ves'], ['v', 'Maestría', 'Prueba este cambio en tu próximo video'], ['c', 'Descubrir', 'Te enteras antes que nadie']], cap: 'La misma acción recibe siete respuestas distintas, una por motivo.' },
			P1: { docs: ['Mecánicas y ciclos', 'Feedback y atención', 'Progreso', 'Interfaz', 'Analítica'], cap: 'Cinco entregables, uno tras otro, hasta tener la arquitectura completa.' },
			P2: { lv: ['Experimento', 'A la medida', 'Completa'], alt: 'Tres piezas: una ficha dibujada con marcador, un robot de una app y una carta ilustrada', cap: 'Tres niveles de producción, con piezas reales de proyectos distintos.' },
			P3: { st: ['Diagnóstico', 'Diseño', 'Arte', 'Piloto', 'Lanzamiento'], cap: 'Un solo equipo acompaña las cinco etapas. El piloto va antes de escalar.' },
			P4: { m: 'Mes', fix: 'Ajuste', cap: 'Cada mes se mira el uso real y se ajusta una pieza. Esquema ilustrativo.' },
			P5: { doc: 'Propuesta técnica', rows: ['Alcance', 'Supuestos', 'Entregables', 'Cronograma'], ok: 'Aprobada', cap: 'El alcance por escrito, con el detalle que pide un comité de compras.' },
			'p-curso': { l: 'Lección 3 de 12', out: 'No ha vuelto', cap: '' },
			'p-equipo': { f: 'Revisión', u: 'Uso de la herramienta', cap: '' },
			'p-app': { t: 'Antes de empezar', f: ['Nombre', 'Cargo', 'Teléfono', 'Empresa', 'Ciudad'], b: 'Paso 1 de 9', cap: '' },
			'p-comunidad': { who: 'Organización', p: ['¡Bienvenidos!', '¿Quién se presenta?', '¿Hay alguien?'], z: '0 respuestas', cap: '' }
		},
		en: {
			again: 'Replay the animation',
			cinta: { off: ['Points', 'removed'], under: 'What was underneath', axis: 'Weeks', cap: 'Each time it takes a bigger prize to get the same movement. Remove it and you see what was underneath. Illustrative sketch.' },
			dia90: { a: 'Prizes only', b: ['A reason', 'of their own'], d60: 'Day 60', d90: 'Day 90', off: 'No prizes', cap: 'On day 60 the prizes are switched off. Who is still there on day 90? Illustrative sketch.' },
			B: { want: 'I want to do my job better', chips: ['Badges', 'Ranking', 'Raffle', 'See my progress'], cap: 'This person wants to improve. Whatever does not answer that is discarded, however well made.' },
			E: { loop: ['Act', 'Get a signal', 'Adjust'], say: ['Too far left', 'Close: a little higher', 'Bullseye!'], cap: 'Three attempts: each signal says what to correct, and the next shot is better.' },
			M: { left: 'The system says', pts: '1,240 points', right: 'The person can now', list: ['Hear out an objection', 'Decide with data', 'Teach someone else'], cap: 'The score stays in the system. What the person learned leaves with them.' },
			diseno: { doc: 'Design document', parts: ['Goals', 'Loops', 'Feedback', 'Progression'], done: 'Ready to build', cap: 'The four parts of the document your team receives.' },
			consultoria: { bars: ['Arrive', 'Try', 'Practise', 'Return', 'Invite'], brk: 'It breaks here', fix: 'After one change', cap: 'The diagnosis shows at which step people leave and which change brings them back. Illustrative sketch.' },
			talleres: { alt: 'Worktable with handwritten cards, hexagonal tiles and paper trays of components', cap: 'Handmade prototypes by participants in a game design workshop.' },
			direccion: { a: 'How about a ranking?', b: 'Let’s copy that app', goal: 'Goal', cap: 'When the project drifts after a fad, someone brings it back to the goal.' },
			'producto-saas': { rows: [['Today', 'Get something useful done'], ['This week', 'Discover another feature'], ['In a month', 'Come back unprompted']], cap: 'Each moment asks for something different: starting, exploring and staying.' },
			rrhh: { a: 'Watching', aq: 'Why did it take so long?', b: 'Supporting', bq: 'What is in your way?', br: 'I’m missing a figure', cap: 'The same follow-up with a different question, and the person answers.' },
			formacion: { w: 'Week', self: 'Alone', group: 'Together', items: ['Read', 'Try', 'Correct', 'Show'], cap: 'Some weeks alone, others with the group. Each one prepares the next.' },
			eventos: { m: 'Your mission', q: 'Find someone who has solved what you find hard', a: 'How did you do it?', ok: 'Mission complete', cap: 'One mission turns a corridor of strangers into a conversation.' },
			marketing: { spam: ['Sale!', 'Last chance!', 'Sale!'], q: 'What kind of leader are you?', go: 'See my result', cap: 'A message people delete, or a challenge they want to open.' },
			lealtad: { a: 'For the discount', b: 'To take part', end: 'Discount ends', cap: 'Each dot is a visit. When the discount ends you see who had another reason. Illustrative sketch.' },
			webinars: { q: 'What would you do?', o: ['Wait', 'Ask'], cap: 'Every few minutes the room decides something, and the presenter responds to it.' },
			'arg-congreso-b2b': { a: 'Congress agenda', b: 'The game', talk: 'Talk', brk: 'Break', clue: 'Clue', live: 'Live workshop', cap: 'The game lives in the breaks and corridors, without touching the official agenda.' },
			'evento-corporativo-narrativo': { cap: 'Collectible cards designed for this event.', alt: 'Five illustrated cards: a floating rune, a stone rune, a monolith, a compass and a pocket watch' },
			'afiliados-conciertos': { act: 'Share the link', rows: [['p', 'Purpose', 'You helped a local band today'], ['c', 'Control', 'You can now set your own discount'], ['v', 'Bonds', 'Your group reached its goal'], ['e', 'Pleasure', 'Your new template is ready'], ['e', 'Efficiency', 'Today’s commission, right away'], ['v', 'Mastery', 'Try this change in your next video'], ['c', 'Discovery', 'You hear it before anyone else']], cap: 'The same action gets seven different responses, one per motive.' },
			P1: { docs: ['Mechanics and cycles', 'Feedback and attention', 'Progress', 'Interface', 'Analytics'], cap: 'Five deliverables, one after another, until the architecture is complete.' },
			P2: { lv: ['Experiment', 'Tailored', 'Complete'], alt: 'Three pieces: a tile drawn with a marker, a robot from an app and an illustrated card', cap: 'Three production levels, shown with real pieces from different projects.' },
			P3: { st: ['Diagnosis', 'Design', 'Art', 'Pilot', 'Launch'], cap: 'One team stays through all five stages. The pilot comes before scaling.' },
			P4: { m: 'Month', fix: 'Change', cap: 'Each month we look at real use and adjust one piece. Illustrative sketch.' },
			P5: { doc: 'Technical proposal', rows: ['Scope', 'Assumptions', 'Deliverables', 'Schedule'], ok: 'Approved', cap: 'The scope in writing, with the detail a purchasing committee asks for.' },
			'p-curso': { l: 'Lesson 3 of 12', out: 'Never came back', cap: '' },
			'p-equipo': { f: 'Check', u: 'Use of the tool', cap: '' },
			'p-app': { t: 'Before you start', f: ['Name', 'Role', 'Phone', 'Company', 'City'], b: 'Step 1 of 9', cap: '' },
			'p-comunidad': { who: 'Organisers', p: ['Welcome, everyone!', 'Who goes first?', 'Anybody there?'], z: '0 replies', cap: '' }
		}
	};
</script>

<script lang="ts">
	import { onDestroy, onMount } from 'svelte';

	let {
		id,
		lang = 'es',
		caption = true,
		replay = true
	}: { id: string; lang?: 'es' | 'en'; caption?: boolean; replay?: boolean } = $props();

	const n = $derived(STEPS[id] ?? 0);
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const L = $derived((TEXT[lang] as any)[id]);
	const slow = $derived(id === 'E' ? 1050 : id === 'afiliados-conciertos' ? 1500 : 1150);

	let s = $state(99);
	let root: HTMLElement;
	let timer: ReturnType<typeof setTimeout>;

	function next() {
		s += 1;
		if (s < n) timer = setTimeout(next, slow);
	}
	function start() {
		clearTimeout(timer);
		s = 0;
		timer = setTimeout(next, 500);
	}
	onMount(() => {
		if (!n || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (root.getBoundingClientRect().top > innerHeight) s = 0;
		const io = new IntersectionObserver(
			([e]) => {
				if (!e.isIntersecting) return;
				io.disconnect();
				start();
			},
			{ threshold: 0.55 }
		);
		io.observe(root);
		return () => io.disconnect();
	});
	onDestroy(() => clearTimeout(timer));

	/* Dirección: recorrido de la ficha. */
	const WAY = [[44, 150], [160, 74], [246, 150], [330, 226], [404, 150]];
	const way = $derived(WAY[Math.min(s, 4)]);
	const STOPS = [[76, 92], [240, 92], [404, 92], [322, 218], [140, 218]];
	const stop = $derived(STOPS[Math.max(0, Math.min(s, 5) - 1)]);
	const shot = $derived(s >= 7 ? 2 : s >= 4 ? 1 : 0);
	const turn = $derived(s > 8 ? 1 : s < 1 ? -1 : (s - 1) % 3);
	const who = $derived(Math.max(0, Math.min(s, 7) - 1));
</script>

{#snippet meep(k: K, on = true)}
	<svg class="meep" class:on viewBox="0 0 40 40" style="--k:{TONE[k]}"><path d="M20 3a6.500 6.500 0 0 1 5.600 9.800C30 14 38 17.500 38 21.500c0 2.600-2.600 3.200-5.500 3.200h-4.300c1.600 3.600 5.300 8 6 10.400.400 1.400-.400 2-1.700 2h-8.300c-1.200 0-1.700-.700-2.200-1.700l-2-4.200-2 4.200c-.500 1-1 1.700-2.200 1.700H7.500c-1.300 0-2.100-.600-1.700-2 .700-2.400 4.400-6.800 6-10.400H7.500c-2.900 0-5.500-.600-5.500-3.200C2 17.500 10 14 14.400 12.800A6.500 6.500 0 0 1 20 3Z" fill={TONE[k]} /></svg>
{/snippet}
{#snippet meepG(x: number, y: number, k: K, z = 1.4)}
	<g class="glide" style="transform:translate({x}px,{y}px)"><path transform="scale({z}) translate(-20 -34)" d="M20 3a6.500 6.500 0 0 1 5.600 9.800C30 14 38 17.500 38 21.500c0 2.600-2.600 3.200-5.500 3.200h-4.300c1.600 3.600 5.300 8 6 10.400.400 1.400-.400 2-1.700 2h-8.300c-1.200 0-1.700-.700-2.200-1.700l-2-4.200-2 4.200c-.500 1-1 1.700-2.200 1.700H7.500c-1.300 0-2.100-.600-1.700-2 .700-2.400 4.400-6.800 6-10.400H7.500c-2.900 0-5.500-.600-5.500-3.200C2 17.500 10 14 14.400 12.800A6.500 6.500 0 0 1 20 3Z" fill={TONE[k]} stroke="#e6e1f4" stroke-width="2" /></g>
{/snippet}
{#snippet tick()}<svg class="tick" viewBox="0 0 16 16"><path d="M3 8.500l3.400 3.500L13 4.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" /></svg>{/snippet}

<figure class="idea" bind:this={root}>
	{#if id === 'talleres'}
		<div class="stage stage--photo"><img src="/media/real/mesa.webp" alt={L.alt} loading="lazy" width="1200" height="900" /></div>
	{:else if id === 'evento-corporativo-narrativo'}
		<div class="stage stage--dark fan" role="img" aria-label={L.alt}>
			{#each [1, 2, 3, 4, 5] as c, i}<img src={`/media/real/carta-${c}.webp`} alt="" loading="lazy" width="460" height="635" class:on={s > i} style="--i:{i - 2}" />{/each}
		</div>
	{:else}
		<div class="stage stage--{id}" aria-hidden="true">
			{#if id === 'cinta'}
				<svg viewBox="0 0 480 330">
					<path d="M28 262H456" class="axis" />
					<text x="28" y="296" class="soft">{L.axis} →</text>
					<path pathLength="1" class="line" class:on={s >= 1} d="M28 252C58 250 66 124 104 118" />
					<path pathLength="1" class="line" class:on={s >= 2} d="M104 118C132 114 140 164 168 168 186 170 186 122 212 118" />
					<path pathLength="1" class="line" class:on={s >= 3} d="M212 118C240 114 248 170 274 174 292 176 292 124 318 118" />
					<path pathLength="1" class="line" class:on={s >= 5} d="M318 118C342 114 346 240 376 243L452 245" />
					{#each [[104, 82, 21, '+10', 17], [212, 74, 29, '+50', 22], [318, 62, 41, '+200', 28]] as [x, y, r, w, f], i}
						<g class="pop" class:on={s >= i + 1} class:gone={s >= 4} style="transform-origin:{x}px {y}px"><circle cx={x} cy={y} {r} fill="#4a3d80" /><text x={x} y={+y + +f * 0.36} text-anchor="middle" font-size={f} fill="#fff" class="big">{w}</text></g>
					{/each}
					<g class="fade" class:on={s >= 4}><path d="M336 112V262" stroke="#241d3f" stroke-width="2.500" stroke-dasharray="5 6" /><text x="350" y="142" class="lab">{L.off[0]}<tspan x="350" dy="25">{L.off[1]}</tspan></text></g>
					<text x="456" y="296" text-anchor="end" class="lab fade" class:on={s >= 5}>{L.under}</text>
				</svg>
			{:else if id === 'dia90'}
				<svg viewBox="0 0 480 300">
					<path d="M40 246H450" class="axis" />
					<path pathLength="1" class="line line--soft" class:on={s >= 1} d="M44 240C80 238 92 84 150 78L300 84" />
					<path pathLength="1" class="line" class:on={s >= 1} d="M44 240C110 236 140 176 200 164L300 152" />
					<path pathLength="1" class="line line--soft" class:on={s >= 3} d="M300 84C330 86 340 230 440 236" />
					<path pathLength="1" class="line" class:on={s >= 3} d="M300 152C340 148 390 140 440 134" />
					<text x="150" y="60" class="lab" fill="#6b6680">{L.a}</text>
					<text x="452" y="92" text-anchor="end" class="lab fade" class:on={s >= 3}>{L.b[0]}<tspan x="452" dy="24">{L.b[1]}</tspan></text>
					<g class="fade" class:on={s >= 2}><path d="M300 40V246" stroke="#241d3f" stroke-width="2.500" stroke-dasharray="5 6" /><text x="310" y="52" class="lab">{L.off}</text></g>
					<text x="300" y="276" text-anchor="middle" class="lab">{L.d60}</text><text x="440" y="276" text-anchor="middle" class="lab">{L.d90}</text>
				</svg>

			{:else if id === 'B'}
				<div class="col">
					<div class="say">{@render meep('v')}<p class="bubble a" class:on={s >= 1}>{L.want}</p></div>
					<ul class="chips">
						{#each L.chips as c, i}<li class="chip" class:out={i < 3 && s >= i + 2} class:yes={i === 3 && s >= 5}>{#if i === 3 && s >= 5}{@render tick()}{/if}<span>{c}</span></li>{/each}
					</ul>
				</div>
			{:else if id === 'E'}
				<div class="aim">
					<svg viewBox="0 0 220 220">
						{#each [[104, '#fff'], [74, '#cfc8e6'], [44, '#fff'], [16, '#5e4e9d']] as [r, f]}<circle cx="110" cy="110" {r} fill={f as string} />{/each}
						{#each [[36, 116], [112, 156], [110, 110]] as [x, y], i}<g class="shot" class:on={s >= i * 3 + 1} class:old={shot > i} style="transform-origin:{x}px {y}px"><circle cx={x} cy={y} r="12" fill={TONE.v} stroke="#241d3f" stroke-width="4" /></g>{/each}
						<path d="M36 116Q62 170 98 160" class="path" class:on={s >= 3} pathLength="1" /><path d="M126 152Q144 130 125 116" class="path" class:on={s >= 6} pathLength="1" />
					</svg>
					<div>
						<ol>{#each L.loop as w, i}<li class:on={turn === i}>{w}</li>{/each}</ol>
						<p class="bubble a" class:on={s >= 2 && turn !== 0}>{L.say[shot]}</p>
					</div>
				</div>
			{:else if id === 'M'}
				<div class="two">
					<div class="panel" class:dim={s >= 2}><small>{L.left}</small><strong class="score a" class:on={s >= 1}>{L.pts}</strong></div>
					<div class="panel panel--main"><small>{@render meep('p')}{L.right}</small>
						<ul class="checks">{#each L.list as w, i}<li class="a" class:on={s >= i + 3}>{@render tick()}{w}</li>{/each}</ul>
					</div>
				</div>

			{:else if id === 'diseno'}
				<div class="doc">
					<p class="doc__h">{L.doc}</p>
					<div class="doc__g">
						{#each L.parts as p, i}
							<div class="part" class:on={s >= i + 1}>
								<svg viewBox="0 0 48 32">
									{#if i === 0}<path d="M12 29V4h20l-5 6.500 5 6.500H12" />
									{:else if i === 1}<path d="M34 10A13 13 0 1 0 37 18M35 3v8h-8" />
									{:else if i === 2}<path d="M8 5h32v17H24l-8 7v-7H8ZM17 13.500h14" />
									{:else}<path d="M6 28h9v-7h9v-7h9V7h9" />{/if}
								</svg>
								<span>{p}</span>
							</div>
						{/each}
					</div>
					<p class="doc__ok a" class:on={s >= 5}>{@render tick()}{L.done}</p>
				</div>
			{:else if id === 'consultoria'}
				<svg viewBox="0 0 480 300">
					{#each L.bars as b, i}
						{@const h = [190, 174, 160, 50, 36][i]}{@const x = 20 + i * 90}
						{#if i > 2}<rect {x} y={252 - (i === 3 ? 138 : 122)} width="72" height={i === 3 ? 138 : 122} rx="9" class="grow" class:on={s >= 4} fill="#b9aff0" />{/if}
						<rect {x} y={252 - h} width="72" height={h} rx="9" class="grow" class:on={s >= 1} fill={i > 2 ? '#241d3f' : '#5e4e9d'} style="transition-delay:{i * 90}ms" />
						<text x={x + 36} y="280" text-anchor="middle" class="lab lab--s">{b}</text>
					{/each}
					<g class="pop" class:on={s >= 2} style="transform-origin:290px 150px"><circle cx="284" cy="172" r="40" fill="none" stroke="#241d3f" stroke-width="8" /><path d="M312 200 338 226" stroke="#241d3f" stroke-width="12" stroke-linecap="round" /></g>
					<g class="fade" class:on={s >= 3}><rect x="286" y="16" width="178" height="36" rx="18" fill="#241d3f" /><text x="375" y="41" text-anchor="middle" class="lab" fill="#fff">{L.brk}</text></g>
					<g class="fade" class:on={s >= 4}><text x="375" y="84" text-anchor="middle" class="lab" fill="#4a3d80">{L.fix}</text></g>
				</svg>
			{:else if id === 'direccion'}
				<svg viewBox="0 0 480 300">
					<path d="M44 150H410" stroke="#a79fc4" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" />
					{#each ['M44 150C92 150 110 80 160 74', 'M160 74C204 70 200 150 246 150', 'M246 150C288 150 288 222 330 226', 'M330 226C376 230 368 150 408 150'] as d, i}<path {d} pathLength="1" class="line" class:line--soft={i % 2 === 0} class:on={s >= i + 1} />{/each}
					{#each [[160, 34, L.a, 1], [330, 272, L.b, 3]] as [x, y, w, k]}
						<g class="fade" class:on={s >= +k} class:no={s > +k}><rect x={+x - 112} y={+y - 20} width="224" height="38" rx="19" fill="#fff" /><text {x} y={+y + 6} text-anchor="middle" class="lab">{w}</text><path d="M{+x - 98} {y}h196" stroke="#241d3f" stroke-width="3" class="cross" pathLength="1" /></g>
					{/each}
					<path d="M430 164V92h34l-9 13 9 13h-34" fill="#5e4e9d" stroke="#241d3f" stroke-width="4" stroke-linejoin="round" /><text x="466" y="78" text-anchor="end" class="lab">{L.goal}</text>
					{@render meepG(way[0], way[1] + 8, 'p', 1.35)}
				</svg>

			{:else if id === 'producto-saas'}
				<ol class="phone">{#each L.rows as [w, d], i}<li class:on={s >= i + 1}><span class="dot">{@render tick()}</span><span><small>{w}</small>{d}</span></li>{/each}</ol>
			{:else if id === 'rrhh'}
				<div class="two two--even">
					<div class="panel" class:dim={s >= 2}><small>{L.a}</small><p class="bubble bubble--dark a" class:on={s >= 1}>{L.aq}</p>{@render meep('n')}</div>
					<div class="panel panel--main"><small>{L.b}</small><p class="bubble bubble--dark a" class:on={s >= 3}>{L.bq}</p><p class="bubble bubble--me a" class:on={s >= 4}>{L.br}</p>{@render meep('v')}</div>
				</div>
			{:else if id === 'formacion'}
				<div class="weeks">
					{#each L.items as w, i}
						<div class="week" class:on={s >= i + 1} class:group={i % 2}><small>{L.w} {i + 1}</small><strong>{w}</strong><span class="who">{@render meep('v')}{#if i % 2}{@render meep('c')}{@render meep('e')}{/if}</span><em>{i % 2 ? L.group : L.self}</em></div>
					{/each}
				</div>
			{:else if id === 'eventos'}
				<div class="col">
					<p class="mission a" class:on={s >= 1}><small>{L.m}</small>{L.q}</p>
					<div class="meet" class:on={s >= 2}>
						{@render meep('c')}
						<span class="meet__say">{#if s >= 4}<b class="ok">{@render tick()}{L.ok}</b>{:else}<b class="bubble a" class:on={s >= 3}>{L.a}</b>{/if}</span>
						{@render meep('v')}
					</div>
				</div>
			{:else if id === 'marketing'}
				<div class="two two--even">
					<div class="panel mails" class:dim={s >= 2}>{#each L.spam as m, i}<span class="mail a" class:on={s >= 1} style="transition-delay:{i * 160}ms">{m}</span>{/each}</div>
					<div class="panel panel--main quiz a" class:on={s >= 2}><strong>{L.q}</strong><i></i><i class:on={s >= 3}></i><i></i><b class="a" class:on={s >= 4}>{L.go}</b></div>
				</div>
			{:else if id === 'lealtad'}
				<div class="visits">
					{#each [L.a, L.b] as w, r}
						<p>{w}</p>
						<div>{#each Array(9) as _, i}<i class:on={i < 5 ? s >= 1 : s >= 3} class:none={r === 0 && i >= 5} class:alt={r === 1} style="transition-delay:{(i % 5) * 110}ms"></i>{/each}</div>
					{/each}
					<span class="cut fade" class:on={s >= 2}><b>{L.end}</b></span>
				</div>
			{:else if id === 'webinars'}
				<div class="call">
					<div class="call__main">{@render meep('p')}
						<div class="poll a" class:on={s >= 1}><strong>{L.q}</strong>{#each L.o as o, i}<span class="opt"><u style="width:{s >= 2 ? (i ? 72 : 34) : 4}%"></u>{o}</span>{/each}</div>
					</div>
					<div class="call__side">{#each ['c', 'v', 'e', 'c', 'v'] as k, i}<span class:on={s >= 2} style="transition-delay:{i * 120}ms">{@render meep(k as K)}</span>{/each}</div>
				</div>

			{:else if id === 'arg-congreso-b2b'}
				<div class="tracks">
					<p>{L.a}</p>
					<div class="track">{#each [[2, L.talk], [1.3, L.brk], [2, L.talk], [1.3, L.brk], [2, '3 h'], [1.3, L.brk]] as [f, w], i}<span style="flex:{f}" class:gap={i % 2}>{w}</span>{/each}</div>
					<div class="track track--game">{#each [[2, ''], [1.3, L.clue], [2, ''], [1.3, L.clue], [2, L.live], [1.3, L.clue]] as [f, w], i}<span style="flex:{f}" class:hit={w && s >= [0, 2, 0, 3, 4, 5][i]} class:void={!w}>{w}</span>{/each}</div>
					<p class="game">{L.b} <span class="crowd">{#each ['p', 'c', 'v', 'e', 'e', 'v', 'c'] as k, i}<span class="a" class:on={s >= 6} style="transition-delay:{i * 80}ms">{@render meep(k as K)}</span>{/each}</span></p>
				</div>
			{:else if id === 'afiliados-conciertos'}
				<div class="seven">
					<p class="act">{L.act}</p>
					<div class="seven__row">{#each L.rows as [k], i}<span class:on={who === i}>{@render meep(k as K)}</span>{/each}</div>
					{#key who}<p class="reply" style="--k:{INK[L.rows[who][0] as K]}"><small>{L.rows[who][1]}</small>{L.rows[who][2]}</p>{/key}
				</div>

			{:else if id === 'P1'}
				<div class="stack">{#each L.docs as d, i}<p class:on={s >= i + 1} style="--i:{i}"><b>{i + 1}</b>{d}</p>{/each}</div>
			{:else if id === 'P2'}
				<div class="levels">
					{#each L.lv as w, i}<div class="level" class:on={s >= i + 1}><img src={['/media/real/ficha.webp', '/media/real/robot.webp', '/media/real/carta-4.webp'][i]} alt="" loading="lazy" width="230" height="310" /><small>{w}</small></div>{/each}
				</div>
			{:else if id === 'P3'}
				<svg viewBox="0 0 480 300">
					<path d="M76 92H404C450 92 450 218 404 218H140" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" />
					{#each STOPS as [x, y], i}<g class="stop" class:on={s >= i + 1}><circle cx={x} cy={y} r="22" /><path d="M{x - 9} {y}l6.500 7 11.500-14" /><text {x} y={y + 52} text-anchor="middle" class="lab">{L.st[i]}</text></g>{/each}
					{@render meepG(stop[0], stop[1] - 16, 'p', 1.25)}
				</svg>
			{:else if id === 'P4'}
				<svg viewBox="0 0 480 300">
					{#each [[70, 60, 48, 38], [64, 76, 88, 90], [104, 118, 134, 150]] as m, c}
						{@const x = 22 + c * 154}
						{#each m as h, i}<rect x={x + i * 31} y={236 - h} width="24" height={h} rx="5" class="grow" class:on={s >= c * 2 + 1} fill={c === 0 ? '#241d3f' : '#5e4e9d'} style="transition-delay:{i * 90}ms" />{/each}
						<text x={x + 58} y="270" text-anchor="middle" class="lab">{L.m} {c + 1}</text>
						{#if c < 2}<g class="pop" class:on={s >= c * 2 + 2} style="transform-origin:{x + 132}px 60px"><rect x={x + 82} y="42" width="100" height="36" rx="18" fill="#fff" /><text x={x + 132} y="67" text-anchor="middle" class="lab">{L.fix}</text><path d="M{x + 132} 82v44m-8-9 8 9 8-9" stroke="#241d3f" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round" /></g>{/if}
					{/each}
				</svg>
			{:else if id === 'P5'}
				<div class="doc doc--list"><p class="doc__h">{L.doc}</p><ul class="checks">{#each L.rows as r, i}<li class="a" class:on={s >= i + 1}>{@render tick()}{r}{#if i === 3}<span class="gantt"><i></i><i></i><i></i></span>{/if}</li>{/each}</ul><b class="stamp" class:on={s >= 5}>{L.ok}</b></div>

			{:else if id === 'p-curso'}
				<div class="col"><p class="tag">{s >= 4 ? L.out : L.l}</p><div class="cells">{#each Array(12) as _, i}<i class:on={i < 3 && s >= i + 1}>{#if i < 3}{@render tick()}{/if}</i>{/each}</div><div class="leave" class:on={s >= 4}>{@render meep(s >= 4 ? 'n' : 'v')}</div></div>
			{:else if id === 'p-equipo'}
				<svg viewBox="0 0 480 300">
					<text x="28" y="44" class="lab">{L.u}</text>
					{#each [16, 12, 150, 20, 12, 10, 156, 18, 12] as h, i}<rect x={28 + i * 48} y={246 - h} width="34" height={h} rx="6" class="grow" class:on={s >= (h > 100 ? (i > 3 ? 4 : 2) : i > 3 ? 3 : 1)} fill={h > 100 ? '#5e4e9d' : '#241d3f'} />{#if h > 100}<text x={45 + i * 48} y="278" text-anchor="middle" class="lab">{L.f}</text>{/if}{/each}
				</svg>
			{:else if id === 'p-app'}
				<div class="phone form"><small class="a" class:on={s >= 3}>{L.b}</small><strong>{L.t}</strong>{#each L.f as f, i}<span class="field a" class:on={s >= (i < 2 ? 1 : 2)}>{f} *</span>{/each}</div>
			{:else if id === 'p-comunidad'}
				<div class="feed"><small>{L.who}</small>{#each L.p as p, i}<p class="bubble a" class:on={s >= i + 1}>{p}</p>{/each}<b class="a" class:on={s >= 4}>{L.z}</b></div>
			{/if}
		</div>
	{/if}
	{#if caption && L?.cap}
		<figcaption>
			<span>{L.cap}</span>
			{#if replay && n}
				<button type="button" class="again" onclick={start} aria-label={TEXT[lang].again} title={TEXT[lang].again}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.300-5.200M5 4v4.500h4.500" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" /></svg></button>
			{/if}
		</figcaption>
	{/if}
</figure>

<style>
	.idea {
		position: relative;
		margin: 0;
	}
	.stage {
		position: relative;
		container-type: inline-size;
		aspect-ratio: 8 / 5;
		overflow: hidden;
		border-radius: var(--r-md);
		background: #e6e1f4;
		color: #2a2540;
		font: 600 14px/1.25 var(--f-display);
	}
	.stage > * {
		font-size: clamp(12.5px, 4.4cqw, 19px);
	}
	.stage > svg {
		display: block;
		width: 100%;
		height: 100%;
	}
	.stage--cinta {
		aspect-ratio: 480 / 330;
	}
	:is(.stage--B, .stage--E, .stage--M) {
		aspect-ratio: 3 / 2;
	}
	/* Las de dominio se ven pequeñas: más alto para que respire el texto. */
	:is(.stage--producto-saas, .stage--rrhh, .stage--formacion, .stage--eventos, .stage--marketing, .stage--lealtad, .stage--webinars, .stage--p-comunidad, .stage--p-curso, .stage--p-equipo, .stage--p-app) {
		aspect-ratio: 4 / 3;
	}
	figcaption {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.4rem;
		margin-top: 0.6rem;
		font-size: var(--t-sm);
		line-height: 1.5;
		color: var(--c-ink-soft);
	}
	small,
	em {
		font-size: 0.78em;
		font-style: normal;
		font-weight: 600;
		color: #5b5575;
	}
	p,
	ul,
	ol {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.stage strong,
	.stage b {
		color: inherit;
		font-weight: 700;
	}

	.again {
		display: grid;
		flex: none;
		place-items: center;
		width: 44px;
		height: 44px;
		margin: -0.6rem -0.5rem -0.6rem 0;
		border: 0;
		background: none;
		color: var(--c-ember);
		opacity: 0.75;
		cursor: pointer;
	}
	.again:hover,
	.again:focus-visible {
		opacity: 1;
	}
	.again:focus-visible {
		outline: 3px solid var(--c-ember);
		outline-offset: -6px;
		border-radius: 12px;
	}

	/* ── Movimiento común ── */
	.a {
		opacity: 0;
		transform: translateY(0.5em) scale(0.96);
		transition:
			opacity 320ms var(--e-out),
			transform 420ms var(--e-spring);
	}
	.a.on {
		opacity: 1;
		transform: none;
	}
	.fade {
		opacity: 0;
		transition: opacity 400ms;
	}
	.fade.on {
		opacity: 1;
	}
	.pop {
		transform: scale(0);
		transition:
			transform 480ms var(--e-spring),
			opacity 400ms;
	}
	.pop.on {
		transform: scale(1);
	}
	.pop.gone {
		opacity: 0.45;
	}
	.glide {
		transition: transform 1000ms cubic-bezier(0.5, 0, 0.3, 1);
	}
	.line {
		fill: none;
		stroke: #5e4e9d;
		stroke-width: 7;
		stroke-linecap: round;
		stroke-dasharray: 1.02;
		stroke-dashoffset: 1.02;
		opacity: 0;
		transition:
			stroke-dashoffset 1000ms cubic-bezier(0.5, 0, 0.3, 1),
			opacity 1ms;
	}
	.line.on {
		stroke-dashoffset: 0;
		opacity: 1;
	}
	.line--soft {
		stroke: #a79fc4;
	}
	.grow {
		transform: scaleY(0);
		transform-box: fill-box;
		transform-origin: bottom;
		transition: transform 620ms var(--e-out);
	}
	.grow.on {
		transform: none;
	}
	.axis {
		stroke: #241d3f;
		stroke-width: 3;
		stroke-linecap: round;
	}
	.lab,
	.soft {
		font-family: var(--f-display);
		font-size: 20px;
		font-weight: 600;
	}
	.lab:not([fill]) {
		fill: #2a2540;
	}
	.lab--s {
		font-size: 18px;
	}
	.soft {
		fill: #6b6680;
		font-weight: 500;
	}
	.big {
		font-family: var(--f-display);
		font-weight: 700;
	}

	/* ── Piezas ── */
	.meep {
		width: 2.6em;
		height: 2.6em;
		flex: none;
	}
	.tick {
		width: 1em;
		height: 1em;
		flex: none;
		color: #5e4e9d;
	}
	.bubble {
		display: inline-block;
		padding: 0.5em 0.8em;
		border-radius: 1em 1em 1em 0.2em;
		background: #fff;
		line-height: 1.25;
	}
	.bubble--dark {
		background: #efedf6;
	}
	.bubble--me {
		align-self: flex-end;
		border-radius: 1em 1em 0.2em 1em;
		background: #5e4e9d;
		color: #fff;
	}
	.col {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 1.1em;
		height: 100%;
		padding: 6cqw;
	}
	.panel {
		display: flex;
		flex-direction: column;
		gap: 0.6em;
		padding: 0.9em;
		border-radius: 0.9em;
		background: #f6f4fb;
		transition: opacity 500ms;
	}
	.panel--main {
		background: #fff;
	}
	.panel.dim {
		opacity: 0.45;
	}
	.two {
		display: grid;
		grid-template-columns: 0.66fr 1fr;
		gap: 2.5cqw;
		height: 100%;
		padding: 4cqw;
	}
	.two--even {
		grid-template-columns: 1fr 1fr;
		padding: 5cqw 4cqw;
	}
	.two--even .panel > .meep {
		margin-top: auto;
	}

	/* B */
	.say {
		display: flex;
		align-items: flex-end;
		gap: 0.5em;
	}
	.say .bubble {
		margin-bottom: 1.1em;
	}
	.chips {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.55em;
	}
	.chip {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.4em;
		min-height: 2.4em;
		padding: 0.3em 0.6em;
		border-radius: 0.7em;
		background: #fff;
		text-align: center;
		transition:
			opacity 400ms,
			background 400ms,
			color 400ms;
	}
	.chip span {
		background: linear-gradient(currentColor, currentColor) 0 55% / 0 2px no-repeat;
		transition: background-size 400ms var(--e-out);
	}
	.chip.out {
		opacity: 0.5;
	}
	.chip.out span {
		background-size: 100% 2px;
	}
	.chip.yes {
		background: #4a3d80;
		color: #fff;
	}
	.chip.yes .tick {
		color: #fff;
	}

	/* E */
	.aim {
		display: grid;
		grid-template-columns: 54cqw 1fr;
		align-items: center;
		gap: 3cqw;
		height: 100%;
		padding: 0 4cqw 0 3cqw;
	}
	.aim > svg {
		width: 100%;
	}
	.aim ol {
		display: grid;
		gap: 0.35em;
	}
	.aim li {
		padding: 0.25em 0.7em;
		border-radius: 99px;
		color: #5b5575;
		transition:
			background 250ms,
			color 250ms;
	}
	.aim li.on {
		background: #4a3d80;
		color: #fff;
	}
	.aim .bubble {
		min-height: 3.6em;
		margin-top: 0.7em;
	}
	.shot {
		opacity: 0;
		transform: scale(2.4);
		transition:
			transform 300ms var(--e-out),
			opacity 200ms;
	}
	.shot.on {
		opacity: 1;
		transform: none;
	}
	.shot.old {
		opacity: 0.45;
	}
	.path {
		fill: none;
		stroke: #241d3f;
		stroke-width: 3.5;
		stroke-linecap: round;
		stroke-dasharray: 1.05;
		stroke-dashoffset: 1.05;
		opacity: 0;
		transition: stroke-dashoffset 700ms;
	}
	.path.on {
		stroke-dashoffset: 0;
		opacity: 1;
	}

	/* M */
	.score {
		font-size: 1.15em;
	}
	.panel small {
		display: flex;
		align-items: center;
		gap: 0.4em;
	}
	.panel small .meep {
		width: 2em;
		height: 2em;
	}
	.checks {
		display: grid;
		gap: 0.45em;
	}
	.checks li {
		display: flex;
		gap: 0.5em;
	}
	.checks .tick {
		margin-top: 0.12em;
	}

	/* Documento */
	.doc {
		position: relative;
		width: 80cqw;
		height: 100%;
		margin: 5cqw auto 0;
		padding: 3.5cqw 4cqw;
		border-radius: 0.8em 0.8em 0 0;
		background: #fff;
		box-shadow: 0 10px 30px rgb(36 29 63 / 0.14);
	}
	.doc__h {
		padding-bottom: 0.45em;
		border-bottom: 2px solid #e0dcec;
	}
	.doc__g {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 2cqw;
		margin-top: 2.4cqw;
	}
	.part {
		display: flex;
		align-items: center;
		gap: 0.4em;
		padding: max(0.75em, 3cqw) 0.5em;
		border: 2px dashed #cfc8e6;
		border-radius: 0.7em;
		color: #8d86a6;
		transition:
			background 350ms,
			color 350ms,
			border-color 350ms;
	}
	.part svg {
		flex: none;
		width: 1.6em;
		overflow: visible;
	}
	.part path {
		fill: none;
		stroke: currentColor;
		stroke-width: 3.2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.part.on {
		border: 2px solid #4a3d80;
		background: #4a3d80;
		color: #fff;
	}
	.doc__ok {
		display: flex;
		align-items: center;
		gap: 0.4em;
		margin-top: 2.2cqw;
		color: #4a3d80;
	}
	.doc--list {
		width: 72cqw;
	}
	.doc--list .checks {
		margin-top: 0.7em;
	}
	.gantt {
		display: grid;
		flex: 1;
		gap: 3px;
		max-width: 8em;
		margin-left: 0.4em;
	}
	.gantt i {
		width: 45%;
		height: 5px;
		border-radius: 9px;
		background: #b9aff0;
	}
	.gantt i:nth-child(2) {
		margin-left: 28%;
	}
	.gantt i:nth-child(3) {
		margin-left: 55%;
	}
	.stage .stamp {
		position: absolute;
		top: 34%;
		right: 5%;
		padding: 0.3em 0.7em;
		border: 3px solid currentColor;
		border-radius: 0.5em;
		color: #5e4e9d;
		opacity: 0;
		transform: rotate(-9deg) scale(1.8);
		transition:
			transform 260ms var(--e-out),
			opacity 160ms;
	}
	.stamp.on {
		opacity: 1;
		transform: rotate(-9deg);
	}

	/* Dirección */
	.no {
		opacity: 0.55;
	}
	.cross {
		stroke-dasharray: 1.05;
		stroke-dashoffset: 1.05;
		opacity: 0;
		transition: stroke-dashoffset 400ms;
	}
	.no .cross {
		stroke-dashoffset: 0;
		opacity: 1;
	}

	/* Producto */
	.phone {
		display: grid;
		align-content: center;
		gap: 0.9em;
		width: min(74cqw, 19em);
		height: calc(100% + 8cqw);
		margin: 6cqw auto 0;
		padding: 0 1.1em 6cqw;
		border: 0.5em solid #241d3f;
		border-radius: 1.8em 1.8em 0 0;
		background: #fff;
	}
	.phone li {
		display: flex;
		align-items: center;
		gap: 0.7em;
	}
	.phone li small {
		display: block;
	}
	.phone .dot {
		display: grid;
		flex: none;
		place-items: center;
		width: 1.9em;
		height: 1.9em;
		border: 2px solid #cfc8e6;
		border-radius: 50%;
		transition:
			background 300ms,
			border-color 300ms;
	}
	.phone .dot .tick {
		color: #fff;
	}
	.phone .on .dot {
		border-color: #5e4e9d;
		background: #5e4e9d;
	}
	.form {
		align-content: start;
		gap: 0.45em;
		padding-top: 1em;
	}
	.field {
		padding: 0.25em 0.6em;
		border: 1.5px solid #b7b0cc;
		border-radius: 0.5em;
		color: #6b6680;
		font-size: 0.86em;
	}

	/* Formación */
	.weeks {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		align-items: end;
		gap: 2cqw;
		height: 100%;
		padding: 4cqw;
	}
	.week {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5em;
		padding: 0.8em 0.2em;
		border-radius: 0.8em;
		background: rgb(255 255 255 / 0.45);
		text-align: center;
		opacity: 0.4;
		transition:
			opacity 350ms,
			background 350ms,
			height 500ms;
	}
	.week:nth-child(1) {
		height: 64%;
	}
	.week:nth-child(2) {
		height: 74%;
	}
	.week:nth-child(3) {
		height: 86%;
	}
	.week:nth-child(4) {
		height: 98%;
	}
	.week.on {
		opacity: 1;
		background: #fff;
	}
	.week strong,
	.week small,
	.week em {
		font-size: clamp(11px, 0.82em, 15px);
	}
	.who {
		display: flex;
		justify-content: center;
		margin-top: auto;
	}
	.who .meep {
		width: 2.1em;
		height: 2.1em;
	}
	.who .meep + .meep {
		margin-left: -0.95em;
	}

	/* Eventos */
	.mission {
		display: grid;
		gap: 0.2em;
		padding: 0.8em 1em;
		border-radius: 0.8em;
		background: #fff;
		box-shadow: 0 8px 22px rgb(36 29 63 / 0.12);
	}
	.meet {
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.meet > .meep {
		width: 3.8em;
		height: 3.8em;
		transition: transform 900ms cubic-bezier(0.5, 0, 0.3, 1);
	}
	.meet > .meep:first-child {
		transform: translateX(-16cqw);
	}
	.meet > .meep:last-child {
		transform: translateX(16cqw);
	}
	.meet.on > .meep {
		transform: none;
	}
	.meet__say {
		display: grid;
		place-items: center;
		min-height: 3em;
		max-width: 46cqw;
		text-align: center;
	}
	.stage .ok {
		display: flex;
		align-items: center;
		gap: 0.4em;
		padding: 0.4em 0.8em;
		border-radius: 99px;
		background: #4a3d80;
		color: #fff;
	}
	.ok .tick {
		color: #fff;
	}

	/* Marketing */
	.mails {
		justify-content: center;
	}
	.mail {
		padding: 0.5em 0.6em;
		border-left: 4px solid #a79fc4;
		border-radius: 0.3em;
		background: #fff;
	}
	.quiz {
		justify-content: center;
	}
	.quiz i {
		height: 0.75em;
		border-radius: 9px;
		background: #e6e1f4;
		transition: background 300ms;
	}
	.quiz i:nth-of-type(2) {
		width: 80%;
	}
	.quiz i:nth-of-type(3) {
		width: 90%;
	}
	.quiz i.on {
		background: #7a6bbd;
	}
	.stage .quiz b {
		padding: 0.45em;
		border-radius: 0.6em;
		background: #4a3d80;
		color: #fff;
		text-align: center;
	}

	/* Lealtad */
	.visits {
		position: relative;
		display: grid;
		align-content: center;
		gap: 0.5em;
		height: 100%;
		padding: 0 6cqw 2.4em;
	}
	.visits p:nth-of-type(2) {
		margin-top: 0.9em;
	}
	.visits div {
		display: grid;
		grid-template-columns: repeat(9, 1fr);
		gap: 1.8cqw;
	}
	.visits i {
		aspect-ratio: 1;
		border-radius: 50%;
		background: #a79fc4;
		opacity: 0;
		transform: scale(0.2);
		transition:
			transform 350ms var(--e-spring),
			opacity 200ms;
	}
	.visits i.alt {
		background: #5e4e9d;
	}
	.visits i.on {
		opacity: 1;
		transform: none;
	}
	.visits i.none {
		border: 2px dashed #a79fc4;
		background: none;
	}
	.cut {
		position: absolute;
		top: 8cqw;
		bottom: 5cqw;
		/* Entre la quinta y la sexta visita. */
		left: calc(6cqw + (100% - 12cqw) * 5 / 9 + 0.1cqw);
		border-left: 2.5px dashed #241d3f;
	}
	.stage .cut b {
		position: absolute;
		bottom: 0;
		right: 0.5em;
		width: max-content;
	}

	/* Webinar */
	.call {
		display: grid;
		grid-template-columns: 1fr 22%;
		gap: 2.5cqw;
		height: 100%;
		padding: 5cqw;
	}
	.call__main {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		gap: 0.5em;
		padding: 0.8em;
		border-radius: 0.9em;
		background: #30285a;
	}
	.poll {
		display: grid;
		gap: 0.4em;
		width: 100%;
		padding: 0.7em 0.8em;
		border-radius: 0.7em;
		background: #fff;
	}
	.opt {
		position: relative;
		overflow: hidden;
		padding: 0.25em 0.6em;
		border-radius: 0.5em;
		background: #efedf6;
		isolation: isolate;
	}
	.opt u {
		position: absolute;
		inset: 0 auto 0 0;
		z-index: -1;
		background: #b9aff0;
		transition: width 900ms var(--e-out);
	}
	.call__side {
		display: grid;
		grid-template-rows: repeat(5, 1fr);
		gap: 1.6cqw;
	}
	.call__side span {
		display: grid;
		place-items: center;
		min-height: 0;
		border: 3px solid transparent;
		border-radius: 0.6em;
		background: #fff;
		transition: border-color 250ms;
	}
	.call__side span.on {
		border-color: #5e4e9d;
	}
	.call__side .meep {
		width: 1.7em;
		height: 1.7em;
	}

	/* Congreso */
	.tracks {
		display: grid;
		align-content: center;
		gap: 0.6em;
		height: 100%;
		padding: 0 4cqw;
	}
	.track {
		display: flex;
		gap: 1cqw;
		font-size: clamp(10.5px, 0.74em, 14px);
	}
	.track span {
		display: grid;
		place-items: center;
		min-width: 0;
		height: 3.6em;
		border-radius: 0.5em;
		background: #fff;
		text-align: center;
		line-height: 1.1;
		transition:
			background 350ms,
			color 350ms;
	}
	.track .gap {
		background: none;
		border: 1.5px dashed #a79fc4;
		color: #5b5575;
	}
	.track--game span {
		background: rgb(94 78 157 / 0.12);
		color: transparent;
	}
	.track--game .void {
		background: none;
	}
	.track--game .hit {
		background: #4a3d80;
		color: #fff;
	}
	.game {
		display: flex;
		align-items: center;
		justify-content: space-between;
		color: #4a3d80;
	}
	.crowd {
		display: flex;
	}
	.crowd .meep {
		width: 1.9em;
		height: 1.9em;
		margin-left: -0.3em;
	}

	/* Cartas */
	.stage--dark {
		background: #241d3f;
	}
	.fan img {
		position: absolute;
		left: 50%;
		top: 13%;
		width: 31%;
		height: auto;
		border-radius: 3cqw;
		box-shadow: 0 10px 26px rgb(0 0 0 / 0.45);
		transform: translate(-50%, 90%);
		transform-origin: 50% 140%;
		transition: transform 800ms var(--e-spring);
	}
	.fan img.on {
		transform: translate(calc(-50% + var(--i) * 41%), calc(var(--i) * var(--i) * 2.4%)) rotate(calc(var(--i) * 7deg));
	}

	/* Siete respuestas */
	.seven {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 0.8em;
		height: 100%;
		padding: 4cqw;
		text-align: center;
	}
	.act {
		padding: 0.4em 1em;
		border-radius: 99px;
		background: #241d3f;
		color: #fff;
	}
	.seven__row {
		display: flex;
	}
	.seven__row .meep {
		width: 11cqw;
		height: 11cqw;
	}
	.seven__row span {
		opacity: 0.35;
		transition:
			opacity 250ms,
			transform 350ms var(--e-spring);
	}
	.seven__row span.on {
		opacity: 1;
		transform: scale(1.22) translateY(-6%);
	}
	.reply {
		display: grid;
		align-content: center;
		width: 100%;
		min-height: 4.4em;
		padding: 0.6em 1em;
		border-radius: 0.8em;
		background: #fff;
		animation: come 350ms var(--e-out);
	}
	.reply small {
		color: var(--k);
	}
	@keyframes come {
		from {
			opacity: 0;
			transform: translateY(8px);
		}
	}

	/* Modelos */
	.stack {
		position: relative;
		height: 100%;
	}
	.stack p {
		position: absolute;
		top: calc(7% + var(--i) * 17.5%);
		left: calc(6% + var(--i) * 3.5%);
		width: 74%;
		height: 70%;
		padding: 0.5em 0.8em;
		border-radius: 0.7em;
		background: #fff;
		box-shadow: 0 -3px 12px rgb(36 29 63 / 0.13);
		opacity: 0;
		transform: translateX(30%);
		transition:
			transform 480ms var(--e-out),
			opacity 300ms;
	}
	.stack p.on {
		opacity: 1;
		transform: none;
	}
	.stage .stack b {
		margin-right: 0.6em;
		color: #5e4e9d;
	}
	.levels {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		align-items: end;
		gap: 3cqw;
		height: 100%;
		padding: 4cqw;
	}
	.level {
		display: grid;
		justify-items: center;
		gap: 0.5em;
		opacity: 0;
		transform: translateY(12%);
		transition:
			opacity 350ms,
			transform 500ms var(--e-spring);
	}
	.level.on {
		opacity: 1;
		transform: none;
	}
	.level img {
		width: 100%;
		height: 41cqw;
		object-fit: cover;
		border-radius: 2.5cqw;
		box-shadow: 0 6px 18px rgb(36 29 63 / 0.22);
	}
	.level small {
		font-size: clamp(11.5px, 0.8em, 15px);
		color: #2a2540;
		white-space: nowrap;
	}
	.stop circle {
		fill: #fff;
		stroke: #a79fc4;
		stroke-width: 4;
		transition:
			fill 300ms,
			stroke 300ms;
	}
	.stop path {
		fill: none;
		stroke: #fff;
		stroke-width: 5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.stop.on circle {
		fill: #5e4e9d;
		stroke: #5e4e9d;
	}

	/* Encargos del Día 90 */
	.tag {
		text-align: center;
	}
	.cells {
		display: grid;
		grid-template-columns: repeat(6, 1fr);
		gap: 2cqw;
	}
	.cells i {
		display: grid;
		place-items: center;
		aspect-ratio: 1.3;
		border: 2px solid #b7b0cc;
		border-radius: 0.5em;
	}
	.cells i .tick {
		color: #fff;
	}
	.cells i.on {
		border-color: #5e4e9d;
		background: #5e4e9d;
	}
	.leave {
		margin: -0.4em 0 -0.4em 34%;
		transition: transform 1100ms ease-in;
	}
	.leave.on {
		transform: translateX(44cqw);
	}
	.feed {
		display: grid;
		align-content: center;
		justify-items: start;
		gap: 0.5em;
		height: 100%;
		padding: 0 8cqw;
	}
	.feed .bubble {
		padding: 0.35em 0.8em;
	}
	.stage .feed b {
		justify-self: end;
		color: #4a3d80;
	}

	.stage--photo img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	@media (prefers-reduced-motion: reduce) {
		.idea :global(*) {
			transition: none !important;
			animation: none !important;
		}
		.again {
			display: none;
		}
	}
</style>
