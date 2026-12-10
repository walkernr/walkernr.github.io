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
		"I'm a Lead AI/ML Engineer with a PhD in Physics who loves turning complex, open-ended problems into automated workflows and working software. My work centers on agentic orchestration, tool use, and multimodal applications, grounded in a background in scientific machine learning, NLP, and high-performance computing.",
	corePillars: [
		{
			title: 'Agentic Systems & Tool Use',
			summary:
				'Multi-agent orchestration, tool-driven workflows, delegation, and protocol integrations (MCP, A2A, ADK) built for production reliability.',
			icon: 'layers'
		},
		{
			title: 'Applied AI & Full-Stack Engineering',
			summary:
				'Multimodal audio and conversational applications, structured information extraction, and containerized cloud services on AWS and GCP.',
			icon: 'cpu'
		},
		{
			title: 'Scientific ML & Technical Leadership',
			summary:
				'PhD-level depth in computational physics, HPC, and custom modeling, paired with AI governance, technical strategy, and client leadership.',
			icon: 'compass'
		}
	] satisfies CorePillar[],
	nav: [
		{ label: 'Home', href: '/', icon: 'home' },
		{ label: 'Projects', href: '/projects', icon: 'folder' },
		{ label: 'Research', href: '/research', icon: 'graduation-cap' },
		{ label: 'Writing', href: '/writing', icon: 'book' },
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
