<script lang="ts">
	import { onMount } from 'svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import {
		getProjectTagCounts,
		projects,
		type ProjectDomain,
		type ProjectTag
	} from '#lib/data/projects.js';
	import { siteConfig } from '#lib/data/site.js';

	type DomainFilter = 'all' | ProjectDomain;

	let selectedDomain = $state<DomainFilter>('all');
	let selectedTag = $state<ProjectTag | null>(null);

	const industryCount = projects.filter((p) => p.domain === 'industry').length;
	const personalCount = projects.filter((p) => p.domain === 'personal').length;
	const academicCount = projects.filter((p) => p.domain === 'academic').length;

	const domainProjects = $derived(
		selectedDomain === 'all'
			? projects
			: projects.filter((project) => project.domain === selectedDomain)
	);

	const availableTags = $derived(getProjectTagCounts(domainProjects));

	const filteredProjects = $derived(
		selectedTag
			? domainProjects.filter((project) => project.tags.includes(selectedTag!))
			: domainProjects
	);

	function selectDomain(domain: DomainFilter) {
		selectedDomain = domain;
		selectedTag = null;
	}

	function toggleTag(tag: ProjectTag) {
		selectedTag = selectedTag === tag ? null : tag;
	}

	onMount(() => {
		const param = new URLSearchParams(window.location.search).get('domain');
		if (param === 'industry' || param === 'personal' || param === 'academic') {
			selectedDomain = param;
		}
	});
</script>

<svelte:head>
	<title>Projects · {siteConfig.name}</title>
	<meta
		name="description"
		content="Complex agentic AI platforms, tool-use architectures, live full-stack AI apps, federal AI governance and technical capture, and published ML research across scientific NLP and HPC physics."
	/>
</svelte:head>

<div class="space-y-8">
	<header class="space-y-3">
		<span
			class="inline-flex items-center rounded-full bg-secondary-container px-3.5 py-1 text-xs font-semibold text-on-secondary-container"
		>
			Workstreams, Builds &amp; Research
		</span>
		<h1 class="text-3xl font-bold tracking-tight text-on-surface sm:text-4xl">Projects</h1>
		<p class="max-w-2xl text-base leading-relaxed text-on-surface-variant">
			Complex agentic AI platforms, tool-use architectures, live personal AI builds, federal AI
			governance and capture, and published ML research across scientific NLP and HPC physics.
		</p>
	</header>

	<!-- Domain Segmented Pill Control -->
	<div class="space-y-3">
		<div
			class="inline-flex flex-wrap items-center gap-1 rounded-full border border-outline-variant/60 bg-surface-container-low p-1"
			role="group"
			aria-label="Filter projects by domain"
		>
			<button
				type="button"
				onclick={() => selectDomain('all')}
				aria-pressed={selectedDomain === 'all'}
				class="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors {selectedDomain ===
				'all'
					? 'bg-primary text-on-primary'
					: 'text-on-surface-variant hover:text-on-surface'}"
			>
				All ({projects.length})
			</button>
			<button
				type="button"
				onclick={() => selectDomain('industry')}
				aria-pressed={selectedDomain === 'industry'}
				class="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors {selectedDomain ===
				'industry'
					? 'bg-primary text-on-primary'
					: 'text-on-surface-variant hover:text-on-surface'}"
			>
				Industry &amp; Advisory ({industryCount})
			</button>
			<button
				type="button"
				onclick={() => selectDomain('personal')}
				aria-pressed={selectedDomain === 'personal'}
				class="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors {selectedDomain ===
				'personal'
					? 'bg-primary text-on-primary'
					: 'text-on-surface-variant hover:text-on-surface'}"
			>
				Personal ({personalCount})
			</button>
			<button
				type="button"
				onclick={() => selectDomain('academic')}
				aria-pressed={selectedDomain === 'academic'}
				class="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors {selectedDomain ===
				'academic'
					? 'bg-primary text-on-primary'
					: 'text-on-surface-variant hover:text-on-surface'}"
			>
				Academic Research ({academicCount})
			</button>
		</div>

		<!-- Material 3 Topic Filter Chips (controlled tag taxonomy, ordered by focus) -->
		<div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by tag">
			<button
				type="button"
				onclick={() => (selectedTag = null)}
				aria-pressed={selectedTag === null}
				class="cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-colors duration-150 {selectedTag ===
				null
					? 'bg-secondary-container text-on-secondary-container'
					: 'border border-outline-variant/70 bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'}"
			>
				All topics
			</button>

			{#each availableTags as { tag, count } (tag)}
				{@const active = selectedTag === tag}
				<button
					type="button"
					onclick={() => toggleTag(tag)}
					aria-pressed={active}
					class="cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-colors duration-150 {active
						? 'bg-secondary-container text-on-secondary-container'
						: 'border border-outline-variant/70 bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'}"
				>
					{tag} ({count})
				</button>
			{/each}
		</div>
	</div>

	<!-- Responsive Intrinsic Card Grid -->
	<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
		{#each filteredProjects as project (project.id)}
			<ProjectCard {project} activeTag={selectedTag} />
		{/each}
	</div>
</div>
