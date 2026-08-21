import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// /workshops era una plantilla vacía de 13 líneas y ni siquiera estaba en el
// menú (auditoría COM-01). La oferta real de talleres vive ahora dentro de
// /services, como el modelo P2. Se conserva la ruta como redirección
// permanente para no romper enlaces externos ya publicados.
export const load: PageServerLoad = async ({ params }) => {
	throw redirect(301, `/${params.lang}/services#modelos`);
};
