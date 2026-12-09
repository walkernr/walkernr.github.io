import type { IconName } from '#lib/components/Icon.svelte';

export interface ExperienceItem {
	role: string;
	organization: string;
	location: string;
	period: string;
	highlights: string[];
}

export interface EducationItem {
	degree: string;
	institution: string;
	period: string;
	details?: string;
	linkUrl?: string;
	linkLabel?: string;
}

export interface SkillGroup {
	title: string;
	items: string[];
}

export interface LeadershipHighlight {
	title: string;
	summary: string;
	icon: IconName;
}

export interface PersonalInterest {
	title: string;
	summary: string;
	icon: IconName;
}

export interface HonorItem {
	title: string;
	distinction?: string;
	organization: string;
	year: string;
}

/**
 * Content for the /about page, sourced from Nicholas Walker's background.
 */
export const aboutData = {
	headline: 'Lead AI/ML Engineer focused on applied AI systems and complex agentic orchestration.',
	paragraphs: [
		'I am an applications-focused AI/ML engineer who designs and leads small-to-mid-size teams shipping full-stack systems over enterprise-scale, multi-modal data—supporting userbases ranging from dozens of domain specialists to tens of thousands of enterprise users. My work centers on complex agentic orchestration, tool use, sandboxing, and delegation architectures (MCP, A2A, ADK, FastMCP), containerized FastAPI microservices, multimodal audio and conversational applications, federal AI governance policy, and lead technical writing across BAAs, RFIs, and RFPs.',
		'While my primary interest is building applied agentic systems rather than bespoke model training, I bring deep hands-on modeling roots—having designed, built, and trained custom architectures for phase-transition physics during my PhD at Louisiana State University (PCA/t-SNE, VAEs, InfoCGAN, neural potentials over HPC simulations), built MatBERT and LLM structured information extraction pipelines at Berkeley Lab (2,200+ citations), and run Llama-2 SFT/DPO alignment at Meru. That foundation helps me know when agent orchestration and tooling solve the problem cleanly versus when a sensitive, domain-specific problem genuinely warrants custom training.'
	],
	now: {
		updated: 'December 2026',
		items: [
			'Leading technical architecture for multimodal agentic AI platforms centered on complex orchestration, tool use, sandboxing, MCP, A2A, ADK, and FastMCP over enterprise-scale data.',
			'Providing subject matter expertise, guidance, and policy for federal AI governance and enablement alongside lead technical writing for AI BAAs, RFIs, and RFPs.',
			'Tinkering outside work with procedural 3D-printed casting forms, programmatic panoramic digiscoping, agentic coding workflow harnesses, and empirical market-structure studies.'
		]
	},
	experience: [
		{
			role: 'Lead AI/ML Engineer',
			organization: 'Booz Allen Hamilton',
			location: 'Arlington, VA',
			period: 'Jan 2024 — Present',
			highlights: [
				'Technical lead guiding small-to-mid-size engineering teams delivering a multimodal agentic AI platform over enterprise-scale, multi-modal data for a large government agency—spanning complex agentic orchestration, tool use, sandboxing, delegation (ADK, FastMCP), information disclosure controls, AWS/GCP FastAPI microservices, and MCP/A2A integrations.',
				'Technical lead for a specialized AI audio interview assistant (serving dozens of domain practitioners) and full-stack developer for an enterprise-wide AI chat assistant scaling to tens of thousands of agency users.',
				'Technical lead and subject matter expert for AI modernization, client engagement, stakeholder communications, and guidance and policy materials supporting AI governance and enablement.',
				'Lead technical writer and contributor across BAAs, RFIs, and RFPs focused on applied AI technologies, methodologies, and scientific applications.'
			]
		},
		{
			role: 'Applied ML Research Scientist',
			organization: 'Meru',
			location: 'San Francisco Bay Area',
			period: 'Jul 2023 — Oct 2023',
			highlights: [
				'Built a fully on-premise retrieval-augmented generation (RAG) system and a one-shot information extraction pipeline with a novel sampling mechanism.',
				'Performed SFT and DPO alignment training using PyTorch and Hugging Face PEFT adapters with Llama-2 for answer synthesis in the on-premise RAG stack.',
				'Built airfare data collection, parsing, and XGBoost airline price prediction models powering flight cost insurance and virtual interlining fintech products.'
			]
		},
		{
			role: 'Postdoctoral Fellow',
			organization: 'Berkeley Lab',
			location: 'Berkeley, CA',
			period: 'Jan 2021 — Jun 2023',
			highlights: [
				'Trained custom domain-specific BERT models (MatBERT) with PyTorch and Hugging Face Transformers on materials science and chemistry literature for Named Entity Recognition (NER), plus an abstract-conditioned scientific title recommendation model.',
				'Built full synthesis procedure structured information extraction pipelines from materials science and chemistry articles using GPT-3/3.5/4 with SFT and few-shot prompting.'
			]
		},
		{
			role: 'Postdoctoral Researcher',
			organization: 'Louisiana State University',
			location: 'Baton Rouge, LA',
			period: 'Aug 2020 — Dec 2020',
			highlights: [
				'Designed, built, and trained an unsupervised convolutional InfoCGAN on 2D isotropic Ising model simulations for phase classification.',
				'Modeled US COVID-19 propagation and evaluated the impact of mitigation measures and state reopening policies.'
			]
		},
		{
			role: 'Graduate Research Assistant (PhD in Physics)',
			organization: 'Louisiana State University',
			location: 'Baton Rouge, LA',
			period: 'Aug 2015 — Aug 2020',
			highlights: [
				'Developed novel ML methods using PCA and t-SNE over large-scale HPC molecular dynamics simulations (LAMMPS, SLURM/PBS) to identify structural transitions and predict melting points of monatomic metals.',
				'Designed, built, and trained custom variational autoencoders (VAEs) over HPC Monte Carlo simulations of 2D isotropic and anisotropic Ising models to extract crossover regions and critical points, alongside dense neural network interatomic potentials and neural solvers for small quantum clusters.',
				'Conducted ab initio transport calculations for titanium-aluminum mixtures and finite-size scaling studies of molecular transitions, teaching physics courses and presenting at ICML 2019 and APS March Meetings.'
			]
		}
	] satisfies ExperienceItem[],
	education: [
		{
			degree: 'Doctor of Philosophy (PhD), Physics',
			institution: 'Louisiana State University',
			period: 'Aug 2015 — Aug 2020',
			details: 'Dissertation: Identifying Structure Transitions Using Machine Learning Methods',
			linkUrl: 'https://repository.lsu.edu/gradschool_dissertations/5311',
			linkLabel: 'Read dissertation'
		},
		{
			degree: 'Bachelor of Science (BS), Physics & Mathematics',
			institution: 'Saint Louis University',
			period: 'Aug 2011 — May 2015',
			details: 'Minor in Computer Science'
		}
	] satisfies EducationItem[],
	honors: {
		competitions: [
			{
				title: 'William Lowell Putnam Mathematical Competition',
				distinction: '20 pts (86th percentile)',
				organization: 'Mathematical Association of America',
				year: '2013'
			},
			{
				title: 'University Physics Competition',
				distinction: '2× Silver Medal',
				organization: 'University Physics Competition',
				year: '2013, 2014'
			}
		] satisfies HonorItem[],
		awards: [
			{
				title: 'James D. Collins Award for Student Academic Excellence',
				organization: 'Department of Physics, Saint Louis University',
				year: '2015'
			},
			{
				title: 'Drahmann Physics Award',
				organization: 'Department of Physics, Saint Louis University',
				year: '2015'
			},
			{
				title: 'Excellence in Mathematics & Computer Science',
				organization: 'Department of Mathematics & Computer Science, Saint Louis University',
				year: '2012'
			}
		] satisfies HonorItem[]
	},
	domainGroups: [
		{
			title: 'AI & Machine Learning',
			items: [
				'Agentic AI & Orchestration',
				'Artificial Intelligence',
				'Machine Learning',
				'Deep Learning',
				'Natural Language Processing',
				'Representation Learning',
				'Reinforcement Learning',
				'Computer Vision'
			]
		},
		{
			title: 'Engineering & Computing',
			items: [
				'Full-Stack Software Engineering',
				'High-Performance Computing',
				'Databases',
				'Structured Information Extraction',
				'Cloud & Distributed Systems'
			]
		},
		{
			title: 'Physical Sciences & Applied Math',
			items: [
				'Physics',
				'Computational Physics',
				'Condensed Matter Physics',
				'Statistical Mechanics',
				'Materials Science',
				'Chemistry',
				'Statistics',
				'Numerical Analysis'
			]
		}
	] satisfies SkillGroup[],
	techStack: [
		{
			title: 'Agentic Orchestration & AI Stack',
			items: [
				'MCP & A2A',
				'ADK',
				'FastMCP',
				'Tool Use & Sandboxing',
				'PyTorch',
				'TensorFlow',
				'Hugging Face (Transformers, PEFT)',
				'XGBoost',
				'NumPy',
				'SciPy',
				'Dask'
			]
		},
		{
			title: 'Languages & Full-Stack',
			items: [
				'Python',
				'C++',
				'Fortran',
				'Julia',
				'MATLAB',
				'TypeScript',
				'React',
				'FastAPI',
				'HTML / CSS',
				'LabVIEW'
			]
		},
		{
			title: 'Cloud, Databases & CI/CD',
			items: [
				'GCP',
				'AWS',
				'Docker',
				'Databases',
				'Git (GitHub & GitLab)',
				'GNU/Linux · macOS · Windows'
			]
		},
		{
			title: 'HPC & Scientific Software',
			items: ['SLURM', 'PBS', 'LAMMPS', 'Quantum ESPRESSO', 'CP2K', 'LaTeX']
		}
	] satisfies SkillGroup[],
	leadershipHighlights: [
		{
			title: 'Research & Academic Publishing',
			summary:
				'Peer-reviewed authorship across Nature Communications, Patterns, Physical Review E, and Scientific Reports (2,200+ citations), end-to-end research design, and LaTeX typesetting.',
			icon: 'file-text'
		},
		{
			title: 'Client & Stakeholder Leadership',
			summary:
				'Executive client engagement, stakeholder communications, federal AI governance and enablement policy, and lead technical writing across BAAs, RFIs, and RFPs.',
			icon: 'compass'
		},
		{
			title: 'Teaching & Public Speaking',
			summary:
				'University teaching and technical mentorship alongside invited and contributed conference presentations at ICML and American Physical Society (APS) March Meetings.',
			icon: 'mic'
		}
	] satisfies LeadershipHighlight[],
	beyondWork: {
		intro:
			'Outside of work, I spend my time around hands-on makers, computational side projects, movies, and hanging out with friends at the local brewery.',
		items: [
			{
				title: 'Fabrication & 3D-Printed Casting Forms',
				summary:
					'Spending time with blacksmiths and woodworkers—and developing novel procedural mesh-generation workflows for 3D printing casting forms to help friends with fabrication projects.',
				icon: 'wrench'
			},
			{
				title: 'Programmatic Digiscoping & Panoramas',
				summary:
					'Building programmatic photo-editing pipelines that seamlessly composite high-detail animated digiscopes onto wide panoramic photography.',
				icon: 'camera'
			},
			{
				title: 'Software Craft & Empirical Market Studies',
				summary:
					'Exploring AI-driven word games, automated development workflow frameworks for agentic coding harnesses, and large empirical studies of mid-frequency market structure.',
				icon: 'code'
			}
		] satisfies PersonalInterest[]
	}
};
