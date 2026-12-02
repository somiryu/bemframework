// Servidor de «La Mesa de Puerto Eco» (taller /taller con workshop = 'puerto-eco').
// Todo el contenido vive en $lib/content/talleres/puertoEco.ts; aquí solo hay estado
// de la sala, respuestas y los cálculos de la revelación (repartos, histogramas,
// distancias de apuesta). Las respuestas se guardan en taller_responses con
// saveAnswer, sin migración (ver docs/taller_puerto_eco_spec.md §3).
//
// Caja negra: nada de lo que revela un caso (porcentajes, histograma, revealPoints,
// referencePct, correctOption) sale antes de la etapa `reveal`. Los campos
// `fictional`, `revealPoints` y `facilitatorNotes` nunca viajan en las etapas de
// apuesta y respuesta, y `fictional` no viaja nunca.

import { db } from '$lib/server/db';
import { saveAnswer, slideRows, type TallerSession } from '$lib/server/taller';
import {
	CASES,
	CASE_BY_ID,
	CLOSING,
	ELECTIVE_CASES,
	FIXED_CASES,
	HYPER_CHECK,
	INTRO_SLIDES,
	PUERTO_ECO_FICHA,
	type PECase
} from '$lib/content/talleres/puertoEco';

export const STAGES = [
	'lobby',
	'intro', // pantallas de contexto e investigación (introIndex)
	'ficha',
	'case', // la sala lee el caso (sin opciones)
	'table',
	'bet',
	'answer',
	'reveal',
	'points', // qué significa: los puntos de la revelación
	'hyper',
	'hyperReveal',
	'cta',
	'menu',
	'menuVote',
	'closing',
	'closingWall',
	'end'
] as const;
export type Stage = (typeof STAGES)[number];

export interface PEState {
	stage: Stage;
	caseId: string | null;
	played: string[];
	menuRound: number;
	/** Pantalla de entrada en curso (etapa `intro`). */
	introIndex: number;
	timer: { endsAt: number } | null;
	/** Se incrementa en cada cambio de etapa: evita el doble avance (doble clic, dos facilitadores). */
	seq: number;
	stageAt: number;
}

export const MAX_CLOSING = 280;
export const TIMER_SECONDS = [10, 30, 45, 60, 120, 180];

export class PEInputError extends Error {
	status: number;
	constructor(status: number, message: string) {
		super(message);
		this.status = status;
	}
}

export function initialState(): PEState {
	return {
		stage: 'lobby',
		caseId: null,
		played: [],
		menuRound: 0,
		introIndex: 0,
		timer: null,
		seq: 0,
		stageAt: 0
	};
}

export function normalizePEState(raw: any): PEState {
	const base = initialState();
	if (!raw || typeof raw !== 'object') return base;
	let stage: Stage = (STAGES as readonly string[]).includes(raw.stage) ? raw.stage : 'lobby';
	// La apuesta y la respuesta son una sola etapa: cada jugador las hace a su ritmo en el celular.
	if (stage === 'answer') stage = 'bet';
	const caseId = typeof raw.caseId === 'string' && CASE_BY_ID.has(raw.caseId) ? raw.caseId : null;
	return {
		stage,
		caseId,
		played: Array.isArray(raw.played)
			? raw.played.filter((id: unknown) => typeof id === 'string' && CASE_BY_ID.has(id))
			: [],
		menuRound: Number.isInteger(raw.menuRound) && raw.menuRound >= 0 ? raw.menuRound : 0,
		// Salas creadas antes de las pantallas de entrada no traen introIndex.
		introIndex:
			Number.isInteger(raw.introIndex) && raw.introIndex >= 0 && raw.introIndex < INTRO_SLIDES.length
				? raw.introIndex
				: 0,
		timer:
			raw.timer && Number.isFinite(raw.timer.endsAt) ? { endsAt: Number(raw.timer.endsAt) } : null,
		seq: Number.isInteger(raw.seq) ? raw.seq : 0,
		stageAt: Number.isFinite(raw.stageAt) ? raw.stageAt : 0
	};
}

// ─── Utilidades de flujo ────────────────────────────────────────────────────

const currentCase = (state: PEState): PECase | null =>
	state.caseId ? (CASE_BY_ID.get(state.caseId) ?? null) : null;

const nextFixed = (state: PEState) => FIXED_CASES.find((c) => !state.played.includes(c.id)) ?? null;
export const availableElectives = (state: PEState) =>
	ELECTIVE_CASES.filter((c) => !state.played.includes(c.id));

const minutesMs = (m: number) => Math.round(m * 60_000);

function enter(
	state: PEState,
	stage: Stage,
	caseId: string | null = state.caseId,
	timerMs: number | null = null
): PEState {
	const now = Date.now();
	return {
		...state,
		stage,
		caseId,
		seq: state.seq + 1,
		stageAt: now,
		timer: timerMs ? { endsAt: now + timerMs } : null
	};
}

function enterCase(state: PEState, c: PECase): PEState {
	return enter(state, 'case', c.id);
}

/** Tras la revelación y el chequeo: el llamado a la acción, o directo a lo siguiente si el caso no tiene. */
function toCta(state: PEState, c: PECase): PEState {
	return c.cta ? enter(state, 'cta', c.id, minutesMs(c.cta.minutes)) : afterCase(state);
}

/** Qué sigue cuando termina el llamado a la acción de un caso. */
function afterCase(state: PEState): PEState {
	const fixed = nextFixed(state);
	if (fixed) return enterCase(state, fixed);
	if (availableElectives(state).length) return enter(state, 'menu', null);
	return enter(state, 'closing', null);
}

/** Etapa «anterior» al abrir un caso: de dónde viene la sala. */
function beforeCase(state: PEState, c: PECase): PEState {
	if (c.kind === 'elective') return enter(state, 'menu', null);
	const idx = FIXED_CASES.findIndex((f) => f.id === c.id);
	if (idx <= 0) return enter(state, 'ficha', null);
	const prev = FIXED_CASES[idx - 1];
	return prev.cta ? enter(state, 'cta', prev.id) : enter(state, 'points', prev.id);
}

function resolveMenuVote(state: PEState, votes: number[]): PECase {
	const avail = availableElectives(state);
	let best = 0;
	votes.forEach((v, i) => {
		if (v > (votes[best] ?? 0)) best = i;
	});
	return avail[best];
}

/**
 * Mueve la sala. `votes` solo se usa al cerrar la votación del menú: cantidad de
 * votos por caso disponible, en el orden de availableElectives.
 */
export function advance(
	state: PEState,
	action:
		| { to: 'next'; votes?: number[] }
		| { to: 'prev' }
		| { to: 'final' }
		| { to: 'pick'; caseId: string }
		| { to: 'menuVote' }
): PEState {
	const c = currentCase(state);

	if (action.to === 'final') {
		if (state.stage === 'lobby' || state.stage === 'intro')
			throw new PEInputError(409, 'Abre primero la ficha de Puerto Eco.');
		if (['closing', 'closingWall', 'end'].includes(state.stage)) return state;
		return enter(state, 'closing', null);
	}

	if (action.to === 'pick') {
		if (state.stage !== 'menu' && state.stage !== 'menuVote')
			throw new PEInputError(409, 'Solo se escoge un expediente desde el menú.');
		const pick = availableElectives(state).find((e) => e.id === action.caseId);
		if (!pick) throw new PEInputError(400, 'Ese expediente no está disponible.');
		return enterCase({ ...state, menuRound: state.menuRound + (state.stage === 'menuVote' ? 1 : 0) }, pick);
	}

	if (action.to === 'menuVote') {
		if (state.stage !== 'menu') throw new PEInputError(409, 'La votación se abre desde el menú.');
		return enter(state, 'menuVote', null);
	}

	if (action.to === 'next') {
		switch (state.stage) {
			case 'lobby':
				return INTRO_SLIDES.length
					? enter({ ...state, introIndex: 0 }, 'intro', null)
					: enter(state, 'ficha', null);
			case 'intro':
				return state.introIndex < INTRO_SLIDES.length - 1
					? enter({ ...state, introIndex: state.introIndex + 1 }, 'intro', null)
					: enter(state, 'ficha', null);
			case 'ficha': {
				const first = nextFixed(state);
				return first ? enterCase(state, first) : enter(state, 'menu', null);
			}
			case 'case':
				return c && c.tableTalkMinutes > 0
					? enter(state, 'table', c.id, minutesMs(c.tableTalkMinutes))
					: enter(state, 'bet');
			case 'table':
				return enter(state, 'bet');
			case 'bet': {
				// Apuesta y respuesta se hacen en el celular; el facilitador solo decide cuándo revelar.
				if (!c) return state;
				const played = state.played.includes(c.id) ? state.played : [...state.played, c.id];
				return enter({ ...state, played }, 'reveal');
			}
			case 'reveal':
				return enter(state, 'points');
			case 'points':
				return c && c.hyperCheck ? enter(state, 'hyper') : c ? toCta(state, c) : state;
			case 'hyper':
				return enter(state, 'hyperReveal');
			case 'hyperReveal':
				return c ? toCta(state, c) : state;
			case 'cta':
				return afterCase(state);
			case 'menu':
				throw new PEInputError(409, 'Escoge un expediente o abre la votación de la sala.');
			case 'menuVote': {
				const winner = resolveMenuVote(state, action.votes ?? []);
				if (!winner) return enter(state, 'closing', null);
				return enterCase({ ...state, menuRound: state.menuRound + 1 }, winner);
			}
			case 'closing':
				return enter(state, 'closingWall', null);
			case 'closingWall':
				return enter(state, 'end', null);
			default:
				return state;
		}
	}

	// prev
	switch (state.stage) {
		case 'lobby':
			return state;
		case 'intro':
			return state.introIndex > 0
				? enter({ ...state, introIndex: state.introIndex - 1 }, 'intro', null)
				: enter(state, 'lobby', null);
		case 'ficha':
			return INTRO_SLIDES.length
				? enter({ ...state, introIndex: INTRO_SLIDES.length - 1 }, 'intro', null)
				: enter(state, 'lobby', null);
		case 'case':
			return c ? beforeCase(state, c) : state;
		case 'table':
			return enter(state, 'case');
		case 'bet':
			return c && c.tableTalkMinutes > 0 ? enter(state, 'table', c.id) : enter(state, 'case');
		case 'answer':
			return enter(state, 'bet');
		case 'reveal':
			// Un caso que se vuelve a abrir deja de contar como jugado hasta que se revele otra vez.
			return enter({ ...state, played: state.played.filter((id) => id !== state.caseId) }, 'bet');
		case 'points':
			return enter(state, 'reveal');
		case 'hyper':
			return enter(state, 'points');
		case 'hyperReveal':
			return enter(state, 'hyper');
		case 'cta':
			return c && c.hyperCheck ? enter(state, 'hyperReveal') : enter(state, 'points');
		case 'menu': {
			const last = state.played[state.played.length - 1];
			const lastCase = last ? CASE_BY_ID.get(last) : null;
			if (!lastCase) return enter(state, 'ficha', null);
			return lastCase.cta
				? enter(state, 'cta', lastCase.id)
				: enter(state, lastCase.hyperCheck ? 'hyperReveal' : 'points', lastCase.id);
		}
		case 'menuVote':
			return enter(state, 'menu', null);
		case 'closing':
			return availableElectives(state).length && !nextFixed(state)
				? enter(state, 'menu', null)
				: enter(state, 'ficha', null);
		case 'closingWall':
			return enter(state, 'closing', null);
		case 'end':
			return enter(state, 'closingWall', null);
	}
}

export function setTimer(state: PEState, seconds: unknown): PEState {
	if (seconds === null || seconds === 0) return { ...state, timer: null };
	if (typeof seconds !== 'number' || !TIMER_SECONDS.includes(seconds))
		throw new PEInputError(400, 'Temporizador no válido.');
	return { ...state, timer: { endsAt: Date.now() + seconds * 1000 } };
}

// ─── Respuestas ─────────────────────────────────────────────────────────────

export interface PEParticipant {
	id: string;
	email: string;
}

const slotBet = (id: string) => `bet:${id}`;
const slotAnswer = (id: string) => `answer:${id}`;
const slotHyper = (id: string) => `hyper:${id}`;
const slotMenu = (n: number) => `menu:${n}`;
const SLOT_CLOSING = 'closing';

/** Apuesta guardada: un entero 0–100 por cada opción del caso, o null si no es válida. */
export function parseBet(text: string | null | undefined, c: PECase): number[] | null {
	if (!text) return null;
	try {
		const obj = JSON.parse(text);
		const out: number[] = [];
		for (const o of c.options) {
			const v = obj?.[o.id];
			if (!Number.isInteger(v) || v < 0 || v > 100) return null;
			out.push(v);
		}
		return out;
	} catch {
		return null;
	}
}

function check(res: { error: any }) {
	if (res.error) throw new PEInputError(500, 'No se pudo guardar tu respuesta.');
}

export async function savePEAnswer(
	session: TallerSession,
	state: PEState,
	me: PEParticipant,
	body: any
) {
	const code = session.code;
	const c = currentCase(state);
	const type = body?.type;

	if (type === 'bet') {
		if (!c || state.stage !== 'bet') throw new PEInputError(409, 'Este caso ya se cerró.');
		const values: Record<string, number> = {};
		for (const o of c.options) {
			const v = body.values?.[o.id];
			if (!Number.isInteger(v) || v < 0 || v > 100)
				throw new PEInputError(400, 'Cada apuesta debe ser un número entero entre 0 y 100.');
			values[o.id] = v;
		}
		check(
			await saveAnswer(code, me.id, slotBet(c.id), {
				choice: null,
				scale: null,
				text: JSON.stringify(values)
			})
		);
		return;
	}

	if (type === 'answer') {
		if (!c || state.stage !== 'bet')
			throw new PEInputError(409, 'La respuesta de este caso ya se cerró.');
		const choice = Number(body.choice);
		if (!Number.isInteger(choice) || choice < 0 || choice >= c.options.length)
			throw new PEInputError(400, 'Opción no válida.');
		const rows = await slideRows(code, slotBet(c.id));
		const bet = rows.find((r: any) => r.participant_id === me.id);
		if (!parseBet(bet?.text, c)) throw new PEInputError(409, 'Primero envía tu apuesta.');
		check(await saveAnswer(code, me.id, slotAnswer(c.id), { choice, scale: null, text: null }));
		return;
	}

	if (type === 'hyper') {
		if (!c || state.stage !== 'hyper' || !c.hyperCheck)
			throw new PEInputError(409, 'Esta pregunta ya no está abierta.');
		const choice = Number(body.choice);
		if (choice !== 0 && choice !== 1) throw new PEInputError(400, 'Responde Sí o No.');
		check(await saveAnswer(code, me.id, slotHyper(c.id), { choice, scale: null, text: null }));
		return;
	}

	if (type === 'menu') {
		if (state.stage !== 'menuVote') throw new PEInputError(409, 'La votación no está abierta.');
		const choice = Number(body.choice);
		if (!Number.isInteger(choice) || choice < 0 || choice >= availableElectives(state).length)
			throw new PEInputError(400, 'Opción no válida.');
		check(await saveAnswer(code, me.id, slotMenu(state.menuRound), { choice, scale: null, text: null }));
		return;
	}

	if (type === 'closing') {
		if (state.stage !== 'closing') throw new PEInputError(409, 'El muro ya se cerró.');
		const text = String(body.text ?? '').trim().slice(0, MAX_CLOSING);
		if (!text) throw new PEInputError(400, 'Escribe tu respuesta antes de enviarla.');
		check(await saveAnswer(code, me.id, SLOT_CLOSING, { choice: null, scale: null, text }));
		return;
	}

	throw new PEInputError(400, 'Solicitud no válida.');
}

// ─── Cálculos de la revelación ──────────────────────────────────────────────

/** 0–10 → 0, 11–20 → 1, …, 91–100 → 9. */
export const decile = (v: number) => (v <= 10 ? 0 : Math.ceil(v / 10) - 1);

export interface RevealData {
	/** Personas que respondieron. */
	n: number;
	counts: number[];
	roomPct: number[];
	/** Dato del estudio por opción, solo si betTarget === 'reference'. */
	referencePct: number[] | null;
	/** Valor contra el que se compara la apuesta. */
	target: number[];
	/** Apuestas por opción y decil. */
	histogram: number[][];
	bettors: number;
	correctOption: number | null;
}

export function computeReveal(c: PECase, betRows: any[], answerRows: any[]): RevealData {
	const counts = c.options.map(() => 0);
	for (const r of answerRows) {
		if (Number.isInteger(r.choice) && r.choice >= 0 && r.choice < counts.length) counts[r.choice]++;
	}
	const n = counts.reduce((a, b) => a + b, 0);
	const roomPct = counts.map((k) => (n ? Math.round((100 * k) / n) : 0));
	const referencePct =
		c.betTarget === 'reference' ? c.options.map((o) => o.referencePct ?? 0) : null;
	const histogram = c.options.map(() => Array.from({ length: 10 }, () => 0));
	let bettors = 0;
	for (const r of betRows) {
		const bet = parseBet(r.text, c);
		if (!bet) continue;
		bettors++;
		bet.forEach((v, i) => histogram[i][decile(v)]++);
	}
	const correct = c.correctOption ? c.options.findIndex((o) => o.id === c.correctOption) : -1;
	return {
		n,
		counts,
		roomPct,
		referencePct,
		target: referencePct ?? roomPct,
		histogram,
		bettors,
		correctOption: correct >= 0 ? correct : null
	};
}

/** Distancia privada: |apuesta − valor| por opción y promedio. */
export function personalDistance(bet: number[], target: number[]) {
	const per = bet.map((v, i) => Math.abs(v - (target[i] ?? 0)));
	const avg = per.length ? per.reduce((a, b) => a + b, 0) / per.length : 0;
	return { per, avg: Math.round(avg) };
}

// ─── Vistas ─────────────────────────────────────────────────────────────────

async function everyone(code: string): Promise<PEParticipant[]> {
	const { data } = await db
		.from('taller_participants')
		.select('id, email')
		.eq('session_code', code)
		.order('email', { ascending: true });
	return (data as PEParticipant[]) || [];
}

/** Mentor BEM que acompaña cada caso (solo ilustración y nombre: no revela nada del caso). */
const GUIDE_BY_CASE: Record<string, 'sara' | 'wilkins' | 'kira' | 'emma'> = {
	'verifica-y-gana': 'emma',
	'donde-gamificar': 'kira',
	'por-que-compartieron': 'sara',
	'archivo-referentes': 'wilkins',
	'puntos-del-canal': 'emma',
	'dia-30': 'kira'
};

/** Pantalla del caso sin nada de lo que lo delata ni lo revela. */
function publicCase(c: PECase) {
	return {
		guide: GUIDE_BY_CASE[c.id] ?? 'kira',
		tag: c.tag,
		title: c.title,
		screen: c.screen,
		question: c.question,
		betPrompt: c.betPrompt,
		answerPrompt: c.answerPrompt,
		tableTalkMinutes: c.tableTalkMinutes,
		options: c.options.map((o) => ({ id: o.id, label: o.label, text: o.text }))
	};
}

const SLOT_STAGES: Partial<Record<Stage, (c: PECase, s: PEState) => string>> = {
	bet: (c) => slotBet(c.id),
	hyper: (c) => slotHyper(c.id),
	menuVote: (_c, s) => slotMenu(s.menuRound),
	closing: () => SLOT_CLOSING
};

type Audience = 'player' | 'host' | 'projector';

async function buildView(
	session: TallerSession,
	state: PEState,
	audience: Audience,
	me: PEParticipant | null
) {
	const people = await everyone(session.code);
	const c = currentCase(state);
	const stage = state.stage;
	const revealed = ['reveal', 'points', 'hyper', 'hyperReveal', 'cta'].includes(stage);
	const inCase =
		!!c && ['case', 'table', 'bet', 'reveal', 'points', 'hyper', 'hyperReveal', 'cta'].includes(stage);

	// Respuestas de la etapa en curso (conteos y, para el celular, la propia).
	let current: any[] = [];
	const slotOf = SLOT_STAGES[stage];
	if (slotOf && (c || stage === 'menuVote' || stage === 'closing'))
		current = await slideRows(session.code, slotOf(c as PECase, state));

	// En la etapa de apuesta se cuentan por separado las apuestas y las respuestas.
	let answerRows: any[] = [];
	if (stage === 'bet' && c) answerRows = await slideRows(session.code, slotAnswer(c.id));
	const betCount = stage === 'bet' ? current.filter((r: any) => !!parseBet(r.text, c as PECase)).length : 0;

	const view: Record<string, any> = {
		code: session.code,
		title: session.title,
		// El cliente en vivo detecta el cambio de etapa con estos dos campos.
		state: { step: state.seq, phase: stage },
		stage,
		seq: state.seq,
		participantCount: people.length,
		responseCount: stage === 'bet' ? answerRows.length : current.length,
		betCount,
		answerCount: answerRows.length,
		timer: state.timer,
		serverNow: Date.now(),
		stageAge: Math.max(0, Date.now() - state.stageAt),
		played: state.played.length
	};

	if (stage === 'ficha') view.ficha = PUERTO_ECO_FICHA;
	if (stage === 'intro') {
		view.intro = {
			index: state.introIndex,
			total: INTRO_SLIDES.length,
			slide: INTRO_SLIDES[state.introIndex]
		};
	}

	if (c && inCase) view.case = publicCase(c);

	// Lo propio (solo celular).
	if (me && c) {
		const [betRows, answerRows, hyperRows] = await Promise.all([
			slideRows(session.code, slotBet(c.id)),
			slideRows(session.code, slotAnswer(c.id)),
			c.hyperCheck ? slideRows(session.code, slotHyper(c.id)) : Promise.resolve([])
		]);
		const bet = parseBet(betRows.find((r: any) => r.participant_id === me.id)?.text, c);
		const answer = answerRows.find((r: any) => r.participant_id === me.id)?.choice ?? null;
		const hyper = hyperRows.find((r: any) => r.participant_id === me.id)?.choice ?? null;
		view.mine = { bet, answer, hyper };
		if (revealed) {
			const rd = computeReveal(c, betRows, answerRows);
			if (bet) view.mine.distance = personalDistance(bet, rd.target);
		}
	}

	if (stage === 'menuVote') {
		view.menu = availableElectives(state).map((e, i) => ({
			index: i,
			id: e.id,
			tag: e.tag,
			title: e.title,
			teaser: e.teaser ?? ''
		}));
		if (me)
			view.mine = {
				...(view.mine || {}),
				menu: current.find((r: any) => r.participant_id === me.id)?.choice ?? null
			};
		if (audience !== 'player') {
			const votes = view.menu.map(() => 0);
			for (const r of current)
				if (Number.isInteger(r.choice) && votes[r.choice] !== undefined) votes[r.choice]++;
			view.menuVotes = votes;
		} else {
			// El celular no necesita ids de casos.
			view.menu = view.menu.map(({ id, ...rest }: any) => rest);
		}
	}

	if (stage === 'menu' && audience !== 'player') {
		view.menu = ELECTIVE_CASES.map((e) => ({
			id: e.id,
			tag: e.tag,
			title: e.title,
			teaser: e.teaser ?? '',
			played: state.played.includes(e.id)
		}));
	}

	if (c && revealed) {
		const [betRows, answerRows] = await Promise.all([
			slideRows(session.code, slotBet(c.id)),
			slideRows(session.code, slotAnswer(c.id))
		]);
		const rd = computeReveal(c, betRows, answerRows);
		view.reveal = {
			...rd,
			options: c.options.map((o) => ({ id: o.id, label: o.label })),
			betTarget: c.betTarget,
			// Los puntos salen en la etapa «qué significa», no junto al gráfico.
			revealPoints: stage === 'reveal' ? undefined : c.revealPoints
		};
	}

	if (c && stage === 'hyper') view.hyper = { question: HYPER_CHECK.question, options: HYPER_CHECK.options };
	if (c && stage === 'hyperReveal') {
		const rows = await slideRows(session.code, slotHyper(c.id));
		const yes = rows.filter((r: any) => r.choice === 0).length;
		const no = rows.filter((r: any) => r.choice === 1).length;
		view.hyper = {
			question: HYPER_CHECK.question,
			options: HYPER_CHECK.options,
			yes,
			no,
			revealText: HYPER_CHECK.revealText
		};
	}

	if (c && stage === 'cta' && c.cta) view.cta = c.cta;

	if (stage === 'closing') {
		view.closing = { prompt: CLOSING.prompt, max: MAX_CLOSING };
		if (me) view.mine = { text: current.find((r: any) => r.participant_id === me.id)?.text ?? null };
	}
	if (stage === 'closingWall' || stage === 'end') {
		view.closing = {
			prompt: CLOSING.prompt,
			bridge: CLOSING.bridge,
			canvasNote: CLOSING.canvasNote,
			contact: CLOSING.contact
		};
		if (audience !== 'player') {
			const rows = await slideRows(session.code, SLOT_CLOSING);
			// Anónimo: los textos salen sin quién los escribió.
			view.wall = rows
				.map((r: any) => (r.text || '').trim())
				.filter(Boolean);
		}
	}

	if (audience === 'host') {
		if (c) view.facilitatorNotes = c.facilitatorNotes;
		view.playedIds = state.played;
		if (slotOf) {
			const done = new Set(current.map((r: any) => r.participant_id));
			const answered = new Set(answerRows.map((r: any) => r.participant_id));
			view.roster = people.map((p) => ({
				email: p.email,
				done: stage === 'bet' ? done.has(p.id) && answered.has(p.id) : done.has(p.id),
				bet: stage === 'bet' ? done.has(p.id) : undefined,
				answer: stage === 'bet' ? answered.has(p.id) : undefined
			}));
		}
		view.canFinish = !['lobby', 'intro', 'closing', 'closingWall', 'end'].includes(stage);
	}

	return view;
}

export const buildPlayerView = (session: TallerSession, state: PEState, me: PEParticipant) =>
	buildView(session, state, 'player', me);
export const buildHostView = (session: TallerSession, state: PEState) =>
	buildView(session, state, 'host', null);
export const buildProjectorView = (session: TallerSession, state: PEState) =>
	buildView(session, state, 'projector', null);

/** Votos del menú por caso disponible, en el orden de availableElectives. */
export async function menuVotes(session: TallerSession, state: PEState): Promise<number[]> {
	const avail = availableElectives(state);
	const votes = avail.map(() => 0);
	const rows = await slideRows(session.code, slotMenu(state.menuRound));
	for (const r of rows) if (Number.isInteger(r.choice) && votes[r.choice] !== undefined) votes[r.choice]++;
	return votes;
}

// ─── CSV ────────────────────────────────────────────────────────────────────

export async function peCsv(session: TallerSession) {
	const code = session.code;
	const people = await everyone(code);
	const emailOf = new Map(people.map((p) => [p.id, p.email]));

	const slots: Array<{ slot: string; c?: PECase; kind: string }> = [];
	for (const c of CASES) {
		slots.push({ slot: slotBet(c.id), c, kind: 'apuesta' });
		slots.push({ slot: slotAnswer(c.id), c, kind: 'respuesta' });
		if (c.hyperCheck) slots.push({ slot: slotHyper(c.id), c, kind: 'chequeo' });
	}
	for (let n = 0; n <= CASES.length; n++) slots.push({ slot: slotMenu(n), kind: 'menu' });
	slots.push({ slot: SLOT_CLOSING, kind: 'muro' });
	slots.push({ slot: 'optin', kind: 'info BEM' });

	const perSlot = await Promise.all(slots.map((s) => slideRows(code, s.slot)));

	// Un `=`, `+`, `-` o `@` inicial haría que Excel o Sheets ejecuten la celda: se neutraliza.
	const cell = (v: unknown) => {
		let t = String(v ?? '');
		if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
		return `"${t.replace(/"/g, '""')}"`;
	};
	const lines = [
		['email', 'tipo', 'caso', 'apuesta A', 'apuesta B', 'apuesta C', 'apuesta D', 'respuesta', 'texto', 'actualizado']
			.map(cell)
			.join(',')
	];
	slots.forEach((s, i) => {
		for (const r of perSlot[i]) {
			const bet = s.kind === 'apuesta' && s.c ? parseBet(r.text, s.c) : null;
			let answer = '';
			if (s.kind === 'respuesta' && s.c && Number.isInteger(r.choice))
				answer = s.c.options[r.choice]?.label ?? '';
			if (s.kind === 'chequeo' && Number.isInteger(r.choice)) answer = HYPER_CHECK.options[r.choice] ?? '';
			if (s.kind === 'menu' && Number.isInteger(r.choice)) answer = String(r.choice);
			if (s.kind === 'info BEM') answer = 'Sí';
			lines.push(
				[
					emailOf.get(r.participant_id),
					s.kind,
					s.c ? `${s.c.tag} · ${s.c.title}` : '',
					bet?.[0] ?? '',
					bet?.[1] ?? '',
					bet?.[2] ?? '',
					bet?.[3] ?? '',
					answer,
					s.kind === 'muro' ? (r.text ?? '') : '',
					r.updated_at ? new Date(r.updated_at).toISOString() : ''
				]
					.map(cell)
					.join(',')
			);
		}
	});
	return lines.join('\n');
}
