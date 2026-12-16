import type { RequestHandler } from './$types';

/* Motores de respuesta bienvenidos de forma explícita (AEO). Lo que no se
   indexa: la consola, la API, las salas de juego en vivo, el curso detrás
   del código de clase y el asistente de IA mientras se corrige. */
const AI_BOTS = [
	'GPTBot',
	'OAI-SearchBot',
	'ChatGPT-User',
	'ClaudeBot',
	'Claude-SearchBot',
	'Claude-User',
	'PerplexityBot',
	'Perplexity-User',
	'Google-Extended',
	'Applebot-Extended'
];

const PRIVATE = ['/admin', '/api/', '/es/taller/', '/en/taller/', '/es/learn', '/en/learn', '/es/ai', '/en/ai'];

export const GET: RequestHandler = ({ url }) => {
	const rules = PRIVATE.map((p) => `Disallow: ${p}`).join('\n');
	const body = [
		...AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /\n${rules}`),
		`User-agent: *\nAllow: /\n${rules}`,
		`Sitemap: ${url.origin}/sitemap.xml`
	].join('\n\n');
	return new Response(body + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
