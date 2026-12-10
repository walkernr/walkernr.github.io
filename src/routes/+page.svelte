<script lang="ts">
	import portrait from '#lib/assets/portrait.jpg';
	import Icon from '#lib/components/Icon.svelte';
	import PostRow from '#lib/components/PostRow.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import PublicationCard from '#lib/components/PublicationCard.svelte';
	import ScholarMetrics from '#lib/components/ScholarMetrics.svelte';
	import { siteConfig } from '#lib/data/site.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{siteConfig.name} · {siteConfig.role}</title>
	<meta name="description" content={siteConfig.tagline} />
	<meta property="og:title" content="{siteConfig.name} · {siteConfig.role}" />
	<meta property="og:description" content={siteConfig.tagline} />
</svelte:head>

<div class="space-y-14 sm:space-y-16">
	<!-- Hero Surface -->
	<section
		class="rounded-[2rem] border border-outline-variant/50 bg-surface-container-low p-7 sm:p-10 md:p-12"
	>
		<div class="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
			<div class="min-w-0 flex-1">
				<div class="flex flex-wrap items-center gap-2.5">
					<span
						class="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3.5 py-1 text-xs font-semibold text-on-primary-container"
					>
						<Icon name="sparkles" size={14} />
						<span>{siteConfig.status}</span>
					</span>
					<span
						class="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-3 py-1 text-xs font-medium text-on-surface-variant"
					>
						<Icon name="map-pin" size={13} />
						<span>{siteConfig.location}</span>
					</span>
				</div>

				<h1
					class="mt-6 max-w-2xl text-3xl font-bold tracking-tight text-on-surface sm:text-4xl md:text-[2.6rem] md:leading-[1.15]"
				>
					{siteConfig.tagline}
				</h1>

				<p class="mt-4 max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
					{siteConfig.intro}
				</p>

				<div class="mt-8 flex flex-wrap items-center gap-3">
					<a
						href="/projects"
						class="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-on-primary transition-opacity hover:opacity-90"
					>
						<span>Explore AI/ML projects</span>
						<Icon name="arrow-right" size={16} />
					</a>
					<a
						href="/research"
						class="inline-flex items-center gap-2 rounded-full bg-secondary-container px-6 py-2.5 text-sm font-semibold text-on-secondary-container transition-opacity hover:opacity-90"
					>
						<span>Papers &amp; talks</span>
					</a>
					<a
						href="/about"
						class="inline-flex items-center gap-2 rounded-full border border-outline-variant/70 bg-surface-container-lowest/70 px-5 py-2.5 text-sm font-semibold text-on-surface transition-colors hover:bg-surface-container-high"
					>
						<span>About &amp; CV</span>
					</a>
				</div>
			</div>

			<div class="shrink-0 self-start">
				<img
					src={portrait}
					alt="Stylized portrait of Nicholas Walker"
					width="640"
					height="762"
					class="h-28 w-24 rounded-3xl object-cover object-top ring-2 ring-primary/35 sm:h-36 sm:w-30 md:h-44 md:w-36"
				/>
			</div>
		</div>
	</section>

	<!-- Core AI/ML Focus Areas -->
	<section aria-labelledby="core-focus-heading" class="space-y-4">
		<h2 id="core-focus-heading" class="sr-only">Core AI and Machine Learning Focus</h2>
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
			{#each siteConfig.corePillars as pillar (pillar.title)}
				<article
					class="rounded-3xl border border-outline-variant/50 bg-surface-container-low p-5 sm:p-6"
				>
					<span
						class="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container"
					>
						<Icon name={pillar.icon} size={18} />
					</span>
					<h3 class="mt-4 text-base font-semibold tracking-tight text-on-surface">
						{pillar.title}
					</h3>
					<p class="mt-2 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
						{pillar.summary}
					</p>
				</article>
			{/each}
		</div>
	</section>

	<!-- Featured Projects -->
	<section aria-labelledby="featured-projects-heading" class="space-y-5">
		<div class="flex flex-wrap items-end justify-between gap-3">
			<div>
				<h2
					id="featured-projects-heading"
					class="text-xl font-bold tracking-tight text-on-surface sm:text-2xl"
				>
					Selected AI/ML work
				</h2>
				<p class="mt-1 text-sm text-on-surface-variant">
					Complex agentic orchestration and multimodal applications, structured information
					extraction, and applied ML research.
				</p>
			</div>

			<a
				href="/projects"
				class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-surface-container"
			>
				<span>All {data.totalProjectCount} projects</span>
				<Icon name="arrow-right" size={15} />
			</a>
		</div>

		<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
			{#each data.featuredProjects as project (project.id)}
				<ProjectCard {project} />
			{/each}
		</div>
	</section>

	<!-- Personal Builds -->
	{#if data.personalProjects.length > 0}
		<section aria-labelledby="personal-projects-heading" class="space-y-5">
			<div class="flex flex-wrap items-end justify-between gap-3">
				<div>
					<h2
						id="personal-projects-heading"
						class="text-xl font-bold tracking-tight text-on-surface sm:text-2xl"
					>
						Personal builds
					</h2>
					<p class="mt-1 text-sm text-on-surface-variant">
						Open-source apps and side projects built outside of work.
					</p>
				</div>

				<a
					href="/projects?domain=personal"
					class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-surface-container"
				>
					<span>Personal projects</span>
					<Icon name="arrow-right" size={15} />
				</a>
			</div>

			<div
				class="grid grid-cols-1 gap-4 {data.personalProjects.length > 1 ? 'md:grid-cols-2' : ''}"
			>
				{#each data.personalProjects as project (project.id)}
					<ProjectCard {project} />
				{/each}
			</div>
		</section>
	{/if}

	<!-- Recent Writing (auto-populated from src/content/writing/*.md) -->
	{#if data.recentPosts.length > 0}
		<section aria-labelledby="recent-writing-heading" class="space-y-5">
			<div class="flex flex-wrap items-end justify-between gap-3">
				<div>
					<h2
						id="recent-writing-heading"
						class="text-xl font-bold tracking-tight text-on-surface sm:text-2xl"
					>
						Recent writing
					</h2>
					<p class="mt-1 text-sm text-on-surface-variant">
						Build logs, engineering notes, and technical essays.
					</p>
				</div>

				<a
					href="/writing"
					class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-surface-container"
				>
					<span>All writing</span>
					<Icon name="arrow-right" size={15} />
				</a>
			</div>

			<div class="space-y-3">
				{#each data.recentPosts as post (post.slug)}
					<PostRow {post} />
				{/each}
			</div>
		</section>
	{/if}

	<!-- Research & Publications -->
	<section aria-labelledby="research-heading" class="space-y-5">
		<div class="flex flex-wrap items-end justify-between gap-3">
			<div>
				<h2
					id="research-heading"
					class="text-xl font-bold tracking-tight text-on-surface sm:text-2xl"
				>
					Research &amp; publications
				</h2>
				<p class="mt-1 text-sm text-on-surface-variant">
					Peer-reviewed ML research across scientific LLMs, MatBERT/NER, and unsupervised physics.
				</p>
			</div>

			<a
				href="/research"
				class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-surface-container"
			>
				<span>Dissertation, {data.totalPaperCount} papers &amp; talks</span>
				<Icon name="arrow-right" size={15} />
			</a>
		</div>

		<ScholarMetrics />

		<div class="space-y-3">
			{#each data.topPublications as paper (paper.id)}
				<PublicationCard {paper} />
			{/each}
		</div>
	</section>

	<!-- Soft Tonal Connect Banner -->
	<section
		class="flex flex-col justify-between gap-6 rounded-[2rem] border border-outline-variant/40 bg-primary-container/50 p-7 sm:flex-row sm:items-center sm:p-9"
	>
		<div class="max-w-lg space-y-1.5">
			<h2 class="text-xl font-bold tracking-tight text-on-primary-container">
				Want to connect or collaborate?
			</h2>
			<p class="text-sm leading-relaxed text-on-primary-container/85">
				Always glad to talk shop on hard problems: agentic systems, process automation, applied AI,
				or scientific computing.
			</p>
		</div>

		<a
			href={siteConfig.contactHref}
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-on-primary transition-opacity hover:opacity-90"
		>
			<Icon name="linkedin" size={16} />
			<span>{siteConfig.contactLabel}</span>
			<Icon name="arrow-up-right" size={15} />
		</a>
	</section>
</div>
