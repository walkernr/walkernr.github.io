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
	tagline: 'Architecting complex agentic AI systems.',
	intro:
		'I am an applications-focused Lead AI/ML Engineer with a PhD in Physics. I design and ship full-stack agentic systems—multi-agent orchestration, tool use, sandboxing, MCP & A2A protocols, and multimodal enterprise applications—grounded in hands-on research roots building and training custom ML models when specialized domain problems genuinely warrant it.',
	corePillars: [
		{
			title: 'Agentic Orchestration & Tool Use',
			summary:
				'Complex multi-agent workflows, delegation protocols (MCP, A2A, ADK, FastMCP), tool-driven retrieval and execution, sandboxing, and information disclosure controls.',
			icon: 'layers'
		},
		{
			title: 'Applied AI & Full-Stack Systems',
			summary:
				'Multimodal audio and conversational applications, structured information extraction, containerized FastAPI microservices, and enterprise cloud infrastructure on AWS & GCP.',
			icon: 'cpu'
		},
		{
			title: 'AI Governance & Deep ML Roots',
			summary:
				'Federal AI governance, policy, and technical capture—backed by a Physics PhD, HPC simulation, and custom model design (VAEs, InfoCGAN, MatBERT, DPO/PEFT) when problems call for it.',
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
