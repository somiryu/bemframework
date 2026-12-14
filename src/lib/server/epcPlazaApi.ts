// /api/taller/[code] for «Behavior Is a Symptom» rooms. The route is shared with the
// other workshops and hands over here when session.workshop is 'epc-plaza'.

import { json, error, type Cookies } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import {
	PARTICIPANT_COOKIE,
	getHostRole,
	generateHostCode,
	type TallerSession
} from '$lib/server/taller';
import {
	advance,
	buildHostView,
	buildPlayerView,
	buildProjectorView,
	initialState,
	menuVotes,
	normalizePlazaState,
	PlazaInputError,
	savePlazaAnswer,
	setTimer,
	toggleHidden,
	type PlazaParticipant,
	type PlazaState
} from '$lib/server/epcPlaza';

export async function getPlazaParticipant(
	cookies: Cookies,
	code: string
): Promise<PlazaParticipant | null> {
	const id = cookies.get(PARTICIPANT_COOKIE);
	if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return null;
	const { data } = await db
		.from('taller_participants')
		.select('id, email, alias')
		.eq('id', id)
		.eq('session_code', code)
		.maybeSingle();
	return (data as PlazaParticipant) || null;
}

const fail = (e: unknown): never => {
	if (e instanceof PlazaInputError) throw error(e.status, e.message);
	throw e;
};

export async function plazaGET(
	session: TallerSession,
	cookies: Cookies,
	as: 'host' | 'projector' | null
) {
	const state = normalizePlazaState(session.state);
	// The projector view is public: it is what the whole room sees on the shared screen.
	if (as === 'projector') return json(await buildProjectorView(session, state));
	if (as === 'host' && (await getHostRole(cookies, session)))
		return json(await buildHostView(session, state));
	const me = await getPlazaParticipant(cookies, session.code);
	if (me) return json(await buildPlayerView(session, state, me));
	if (await getHostRole(cookies, session)) return json(await buildHostView(session, state));
	throw error(401, 'Join with your email to see the room.');
}

async function persist(session: TallerSession, next: PlazaState) {
	const { error: dbErr } = await db
		.from('taller_sessions')
		.update({ state: next })
		.eq('code', session.code);
	if (dbErr) throw error(500, 'The room could not be updated.');
	return json(await buildHostView({ ...session, state: next as any }, next));
}

export async function plazaPOST(session: TallerSession, cookies: Cookies, body: any) {
	const state = normalizePlazaState(session.state);

	if (['bet', 'path', 'anticipate', 'menu'].includes(body?.type)) {
		const me = await getPlazaParticipant(cookies, session.code);
		if (!me) throw error(401, 'Join with your email to answer.');
		try {
			await savePlazaAnswer(session, state, me, body);
		} catch (e) {
			fail(e);
		}
		return json(await buildPlayerView(session, state, me));
	}

	const role = await getHostRole(cookies, session);
	if (!role) throw error(403, 'Only the facilitator controls the room.');

	try {
		if (body?.type === 'advance') {
			// Double click or two facilitators at once: only whoever saw the current stage moves it.
			if (Number.isInteger(body.from) && body.from !== state.seq)
				throw error(409, 'The room already moved. Check the screen before advancing again.');
			const to = body.to;
			let next: PlazaState;
			if (to === 'prev') next = advance(state, { to: 'prev' });
			else if (to === 'final') next = advance(state, { to: 'final' });
			else if (to === 'menuVote') next = advance(state, { to: 'menuVote' });
			else if (to === 'pick')
				next = advance(state, { to: 'pick', caseId: String(body.caseId ?? '') });
			else
				next = advance(state, {
					to: 'next',
					votes: state.stage === 'menuVote' ? await menuVotes(session, state) : undefined
				});
			return await persist(session, next);
		}
		if (body?.type === 'timer') return await persist(session, setTimer(state, body.seconds));
		if (body?.type === 'hideWord')
			return await persist(session, toggleHidden(state, body.word, body.hide !== false));
	} catch (e) {
		fail(e);
	}

	if (role !== 'admin') throw error(403, 'Only the main facilitator can do this.');

	if (body?.type === 'hostCode') {
		const hostCode = body.action === 'revoke' ? null : generateHostCode();
		const { error: dbErr } = await db
			.from('taller_sessions')
			.update({ host_code: hostCode })
			.eq('code', session.code);
		if (dbErr) throw error(500, 'The code could not be updated.');
		return json({ hostCode });
	}

	if (body?.type === 'reset') {
		const fresh = initialState();
		await db.from('taller_responses').delete().eq('session_code', session.code);
		await db.from('taller_participants').delete().eq('session_code', session.code);
		await db.from('taller_sessions').update({ state: fresh }).eq('code', session.code);
		return json(await buildHostView({ ...session, state: fresh as any }, fresh));
	}

	throw error(400, 'Unknown action.');
}
