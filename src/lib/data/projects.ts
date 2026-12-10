export type ProjectStatus = 'Active' | 'Shipped' | 'Research' | 'Advisory';
export type ProjectDomain = 'industry' | 'academic' | 'personal';

/**
 * Controlled project tag taxonomy ordered from current AI/engineering focus
 * through ML methods and multidisciplinary scientific domains.
 */
export const PROJECT_TAGS = [
	'Agentic & Multimodal AI',
	'Full-Stack & Cloud',
	'LLMs & NLP',
	'Information Extraction',
	'AI Governance & Strategy',
	'Deep & Unsupervised ML',
	'HPC & Simulation',
	'Condensed Matter Physics',
	'Materials Science & Chemistry',
	'Statistical & Predictive ML',
	'Epidemiology'
] as const;

export type ProjectTag = (typeof PROJECT_TAGS)[number];

export interface ProjectLink {
	label: string;
	url: string;
	icon?: 'arrow-up-right' | 'github' | 'video' | 'file-text';
}

export interface Project {
	id: string;
	title: string;
	context: string;
	domain: ProjectDomain;
	summary: string;
	year: string;
	status: ProjectStatus;
	tags: ProjectTag[];
	featured?: boolean;
	links?: ProjectLink[];
}

/**
 * Industry, advisory, personal, and academic research workstreams.
 * Academic projects map directly to peer-reviewed publications and conference talks.
 */
export const projects: Project[] = [
	// --- Industry & Advisory ---
	{
		id: 'multimodal-agentic-platform',
		title: 'Multimodal Agentic AI Platform',
		context: 'Booz Allen Hamilton · Large Federal Agency',
		domain: 'industry',
		summary:
			'Technical lead guiding a small-to-mid-size engineering team building a multimodal agentic AI platform over enterprise-scale, multi-modal agency data, architecting complex agentic orchestration, tool use, delegation workflows (ADK, FastMCP), information disclosure controls, containerized FastAPI microservices on AWS/GCP, and MCP/A2A integrations.',
		year: '2024–Present',
		status: 'Active',
		tags: ['Agentic & Multimodal AI', 'Full-Stack & Cloud'],
		featured: true
	},
	{
		id: 'ai-audio-interview-assistant',
		title: 'AI Audio Interview Assistant',
		context: 'Booz Allen Hamilton · Large Federal Agency',
		domain: 'industry',
		summary:
			'Technical lead for a specialized multimodal AI audio interview assistant serving dozens of domain practitioners at a large federal agency, supporting structured capture, analysis, and review over multi-modal enterprise records.',
		year: '2024–Present',
		status: 'Shipped',
		tags: ['Agentic & Multimodal AI', 'Full-Stack & Cloud'],
		featured: true
	},
	{
		id: 'enterprise-ai-chatbot',
		title: 'Enterprise AI Chat Assistant',
		context: 'Booz Allen Hamilton · Large Federal Agency',
		domain: 'industry',
		summary:
			'Full-stack developer for an enterprise-wide conversational AI assistant scaling up to tens of thousands of users at a large government agency, delivering secure, grounded access to enterprise-scale knowledge across daily operational workflows.',
		year: '2024–Present',
		status: 'Shipped',
		tags: ['LLMs & NLP', 'Full-Stack & Cloud'],
		featured: false
	},
	{
		id: 'ai-governance-enablement',
		title: 'AI Governance, Enablement & Policy Advisory',
		context: 'Booz Allen Hamilton · Large Federal Agency',
		domain: 'industry',
		summary:
			'Technical lead and subject matter expert driving AI modernization, proof-of-concept prototyping, client engagement and stakeholder communications, and authoritative guidance and policy frameworks for responsible AI governance and enablement.',
		year: '2024–Present',
		status: 'Advisory',
		tags: ['AI Governance & Strategy'],
		featured: false
	},
	{
		id: 'ai-technical-proposals',
		title: 'Lead Technical Writing for Federal AI Capture',
		context: 'Booz Allen Hamilton',
		domain: 'industry',
		summary:
			'Lead technical writer across Broad Agency Announcements (BAAs), Requests for Information (RFIs), and Requests for Proposals (RFPs), authoring applied AI architectures and scientific ML approaches across diverse federal mission contexts.',
		year: '2024–Present',
		status: 'Advisory',
		tags: ['AI Governance & Strategy'],
		featured: false
	},
	{
		id: 'meru-onprem-rag-dpo',
		title: 'On-Premise RAG, One-Shot Extraction & DPO Answer Synthesis',
		context: 'Meru',
		domain: 'industry',
		summary:
			'Built a fully on-premise retrieval-augmented generation (RAG) stack and a one-shot information extraction pipeline with a novel sampling mechanism, performing SFT and DPO alignment training with PyTorch and Hugging Face PEFT adapters on Llama-2 for RAG answer synthesis.',
		year: '2023',
		status: 'Shipped',
		tags: ['LLMs & NLP', 'Information Extraction'],
		featured: false
	},
	{
		id: 'meru-travel-fintech-pricing',
		title: 'Airline Price Prediction for Flight Cost Insurance & Virtual Interlining',
		context: 'Meru',
		domain: 'industry',
		summary:
			'Built airfare data collection, parsing, and feature pipelines in Python (NumPy, SciPy) and trained XGBoost pricing models to predict airline fares powering flight cost insurance and virtual interlining fintech products.',
		year: '2023',
		status: 'Shipped',
		tags: ['Statistical & Predictive ML'],
		featured: false
	},

	// --- Personal Projects ---
	{
		id: 'connections-ai-puzzles',
		title: 'Connections: AI-Generated Word Puzzles',
		context: 'Personal Project · Live Web App',
		domain: 'personal',
		summary:
			'Built after my girlfriend and I made NYT Connections a Sunday brunch ritual and quickly tore through the official archive. Generates fresh puzzles with Gemini 4 on Vertex AI using structured explanation-first schemas, few-shot sampling, optional Google Search grounding, and a rolling Firestore taboo list to prevent repeat categories. Runs as a single scale-to-zero Cloud Run container combining Python 3.13/FastAPI, SvelteKit 3 + Material 3, Firestore persistence, and Google Sign-In with in-app access requests.',
		year: '2025–Present',
		status: 'Shipped',
		tags: ['LLMs & NLP', 'Full-Stack & Cloud'],
		featured: false,
		links: [
			{
				label: 'Live App',
				url: 'https://connections.walkernr.com/',
				icon: 'arrow-up-right'
			},
			{
				label: 'GitHub',
				url: 'https://github.com/walkernr/connections',
				icon: 'github'
			},
			{
				label: 'Read writeup',
				url: '/writing/building-ai-connections',
				icon: 'file-text'
			}
		]
	},

	// --- Academic & HPC Research (mapped closely to publications) ---
	{
		id: 'scientific-llm-extraction',
		title: 'Structured Information & Synthesis Procedure Extraction with LLMs',
		context: 'Berkeley Lab',
		domain: 'academic',
		summary:
			'Built fine-tuned (SFT) and few-shot GPT-3/3.5/4 structured information extraction pipelines translating unstructured materials science and chemistry literature into structured synthesis records, including complete seed-mediated gold nanorod growth procedures.',
		year: '2022–2024',
		status: 'Research',
		tags: ['LLMs & NLP', 'Information Extraction', 'Materials Science & Chemistry'],
		featured: true,
		links: [
			{
				label: 'Nature Comm. (2024)',
				url: 'https://doi.org/10.1038/s41467-024-45563-x',
				icon: 'file-text'
			},
			{
				label: 'Digital Discovery (2023)',
				url: 'https://doi.org/10.1039/d3dd00019b',
				icon: 'file-text'
			}
		]
	},
	{
		id: 'matbert-domain-ner',
		title: 'MatBERT & Domain-Specific Scientific NER',
		context: 'Berkeley Lab',
		domain: 'academic',
		summary:
			'Trained custom domain-specific BERT models with PyTorch and Hugging Face Transformers on materials science and chemistry literature for Named Entity Recognition (NER), quantified domain pre-training gains, and built an abstract-conditioned title recommendation model.',
		year: '2021–2022',
		status: 'Research',
		tags: [
			'LLMs & NLP',
			'Information Extraction',
			'Deep & Unsupervised ML',
			'Materials Science & Chemistry'
		],
		featured: false,
		links: [
			{
				label: 'Patterns (2022)',
				url: 'https://doi.org/10.1016/j.patter.2022.100488',
				icon: 'file-text'
			},
			{
				label: 'GitHub',
				url: 'https://github.com/walkernr',
				icon: 'github'
			}
		]
	},
	{
		id: 'metal-melting-ml-hpc',
		title: 'Monatomic Metal Melting Temperature Prediction with PCA & t-SNE',
		context: 'Louisiana State University',
		domain: 'academic',
		summary:
			'Developed novel unsupervised ML pipelines using PCA and t-SNE over large-scale HPC molecular dynamics simulations (LAMMPS, SLURM/PBS) to detect structural solid-liquid transitions and predict melting points of monatomic metals without hand-crafted order parameters.',
		year: '2016–2020',
		status: 'Research',
		tags: [
			'Deep & Unsupervised ML',
			'HPC & Simulation',
			'Condensed Matter Physics',
			'Materials Science & Chemistry'
		],
		featured: true,
		links: [
			{
				label: 'Phys. Rev. E (2018)',
				url: 'https://doi.org/10.1103/physreve.98.053305',
				icon: 'file-text'
			}
		]
	},
	{
		id: 'vae-ising-criticality',
		title: 'Variational Autoencoders for 2D Ising Criticality & Crossover Regions',
		context: 'Louisiana State University',
		domain: 'academic',
		summary:
			'Designed, built, and trained custom variational autoencoders (VAEs) over HPC Monte Carlo simulations of 2D isotropic and anisotropic Ising models to extract phase crossover regions and pinpoint critical points without predefined analytical order parameters.',
		year: '2019–2023',
		status: 'Research',
		tags: ['Deep & Unsupervised ML', 'HPC & Simulation', 'Condensed Matter Physics'],
		featured: false,
		links: [
			{
				label: 'Sci. Reports (2020)',
				url: 'https://doi.org/10.1038/s41598-020-69848-5',
				icon: 'file-text'
			},
			{
				label: 'Phys. Rev. E (2023)',
				url: 'https://doi.org/10.1103/physreve.107.045301',
				icon: 'file-text'
			},
			{
				label: 'ICML 2019 Talk',
				url: 'https://slideslive.com/38917766/deep-learning-on-the-2dimensional-ising-model-to-extract-the-crossover-region',
				icon: 'video'
			}
		]
	},
	{
		id: 'infocgan-ising-classification',
		title: 'InfoCGAN Classification of 2D Ising Spin Configurations',
		context: 'Louisiana State University',
		domain: 'academic',
		summary:
			'Designed, built, and trained an unsupervised convolutional InfoCGAN conditioned on physical simulation parameters to classify 2D square Ising spin configurations and recover latent thermodynamic structure.',
		year: '2020–2021',
		status: 'Research',
		tags: ['Deep & Unsupervised ML', 'HPC & Simulation', 'Condensed Matter Physics'],
		featured: false,
		links: [
			{
				label: 'MLST (2021)',
				url: 'https://doi.org/10.1088/2632-2153/abcc45',
				icon: 'file-text'
			}
		]
	},
	{
		id: 'neural-potentials-quantum-clusters',
		title: 'Neural Interatomic Potentials & Quantum Cluster Solvers',
		context: 'Louisiana State University',
		domain: 'academic',
		summary:
			'Modeled interatomic potentials using dense neural network representations for atomistic simulations and developed neural network solvers for small quantum clusters in condensed matter systems.',
		year: '2019–2022',
		status: 'Research',
		tags: [
			'Deep & Unsupervised ML',
			'HPC & Simulation',
			'Condensed Matter Physics',
			'Materials Science & Chemistry'
		],
		featured: false,
		links: [
			{
				label: 'Crystals (2022)',
				url: 'https://doi.org/10.3390/cryst12091269',
				icon: 'file-text'
			},
			{
				label: 'arXiv (2019)',
				url: 'https://arxiv.org/abs/1911.01365',
				icon: 'file-text'
			}
		]
	},
	{
		id: 'covid19-mitigation-modeling',
		title: 'COVID-19 Propagation, Mitigation & Reopening Policy Modeling',
		context: 'Louisiana State University',
		domain: 'academic',
		summary:
			'Modeled US COVID-19 spread across hard-hit states and Louisiana using statistical and numerical methods, quantifying the impact of stay-at-home mitigation measures and evaluating the mortality effects of state reopening timelines.',
		year: '2020–2022',
		status: 'Research',
		tags: ['Statistical & Predictive ML', 'Epidemiology'],
		featured: false,
		links: [
			{
				label: 'PLoS One (2020)',
				url: 'https://doi.org/10.1371/journal.pone.0240877',
				icon: 'file-text'
			},
			{
				label: 'Sci. Reports (2022)',
				url: 'https://doi.org/10.1038/s41598-022-05286-9',
				icon: 'file-text'
			},
			{
				label: 'arXiv (2020)',
				url: 'https://arxiv.org/abs/2004.02859',
				icon: 'file-text'
			}
		]
	}
];

export function getFeaturedProjects(): Project[] {
	return projects.filter((project) => project.featured);
}

export function getPersonalProjects(): Project[] {
	return projects.filter((project) => project.domain === 'personal');
}

export function getProjectTagCounts(
	list: Project[] = projects
): Array<{ tag: ProjectTag; count: number }> {
	const counts = new Map<ProjectTag, number>();
	for (const project of list) {
		for (const tag of project.tags) {
			counts.set(tag, (counts.get(tag) ?? 0) + 1);
		}
	}

	return PROJECT_TAGS.filter((tag) => counts.has(tag)).map((tag) => ({
		tag,
		count: counts.get(tag) ?? 0
	}));
}
