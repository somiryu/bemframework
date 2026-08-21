import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { compareEntries, type CompareSlug } from '$lib/content/compare';

export const load: PageLoad = ({ params }) => {
	const slug = params.framework as CompareSlug;
	const entry = compareEntries[slug];

	if (!entry) {
		throw error(404, 'Framework not found');
	}

	return { entry };
};
