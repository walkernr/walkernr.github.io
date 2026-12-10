import { getFeaturedProjects, getPersonalProjects, projects } from '#lib/data/projects.js';
import { getTopPublications, papers } from '#lib/data/publications.js';
import { getRecentPosts } from '#lib/writing.js';
import type { PageLoad } from './$types';

export const load: PageLoad = () => {
	return {
		featuredProjects: getFeaturedProjects(),
		personalProjects: getPersonalProjects(),
		totalProjectCount: projects.length,
		topPublications: getTopPublications(3),
		totalPaperCount: papers.length,
		recentPosts: getRecentPosts(3)
	};
};
