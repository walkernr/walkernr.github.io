(function () {
	var VALID_THEMES = { light: true, dark: true };
	var VALID_PALETTES = { garnet: true, terracotta: true, indigo: true, sage: true };
	var root = document.documentElement;

	try {
		var savedTheme = window.localStorage.getItem('site-theme');
		var prefersDark =
			window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
		var theme = savedTheme && VALID_THEMES[savedTheme] ? savedTheme : prefersDark ? 'dark' : 'light';
		root.dataset.theme = theme;

		var savedPalette = window.localStorage.getItem('site-palette-v2');
		var palette = savedPalette && VALID_PALETTES[savedPalette] ? savedPalette : 'garnet';
		root.dataset.palette = palette;
	} catch (_err) {
		root.dataset.theme = 'light';
		root.dataset.palette = 'garnet';
	}
})();
