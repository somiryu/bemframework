// /api/taller/[code] para salas de «La Mesa de Puerto Eco». La ruta comparte URL con
// los demás talleres y delega aquí cuando session.workshop es 'puerto-eco'.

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
	normalizePEState,
	PEInputError,
	savePEAnswer,
	setTimer,
	type PEParticipant,
	type PEState
} from '$lib/server/puertoEco';

export async function getPEParticipant(cookies: Cookies, code: string): Promise<PEParticipant | null> {
	const id = cookies.get(PARTICIPANT_COOKIE);
	if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return null;
	const { data } = await db
		.from('taller_participants')
		.select('id, email')
		.eq('id', id)
		.eq('session_code', code)
		.maybeSingle();
	return (data as PEParticipant) || null;
}

export async function peGET(
	session: TallerSession,
	cookies: Cookies,
	as: 'host' | 'projector' | null = null
) {
	const state = normalizePEState(session.state);
	// La vista del proyector es pública: es lo mismo que ve toda la sala en la pantalla
	// (sin guion, sin roster, sin correos). Así se abre en cualquier computador sin sesión.
	if (as === 'projector') return json(await buildProjectorView(session, state));
	if (as === 'host' && (await getHostRole(cookies, session))) {
		return json(await buildHostView(session, state));
	}
	const me = await getPEParticipant(cookies, session.code);
	if (me) return json(await buildPlayerView(session, state, me));
	if (await getHostRole(cookies, session)) return json(await buildHostView(session, state));
	throw error(401, 'Entra con tu email para ver la sala.');
}

async function persist(session: TallerSession, next: PEState) {
	const { error: dbErr } = await db
		.from('taller_sessions')
		.update({ state: next })
		.eq('code', session.code);
	if (dbErr) throw error(500, 'No se pudo actualizar la sala.');
	return json(await buildHostView({ ...session, state: next as any }, next));
}

export async function pePOST(session: TallerSession, cookies: Cookies, body: any) {
	const state = normalizePEState(session.state);

	if (['bet', 'answer', 'hyper', 'menu', 'closing'].includes(body?.type)) {
		const me = await getPEParticipant(cookies, session.code);
		if (!me) throw error(401, 'Entra con tu email para responder.');
		try {
			await savePEAnswer(session, state, me, body);
		} catch (e) {
			if (e instanceof PEInputError) throw error(e.status, e.message);
			throw e;
		}
		return json(await buildPlayerView(session, state, me));
	}

	const role = await getHostRole(cookies, session);
	if (!role) throw error(403, 'Solo el facilitador controla la sala.');

	if (body?.type === 'advance') {
		// Doble clic o dos facilitadores a la vez: solo avanza quien veía la etapa actual.
		if (Number.isInteger(body.from) && body.from !== state.seq) {
			throw error(409, 'La sala ya cambió de etapa. Revisa la pantalla antes de avanzar otra vez.');
		}
		try {
			const to = body.to;
			let next: PEState;
			if (to === 'prev') next = advance(state, { to: 'prev' });
			else if (to === 'final') next = advance(state, { to: 'final' });
			else if (to === 'menuVote') next = advance(state, { to: 'menuVote' });
			else if (to === 'pick') next = advance(state, { to: 'pick', caseId: String(body.caseId ?? '') });
			else
				next = advance(state, {
					to: 'next',
					votes: state.stage === 'menuVote' ? await menuVotes(session, state) : undefined
				});
			return await persist(session, next);
		} catch (e) {
			if (e instanceof PEInputError) throw error(e.status, e.message);
			throw e;
		}
	}

	if (body?.type === 'timer') {
		try {
			return await persist(session, setTimer(state, body.seconds));
		} catch (e) {
			if (e instanceof PEInputError) throw error(e.status, e.message);
			throw e;
		}
	}

	if (role !== 'admin') throw error(403, 'Esta acción es solo del facilitador principal.');

	if (body?.type === 'hostCode') {
		const hostCode = body.action === 'revoke' ? null : generateHostCode();
		const { error: dbErr } = await db
			.from('taller_sessions')
			.update({ host_code: hostCode })
			.eq('code', session.code);
		if (dbErr) throw error(500, 'No se pudo actualizar el código.');
		return json({ hostCode });
	}

	if (body?.type === 'reset') {
		const fresh = initialState();
		await db.from('taller_responses').delete().eq('session_code', session.code);
		await db.from('taller_participants').delete().eq('session_code', session.code);
		await db.from('taller_sessions').update({ state: fresh }).eq('code', session.code);
		return json(await buildHostView({ ...session, state: fresh as any }, fresh));
	}

	throw error(400, 'Acción desconocida.');
}
