import { redirect, type Handle } from '@sveltejs/kit';

/* Rutas retiradas en el rediseño → su nuevo hogar (301). Así no se rompen
   enlaces ya publicados ni lo que los buscadores tienen indexado.
   La clave es la ruta sin el prefijo de idioma. */
const MOVED: Record<string, string> = {
	'/workshops': '/games',
	'/framework/overview': '/framework',
	'/framework/foundations': '/framework#paradigmas',
	'/framework/structure': '/framework#gfr',
	'/framework/mechanics': '/framework#mcpft',
	'/framework/subframeworks': '/framework#principios',
	'/framework/experiments': '/framework',
	'/framework/cases': '/cases',
	'/brain': '/framework/glossary',
	'/book': '/framework',
	'/book/buy': '/framework',
	'/book/preview': '/framework',
	'/resources': '/games',
	'/resources/tools': '/games',
	'/resources/play-and-learn': '/games',
	'/learning': '/games/omie-academy'
};

const DRIVER_PATH = /^\/drivers\/(identity|discovery|empowerment|mastery|relatedness|efficiency|hedonism)$/;

export const handle: Handle = async ({ event, resolve }) => {
	const m = event.url.pathname.match(/^\/(es|en)(\/.*)?$/);
	if (m) {
		const rest = (m[2] ?? '').replace(/\/$/, '');
		const driver = rest.match(DRIVER_PATH);
		const target = MOVED[rest] ?? (driver ? `/framework#driver-${driver[1]}` : null);
		if (target) throw redirect(301, `/${m[1]}${target}`);
	}

	const lang = event.params.lang ?? 'es';
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', lang)
	});
};
