import { llmsIndex } from '$lib/server/aeo/llms';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) =>
	new Response(llmsIndex(url.origin), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' }
	});
