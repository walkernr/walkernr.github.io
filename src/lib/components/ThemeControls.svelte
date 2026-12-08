<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { PALETTES, themeState, type PaletteId } from '#lib/theme.svelte.js';

	let paletteMenuOpen = $state(false);
	let containerEl: HTMLDivElement | undefined = $state();

	function togglePaletteMenu() {
		paletteMenuOpen = !paletteMenuOpen;
	}

	function selectPalette(id: PaletteId) {
		themeState.setPalette(id);
		paletteMenuOpen = false;
	}

	function handleWindowKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && paletteMenuOpen) {
			paletteMenuOpen = false;
		}
	}

	function handleWindowPointerDown(event: PointerEvent) {
		if (!paletteMenuOpen || !containerEl) return;
		if (!containerEl.contains(event.target as Node)) {
			paletteMenuOpen = false;
		}
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} onpointerdown={handleWindowPointerDown} />

<div bind:this={containerEl} class="relative flex items-center gap-1.5">
	<!-- Material You Tonal Palette Switcher -->
	<button
		type="button"
		onclick={togglePaletteMenu}
		aria-expanded={paletteMenuOpen}
		aria-haspopup="menu"
		aria-label="Choose color palette"
		title="Color palette"
		class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-outline-variant/60 bg-surface-container-low text-on-surface-variant transition-colors duration-200 hover:bg-surface-container-high hover:text-on-surface"
	>
		<Icon name="palette" size={18} />
	</button>

	<!-- Light / Dark Mode Toggle -->
	<button
		type="button"
		onclick={() => themeState.toggleMode()}
		aria-label={themeState.mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
		title={themeState.mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
		class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-outline-variant/60 bg-surface-container-low text-on-surface-variant transition-colors duration-200 hover:bg-surface-container-high hover:text-on-surface"
	>
		{#if themeState.mode === 'dark'}
			<Icon name="sun" size={18} />
		{:else}
			<Icon name="moon" size={18} />
		{/if}
	</button>

	{#if paletteMenuOpen}
		<div
			role="menu"
			aria-label="Color palette options"
			class="m3-enter absolute top-12 right-0 z-50 w-48 rounded-3xl border border-outline-variant/60 bg-surface-container-high p-2 shadow-lg"
		>
			<p class="px-3 pt-1 pb-1.5 text-xs font-semibold tracking-wide text-on-surface-variant">
				Tonal palette
			</p>
			<div class="flex flex-col gap-1">
				{#each PALETTES as item (item.id)}
					{@const active = themeState.palette === item.id}
					<button
						type="button"
						role="menuitemradio"
						aria-checked={active}
						onclick={() => selectPalette(item.id)}
						class="flex w-full cursor-pointer items-center justify-between rounded-full px-3 py-2 text-sm font-medium transition-colors duration-150 {active
							? 'bg-secondary-container text-on-secondary-container'
							: 'text-on-surface hover:bg-surface-container-highest'}"
					>
						<span class="flex items-center gap-2.5">
							<span
								class="inline-block h-3.5 w-3.5 rounded-full ring-2 ring-surface-container-lowest/80 {item.swatchClass}"
								aria-hidden="true"
							></span>
							<span>{item.label}</span>
						</span>
						{#if active}
							<Icon name="check" size={15} />
						{/if}
					</button>
				{/each}
			</div>
		</div>
	{/if}
</div>
