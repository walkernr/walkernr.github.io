import scholarData from './scholar.json';

export type PaperCategory = 'Journal Article' | 'Preprint' | 'Dissertation';

export interface ScholarMetricsData {
	citations: number;
	citationsSince2021: number;
	hIndex: number;
	hIndexSince2021: number;
	i10Index: number;
	i10IndexSince2021: number;
}

export interface Publication {
	id: string;
	title: string;
	authors: string;
	venue: string;
	year: number;
	citations: number;
	category: PaperCategory;
	url: string;
}

export interface DissertationRecord extends Publication {
	institution: string;
	date: string;
	summary: string;
	topics: string[];
}

export const scholarProfile = {
	profileUrl: scholarData.profileUrl,
	userId: scholarData.userId,
	lastSynced: scholarData.lastSynced,
	metrics: scholarData.metrics as ScholarMetricsData
};

export const publications: Publication[] = scholarData.papers as Publication[];

/** Journal articles and preprints (excluding the separately highlighted PhD dissertation). */
export const papers: Publication[] = publications.filter(
	(entry) => entry.category !== 'Dissertation'
);

const rawDissertation = publications.find((entry) => entry.category === 'Dissertation');

export const dissertation: DissertationRecord = {
	...(rawDissertation ?? {
		id: 'lsu-dissertation-2020',
		title: 'Identifying Structure Transitions Using Machine Learning Methods',
		authors: 'N. Walker',
		venue: 'PhD Dissertation, Louisiana State University',
		year: 2020,
		citations: 1,
		category: 'Dissertation' as const,
		url: 'https://repository.lsu.edu/gradschool_dissertations/5311'
	}),
	institution: 'Louisiana State University · Department of Physics & Astronomy',
	date: 'July 2020',
	summary:
		'Develops unsupervised and deep learning methodologies—spanning PCA, t-SNE, clustering, and variational autoencoders—to identify structural transitions, predict monatomic metal melting temperatures, and map phase crossover regions and critical points from raw HPC molecular dynamics and lattice simulation data without predefined order parameters.',
	topics: [
		'Unsupervised ML',
		'PCA & t-SNE',
		'Variational Autoencoders',
		'Molecular Dynamics',
		'2D Ising Model',
		'HPC Simulation'
	]
};

export function getTopPublications(limit = 3): Publication[] {
	return [...papers].sort((a, b) => b.citations - a.citations).slice(0, limit);
}

export function formatCount(value: number): string {
	return new Intl.NumberFormat('en-US').format(value);
}
