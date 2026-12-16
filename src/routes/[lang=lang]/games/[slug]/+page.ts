import { error } from '@sveltejs/kit';
import { findLiveGame } from '$lib/content/games';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, parent }) => {
	const { lang } = await parent();
	const game = findLiveGame(lang as 'es' | 'en', params.slug);
	if (!game) throw error(404, 'Not found');
	return { game };
};
