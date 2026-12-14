import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import {
	getSession,
	getParticipant,
	joinSession,
	buildLiveView,
	normalizeCode,
	isValidEmail,
	saveAnswer
} from '$lib/server/taller';
import { db } from '$lib/server/db';
import { addSubscriber } from '$lib/server/subscribers';
import { WORKSHOP_ID as SALA_ID } from '$lib/content/talleres/salaDeCrisis';
import { getSalaParticipant } from '$lib/server/salaDeCrisisApi';
import { buildPlayerView, normalizeSalaState } from '$lib/server/salaDeCrisis';
import { WORKSHOP_ID as PE_ID } from '$lib/content/talleres/puertoEco';
import { getPEParticipant } from '$lib/server/puertoEcoApi';
import {
	buildPlayerView as buildPEPlayerView,
	normalizePEState
} from '$lib/server/puertoEco';
import { WORKSHOP_ID as PLAZA_ID } from '$lib/content/talleres/epcPlaza';
import { getPlazaParticipant } from '$lib/server/epcPlazaApi';
import { buildPlayerView as buildPlazaPlayerView, normalizePlazaState } from '$lib/server/epcPlaza';

export const load: PageServerLoad = async ({ params, cookies }) => {
	const code = normalizeCode(params.code);
	if (code !== params.code) throw redirect(303, `/${params.lang}/taller/${code}`);

	const session = await getSession(code);
	if (!session) throw redirect(303, `/${params.lang}/taller?sala=${encodeURIComponent(code)}`);

	if (session.workshop === PLAZA_ID) {
		const me = await getPlazaParticipant(cookies, code);
		return {
			workshop: 'epc-plaza' as const,
			code,
			title: session.title,
			email: me?.email ?? null,
			view: null,
			salaView: null,
			peView: null,
			plazaView: me ? await buildPlazaPlayerView(session, normalizePlazaState(session.state), me) : null
		};
	}

	if (session.workshop === PE_ID) {
		const me = await getPEParticipant(cookies, code);
		return {
			workshop: 'puerto-eco' as const,
			code,
			title: session.title,
			email: me?.email ?? null,
			view: null,
			salaView: null,
			peView: me ? await buildPEPlayerView(session, normalizePEState(session.state), me) : null,
			plazaView: null
		};
	}

	if (session.workshop === SALA_ID) {
		const me = await getSalaParticipant(cookies, code);
		return {
			workshop: 'sala' as const,
			code,
			title: session.title,
			email: me?.email ?? null,
			view: null,
			salaView: me ? await buildPlayerView(session, normalizeSalaState(session.state), me) : null,
			peView: null,
			plazaView: null
		};
	}

	const participant = await getParticipant(cookies, code);
	if (!participant) {
		return {
			workshop: 'taller' as const,
			code,
			title: session.title,
			email: null,
			view: null,
			salaView: null,
			peView: null,
			plazaView: null
		};
	}

	return {
		workshop: 'taller' as const,
		code,
		title: session.title,
		email: participant.email as string,
		view: await buildLiveView(session, participant.id),
		salaView: null,
		peView: null,
		plazaView: null
	};
};

export const actions: Actions = {
	// The whole login: one email, no password, no verification mail.
	join: async ({ request, params, cookies }) => {
		const code = normalizeCode(params.code);
		const form = await request.formData();
		const email = ((form.get('email') as string) || '').trim().toLowerCase();

		const alias = ((form.get('alias') as string) || '').trim().replace(/\s+/g, ' ').slice(0, 24);
		// Casilla opcional del login: solo se suscribe a quien la marca.
		const optin = form.get('optin') === '1';

		if (!isValidEmail(email))
			return fail(400, {
				error: params.lang === 'en' ? 'Enter a valid email.' : 'Escribe un email válido.',
				email,
				alias,
				optin
			});

		const session = await getSession(code);
		if (!session) return fail(404, { error: 'Esta sala ya no existe.', email, alias, optin });

		const isSala = session.workshop === SALA_ID;
		if (isSala && alias.length < 2)
			return fail(400, { error: 'Escribe tu nombre de cadete (mínimo 2 letras).', email, alias, optin });

		const id = await joinSession(cookies, code, email);
		if (!id) return fail(500, { error: 'No pudimos registrarte. Intenta de nuevo.', email, alias, optin });
		if (isSala) await db.from('taller_participants').update({ alias }).eq('id', id);
		// EPC: the nickname is optional; without one the leaderboard shows the email's username.
		if (session.workshop === PLAZA_ID)
			await db.from('taller_participants').update({ alias: alias || null }).eq('id', id);
		// Consentimiento de la casilla del login. Va a `newsletter_subscribers`, que no
		// depende de la sala (reiniciarla no lo borra), y además al CSV de la sala.
		if (optin) {
			const sub = await addSubscriber(email, `taller:${code}`).catch((err) => {
				console.error('taller optin:', err);
				return null;
			});
			if (!sub?.success) console.error('taller optin: no se guardó', email);
			await saveAnswer(code, id, 'optin', { choice: 1, scale: null, text: null });
		}

		throw redirect(303, `/${params.lang}/taller/${code}`);
	}
};
