<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { siteConfig } from '#lib/data/site.js';

	const year = new Date().getFullYear();
</script>

<footer class="mt-16 border-t border-outline-variant/40 bg-surface-container-low/60 print:hidden">
	<div
		class="mx-auto flex max-w-4xl flex-col gap-4 px-4 pt-8 pb-28 sm:flex-row sm:items-center sm:justify-between sm:px-6 md:pb-10"
	>
		<div class="space-y-1">
			<p class="text-sm font-medium text-on-surface">
				{siteConfig.name}
				<span class="text-on-surface-variant">· © {year}</span>
			</p>
			<p class="text-xs text-on-surface-variant">
				Built with SvelteKit &amp; Tailwind CSS. Soft Material 3 tonal theme.
			</p>
		</div>

		<div class="flex flex-wrap items-center gap-2">
			{#each siteConfig.socials as social (social.href)}
				<a
					href={social.href}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 rounded-full border border-outline-variant/60 bg-surface-container px-3.5 py-1.5 text-xs font-medium text-on-surface-variant transition-colors hover:bg-secondary-container hover:text-on-secondary-container"
				>
					<Icon name={social.icon} size={14} />
					<span>{social.label}</span>
				</a>
			{/each}
		</div>
	</div>
</footer>
