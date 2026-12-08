import { getAllPosts, getWritingTags } from '#lib/writing.js';
import type { PageLoad } from './$types';

export const load: PageLoad = () => {
	return {
		posts: getAllPosts(),
		tags: getWritingTags()
	};
};
