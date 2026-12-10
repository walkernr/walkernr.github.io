<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import type { Project, ProjectTag } from '#lib/data/projects.js';

	interface Props {
		project: Project;
		activeTag?: ProjectTag | null;
	}

	let { project, activeTag = null }: Props = $props();

	function statusClasses(status: Project['status']): string {
		switch (status) {
			case 'Active':
				return 'bg-primary-container text-on-primary-container';
			case 'Shipped':
				return 'bg-secondary-container text-on-secondary-container';
			case 'Research':
				return 'bg-tertiary-container text-on-tertiary-container';
			case 'Advisory':
				return 'bg-surface-container-highest text-on-surface';
		}
	}
</script>

<article
	class="group flex h-full flex-col justify-between rounded-3xl border border-outline-variant/50 bg-surface-container-low p-6 transition-colors duration-200 hover:border-outline-variant hover:bg-surface-container"
>
	<div>
		<div class="flex items-center justify-between gap-3">
			<span
				class="inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold {statusClasses(
					project.status
				)}"
			>
				{project.status}
			</span>
			<span class="font-mono text-xs text-on-surface-variant">{project.year}</span>
		</div>

		<p class="mt-3.5 text-xs font-semibold tracking-wide text-primary">
			{project.context}
		</p>

		<h3 class="mt-1 text-lg leading-snug font-semibold tracking-tight text-on-surface">
			{project.title}
		</h3>

		<p class="mt-2 text-sm leading-relaxed text-on-surface-variant">
			{project.summary}
		</p>
	</div>

	<div class="mt-6 space-y-4">
		<ul class="flex flex-wrap gap-1.5" aria-label="Project tags">
			{#each project.tags as tag (tag)}
				<li
					class="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium transition-colors {activeTag ===
					tag
						? 'bg-secondary-container text-on-secondary-container'
						: 'bg-surface-container-high text-on-surface-variant'}"
				>
					{tag}
				</li>
			{/each}
		</ul>

		{#if project.links && project.links.length > 0}
			<div class="flex flex-wrap items-center gap-2 pt-1">
				{#each project.links as link, index (link.url + link.label)}
					{@const isExternal = link.url.startsWith('http')}
					<a
						href={link.url}
						target={isExternal ? '_blank' : undefined}
						rel={isExternal ? 'noopener noreferrer' : undefined}
						class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors {index ===
						0
							? 'bg-primary-container text-on-primary-container hover:opacity-90'
							: 'border border-outline-variant/70 bg-surface-container-lowest/60 text-on-surface hover:bg-surface-container-high'}"
					>
						{#if link.icon && link.icon !== 'arrow-up-right'}
							<Icon name={link.icon} size={13} />
						{/if}
						<span>{link.label}</span>
						<Icon name={isExternal ? 'arrow-up-right' : 'arrow-right'} size={13} />
					</a>
				{/each}
			</div>
		{/if}
	</div>
</article>
