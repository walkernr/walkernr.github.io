<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { formatCount, type Publication } from '#lib/data/publications.js';

	interface Props {
		paper: Publication;
	}

	let { paper }: Props = $props();

	function splitAuthors(authors: string): Array<{ text: string; highlight: boolean }> {
		return authors.split(/(N\. Walker)/g).map((segment) => ({
			text: segment,
			highlight: segment === 'N. Walker'
		}));
	}

	function categoryBadgeClass(category: Publication['category']): string {
		switch (category) {
			case 'Journal Article':
				return 'bg-secondary-container text-on-secondary-container';
			case 'Preprint':
				return 'bg-tertiary-container text-on-tertiary-container';
			case 'Dissertation':
				return 'bg-surface-container-highest text-on-surface';
		}
	}
</script>

<article
	class="group rounded-3xl border border-outline-variant/50 bg-surface-container-low p-5 transition-colors duration-200 hover:border-outline-variant hover:bg-surface-container sm:p-6"
>
	<div class="flex flex-wrap items-center justify-between gap-2">
		<div class="flex flex-wrap items-center gap-2">
			<span
				class="inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-semibold {categoryBadgeClass(
					paper.category
				)}"
			>
				{paper.category}
			</span>
			<span class="font-mono text-xs text-on-surface-variant">{paper.year}</span>
		</div>

		<span
			class="inline-flex items-center gap-1 rounded-full bg-primary-container/80 px-3 py-0.5 font-mono text-xs font-semibold text-on-primary-container"
		>
			<Icon name="quote" size={11} />
			<span>{formatCount(paper.citations)} {paper.citations === 1 ? 'citation' : 'citations'}</span>
		</span>
	</div>

	<h3 class="mt-3 text-base leading-snug font-semibold tracking-tight text-on-surface sm:text-lg">
		<a
			href={paper.url}
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-baseline gap-1.5 transition-colors group-hover:text-primary"
		>
			<span>{paper.title}</span>
			<Icon
				name="arrow-up-right"
				size={15}
				class="inline shrink-0 translate-y-0.5 text-on-surface-variant transition-colors group-hover:text-primary"
			/>
		</a>
	</h3>

	<p class="mt-2 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
		{#each splitAuthors(paper.authors) as part, idx (idx)}
			{#if part.highlight}
				<strong class="font-semibold text-on-surface">{part.text}</strong>
			{:else}
				{part.text}
			{/if}
		{/each}
	</p>

	<p class="mt-1.5 font-mono text-xs text-primary">{paper.venue}</p>
</article>
