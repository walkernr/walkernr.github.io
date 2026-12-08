<script lang="ts">
	import { page } from '$app/state';
	import Icon from '#lib/components/Icon.svelte';
</script>

<svelte:head>
	<title>{page.status} · Page not found</title>
</svelte:head>

<section
	class="mx-auto max-w-lg rounded-3xl border border-outline-variant/50 bg-surface-container-low p-8 text-center sm:p-12"
>
	<span
		class="inline-flex items-center rounded-full bg-primary-container px-4 py-1 font-mono text-xs font-semibold text-on-primary-container"
	>
		Error {page.status}
	</span>

	<h1 class="mt-5 text-2xl font-bold tracking-tight text-on-surface sm:text-3xl">
		{page.status === 404 ? 'This page could not be found' : 'Something went wrong'}
	</h1>

	<p class="mt-3 text-sm leading-relaxed text-on-surface-variant">
		{page.error?.message || 'The link may be outdated, or the page may have moved.'}
	</p>

	<div class="mt-7 flex justify-center">
		<a
			href="/"
			class="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-on-primary transition-opacity hover:opacity-90"
		>
			<Icon name="arrow-left" size={16} />
			<span>Back to home</span>
		</a>
	</div>
</section>
