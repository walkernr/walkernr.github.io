<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import PostRow from '#lib/components/PostRow.svelte';
	import PublicationCard from '#lib/components/PublicationCard.svelte';
	import ScholarMetrics from '#lib/components/ScholarMetrics.svelte';
	import { dissertation, papers } from '#lib/data/publications.js';
	import { siteConfig } from '#lib/data/site.js';
	import { conferenceTalks } from '#lib/data/talks.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	type PaperFilter = 'all' | 'journal' | 'preprint';
	type PaperSort = 'citations' | 'year';

	let paperFilter = $state<PaperFilter>('all');
	let paperSort = $state<PaperSort>('citations');
	let selectedNoteTag = $state<string | null>(null);

	const journalCount = papers.filter((p) => p.category === 'Journal Article').length;
	const preprintCount = papers.filter((p) => p.category === 'Preprint').length;

	const visiblePapers = $derived.by(() => {
		const filtered = papers.filter((paper) => {
			if (paperFilter === 'journal') return paper.category === 'Journal Article';
			if (paperFilter === 'preprint') return paper.category === 'Preprint';
			return true;
		});

		return [...filtered].sort((a, b) => {
			if (paperSort === 'year') {
				return b.year - a.year || b.citations - a.citations;
			}
			return b.citations - a.citations || b.year - a.year;
		});
	});

	const featuredTalks = conferenceTalks.filter((talk) => talk.featured);
	const apsTalks = conferenceTalks.filter((talk) => !talk.featured);

	const filteredPosts = $derived(
		selectedNoteTag ? data.posts.filter((post) => post.tags.includes(selectedNoteTag!)) : data.posts
	);

	function toggleNoteTag(tag: string) {
		selectedNoteTag = selectedNoteTag === tag ? null : tag;
	}
</script>

<svelte:head>
	<title>Research &amp; Publications · {siteConfig.name}</title>
	<meta
		name="description"
		content="Doctoral dissertation, full publication list, Google Scholar citation metrics, and ICML & APS conference presentations by Nicholas Walker."
	/>
</svelte:head>

<div class="space-y-14">
	<!-- Header & Live-Tracked Scholar Metrics -->
	<section class="space-y-6">
		<header class="space-y-3">
			<span
				class="inline-flex items-center rounded-full bg-secondary-container px-3.5 py-1 text-xs font-semibold text-on-secondary-container"
			>
				Research &amp; Talks
			</span>
			<h1 class="text-3xl font-bold tracking-tight text-on-surface sm:text-4xl">
				Research, Publications &amp; Talks
			</h1>
			<p class="max-w-2xl text-base leading-relaxed text-on-surface-variant">
				Doctoral dissertation, peer-reviewed papers, and preprints tracked against Google Scholar,
				with conference presentations listed separately below.
			</p>
		</header>

		<ScholarMetrics />
	</section>

	<!-- Elevated Doctoral Dissertation Feature -->
	<section id="dissertation" aria-labelledby="dissertation-heading" class="space-y-4">
		<h2
			id="dissertation-heading"
			class="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-on-surface sm:text-2xl"
		>
			<Icon name="graduation-cap" size={22} class="text-primary" />
			<span>Doctoral dissertation</span>
		</h2>

		<article class="rounded-[2rem] border border-primary/25 bg-primary-container/35 p-6 sm:p-8">
			<div class="flex flex-wrap items-center justify-between gap-2.5">
				<div class="flex flex-wrap items-center gap-2">
					<span
						class="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1 text-xs font-semibold text-on-primary"
					>
						<Icon name="graduation-cap" size={13} />
						<span>PhD Dissertation</span>
					</span>
					<span class="font-mono text-xs text-on-primary-container/80">{dissertation.date}</span>
				</div>
				<span class="font-mono text-xs font-medium text-on-primary-container/80">
					LSU Digital Commons · #5311
				</span>
			</div>

			<h3 class="mt-4 text-xl font-bold tracking-tight text-on-primary-container sm:text-2xl">
				{dissertation.title}
			</h3>

			<p class="mt-1.5 text-sm font-medium text-primary">
				{dissertation.institution}
			</p>

			<p class="mt-4 max-w-3xl text-sm leading-relaxed text-on-primary-container/90 sm:text-base">
				{dissertation.summary}
			</p>

			<ul class="mt-5 flex flex-wrap gap-1.5" aria-label="Dissertation topics">
				{#each dissertation.topics as topic (topic)}
					<li
						class="rounded-full bg-surface-container-lowest/75 px-3 py-1 font-mono text-[11px] font-medium text-on-surface"
					>
						{topic}
					</li>
				{/each}
			</ul>

			<div class="mt-6 flex flex-wrap items-center gap-3">
				<a
					href={dissertation.url}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-on-primary transition-opacity hover:opacity-90 sm:text-sm"
				>
					<Icon name="file-text" size={15} />
					<span>Read dissertation on LSU Digital Commons</span>
					<Icon name="arrow-up-right" size={14} />
				</a>
			</div>
		</article>
	</section>

	<!-- Papers Only (Journal Articles & Preprints) -->
	<section
		aria-labelledby="papers-heading"
		class="space-y-5 border-t border-outline-variant/50 pt-10"
	>
		<div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
			<div>
				<h2
					id="papers-heading"
					class="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-on-surface sm:text-2xl"
				>
					<Icon name="file-text" size={20} class="text-primary" />
					<span>Papers</span>
				</h2>
				<p class="mt-1 text-sm text-on-surface-variant">
					Peer-reviewed journal articles and preprints (conference abstracts excluded).
				</p>
			</div>

			<!-- Sort Control -->
			<div
				class="inline-flex self-start rounded-full border border-outline-variant/60 bg-surface-container-low p-1"
				role="group"
				aria-label="Sort papers"
			>
				<button
					type="button"
					onclick={() => (paperSort = 'citations')}
					aria-pressed={paperSort === 'citations'}
					class="cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-colors {paperSort ===
					'citations'
						? 'bg-secondary-container text-on-secondary-container'
						: 'text-on-surface-variant hover:text-on-surface'}"
				>
					Most cited
				</button>
				<button
					type="button"
					onclick={() => (paperSort = 'year')}
					aria-pressed={paperSort === 'year'}
					class="cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-colors {paperSort ===
					'year'
						? 'bg-secondary-container text-on-secondary-container'
						: 'text-on-surface-variant hover:text-on-surface'}"
				>
					Newest
				</button>
			</div>
		</div>

		<!-- Category Filter Chips -->
		<div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter papers">
			<button
				type="button"
				onclick={() => (paperFilter = 'all')}
				aria-pressed={paperFilter === 'all'}
				class="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 {paperFilter ===
				'all'
					? 'bg-secondary-container text-on-secondary-container'
					: 'border border-outline-variant/70 bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'}"
			>
				All papers ({papers.length})
			</button>
			<button
				type="button"
				onclick={() => (paperFilter = 'journal')}
				aria-pressed={paperFilter === 'journal'}
				class="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 {paperFilter ===
				'journal'
					? 'bg-secondary-container text-on-secondary-container'
					: 'border border-outline-variant/70 bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'}"
			>
				Journal articles ({journalCount})
			</button>
			<button
				type="button"
				onclick={() => (paperFilter = 'preprint')}
				aria-pressed={paperFilter === 'preprint'}
				class="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 {paperFilter ===
				'preprint'
					? 'bg-secondary-container text-on-secondary-container'
					: 'border border-outline-variant/70 bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'}"
			>
				Preprints ({preprintCount})
			</button>
		</div>

		<div class="space-y-3">
			{#each visiblePapers as paper (paper.id)}
				<PublicationCard {paper} />
			{/each}
		</div>
	</section>

	<!-- Conference Presentations & Talks (Separate from Papers) -->
	<section
		id="talks"
		aria-labelledby="talks-heading"
		class="space-y-5 border-t border-outline-variant/50 pt-10"
	>
		<div>
			<h2
				id="talks-heading"
				class="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-on-surface sm:text-2xl"
			>
				<Icon name="mic" size={20} class="text-primary" />
				<span>Conference presentations &amp; talks</span>
			</h2>
			<p class="mt-1 text-sm text-on-surface-variant">
				Invited and contributed talks at ICML and American Physical Society (APS) March Meetings.
			</p>
		</div>

		<!-- Featured ICML Presentation -->
		{#each featuredTalks as talk (talk.id)}
			<article
				class="flex flex-col justify-between gap-5 rounded-3xl border border-primary/25 bg-primary-container/35 p-6 sm:flex-row sm:items-center sm:p-7"
			>
				<div class="space-y-2">
					<div class="flex flex-wrap items-center gap-2">
						<span
							class="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-on-primary"
						>
							<Icon name="video" size={13} />
							<span>{talk.event}</span>
						</span>
						<span class="font-mono text-xs text-on-primary-container/80">{talk.year}</span>
					</div>

					<h3 class="text-lg font-semibold tracking-tight text-on-primary-container">
						{talk.title}
					</h3>

					<p class="text-xs text-on-primary-container/85 sm:text-sm">{talk.authors}</p>
				</div>

				{#if talk.url}
					<a
						href={talk.url}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-on-primary transition-opacity hover:opacity-90"
					>
						<Icon name="video" size={15} />
						<span>{talk.linkLabel ?? 'Watch presentation'}</span>
						<Icon name="arrow-up-right" size={14} />
					</a>
				{/if}
			</article>
		{/each}

		<!-- APS March Meeting Appearances -->
		<div class="space-y-2.5">
			<h3 class="pt-2 text-xs font-semibold tracking-wider text-on-surface-variant uppercase">
				APS March Meeting appearances
			</h3>

			{#each apsTalks as talk (talk.id)}
				<article
					class="rounded-3xl border border-outline-variant/50 bg-surface-container-low px-5 py-4 sm:px-6"
				>
					<div class="flex flex-wrap items-center justify-between gap-2">
						<span class="text-xs font-semibold text-primary">{talk.event}</span>
						<span class="font-mono text-xs text-on-surface-variant">
							{talk.session ?? talk.year}
						</span>
					</div>
					<h4 class="mt-1.5 text-sm font-semibold text-on-surface sm:text-base">{talk.title}</h4>
					<p class="mt-1 text-xs text-on-surface-variant">{talk.authors}</p>
				</article>
			{/each}
		</div>
	</section>

	<!-- Notes & Essays (auto-populated whenever Markdown files are added to src/content/writing/) -->
	{#if data.posts.length > 0}
		<section
			id="notes"
			aria-labelledby="notes-heading"
			class="space-y-5 border-t border-outline-variant/50 pt-10"
		>
			<div>
				<h2 id="notes-heading" class="text-xl font-bold tracking-tight text-on-surface sm:text-2xl">
					Notes &amp; essays
				</h2>
				<p class="mt-1 text-sm text-on-surface-variant">
					Longer-form technical writing and engineering notes.
				</p>
			</div>

			{#if data.tags.length > 0}
				<div
					class="flex flex-wrap items-center gap-2"
					role="group"
					aria-label="Filter notes by tag"
				>
					<button
						type="button"
						onclick={() => (selectedNoteTag = null)}
						aria-pressed={selectedNoteTag === null}
						class="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 {selectedNoteTag ===
						null
							? 'bg-secondary-container text-on-secondary-container'
							: 'border border-outline-variant/70 bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'}"
					>
						All ({data.posts.length})
					</button>

					{#each data.tags as tag (tag)}
						{@const active = selectedNoteTag === tag}
						<button
							type="button"
							onclick={() => toggleNoteTag(tag)}
							aria-pressed={active}
							class="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 {active
								? 'bg-secondary-container text-on-secondary-container'
								: 'border border-outline-variant/70 bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'}"
						>
							{tag}
						</button>
					{/each}
				</div>
			{/if}

			<div class="space-y-3">
				{#each filteredPosts as post (post.slug)}
					<PostRow {post} />
				{/each}
			</div>
		</section>
	{/if}
</div>
