import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { guideMeta, type GuideSlug } from '$lib/content/guide';

export const load: PageLoad = ({ params }) => {
	if (!Object.hasOwn(guideMeta, params.topic)) throw error(404, 'Topic not found');
	return { slug: params.topic as GuideSlug };
};
