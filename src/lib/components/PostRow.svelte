<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { formatDate, type PostMeta } from '#lib/writing.js';

	interface Props {
		post: PostMeta;
	}

	let { post }: Props = $props();
</script>

<a
	href="/writing/{post.slug}"
	class="group block rounded-3xl border border-outline-variant/50 bg-surface-container-low p-5 transition-colors duration-200 hover:border-outline-variant hover:bg-surface-container sm:p-6"
>
	<div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
		<div class="min-w-0 flex-1 space-y-2">
			<div class="flex flex-wrap items-center gap-2 font-mono text-xs text-on-surface-variant">
				<time datetime={post.date}>{formatDate(post.date)}</time>
				<span aria-hidden="true">·</span>
				<span>{post.readTime}</span>
			</div>

			<h3
				class="text-lg font-semibold tracking-tight text-on-surface transition-colors group-hover:text-primary"
			>
				{post.title}
			</h3>

			{#if post.summary}
				<p class="text-sm leading-relaxed text-on-surface-variant">
					{post.summary}
				</p>
			{/if}

			{#if post.tags.length > 0}
				<div class="flex flex-wrap gap-1.5 pt-1">
					{#each post.tags as tag (tag)}
						<span
							class="rounded-full bg-surface-container-high px-2.5 py-0.5 font-mono text-[11px] font-medium text-on-surface-variant"
						>
							{tag}
						</span>
					{/each}
				</div>
			{/if}
		</div>

		<span
			class="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-secondary-container group-hover:text-on-secondary-container sm:inline-flex"
			aria-hidden="true"
		>
			<Icon name="arrow-right" size={16} />
		</span>
	</div>
</a>
