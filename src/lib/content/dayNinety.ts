/* =========================================================================
   Día 90 — motor y textos del juego de diseño
   =========================================================================
   El visitante elige un caso y gasta un presupuesto de tres piezas. Sesenta
   personas SIMULADAS viven el sistema noventa días. El día 60 se apagan los
   premios.

   Las reglas traducen principios del BEM Brain, no datos medidos:
   · saturación y efecto al retirar el estímulo
     (probabilidad_motivacional_y_desensibilizacion_sistemica)
   · puntos como lenguaje: con información detrás, ayudan (pbl_como_lenguaje)
   · tabla general: pozos de fallo para quien va atrás (indefension_aprendida)
   · una pieza puede hablarle a varios drivers (convergencia_drivers_bem)
   · los drivers son hipótesis, no etiquetas (senales_conductuales_drivers)

   Las personas son siempre las mismas: así cada intento se puede comparar
   con el anterior.
   ========================================================================= */
import type { DriverSlug } from './drivers';

type T = { es: string; en: string };
export const PEOPLE = 60;
export const GOAL = 30;
export const DAYS = 90;
export const PRIZES_OFF = 60;
export const BUDGET = 3;

export type Need = 'clarity' | 'choice' | 'ease' | 'bond' | 'sense' | 'novelty';

export interface Case {
	id: string;
	scene: string;
	name: T;
	who: T;
	problem: T;
	needs: Partial<Record<Need, number>>;
	/** Para la hipótesis: «Si [quién] …» y la conducta buscada. */
	people: T;
	act: T;
}

export const gameCases: Case[] = [
	{
		id: 'course',
		scene: 'formacion',
		name: { es: 'Un curso que nadie termina', en: 'A course nobody finishes' },
		who: { es: 'Formación', en: 'Training' },
		problem: {
			es: 'La gente entra la primera semana, ve tres videos y no vuelve. Nadie sabe si está aprendiendo.',
			en: 'People join in week one, watch three videos and never return. Nobody can tell whether they are learning.'
		},
		needs: { clarity: 0.2, novelty: 0.08, choice: 0.08 },
		people: { es: 'quien toma el curso', en: 'someone taking the course' },
		act: { es: 'practique cada semana', en: 'practise every week' }
	},
	{
		id: 'team',
		scene: 'rrhh',
		name: { es: 'Una herramienta que se usa por obligación', en: 'A tool people only use when told to' },
		who: { es: 'Equipo de trabajo', en: 'Work team' },
		problem: {
			es: 'El equipo llena el sistema nuevo sólo cuando alguien revisa. Nadie les preguntó qué necesitaban.',
			en: 'The team fills in the new system only when someone checks. Nobody asked them what they needed.'
		},
		needs: { choice: 0.2, sense: 0.1, ease: 0.06 },
		people: { es: 'cada persona del equipo', en: 'each person on the team' },
		act: { es: 'use la herramienta para resolver su propio trabajo', en: 'use the tool to solve their own work' }
	},
	{
		id: 'app',
		scene: 'producto-saas',
		name: { es: 'Una app que se descarga y se olvida', en: 'An app people download and forget' },
		who: { es: 'Producto digital', en: 'Digital product' },
		problem: {
			es: 'Miles de descargas y casi nadie regresa. La primera sesión pide mucho y muestra poco.',
			en: 'Thousands of downloads and hardly anyone returns. The first session asks a lot and shows little.'
		},
		needs: { ease: 0.2, clarity: 0.1, novelty: 0.06 },
		people: { es: 'quien abre la app por primera vez', en: 'someone opening the app for the first time' },
		act: { es: 'regrese porque le sirvió', en: 'come back because it helped' }
	},
	{
		id: 'community',
		scene: 'eventos',
		name: { es: 'Una comunidad en silencio', en: 'A silent community' },
		who: { es: 'Comunidad', en: 'Community' },
		problem: {
			es: 'Hay cientos de personas inscritas. Publican los organizadores y nadie contesta.',
			en: 'Hundreds of people have signed up. The organisers post and nobody replies.'
		},
		needs: { bond: 0.2, sense: 0.1, choice: 0.06 },
		people: { es: 'quien llega a la comunidad', en: 'someone new to the community' },
		act: { es: 'le responda a otra persona', en: 'reply to another person' }
	}
];

export type PieceId = 'points' | 'ranking' | 'prize' | 'choose' | 'info' | 'grow' | 'mission' | 'team' | 'surprise' | 'fewer' | 'craft';

export interface Piece {
	id: PieceId;
	name: T;
	text: T;
	/** Cuánto le habla a cada driver (0–1). */
	speaks: Partial<Record<DriverSlug, number>>;
	gives: Need[];
	start: number;
	/** Atracción externa: arranca alta, se satura y muere el día 60. */
	pull?: number;
	/** Frase para la hipótesis: «…entonces [pieza]». */
	then: T;
	test: T;
}

export const pieces: Piece[] = [
	{
		id: 'points',
		name: { es: 'Puntos por participar', en: 'Points for taking part' },
		text: { es: 'Cada acción suma. Se ve desde el primer día.', en: 'Every action adds up. Visible from day one.' },
		speaks: { efficiency: 0.12 },
		gives: [],
		start: 0.2,
		pull: 0.5,
		then: { es: 've crecer un marcador con cada acción', en: 'sees a marker grow with every action' },
		test: { es: 'Escribe qué debe entender la persona cuando sube el marcador. Si no hay respuesta, sobra.', en: 'Write down what the person should understand when the marker goes up. If there is no answer, drop it.' }
	},
	{
		id: 'ranking',
		name: { es: 'Tabla de líderes', en: 'Leaderboard' },
		text: { es: 'Todos ven quién va de primero.', en: 'Everyone sees who is in first place.' },
		speaks: { empowerment: 0.4 },
		gives: [],
		start: 0.14,
		pull: 0.3,
		then: { es: 've su posición frente a los demás', en: 'sees their position against everyone else' },
		test: { es: 'Muéstrale la tabla a quien quedaría en la mitad y pregúntale qué haría mañana.', en: 'Show the board to someone who would land in the middle and ask what they would do tomorrow.' }
	},
	{
		id: 'prize',
		name: { es: 'Un gran premio final', en: 'A big final prize' },
		text: { es: 'Algo muy atractivo para quien más participe.', en: 'Something very attractive for whoever takes part the most.' },
		speaks: { efficiency: 0.2 },
		gives: [],
		start: 0.24,
		pull: 0.6,
		then: { es: 'persigue un premio al final', en: 'chases a prize at the end' },
		test: { es: 'Pregúntales a cinco personas si harían esto sin el premio. Anota sus palabras.', en: 'Ask five people whether they would do this without the prize. Write down their words.' }
	},
	{
		id: 'choose',
		name: { es: 'Retos que cada quien elige', en: 'Challenges people choose' },
		text: { es: 'Tres caminos distintos para llegar. Ninguno es obligatorio.', en: 'Three different ways to get there. None is mandatory.' },
		speaks: { empowerment: 0.55, discovery: 0.25, mastery: 0.15 },
		gives: ['choice'],
		start: 0.08,
		then: { es: 'elige su propio reto', en: 'chooses their own challenge' },
		test: { es: 'Ofrece tres caminos en papel. Mira cuál escogen y pregúntales por qué.', en: 'Offer three paths on paper. See which one they pick and ask why.' }
	},
	{
		id: 'info',
		name: { es: 'Feedback que dice qué ajustar', en: 'Feedback that says what to adjust' },
		text: { es: 'Después de cada intento sabes qué cambiar.', en: 'After each attempt you know what to change.' },
		speaks: { mastery: 0.55, efficiency: 0.3, empowerment: 0.1 },
		gives: ['clarity'],
		start: 0.04,
		then: { es: 'recibe una señal que le dice qué ajustar', en: 'gets a signal that says what to adjust' },
		test: { es: 'Da ese feedback tú, a mano, durante una semana. Antes de programar nada.', en: 'Give that feedback yourself, by hand, for a week. Before you build anything.' }
	},
	{
		id: 'grow',
		name: { es: 'Dificultad que crece contigo', en: 'Difficulty that grows with you' },
		text: { es: 'Cuando algo se vuelve fácil, aparece un reto nuevo.', en: 'When something gets easy, a new challenge appears.' },
		speaks: { mastery: 0.5, discovery: 0.3, empowerment: 0.15 },
		gives: ['novelty'],
		start: 0,
		then: { es: 'encuentra un reto a su altura', en: 'finds a challenge at their level' },
		test: { es: 'Prepara el mismo reto en tres niveles y deja que la gente cambie de nivel sola.', en: 'Prepare the same challenge at three levels and let people switch on their own.' }
	},
	{
		id: 'mission',
		name: { es: 'Una misión con efecto real', en: 'A mission with real effect' },
		text: { es: 'Lo que haces cambia algo fuera del sistema, y lo ves.', en: 'What you do changes something outside the system, and you can see it.' },
		speaks: { identity: 0.65, relatedness: 0.25, empowerment: 0.1 },
		gives: ['sense'],
		start: 0.06,
		then: { es: 've a quién le sirvió lo que hizo', en: 'sees who was helped by what they did' },
		test: { es: 'Muéstrale a alguien el efecto de lo que hizo la semana pasada. Mira su cara.', en: 'Show someone the effect of what they did last week. Watch their face.' }
	},
	{
		id: 'team',
		name: { es: 'Equipos que se necesitan', en: 'Teams that need each other' },
		text: { es: 'Cada persona tiene una pista que a otra le falta.', en: 'Each person holds a clue someone else is missing.' },
		speaks: { relatedness: 0.65, identity: 0.2, hedonism: 0.1 },
		gives: ['bond'],
		start: 0.04,
		then: { es: 'necesita lo que otra persona sabe', en: 'needs what another person knows' },
		test: { es: 'Parte una tarea en dos mitades que no se resuelven por separado. Dásela a dos personas.', en: 'Split a task into two halves that cannot be solved apart. Give it to two people.' }
	},
	{
		id: 'surprise',
		name: { es: 'Algo por descubrir', en: 'Something to discover' },
		text: { es: 'Hay contenido que sólo aparece si exploras.', en: 'Some content only appears if you explore.' },
		speaks: { discovery: 0.6, hedonism: 0.25 },
		gives: ['novelty'],
		start: 0.08,
		then: { es: 'descubre algo que no esperaba', en: 'discovers something unexpected' },
		test: { es: 'Esconde una sola cosa valiosa. Cuenta cuántas personas la mencionan sin que preguntes.', en: 'Hide one valuable thing. Count how many people mention it without being asked.' }
	},
	{
		id: 'fewer',
		name: { es: 'La mitad de los pasos', en: 'Half the steps' },
		text: { es: 'Se quita todo lo que no ayuda a la persona.', en: 'Everything that does not help the person is removed.' },
		speaks: { efficiency: 0.6, hedonism: 0.2 },
		gives: ['ease'],
		start: 0.2,
		then: { es: 'llega a lo que le sirve en la mitad de los pasos', en: 'reaches what is useful in half the steps' },
		test: { es: 'Cuenta los pasos hasta el primer momento útil. Quita dos y vuelve a probar.', en: 'Count the steps to the first useful moment. Remove two and test again.' }
	},
	{
		id: 'craft',
		name: { es: 'Un lugar que da gusto usar', en: 'A place that is a pleasure to use' },
		text: { es: 'Sonido, imagen y ritmo cuidados en cada detalle.', en: 'Sound, image and rhythm, cared for in every detail.' },
		speaks: { hedonism: 0.65, identity: 0.15, discovery: 0.1 },
		gives: ['ease'],
		start: 0.14,
		then: { es: 'disfruta el momento mismo de hacerlo', en: 'enjoys the very moment of doing it' },
		test: { es: 'Cuida un solo momento, el más repetido. Pregunta qué recuerdan al día siguiente.', en: 'Polish a single moment, the most repeated one. Ask what they remember the next day.' }
	}
];

export type Reason = 'never' | 'saturated' | 'prizeOff' | 'behind' | 'lost' | 'tooHard' | 'noVoice';

export interface Person {
	i: number;
	name: string;
	d1: DriverSlug;
	d2: DriverSlug;
	noise: number;
	rank: number;
}

const ORDER: DriverSlug[] = ['identity', 'empowerment', 'relatedness', 'hedonism', 'efficiency', 'mastery', 'discovery'];
const NAMES = 'Ana,Tomás,Lucía,Mateo,Sofía,Andrés,Elena,Bruno,Camila,Hugo,Inés,Samuel,Marta,Diego,Valeria,Leo,Carmen,Iván,Paula,Nico,Rosa,Emilio,Laura,Simón,Julia,Óscar,Nadia,Felipe,Irene,Pablo,Clara,Martín,Sara,Gabriel,Noa,Rafael,Alicia,Darío,Eva,Jorge,Mía,Raúl,Olga,Daniel,Luz,Esteban,Berta,Álex,Celia,Manuel,Vera,Joel,Gloria,Saúl,Teresa,Adrián,Lina,Víctor,Amara,Gael'.split(',');

export const people: Person[] = (() => {
	let s = 41;
	const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
	return Array.from({ length: PEOPLE }, (_, i) => {
		const a = i % 7;
		const b = (a + 1 + Math.floor(rnd() * 6)) % 7;
		return { i, name: NAMES[i], d1: ORDER[a], d2: ORDER[b], noise: (rnd() - 0.5) * 0.44, rank: rnd() };
	});
})();

export interface Fate {
	person: Person;
	enter: number;
	/** Día en que se va; null si sigue el día 90. */
	leave: number | null;
	reason: Reason | null;
	/** Pieza que más pesó para esa persona. */
	best: PieceId | null;
}
export interface Run {
	caseId: string;
	picks: PieceId[];
	fates: Fate[];
	/** Personas activas cada día, 0–90. */
	curve: number[];
	stay: number;
	peak: number;
	lostBy: Partial<Record<Reason, number>>;
	/** Por driver principal: cuántas siguen y cuántas había. */
	byDriver: { d: DriverSlug; stay: number; total: number }[];
}

export function simulate(caseId: string, picks: PieceId[]): Run {
	const c = gameCases.find((x) => x.id === caseId)!;
	const set = pieces.filter((p) => picks.includes(p.id));
	const has = (id: PieceId) => picks.includes(id);

	/* Necesidades del caso cubiertas: benefician a todos. */
	let covered = 0;
	let missing = 0;
	for (const [n, w] of Object.entries(c.needs) as [Need, number][]) set.some((p) => p.gives.includes(n)) ? (covered += w * 0.55) : (missing += w * 0.55);
	const start = set.reduce((a, p) => a + p.start, 0);
	const flow = has('grow') && has('info') ? 0.04 : 0;

	const fates: Fate[] = people.map((person) => {
		let inner = 0;
		let best: PieceId | null = null;
		let bestW = 0;
		for (const p of set) {
			let w = 0.46 * (p.speaks[person.d1] ?? 0) + 0.24 * (p.speaks[person.d2] ?? 0);
			/* Tabla general y colaboración se estorban. */
			if (p.id === 'team' && has('ranking')) w *= 0.45;
			/* Puntos con información detrás dejan de ser premio y son lenguaje. */
			if (p.id === 'points' && has('info')) w += 0.06;
			if (w > bestW) [bestW, best] = [w, p.id];
			inner += w;
		}
		inner = Math.min(inner, 0.55) + covered + flow;
		/* Un premio grande desplaza el motivo propio. */
		if (has('prize')) inner *= 0.88;

		let pull = 0;
		for (const p of set) if (p.pull) pull += p.id === 'points' && has('info') ? p.pull * 0.5 : p.pull;
		pull = Math.min(pull, 0.95);

		const enter = 0.42 + start + inner * 0.5 + person.noise;
		const joined = enter > 0.5;
		const day0 = Math.max(0, Math.round((1 - Math.min(1, enter)) * 9));
		if (!joined) return { person, enter: -1, leave: 0, reason: 'never' as Reason, best };

		let leave: number | null = null;
		let reason: Reason | null = null;
		for (let t = day0 + 3; t <= DAYS; t++) {
			const novelty = 0.42 * Math.exp(-t / 13);
			const ext = t < PRIZES_OFF ? pull * Math.exp(-t / 38) : 0;
			/* Al retirar el estímulo, el interés cae por debajo del inicial. */
			const crash = t >= PRIZES_OFF ? pull * 0.09 : 0;
			const behind = has('ranking') && person.rank > 0.25 && person.d1 !== 'empowerment' ? Math.min(0.24, t * 0.006) : 0;
			const hard = has('grow') && !has('info') && person.d1 !== 'mastery' && person.d1 !== 'discovery' ? Math.min(0.12, t * 0.003) : 0;
			const e = 0.15 + novelty + inner + ext + person.noise - crash - behind - hard;
			if (e < 0.42) {
				leave = t;
				if (t >= PRIZES_OFF && pull > 0.2 && t < PRIZES_OFF + 12) reason = 'prizeOff';
				else if (behind > 0.12) reason = 'behind';
				else if (hard > 0.06) reason = 'tooHard';
				else if (pull > 0.25) reason = 'saturated';
				else if (missing >= covered) reason = 'lost';
				else reason = 'noVoice';
				break;
			}
		}
		return { person, enter: day0, leave, reason, best };
	});

	const curve = Array.from({ length: DAYS + 1 }, (_, t) => fates.filter((f) => f.enter >= 0 && f.enter <= t && (f.leave === null || f.leave > t)).length);
	const lostBy: Run['lostBy'] = {};
	for (const f of fates) if (f.reason) lostBy[f.reason] = (lostBy[f.reason] ?? 0) + 1;
	return {
		caseId,
		picks: [...picks],
		fates,
		curve,
		stay: curve[DAYS],
		peak: Math.max(...curve),
		lostBy,
		byDriver: ORDER.map((d) => {
			const g = fates.filter((f) => f.person.d1 === d);
			return { d, stay: g.filter((f) => f.enter >= 0 && f.leave === null).length, total: g.length };
		})
	};
}

/* ------------------------------------------------------------------------
   Voces: lo que diría cada persona. Son ficción, y la interfaz lo dice.
   ------------------------------------------------------------------------ */
export const needVoice: Record<Need, T> = {
	clarity: { es: 'Nunca supe si lo estaba haciendo bien.', en: 'I never knew whether I was doing it right.' },
	choice: { es: 'Nadie me preguntó qué camino quería tomar.', en: 'Nobody asked me which path I wanted.' },
	ease: { es: 'Eran demasiados pasos para algo tan pequeño.', en: 'It was too many steps for something so small.' },
	bond: { es: 'Escribí dos veces y nadie contestó.', en: 'I wrote twice and nobody answered.' },
	sense: { es: 'No vi para qué servía lo que hacía.', en: 'I could not see what my work was for.' },
	novelty: { es: 'La segunda semana fue igual a la primera.', en: 'The second week was the same as the first.' }
};
export const reasonVoice: Record<Exclude<Reason, 'lost' | 'noVoice'>, T> = {
	never: { es: 'Vi la invitación y no encontré una razón para entrar.', en: 'I saw the invitation and found no reason to join.' },
	saturated: { es: 'Al principio sumar me emocionaba. Al mes ya me daba igual.', en: 'At first the points excited me. A month later I no longer cared.' },
	prizeOff: { es: 'Venía por el premio. Se acabó el premio y me fui.', en: 'I came for the prize. The prize ended and I left.' },
	behind: { es: 'Quedé en la mitad de la tabla. Hiciera lo que hiciera, no iba a alcanzar a los de arriba.', en: 'I landed in the middle of the board. Whatever I did, I was never going to catch the top.' },
	tooHard: { es: 'Se puso difícil y no entendía en qué estaba fallando.', en: 'It got hard and I could not tell what I was doing wrong.' }
};
/** Quien no encontró una pieza que le hablara, según lo que busca. */
export const driverVoice: Record<DriverSlug, T> = {
	identity: { es: 'Funcionaba, pero no era parte de nada que me importara.', en: 'It worked, but it was not part of anything I cared about.' },
	empowerment: { es: 'Todo venía decidido. Yo sólo obedecía.', en: 'Everything was already decided. I just followed.' },
	relatedness: { es: 'Lo hice sin nadie al lado. Me faltó gente.', en: 'I did it alone the whole time. I missed people.' },
	hedonism: { es: 'Era útil y aburridísimo.', en: 'It was useful and terribly dull.' },
	efficiency: { es: 'Me quitaba más tiempo del que me devolvía.', en: 'It took more time than it gave back.' },
	mastery: { es: 'No sentí que estuviera mejorando en algo.', en: 'I did not feel I was getting better at anything.' },
	discovery: { es: 'A los pocos días ya lo había visto todo.', en: 'After a few days I had already seen it all.' }
};
export const stayVoice: Record<PieceId, T> = {
	points: { es: 'El marcador me dice cómo voy. Por eso lo miro.', en: 'The marker tells me how I am doing. That is why I look at it.' },
	ranking: { es: 'Me gusta medirme. Aquí sé con quién.', en: 'I like to measure myself. Here I know against whom.' },
	prize: { es: 'Entré por el premio y algo más me dejó aquí.', en: 'I came for the prize and something else kept me here.' },
	choose: { es: 'Escogí mi reto. Es mío, así que lo termino.', en: 'I picked my challenge. It is mine, so I will finish it.' },
	info: { es: 'Cada vez sé qué corregir. Se nota que avanzo.', en: 'I always know what to fix. I can tell I am improving.' },
	grow: { es: 'Cuando empieza a ser fácil, aparece algo nuevo.', en: 'Just when it gets easy, something new appears.' },
	mission: { es: 'Vi a quién le sirvió. No lo voy a dejar ahora.', en: 'I saw who it helped. I am not leaving now.' },
	team: { es: 'Mi equipo necesita mi parte. Y yo la de ellos.', en: 'My team needs my part. And I need theirs.' },
	surprise: { es: 'Todavía me falta algo por encontrar. Lo sé.', en: 'There is still something left to find. I know it.' },
	fewer: { es: 'Entro, resuelvo y salgo. Me ahorra tiempo de verdad.', en: 'I get in, solve it and get out. It really saves me time.' },
	craft: { es: 'Me gusta estar aquí. Así de simple.', en: 'I like being here. As simple as that.' }
};

export function voice(run: Run, f: Fate): T {
	if (f.reason === null) return f.best ? stayVoice[f.best] : driverVoice[f.person.d1];
	if (f.reason === 'noVoice') return driverVoice[f.person.d1];
	if (f.reason === 'lost') {
		const need = mainMissing(run);
		/* La mitad habla del caso; la otra, de lo que buscaba. */
		return need && f.person.i % 2 === 0 ? needVoice[need] : driverVoice[f.person.d1];
	}
	return reasonVoice[f.reason];
}

/** La necesidad más importante del caso que ninguna pieza cubre. */
export function mainMissing(run: { caseId: string; picks: PieceId[] }): Need | null {
	const c = gameCases.find((x) => x.id === run.caseId)!;
	const given = pieces.filter((p) => run.picks.includes(p.id)).flatMap((p) => p.gives);
	return (Object.entries(c.needs) as [Need, number][]).filter(([n]) => !given.includes(n)).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
}

/** Lectura del resultado: qué pasó, dicho en una o dos frases. */
export function reading(run: Run): T {
	const has = (id: PieceId) => run.picks.includes(id);
	const top = (Object.entries(run.lostBy) as [Reason, number][]).filter(([r]) => r !== 'never').sort((a, b) => b[1] - a[1])[0]?.[0];
	if (has('points') && has('info') && run.stay >= GOAL)
		return {
			es: 'Los puntos se quedaron y funcionaron. No porque premien: porque ahora dicen algo que la persona necesita saber.',
			en: 'The points stayed and worked. Not because they pay: because now they say something people need to know.'
		};
	if (run.stay >= GOAL)
		return run.picks.some((id) => pieces.find((p) => p.id === id)?.pull)
			? {
					es: `Se apagaron los premios y ${run.stay} personas siguieron. Tenían motivos propios para volver.`,
					en: `The prizes were switched off and ${run.stay} people stayed. They had reasons of their own to return.`
				}
			: {
					es: 'El día 60 casi no se nota en la curva: tu sistema no dependía de premios. Quien sigue ahí tiene motivos propios para volver.',
					en: 'Day 60 barely shows on the curve: your system did not depend on prizes. Those still there have reasons of their own to return.'
				};
	if (top === 'behind')
		return {
			es: 'La tabla animó a los primeros y desalentó a casi todos los demás. Quien va atrás aprende que esforzarse no cambia nada.',
			en: 'The board encouraged the leaders and discouraged almost everyone else. Those behind learn that effort changes nothing.'
		};
	if (top === 'prizeOff' || top === 'saturated')
		return {
			es: 'Hubo un gran arranque. Después el premio se volvió costumbre y, al apagarlo, no quedó otra razón para volver.',
			en: 'It started strong. Then the prize became routine and, once it was switched off, there was no other reason to return.'
		};
	if (top === 'tooHard')
		return {
			es: 'El reto creció, pero nadie le dijo a la gente en qué fallaba. Dificultad sin información es un muro.',
			en: 'The challenge grew, but nobody told people what they were getting wrong. Difficulty without information is a wall.'
		};
	return {
		es: 'Las piezas le hablaron a una parte del grupo. El resto no encontró nada para sí y se fue sin hacer ruido.',
		en: 'The pieces spoke to part of the group. The rest found nothing for themselves and left quietly.'
	};
}

/** Una pista, si la piden: pregunta en vez de dar la respuesta. */
export function hint(run: Run): T {
	const need = mainMissing(run);
	const q: Record<Need, T> = {
		clarity: { es: 'En este caso nadie sabe si avanza. ¿Qué pieza se lo diría?', en: 'In this case nobody knows if they are improving. Which piece would tell them?' },
		choice: { es: 'Aquí todo llega impuesto. ¿Qué pieza le devuelve una decisión a la gente?', en: 'Everything here is imposed. Which piece gives people a decision back?' },
		ease: { es: 'La entrada cuesta demasiado. ¿Qué pieza la haría más fácil?', en: 'Getting in costs too much. Which piece would make it easier?' },
		bond: { es: 'La gente no tiene motivos para hablarse. ¿Qué pieza haría que se necesiten?', en: 'People have no reason to talk to each other. Which piece would make them need one another?' },
		sense: { es: 'Nadie ve para qué sirve su esfuerzo. ¿Qué pieza lo mostraría?', en: 'Nobody sees what their effort is for. Which piece would show it?' },
		novelty: { es: 'Todos los días son iguales. ¿Qué pieza haría distinto el día 40?', en: 'Every day is the same. Which piece would make day 40 different?' }
	};
	if (run.picks.includes('ranking') && run.stay < GOAL) return { es: 'Mira quién se fue por la tabla. ¿Qué pondrías en su lugar para esas personas?', en: 'Look at who left because of the board. What would you put there instead for them?' };
	if (need) return q[need];
	const low = [...run.byDriver].sort((a, b) => a.stay / a.total - b.stay / b.total)[0];
	const say: Record<DriverSlug, T> = {
		identity: { es: 'que buscan un propósito', en: 'looking for a purpose' },
		empowerment: { es: 'que quieren decidir', en: 'who want to decide' },
		relatedness: { es: 'que buscan a otras personas', en: 'looking for other people' },
		hedonism: { es: 'que vienen a disfrutar', en: 'who come to enjoy it' },
		efficiency: { es: 'que cuidan su tiempo', en: 'who guard their time' },
		mastery: { es: 'que quieren mejorar', en: 'who want to improve' },
		discovery: { es: 'que quieren explorar', en: 'who want to explore' }
	};
	return {
		es: `De las ${low.total} personas ${say[low.d].es} quedan ${low.stay}. ¿Qué pieza les hablaría?`,
		en: `Of the ${low.total} people ${say[low.d].en}, ${low.stay} remain. Which piece would speak to them?`
	};
}
