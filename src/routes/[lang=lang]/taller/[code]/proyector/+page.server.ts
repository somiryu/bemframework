import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getSession, getHostRole, normalizeCode } from '$lib/server/taller';
import { WORKSHOP_ID as SALA_ID } from '$lib/content/talleres/salaDeCrisis';
import { buildHostView, normalizeSalaState } from '$lib/server/salaDeCrisis';
import { qrSvg, salaJoinUrl } from '$lib/server/qr';
import { WORKSHOP_ID as PE_ID, CLOSING as PE_CLOSING } from '$lib/content/talleres/puertoEco';
import { buildProjectorView, normalizePEState } from '$lib/server/puertoEco';
import { WORKSHOP_ID as PLAZA_ID, CONTACT as PLAZA_CONTACT } from '$lib/content/talleres/epcPlaza';
import {
	buildProjectorView as buildPlazaProjectorView,
	normalizePlazaState
} from '$lib/server/epcPlaza';

// Pantalla del proyector: solo lectura. La de «La Mesa de Puerto Eco» es pública (se
// abre sin sesión en cualquier computador); la de Sala de Crisis pide ser facilitador
// porque usa la vista del facilitador.
export const load: PageServerLoad = async ({ params, cookies, url }) => {
	const code = normalizeCode(params.code);
	const session = await getSession(code);
	if (!session) throw redirect(303, `/${params.lang}/taller`);
	const isPE = session.workshop === PE_ID;
	const isPlaza = session.workshop === PLAZA_ID;
	if (!isPE && !isPlaza && (session.workshop !== SALA_ID || !(await getHostRole(cookies, session)))) {
		throw redirect(303, `/${params.lang}/taller/${code}/facilitador`);
	}
	const joinUrl = salaJoinUrl(url.origin, code);
	return {
		code,
		title: session.title,
		isPE,
		isPlaza,
		view: isPlaza
			? await buildPlazaProjectorView(session, normalizePlazaState(session.state))
			: isPE
				? await buildProjectorView(session, normalizePEState(session.state))
				: await buildHostView(session, normalizeSalaState(session.state)),
		joinUrl,
		qr: await qrSvg(joinUrl, isPlaza),
		contactQr: isPE
			? await qrSvg(PE_CLOSING.contact.url)
			: isPlaza
				? await qrSvg(PLAZA_CONTACT.url, true)
				: ''
	};
};
