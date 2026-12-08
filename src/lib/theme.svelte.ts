export type ThemeMode = 'light' | 'dark';
export type PaletteId = 'garnet' | 'terracotta' | 'indigo' | 'sage';

export interface PaletteOption {
	id: PaletteId;
	label: string;
	swatchClass: string;
}

export const PALETTES: readonly PaletteOption[] = [
	{ id: 'garnet', label: 'Garnet', swatchClass: 'swatch-garnet' },
	{ id: 'terracotta', label: 'Terracotta', swatchClass: 'swatch-terracotta' },
	{ id: 'indigo', label: 'Indigo', swatchClass: 'swatch-indigo' },
	{ id: 'sage', label: 'Sage', swatchClass: 'swatch-sage' }
] as const;

const STORAGE_THEME_KEY = 'site-theme';
const STORAGE_PALETTE_KEY = 'site-palette-v2';

const VALID_THEMES = new Set<ThemeMode>(['light', 'dark']);
const VALID_PALETTES = new Set<PaletteId>(['garnet', 'terracotta', 'indigo', 'sage']);

function createThemeStore() {
	let mode = $state<ThemeMode>('light');
	let palette = $state<PaletteId>('garnet');

	function syncFromDocument() {
		if (typeof document === 'undefined') return;
		const docTheme = document.documentElement.dataset.theme as ThemeMode | undefined;
		const docPalette = document.documentElement.dataset.palette as PaletteId | undefined;
		if (docTheme && VALID_THEMES.has(docTheme)) {
			mode = docTheme;
		}
		if (docPalette && VALID_PALETTES.has(docPalette)) {
			palette = docPalette;
		}
	}

	function setMode(next: ThemeMode) {
		if (!VALID_THEMES.has(next)) return;
		mode = next;
		if (typeof document !== 'undefined') {
			document.documentElement.dataset.theme = next;
		}
		try {
			window.localStorage.setItem(STORAGE_THEME_KEY, next);
		} catch {
			// Storage unavailable; state remains in memory.
		}
	}

	function toggleMode() {
		setMode(mode === 'dark' ? 'light' : 'dark');
	}

	function setPalette(next: PaletteId) {
		if (!VALID_PALETTES.has(next)) return;
		palette = next;
		if (typeof document !== 'undefined') {
			document.documentElement.dataset.palette = next;
		}
		try {
			window.localStorage.setItem(STORAGE_PALETTE_KEY, next);
		} catch {
			// Storage unavailable; state remains in memory.
		}
	}

	return {
		get mode() {
			return mode;
		},
		get palette() {
			return palette;
		},
		syncFromDocument,
		setMode,
		toggleMode,
		setPalette
	};
}

export const themeState = createThemeStore();
