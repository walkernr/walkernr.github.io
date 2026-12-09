<script lang="ts">
	import '@fontsource-variable/plus-jakarta-sans';
	import '@fontsource-variable/jetbrains-mono';
	import './layout.css';

	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import Footer from '#lib/components/Footer.svelte';
	import Navigation from '#lib/components/Navigation.svelte';
	import { siteConfig } from '#lib/data/site.js';
	import { themeState } from '#lib/theme.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const ogImageUrl = `${siteConfig.url}/og-image.png`;
	const canonicalUrl = $derived(`${siteConfig.url}${page.url.pathname}`);

	onMount(() => {
		themeState.syncFromDocument();
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="canonical" href={canonicalUrl} />
	<meta name="author" content={siteConfig.name} />
	<meta property="og:site_name" content={siteConfig.name} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={ogImageUrl} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="{siteConfig.name} — {siteConfig.role} (Agentic Orchestration & Tool Use, Applied AI, Scientific ML & HPC Physics)"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content={ogImageUrl} />
</svelte:head>

<div class="flex min-h-dvh flex-col bg-surface text-on-surface print:block print:min-h-0">
	<a
		href="#main-content"
		class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-primary print:hidden"
	>
		Skip to content
	</a>

	<Navigation />

	<main
		id="main-content"
		class="mx-auto w-full max-w-4xl flex-1 px-4 pt-8 pb-6 sm:px-6 sm:pt-12 print:max-w-none print:p-0"
	>
		{#key page.url.pathname}
			<div class="m3-enter print:animate-none">
				{@render children()}
			</div>
		{/key}
	</main>

	<Footer />
</div>
