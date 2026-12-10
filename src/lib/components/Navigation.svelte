<script lang="ts">
	import { page } from '$app/state';
	import Icon from '#lib/components/Icon.svelte';
	import ThemeControls from '#lib/components/ThemeControls.svelte';
	import { siteConfig } from '#lib/data/site.js';

	function isActive(href: string, pathname: string): boolean {
		if (href === '/') return pathname === '/';
		return pathname === href || pathname.startsWith(`${href}/`);
	}
</script>

<!-- Top Header (Desktop full navigation, Mobile minimal brand + theme controls) -->
<header
	class="sticky top-0 z-40 border-b border-outline-variant/40 bg-surface/85 backdrop-blur-md print:hidden"
>
	<div class="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6">
		<!-- Brand Monogram -->
		<a
			href="/"
			class="group inline-flex items-center gap-2.5 rounded-full py-1 pr-3 text-on-surface transition-opacity hover:opacity-90"
		>
			<span
				class="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-primary-container text-sm font-bold text-on-primary-container transition-transform duration-200 group-hover:scale-105"
			>
				{siteConfig.monogram}
			</span>
			<span class="text-sm font-semibold tracking-tight">{siteConfig.name}</span>
		</a>

		<!-- Desktop Pill Navigation -->
		<nav
			aria-label="Primary"
			class="hidden items-center gap-1 rounded-full border border-outline-variant/50 bg-surface-container-low p-1 md:flex"
		>
			{#each siteConfig.nav as item (item.href)}
				{@const active = isActive(item.href, page.url.pathname)}
				<a
					href={item.href}
					aria-current={active ? 'page' : undefined}
					class="rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 {active
						? 'bg-secondary-container font-semibold text-on-secondary-container'
						: 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'}"
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<ThemeControls />
	</div>
</header>

<!-- Mobile Material 3 Bottom Navigation Bar (zero hamburger friction) -->
<nav
	aria-label="Mobile navigation"
	class="fixed inset-x-0 bottom-0 z-40 border-t border-outline-variant/50 bg-surface-container/95 backdrop-blur-md md:hidden print:hidden"
>
	<div
		class="mx-auto grid max-w-md grid-cols-5 px-1 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
	>
		{#each siteConfig.nav as item (item.href)}
			{@const active = isActive(item.href, page.url.pathname)}
			<a
				href={item.href}
				aria-current={active ? 'page' : undefined}
				class="flex flex-col items-center gap-1 py-1 text-xs font-medium transition-colors {active
					? 'font-semibold text-on-surface'
					: 'text-on-surface-variant'}"
			>
				<span
					class="inline-flex h-8 w-14 items-center justify-center rounded-full transition-colors duration-200 {active
						? 'bg-secondary-container text-on-secondary-container'
						: 'hover:bg-surface-container-high'}"
				>
					<Icon name={item.icon} size={18} />
				</span>
				<span>{item.label}</span>
			</a>
		{/each}
	</div>
</nav>
