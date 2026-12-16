import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getSession, normalizeCode } from '$lib/server/taller';

// Short share links for live workshop rooms: /masterclass1 → /es/taller/MASTERCLASS1.
// Anything that isn't a room keeps 404ing like before.
export const load: PageServerLoad = async ({ params }) => {
	const code = normalizeCode(params.code);
	// Room codes are 3–20 chars of A-Z/0-9/-; anything else (favicon.ico,
	// bot probes) 404s without touching the database.
	const looksLikeRoom = /^[A-Za-z0-9-]{3,20}$/.test(params.code);
	const session = looksLikeRoom ? await getSession(code) : null;
	if (session) throw redirect(307, `/${session.workshop === 'epc-plaza' ? 'en' : 'es'}/taller/${code}`);
	throw error(404, 'Not found');
};
