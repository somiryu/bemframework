// Server for «Behavior Is a Symptom» (/taller with workshop = 'epc-plaza'), the EPC
// talk. Content lives in $lib/content/talleres/epcPlaza.ts; this file holds room
// state, answers, BEM coins and the leaderboard. Answers go to
// taller_responses through saveAnswer (no migration): the alias uses the optional
// taller_participants.alias column added for Sala de Crisis.
//
// Black box: nothing about the room's split, scores or the simulated results leaves
// the server before the stage that reveals it.

import { db } from '$lib/server/db';
import { saveAnswer, slideRows, type TallerSession } from '$lib/server/taller';
import {
	BASE_POINTS,
	BET_COINS,
	CASES,
	CASE_BY_ID,
	CONTACT,
	CLOSING_SUMMARY,
	INTRO,
	MENU_CASES,
	MONDAY,
	OPENING_CASE,
	PATH_COINS,
	START_COINS,
	UNLOCK_COST,
	betPoints,
	type PlazaCase
} from '$lib/content/talleres/epcPlaza';

export const STAGES = [
	'lobby',
	'intro',
	'situation',
	'choose', // bet + path (+ unlocks), each player at their own pace
	'room', // the room's split, coins and leaderboard
	'emerged',
	'lens',
	'menu',
	'menuVote',
	'closing',
	'end'
] as const;
export type Stage = (typeof STAGES)[number];

export interface PlazaState {
	stage: Stage;
	caseId: string | null;
	/** Case files whose split was revealed, in play order. Only these score. */
	played: string[];
	menuRound: number;
	introIndex: number;
	timer: { endsAt: number } | null;
	/** Bumped on every stage change: stops double advances. */
	seq: number;
	stageAt: number;
}

export const TIMER_SECONDS = [30, 60, 90, 120, 180];

export class PlazaInputError extends Error {
	status: number;
	constructor(status: number, message: string) {
		super(message);
		this.status = status;
	}
}

export function initialState(): PlazaState {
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

export function normalizePlazaState(raw: any): PlazaState {
	const base = initialState();
	if (!raw || typeof raw !== 'object') return base;
	// Rooms saved before the word cloud was removed: anticipate → choose, cloud → room.
	const legacy: Record<string, Stage> = { anticipate: 'choose', cloud: 'room' };
	const stage: Stage = (STAGES as readonly string[]).includes(raw.stage)
		? raw.stage
		: (legacy[raw.stage] ?? 'lobby');
	const caseId = typeof raw.caseId === 'string' && CASE_BY_ID.has(raw.caseId) ? raw.caseId : null;
	return {
		stage,
		caseId,
		played: Array.isArray(raw.played)
			? raw.played.filter((id: unknown) => typeof id === 'string' && CASE_BY_ID.has(id))
			: [],
		menuRound: Number.isInteger(raw.menuRound) && raw.menuRound >= 0 ? raw.menuRound : 0,
		introIndex:
			Number.isInteger(raw.introIndex) && raw.introIndex >= 0 && raw.introIndex < INTRO.length
				? raw.introIndex
				: 0,
		timer:
			raw.timer && Number.isFinite(raw.timer.endsAt) ? { endsAt: Number(raw.timer.endsAt) } : null,
		seq: Number.isInteger(raw.seq) ? raw.seq : 0,
		stageAt: Number.isFinite(raw.stageAt) ? raw.stageAt : 0
	};
}

// ─── Flow ───────────────────────────────────────────────────────────────────

const currentCase = (state: PlazaState): PlazaCase | null =>
	state.caseId ? (CASE_BY_ID.get(state.caseId) ?? null) : null;

export const availableCases = (state: PlazaState) =>
	MENU_CASES.filter((c) => !state.played.includes(c.id));

function enter(
	state: PlazaState,
	stage: Stage,
	caseId: string | null = state.caseId,
	timerMs: number | null = null
): PlazaState {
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

const openCase = (state: PlazaState, c: PlazaCase) => enter(state, 'situation', c.id);

function afterCase(state: PlazaState): PlazaState {
	if (!state.played.includes(OPENING_CASE.id)) return openCase(state, OPENING_CASE);
	return availableCases(state).length ? enter(state, 'menu', null) : enter(state, 'closing', null);
}

function resolveMenuVote(state: PlazaState, votes: number[]): PlazaCase | undefined {
	const avail = availableCases(state);
	let best = 0;
	votes.forEach((v, i) => {
		if (v > (votes[best] ?? 0)) best = i;
	});
	return avail[best];
}

/** The last case the room finished (for «back» from the menu or the closing). */
function lastPlayed(state: PlazaState): PlazaCase | null {
	const id = state.played[state.played.length - 1];
	return id ? (CASE_BY_ID.get(id) ?? null) : null;
}

export function advance(
	state: PlazaState,
	action:
		| { to: 'next'; votes?: number[] }
		| { to: 'prev' }
		| { to: 'final' }
		| { to: 'pick'; caseId: string }
		| { to: 'menuVote' }
): PlazaState {
	const c = currentCase(state);

	if (action.to === 'final') {
		if (state.stage === 'lobby') throw new PlazaInputError(409, 'Start the session first.');
		if (state.stage === 'closing' || state.stage === 'end') return state;
		return enter(state, 'closing', null);
	}

	if (action.to === 'pick') {
		if (state.stage !== 'menu' && state.stage !== 'menuVote')
			throw new PlazaInputError(409, 'Case files are picked from the menu.');
		const pick = availableCases(state).find((e) => e.id === action.caseId);
		if (!pick) throw new PlazaInputError(400, 'That case file is not available.');
		return openCase(
			{ ...state, menuRound: state.menuRound + (state.stage === 'menuVote' ? 1 : 0) },
			pick
		);
	}

	if (action.to === 'menuVote') {
		if (state.stage !== 'menu') throw new PlazaInputError(409, 'Open the vote from the menu.');
		if (!availableCases(state).length) throw new PlazaInputError(409, 'No case files left.');
		return enter(state, 'menuVote', null);
	}

	if (action.to === 'next') {
		switch (state.stage) {
			case 'lobby':
				return INTRO.length
					? enter({ ...state, introIndex: 0 }, 'intro', null)
					: openCase(state, OPENING_CASE);
			case 'intro':
				return state.introIndex < INTRO.length - 1
					? enter({ ...state, introIndex: state.introIndex + 1 }, 'intro', null)
					: afterCase(state);
			case 'situation':
				return enter(state, 'choose');
			case 'choose': {
				if (!c) return state;
				const played = state.played.includes(c.id) ? state.played : [...state.played, c.id];
				return enter({ ...state, played }, 'room');
			}
			case 'room':
				return enter(state, 'emerged');
			case 'emerged':
				return enter(state, 'lens');
			case 'lens':
				return afterCase(state);
			case 'menu':
				throw new PlazaInputError(409, 'Pick a case file or open the room vote.');
			case 'menuVote': {
				const winner = resolveMenuVote(state, action.votes ?? []);
				if (!winner) return enter(state, 'closing', null);
				return openCase({ ...state, menuRound: state.menuRound + 1 }, winner);
			}
			case 'closing':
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
		case 'situation': {
			if (c?.id === OPENING_CASE.id)
				return INTRO.length
					? enter({ ...state, introIndex: INTRO.length - 1 }, 'intro', null)
					: enter(state, 'lobby', null);
			return enter(state, 'menu', null);
		}
		case 'choose':
			return enter(state, 'situation');
		case 'room':
			// Reopening a case un-scores the room reading until it is revealed again.
			return enter(
				{ ...state, played: state.played.filter((id) => id !== state.caseId) },
				'choose'
			);
		case 'emerged':
			return enter(state, 'room');
		case 'lens':
			return enter(state, 'emerged');
		case 'menu':
		case 'closing': {
			if (state.stage === 'closing' && availableCases(state).length && state.played.length)
				return enter(state, 'menu', null);
			const last = lastPlayed(state);
			return last ? enter(state, 'lens', last.id) : enter(state, 'lobby', null);
		}
		case 'menuVote':
			return enter(state, 'menu', null);
		case 'end':
			return enter(state, 'closing', null);
	}
	return state;
}

export function setTimer(state: PlazaState, seconds: unknown): PlazaState {
	if (seconds === null || seconds === 0) return { ...state, timer: null };
	if (typeof seconds !== 'number' || !TIMER_SECONDS.includes(seconds))
		throw new PlazaInputError(400, 'Invalid timer.');
	return { ...state, timer: { endsAt: Date.now() + seconds * 1000 } };
}

// ─── Answers ────────────────────────────────────────────────────────────────

export interface PlazaParticipant {
	id: string;
	email: string;
	alias: string | null;
}

export const displayName = (p: { email: string; alias?: string | null }) =>
	(p.alias || '').trim() || p.email.split('@')[0];

const slotBet = (id: string) => `bet:${id}`;
const slotPath = (id: string) => `path:${id}`;
const slotUnlock = (id: string) => `unlock:${id}`;
const slotMenu = (n: number) => `menu:${n}`;

/** A saved bet: one integer 0–100 per path, or null when invalid. */
export function parseBet(text: string | null | undefined, c: PlazaCase): number[] | null {
	if (!text) return null;
	try {
		const obj = JSON.parse(text);
		const out: number[] = [];
		for (const p of c.paths) {
			const v = obj?.[p.id];
			if (!Number.isInteger(v) || v < 0 || v > 100) return null;
			out.push(v);
		}
		return out;
	} catch {
		return null;
	}
}

/** Paths whose contradiction a player unlocked: sorted path indexes. */
export function parseUnlocks(text: string | null | undefined, c: PlazaCase): number[] {
	if (!text) return [];
	try {
		const arr = JSON.parse(text);
		if (!Array.isArray(arr)) return [];
		return [...new Set(arr)]
			.filter((i): i is number => Number.isInteger(i) && i >= 0 && i < c.paths.length)
			.sort((a, b) => a - b);
	} catch {
		return [];
	}
}

function check(res: { error: any }) {
	if (res.error) throw new PlazaInputError(500, 'Your answer could not be saved.');
}

export async function savePlazaAnswer(
	session: TallerSession,
	state: PlazaState,
	me: PlazaParticipant,
	body: any
) {
	const code = session.code;
	const c = currentCase(state);
	const type = body?.type;

	if (type === 'bet') {
		if (!c || state.stage !== 'choose')
			throw new PlazaInputError(409, 'Betting is closed for this case file.');
		const values: Record<string, number> = {};
		for (const p of c.paths) {
			const v = body.values?.[p.id];
			if (!Number.isInteger(v) || v < 0 || v > 100)
				throw new PlazaInputError(400, 'Each bet must be a whole number from 0 to 100.');
			values[p.id] = v;
		}
		if (Object.values(values).reduce((x, y) => x + y, 0) !== 100)
			throw new PlazaInputError(400, 'Your bets must add up to 100%.');
		check(
			await saveAnswer(code, me.id, slotBet(c.id), {
				choice: null,
				scale: null,
				text: JSON.stringify(values)
			})
		);
		return;
	}

	if (type === 'path') {
		if (!c || state.stage !== 'choose')
			throw new PlazaInputError(409, 'Voting is closed for this case file.');
		const choice = Number(body.choice);
		if (!Number.isInteger(choice) || choice < 0 || choice >= c.paths.length)
			throw new PlazaInputError(400, 'Invalid path.');
		const rows = await slideRows(code, slotBet(c.id));
		if (!parseBet(rows.find((r: any) => r.participant_id === me.id)?.text, c))
			throw new PlazaInputError(409, 'Send your bet first.');
		check(await saveAnswer(code, me.id, slotPath(c.id), { choice, scale: null, text: null }));
		return;
	}

	if (type === 'unlock') {
		if (!c || state.stage !== 'choose')
			throw new PlazaInputError(409, 'Contradictions open while the vote is open.');
		const path = Number(body.path);
		if (!Number.isInteger(path) || path < 0 || path >= c.paths.length)
			throw new PlazaInputError(400, 'Invalid path.');
		const rows = await slideRows(code, slotUnlock(c.id));
		const had = parseUnlocks(rows.find((r: any) => r.participant_id === me.id)?.text, c);
		if (had.includes(path)) return;
		if ((await coinsOf(session, state, me)) < UNLOCK_COST)
			throw new PlazaInputError(409, `You need ${UNLOCK_COST} BEM coins to open a contradiction.`);
		check(
			await saveAnswer(code, me.id, slotUnlock(c.id), {
				choice: null,
				scale: null,
				text: JSON.stringify([...had, path].sort((a, b) => a - b))
			})
		);
		return;
	}

	if (type === 'menu') {
		if (state.stage !== 'menuVote') throw new PlazaInputError(409, 'The vote is not open.');
		const choice = Number(body.choice);
		if (!Number.isInteger(choice) || choice < 0 || choice >= availableCases(state).length)
			throw new PlazaInputError(400, 'Invalid option.');
		check(
			await saveAnswer(code, me.id, slotMenu(state.menuRound), { choice, scale: null, text: null })
		);
		return;
	}

	throw new PlazaInputError(400, 'Invalid request.');
}

// ─── Split, scores and leaderboard ──────────────────────────────────────────

export interface Split {
	n: number;
	counts: number[];
	pct: number[];
}

export function computeSplit(c: PlazaCase, pathRows: any[]): Split {
	const counts = c.paths.map(() => 0);
	for (const r of pathRows)
		if (Number.isInteger(r.choice) && r.choice >= 0 && r.choice < counts.length) counts[r.choice]++;
	const n = counts.reduce((a, b) => a + b, 0);
	return { n, counts, pct: counts.map((k) => (n ? Math.round((100 * k) / n) : 0)) };
}

/** Points per path for one bet against the room's split. */
export const pointsFor = (bet: number[], pct: number[]) =>
	bet.map((v, i) => betPoints(pct[i] ?? 0, v));

interface CaseScores {
	split: Split;
	/** participant id → coins for reading the room on this case (only once revealed). */
	points: Map<string, number>;
	/** participant id → BEM coins for taking part: bet, path, minus unlocks. */
	actions: Map<string, number>;
	/** How the room bet on each path: bets per 10-point band (0–9 … 90–100) and the mean. */
	bets: { n: number; deciles: number[][]; mean: number[] };
}

/**
 * One case file. Ranking points (`points`) come only from reading the room and only
 * once it is revealed; BEM coins (`actions`) are a separate currency.
 */
async function caseScores(code: string, c: PlazaCase, revealed: boolean): Promise<CaseScores> {
	const [betRows, pathRows, unlockRows] = await Promise.all([
		slideRows(code, slotBet(c.id)),
		slideRows(code, slotPath(c.id)),
		slideRows(code, slotUnlock(c.id))
	]);
	const split = computeSplit(c, pathRows);
	const points = new Map<string, number>();
	const actions = new Map<string, number>();
	const add = (id: string, n: number) => actions.set(id, (actions.get(id) ?? 0) + n);
	const deciles = c.paths.map(() => Array(10).fill(0) as number[]);
	const sums = c.paths.map(() => 0);
	let n = 0;
	for (const r of betRows) {
		const bet = parseBet(r.text, c);
		if (!bet) continue;
		n++;
		bet.forEach((v, i) => {
			deciles[i][Math.min(9, Math.floor(v / 10))]++;
			sums[i] += v;
		});
		add(r.participant_id, BET_COINS);
		if (revealed)
			points.set(
				r.participant_id,
				pointsFor(bet, split.pct).reduce((a, b) => a + b, 0)
			);
	}
	for (const r of pathRows) if (Number.isInteger(r.choice)) add(r.participant_id, PATH_COINS);
	for (const r of unlockRows) add(r.participant_id, -UNLOCK_COST * parseUnlocks(r.text, c).length);
	return {
		split,
		points,
		actions,
		bets: { n, deciles, mean: sums.map((t) => (n ? Math.round(t / n) : 0)) }
	};
}

/** Case files whose coins count: the ones revealed, plus the one open now. */
function countedCases(state: PlazaState) {
	const out = state.played
		.map((id) => CASE_BY_ID.get(id))
		.filter(Boolean)
		.map((c) => ({ c: c as PlazaCase, revealed: true }));
	const c = currentCase(state);
	if (c && !state.played.includes(c.id)) out.push({ c, revealed: false });
	return out;
}

/** One player's BEM coins right now (the phone's live balance). */
export async function coinsOf(
	session: TallerSession,
	state: PlazaState,
	me: PlazaParticipant
): Promise<number> {
	const per = await Promise.all(
		countedCases(state).map(({ c, revealed }) => caseScores(session.code, c, revealed))
	);
	return per.reduce((sum, cs) => sum + (cs.actions.get(me.id) ?? 0), START_COINS);
}

export interface Standing {
	id: string;
	name: string;
	score: number;
	delta: number;
	rank: number;
	/** Positive: moved up since the previous case file. */
	rankDelta: number;
}

function rankOf(entries: { id: string; name: string; score: number }[]) {
	const sorted = [...entries].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
	const ranks = new Map<string, number>();
	sorted.forEach((e, i) => {
		// Ties share a rank.
		const prev = sorted[i - 1];
		ranks.set(e.id, prev && prev.score === e.score ? ranks.get(prev.id)! : i + 1);
	});
	return { sorted, ranks };
}

// Every phone refetches on a stage change: one computation per room and stage serves them all.
const boardCache = new Map<string, { at: number; value: Standing[] }>();
const BOARD_TTL = 15_000;

/** Scores after every played case file, with movement since the one before the last. */
export async function leaderboard(
	session: TallerSession,
	state: PlazaState,
	people: PlazaParticipant[]
): Promise<Standing[]> {
	const key = `${session.code}:${state.seq}:${people.length}`;
	const hit = boardCache.get(key);
	if (hit && Date.now() - hit.at < BOARD_TTL) return hit.value;

	// Ranking points only: reading the room on revealed case files. BEM coins don't count.
	const played = state.played.map((id) => CASE_BY_ID.get(id)).filter(Boolean) as PlazaCase[];
	const perCase = await Promise.all(played.map((c) => caseScores(session.code, c, true)));
	const last = perCase.length - 1;

	const now = people.map((p) => {
		let before = BASE_POINTS;
		perCase.forEach((cs, i) => {
			if (i < last) before += cs.points.get(p.id) ?? 0;
		});
		const gained = last >= 0 ? (perCase[last].points.get(p.id) ?? 0) : 0;
		return { id: p.id, name: displayName(p), before, score: before + gained };
	});
	const prevRanks = rankOf(now.map((e) => ({ id: e.id, name: e.name, score: e.before }))).ranks;
	const { sorted, ranks } = rankOf(now);
	const value = sorted.map((e) => {
		const full = now.find((x) => x.id === e.id)!;
		const rank = ranks.get(e.id)!;
		return {
			id: e.id,
			name: e.name,
			score: e.score,
			delta: e.score - full.before,
			rank,
			rankDelta: last > 0 ? (prevRanks.get(e.id) ?? rank) - rank : 0
		};
	});
	if (boardCache.size > 200) boardCache.clear();
	boardCache.set(key, { at: Date.now(), value });
	return value;
}

// ─── Views ──────────────────────────────────────────────────────────────────

async function everyone(code: string): Promise<PlazaParticipant[]> {
	const { data } = await db
		.from('taller_participants')
		.select('id, email, alias')
		.eq('session_code', code)
		.order('email', { ascending: true });
	return (data as PlazaParticipant[]) || [];
}

type Audience = 'player' | 'host' | 'projector';

/**
 * What a case file shows before anything is revealed. The projector gets each path's
 * name and description; the phone adds why it convinces, and a contradiction only once
 * that player paid to unlock it; the facilitator sees everything.
 */
function publicCase(c: PlazaCase, audience: Audience, unlocked: number[] = []) {
	return {
		id: c.id,
		n: c.n,
		tag: c.tag,
		title: c.title,
		situation: c.situation,
		question: c.question,
		paths: c.paths.map((p, i) => ({
			id: p.id,
			name: p.name,
			mechanic: p.mechanic,
			text: p.text,
			...(audience !== 'projector' ? { why: p.why } : {}),
			...(audience === 'host' || unlocked.includes(i) ? { contradiction: p.contradiction } : {})
		})),
		studies: c.studies ?? null
	};
}

const SLOT_STAGES: Partial<Record<Stage, (c: PlazaCase | null, s: PlazaState) => string | null>> = {
	choose: (c) => (c ? slotPath(c.id) : null),
	menuVote: (_c, s) => slotMenu(s.menuRound)
};

async function buildView(
	session: TallerSession,
	state: PlazaState,
	audience: Audience,
	me: PlazaParticipant | null
) {
	const code = session.code;
	const people = await everyone(code);
	const c = currentCase(state);
	const stage = state.stage;
	const inCase = !!c && ['situation', 'choose', 'room', 'emerged', 'lens'].includes(stage);

	const slot = SLOT_STAGES[stage]?.(c, state) ?? null;
	const current = slot ? await slideRows(code, slot) : [];
	const betRows = stage === 'choose' && c ? await slideRows(code, slotBet(c.id)) : [];

	const view: Record<string, any> = {
		code,
		title: session.title,
		// The live client spots stage changes with these two fields.
		state: { step: state.seq, phase: stage },
		stage,
		seq: state.seq,
		participantCount: people.length,
		responseCount: current.length,
		betCount: betRows.filter((r: any) => !!parseBet(r.text, c as PlazaCase)).length,
		timer: state.timer,
		serverNow: Date.now(),
		stageAge: Math.max(0, Date.now() - state.stageAt),
		played: state.played.length,
		total: CASES.length
	};

	if (me) view.me = { name: displayName(me) };

	if (stage === 'intro')
		view.intro = { index: state.introIndex, total: INTRO.length, screen: INTRO[state.introIndex] };
	// The phone's own answers for this case file.
	let unlocked: number[] = [];
	if (me && c && inCase) {
		const [bets, paths, unlocks] = await Promise.all([
			stage === 'choose' ? Promise.resolve(betRows) : slideRows(code, slotBet(c.id)),
			slideRows(code, slotPath(c.id)),
			slideRows(code, slotUnlock(c.id))
		]);
		unlocked = parseUnlocks(unlocks.find((r: any) => r.participant_id === me.id)?.text, c);
		view.mine = {
			bet: parseBet(bets.find((r: any) => r.participant_id === me.id)?.text, c),
			path: paths.find((r: any) => r.participant_id === me.id)?.choice ?? null,
			unlocked
		};
	}
	if (c && inCase) view.case = publicCase(c, audience, unlocked);
	if (me) {
		view.coins = await coinsOf(session, state, me);
		// Ranking points on the phone's top bar (cached board: one computation per stage).
		const board = await leaderboard(session, state, people);
		view.points = board.find((s) => s.id === me.id)?.score ?? BASE_POINTS;
	}

	const revealed = !!c && ['room', 'emerged', 'lens'].includes(stage);

	if (c && revealed) {
		const cs = await caseScores(code, c, true);
		view.split = cs.split;
		view.roomBets = cs.bets;
		if (me && view.mine?.bet) {
			view.mine.points = pointsFor(view.mine.bet, cs.split.pct);
			view.mine.casePoints = cs.points.get(me.id) ?? 0;
		}
		if (me && view.mine) view.mine.caseCoins = cs.actions.get(me.id) ?? 0;
	}

	if (stage === 'room' || stage === 'closing' || stage === 'end') {
		const board = await leaderboard(session, state, people);
		const top =
			audience === 'player' ? 3 : audience === 'projector' ? (stage === 'room' ? 8 : 10) : 50;
		view.board = board.slice(0, top).map(({ id, ...rest }) => rest);
		if (me) {
			const mine = board.find((s) => s.id === me.id);
			if (mine) {
				const { id, ...rest } = mine;
				view.myStanding = rest;
			}
		}
	}

	if (c && (stage === 'emerged' || stage === 'lens')) {
		view.emerged = {
			headline: c.emergedHeadline,
			paths: c.paths.map((p) => ({
				id: p.id,
				name: p.name,
				gained: p.gained,
				cost: p.cost,
				lens: p.lens
			}))
		};
	}
	if (c && stage === 'lens') view.lens = { ...c.lens, medal: c.medal };

	if (stage === 'menuVote') {
		view.menu = availableCases(state).map((e, i) => ({
			index: i,
			id: e.id,
			tag: e.tag,
			title: e.title,
			teaser: e.teaser
		}));
		if (me)
			view.mine = { menu: current.find((r: any) => r.participant_id === me.id)?.choice ?? null };
		if (audience !== 'player') {
			const votes = view.menu.map(() => 0);
			for (const r of current)
				if (Number.isInteger(r.choice) && votes[r.choice] !== undefined) votes[r.choice]++;
			view.menuVotes = votes;
		}
	}
	if (stage === 'menu') {
		view.menu = MENU_CASES.map((e) => ({
			id: e.id,
			tag: e.tag,
			title: e.title,
			teaser: e.teaser,
			played: state.played.includes(e.id)
		}));
	}

	if (stage === 'closing' || stage === 'end') {
		view.closing = {
			medals: CASES.map((k) => ({ ...k.medal, tag: k.tag, played: state.played.includes(k.id) })),
			summary: CLOSING_SUMMARY,
			monday: MONDAY,
			contact: CONTACT
		};
	}

	if (audience === 'host') {
		view.playedIds = state.played;
		view.canFinish = !['lobby', 'closing', 'end'].includes(stage);
		if (slot || stage === 'choose') {
			const done = new Set(current.map((r: any) => r.participant_id));
			const bet = new Set(betRows.map((r: any) => r.participant_id));
			view.roster = people.map((p) => ({
				name: displayName(p),
				email: p.email,
				bet: stage === 'choose' ? bet.has(p.id) : undefined,
				done: done.has(p.id)
			}));
		}
	}

	return view;
}

export const buildPlayerView = (session: TallerSession, state: PlazaState, me: PlazaParticipant) =>
	buildView(session, state, 'player', me);
export const buildHostView = (session: TallerSession, state: PlazaState) =>
	buildView(session, state, 'host', null);
export const buildProjectorView = (session: TallerSession, state: PlazaState) =>
	buildView(session, state, 'projector', null);

/** Menu votes per available case file, in availableCases order. */
export async function menuVotes(session: TallerSession, state: PlazaState): Promise<number[]> {
	const votes = availableCases(state).map(() => 0);
	const rows = await slideRows(session.code, slotMenu(state.menuRound));
	for (const r of rows)
		if (Number.isInteger(r.choice) && votes[r.choice] !== undefined) votes[r.choice]++;
	return votes;
}

// ─── CSV ────────────────────────────────────────────────────────────────────

export async function plazaCsv(session: TallerSession) {
	const code = session.code;
	const people = await everyone(code);
	const byId = new Map(people.map((p) => [p.id, p]));
	const state = normalizePlazaState(session.state);

	const slots: Array<{ slot: string; c?: PlazaCase; kind: string }> = [];
	for (const c of CASES) {
		slots.push({ slot: slotBet(c.id), c, kind: 'bet' });
		slots.push({ slot: slotPath(c.id), c, kind: 'path' });
		slots.push({ slot: slotUnlock(c.id), c, kind: 'unlock' });
	}
	for (let n = 0; n <= CASES.length; n++) slots.push({ slot: slotMenu(n), kind: 'menu' });
	slots.push({ slot: 'optin', kind: 'info BEM' });

	const perSlot = await Promise.all(slots.map((s) => slideRows(code, s.slot)));

	// A leading =, +, - or @ would run as a formula in Excel or Sheets.
	const cell = (v: unknown) => {
		let t = String(v ?? '');
		if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
		return `"${t.replace(/"/g, '""')}"`;
	};
	const lines = [
		[
			'email',
			'name',
			'type',
			'case file',
			'bet A',
			'bet B',
			'bet C',
			'bet D',
			'answer',
			'text',
			'updated'
		]
			.map(cell)
			.join(',')
	];
	slots.forEach((s, i) => {
		for (const r of perSlot[i]) {
			const p = byId.get(r.participant_id);
			const bet = s.kind === 'bet' && s.c ? parseBet(r.text, s.c) : null;
			let answer = '';
			if (s.kind === 'path' && s.c && Number.isInteger(r.choice))
				answer = `${String.fromCharCode(65 + r.choice)} · ${s.c.paths[r.choice]?.name ?? ''}`;
			if (s.kind === 'menu' && Number.isInteger(r.choice)) answer = String(r.choice);
			if (s.kind === 'unlock' && s.c)
				answer = parseUnlocks(r.text, s.c)
					.map((i) => String.fromCharCode(65 + i))
					.join(' ');
			if (s.kind === 'info BEM') answer = 'Yes';
			lines.push(
				[
					p?.email,
					p ? displayName(p) : '',
					s.kind,
					s.c ? `${s.c.tag} · ${s.c.title}` : '',
					bet?.[0] ?? '',
					bet?.[1] ?? '',
					bet?.[2] ?? '',
					bet?.[3] ?? '',
					answer,
					'',
					r.updated_at ? new Date(r.updated_at).toISOString() : ''
				]
					.map(cell)
					.join(',')
			);
		}
	});
	for (const s of await leaderboard(session, state, people)) {
		const p = byId.get(s.id);
		lines.push(
			[p?.email, s.name, 'score', `rank ${s.rank}`, '', '', '', '', String(s.score), '', '']
				.map(cell)
				.join(',')
		);
	}
	return lines.join('\n');
}
