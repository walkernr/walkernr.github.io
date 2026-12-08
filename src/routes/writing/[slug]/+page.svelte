<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { siteConfig } from '#lib/data/site.js';
	import { formatDate } from '#lib/writing.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.meta.title} · {siteConfig.name}</title>
	<meta name="description" content={data.meta.summary || data.meta.title} />
	<meta property="og:title" content={data.meta.title} />
	<meta property="og:description" content={data.meta.summary || data.meta.title} />
	<meta property="og:type" content="article" />
</svelte:head>

<article class="mx-auto max-w-[68ch]">
	<div class="mb-6">
		<a
			href="/writing"
			class="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 bg-surface-container-low px-4 py-1.5 text-xs font-semibold text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
		>
			<Icon name="arrow-left" size={14} />
			<span>All writing</span>
		</a>
	</div>

	<header class="space-y-4 border-b border-outline-variant/50 pb-7">
		<div class="flex flex-wrap items-center gap-3 font-mono text-xs text-on-surface-variant">
			<span class="inline-flex items-center gap-1.5">
				<Icon name="calendar" size={13} />
				<time datetime={data.meta.date}>{formatDate(data.meta.date)}</time>
			</span>
			<span aria-hidden="true">·</span>
			<span class="inline-flex items-center gap-1.5">
				<Icon name="clock" size={13} />
				<span>{data.meta.readTime}</span>
			</span>
		</div>

		<h1 class="text-3xl font-bold tracking-tight text-on-surface sm:text-4xl">
			{data.meta.title}
		</h1>

		{#if data.meta.summary}
			<p class="text-base leading-relaxed text-on-surface-variant sm:text-lg">
				{data.meta.summary}
			</p>
		{/if}

		{#if data.meta.tags.length > 0}
			<div class="flex flex-wrap gap-1.5 pt-1">
				{#each data.meta.tags as tag (tag)}
					<span
						class="rounded-full bg-secondary-container px-3 py-0.5 font-mono text-xs font-medium text-on-secondary-container"
					>
						{tag}
					</span>
				{/each}
			</div>
		{/if}
	</header>

	<div class="prose-m3 pt-8">
		{#if data.component}
			{@const Content = data.component}
			<Content />
		{/if}
	</div>

	{#if data.previous || data.next}
		<nav
			aria-label="More writing"
			class="mt-14 grid grid-cols-1 gap-3 border-t border-outline-variant/50 pt-8 sm:grid-cols-2"
		>
			{#if data.previous}
				<a
					href="/writing/{data.previous.slug}"
					class="group rounded-3xl border border-outline-variant/50 bg-surface-container-low p-5 transition-colors hover:bg-surface-container"
				>
					<span class="inline-flex items-center gap-1 font-mono text-xs text-on-surface-variant">
						<Icon name="arrow-left" size={13} />
						<span>Previous</span>
					</span>
					<p
						class="mt-1.5 text-sm font-semibold text-on-surface transition-colors group-hover:text-primary"
					>
						{data.previous.title}
					</p>
				</a>
			{:else}
				<div class="hidden sm:block"></div>
			{/if}

			{#if data.next}
				<a
					href="/writing/{data.next.slug}"
					class="group rounded-3xl border border-outline-variant/50 bg-surface-container-low p-5 text-left transition-colors hover:bg-surface-container sm:text-right"
				>
					<span
						class="inline-flex items-center gap-1 font-mono text-xs text-on-surface-variant sm:justify-end"
					>
						<span>Next</span>
						<Icon name="arrow-right" size={13} />
					</span>
					<p
						class="mt-1.5 text-sm font-semibold text-on-surface transition-colors group-hover:text-primary"
					>
						{data.next.title}
					</p>
				</a>
			{/if}
		</nav>
	{/if}
</article>
