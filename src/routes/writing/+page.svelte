<script lang="ts">
	import PostRow from '#lib/components/PostRow.svelte';
	import { siteConfig } from '#lib/data/site.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let selectedNoteTag = $state<string | null>(null);

	const filteredPosts = $derived(
		selectedNoteTag ? data.posts.filter((post) => post.tags.includes(selectedNoteTag!)) : data.posts
	);

	function toggleNoteTag(tag: string) {
		selectedNoteTag = selectedNoteTag === tag ? null : tag;
	}
</script>

<svelte:head>
	<title>Writing · {siteConfig.name}</title>
	<meta
		name="description"
		content="Build logs, technical notes, and longer-form writing on applied AI, agentic workflows, and personal projects by Nicholas Walker."
	/>
</svelte:head>

<div class="space-y-8">
	<header class="space-y-3">
		<span
			class="inline-flex items-center rounded-full bg-secondary-container px-3.5 py-1 text-xs font-semibold text-on-secondary-container"
		>
			Notes &amp; Build Logs
		</span>
		<h1 class="text-3xl font-bold tracking-tight text-on-surface sm:text-4xl">Writing</h1>
		<p class="max-w-2xl text-base leading-relaxed text-on-surface-variant">
			Build logs, engineering notes, and longer-form essays on applied AI, process automation, and
			personal projects.
		</p>
	</header>

	{#if data.tags.length > 0}
		<div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter posts by tag">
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

	{#if filteredPosts.length > 0}
		<div class="space-y-3">
			{#each filteredPosts as post (post.slug)}
				<PostRow {post} />
			{/each}
		</div>
	{:else}
		<div
			class="rounded-3xl border border-outline-variant/50 bg-surface-container-low p-8 text-sm text-on-surface-variant"
		>
			No posts yet. Check back soon.
		</div>
	{/if}
</div>
