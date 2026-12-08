import type { IconName } from '#lib/components/Icon.svelte';

export interface NavItem {
	label: string;
	href: string;
	icon: IconName;
}

export interface SocialLink {
	label: string;
	href: string;
	icon: IconName;
	handle: string;
}

export interface CorePillar {
	title: string;
	summary: string;
	icon: IconName;
}

/**
 * Primary site configuration for Nicholas Walker.
 */
export const siteConfig = {
	name: 'Nicholas Walker',
	monogram: 'NW',
	handle: 'walkernr',
	url: 'https://walkernr.github.io',
	role: 'Lead AI/ML Engineer · PhD in Physics',
	location: 'San Francisco Bay Area',
	status: 'Lead AI/ML Engineer · PhD in Physics',
	tagline:
		'Architecting production AI/ML systems—from multimodal agentic platforms to LLM extraction and alignment.',
	intro:
		'I am a Lead AI/ML Engineer with a PhD in Physics. I design and ship full-stack machine learning systems—spanning multimodal agentic workflows (MCP, A2A, ADK, FastMCP), on-premise and cloud RAG, LLM post-training (SFT/DPO) and structured information extraction, and federal AI governance—backed by deep research experience in deep learning, scientific NLP, and HPC simulation.',
	corePillars: [
		{
			title: 'Agentic & Multimodal AI',
			summary:
				'Leading multimodal agentic platforms (MCP, A2A, ADK, FastMCP), FastAPI microservices, audio/chat assistants, and full-stack cloud systems on AWS & GCP.',
			icon: 'layers'
		},
		{
			title: 'LLMs, RAG & Post-Training',
			summary:
				'On-premise and cloud RAG, SFT/DPO alignment with PyTorch and Hugging Face (Transformers, PEFT), structured information extraction, and domain-specific NER (MatBERT).',
			icon: 'cpu'
		},
		{
			title: 'Applied ML, Scientific AI & Policy',
			summary:
				'Representation learning & generative ML (VAEs, InfoCGAN, PCA/t-SNE), XGBoost forecasting, HPC physics simulations, and federal AI governance & capture.',
			icon: 'compass'
		}
	] satisfies CorePillar[],
	nav: [
		{ label: 'Home', href: '/', icon: 'home' },
		{ label: 'Projects', href: '/projects', icon: 'folder' },
		{ label: 'Research', href: '/writing', icon: 'book' },
		{ label: 'About', href: '/about', icon: 'user' }
	] satisfies NavItem[],
	socials: [
		{
			label: 'LinkedIn',
			href: 'https://www.linkedin.com/in/walkernr256',
			icon: 'linkedin',
			handle: 'in/walkernr256'
		},
		{
			label: 'Google Scholar',
			href: 'https://scholar.google.ca/citations?hl=en&user=QXNsLS4AAAAJ',
			icon: 'graduation-cap',
			handle: 'Scholar'
		},
		{
			label: 'GitHub',
			href: 'https://github.com/walkernr',
			icon: 'github',
			handle: '@walkernr'
		}
	] satisfies SocialLink[],
	contactHref: 'https://www.linkedin.com/in/walkernr256',
	contactLabel: 'Connect on LinkedIn'
} as const;
