import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { domainMeta, type DomainSlug } from '$lib/content/domain';

export const load: PageLoad = ({ params }) => {
	if (!Object.hasOwn(domainMeta, params.domain)) throw error(404, 'Domain not found');
	return { slug: params.domain as DomainSlug };
};
