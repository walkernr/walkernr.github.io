export interface ConferenceTalk {
	id: string;
	title: string;
	event: string;
	year: number;
	authors: string;
	session?: string;
	url?: string;
	linkLabel?: string;
	featured?: boolean;
}

/**
 * Conference presentations and talks, kept separate from peer-reviewed papers.
 */
export const conferenceTalks: ConferenceTalk[] = [
	{
		id: 'icml-2019-ising-crossover',
		title: 'Deep Learning on the 2-Dimensional Ising Model to Extract the Crossover Region',
		event: 'ICML 2019',
		year: 2019,
		authors: 'N. Walker, K.-M. Tam, M. Jarrell',
		url: 'https://slideslive.com/38917766/deep-learning-on-the-2dimensional-ising-model-to-extract-the-crossover-region',
		linkLabel: 'Watch on SlidesLive',
		featured: true
	},
	{
		id: 'aps-2022-anisotropic-vae',
		title:
			'Application of Variational Autoencoder to Detect Critical Points of Anisotropic Classical Model',
		event: 'APS March Meeting 2022',
		year: 2022,
		authors: 'A. Baul, N. Walker, J. Moreno, K.-M. Tam',
		session: 'Session T47.011'
	},
	{
		id: 'aps-2021-covid-reopening',
		title: 'Influence of State Reopening Policies in COVID-19 Mortality',
		event: 'APS March Meeting 2021',
		year: 2021,
		authors: 'J. Moreno, N. Walker, K.-M. Tam',
		session: 'Session M14.005'
	},
	{
		id: 'aps-2020-ising-crossover',
		title: 'Deep Learning on the 2-Dimensional Ising Model to Extract the Crossover Region',
		event: 'APS March Meeting 2020',
		year: 2020,
		authors: 'N. Walker, K.-M. Tam, M. Jarrell',
		session: 'Bulletin of the APS, Vol. 65'
	},
	{
		id: 'aps-2019-supervised-phase',
		title: 'Supervised Learning of Phase Transitions in Classical and Quantum Systems',
		event: 'APS March Meeting 2019',
		year: 2019,
		authors: 'N. Walker, K.-M. Tam, M. Jarrell',
		session: 'Session F18.010'
	},
	{
		id: 'aps-2017-ti-al-transport',
		title: 'Ab Initio Calculations of Transport in Titanium and Aluminum Mixtures',
		event: 'APS March Meeting 2017',
		year: 2017,
		authors: 'N. Walker, B. Novak, K.-M. Tam, D. Moldovan, M. Jarrell',
		session: 'Session L11.009'
	},
	{
		id: 'aps-2017-finite-size-scaling',
		title: 'Finite Size Scaling of the First Order Transition of Molecular Systems',
		event: 'APS March Meeting 2017',
		year: 2017,
		authors: 'K.-M. Tam, B. Novak, N. Walker, D. Moldovan, M. Jarrell',
		session: 'Session A18.002'
	}
];
