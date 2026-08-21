import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// Esta página presentaba tres casos con cifras que no se podían sustentar
// (+82% de finalización, +140% de participación… — auditoría INF-03).
// Se retiró y su lugar lo ocupa /cases, con los tres proyectos reales del
// BEM Brain y su estado de avance declarado. Redirección permanente porque
// la URL estaba enlazada desde el hub de framework.
export const load: PageServerLoad = async ({ params }) => {
	throw redirect(301, `/${params.lang}/cases`);
};
