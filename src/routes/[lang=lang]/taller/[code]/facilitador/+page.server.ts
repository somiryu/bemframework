import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import {
	getSession,
	getHostRole,
	setCohostCookie,
	buildLiveView,
	normalizeCode
} from '$lib/server/taller';
import { WORKSHOP_ID as SALA_ID } from '$lib/content/talleres/salaDeCrisis';
import { buildHostView, normalizeSalaState } from '$lib/server/salaDeCrisis';
import { qrSvg, salaJoinUrl } from '$lib/server/qr';
import { WORKSHOP_ID as PE_ID, CLOSING as PE_CLOSING } from '$lib/content/talleres/puertoEco';
import { buildHostView as buildPEHostView, normalizePEState } from '$lib/server/puertoEco';
import { WORKSHOP_ID as PLAZA_ID, CONTACT as PLAZA_CONTACT } from '$lib/content/talleres/epcPlaza';
import { buildHostView as buildPlazaHostView, normalizePlazaState } from '$lib/server/epcPlaza';

export const load: PageServerLoad = async ({ params, cookies, url }) => {
	const code = normalizeCode(params.code);
	const session = await getSession(code);
	if (!session) throw redirect(303, `/${params.lang}/taller`);

	const role = await getHostRole(cookies, session);

	// Not a facilitator yet: offer the co-facilitator code form (the main
	// facilitator signs in from /taller instead).
	const isSala = session.workshop === SALA_ID;
	const isPE = session.workshop === PE_ID;
	const isPlaza = session.workshop === PLAZA_ID;
	if (!role)
		return {
			code,
			title: session.title,
			role: null,
			hostCode: null,
			view: null,
			salaView: null,
			peView: null,
			isSala,
			isPE,
			isPlaza,
			plazaView: null,
			joinUrl: '',
			qr: ''
		};
	const joinUrl = salaJoinUrl(url.origin, code);

	return {
		code,
		title: session.title,
		role,
		isSala,
		isPE,
		isPlaza,
		// Only the main facilitator ever sees the code itself.
		hostCode: role === 'admin' ? session.host_code : null,
		view: isSala || isPE || isPlaza ? null : await buildLiveView(session, null),
		plazaView: isPlaza ? await buildPlazaHostView(session, normalizePlazaState(session.state)) : null,
		salaView: isSala ? await buildHostView(session, normalizeSalaState(session.state)) : null,
		joinUrl,
		peView: isPE ? await buildPEHostView(session, normalizePEState(session.state)) : null,
		qr: isSala || isPE || isPlaza ? await qrSvg(joinUrl, isPlaza) : '',
		contactQr: isPE
			? await qrSvg(PE_CLOSING.contact.url)
			: isPlaza
				? await qrSvg(PLAZA_CONTACT.url, true)
				: ''
	};
};

export const actions: Actions = {
	cohostLogin: async ({ request, params, cookies }) => {
		const code = normalizeCode(params.code);
		const session = await getSession(code);
		if (!session) return fail(404, { error: 'Esta sala ya no existe.' });

		const form = await request.formData();
		const typed = ((form.get('hostCode') as string) || '').trim().toUpperCase().replace(/\s+/g, '');

		if (!session.host_code || typed !== session.host_code) {
			return fail(400, {
				error: 'Ese código no es válido para esta sala. Pídele uno nuevo al facilitador.'
			});
		}

		setCohostCookie(cookies, session);
		throw redirect(303, `/${params.lang}/taller/${code}/facilitador`);
	}
};
