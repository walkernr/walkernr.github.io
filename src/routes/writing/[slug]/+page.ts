import { error } from '@sveltejs/kit';
import { getAllPosts, getPostBySlug } from '#lib/writing.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
	return getAllPosts().map((post) => ({ slug: post.slug }));
};

export const load: PageLoad = async ({ params }) => {
	const post = await getPostBySlug(params.slug);
	if (!post) {
		error(404, 'Writing entry not found.');
	}

	return post;
};
