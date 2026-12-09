import { page_data } from '@mdsvex/plugin-page-data';
import { external_links } from '@mdsvex/plugin-external-links';
import { toc } from '@mdsvex/plugin-toc';
import { anchors } from '@mdsvex/plugin-anchors';
import { figures } from '@mdsvex/plugin-figures';
import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { mdsvex } from 'mdsvex';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	server: {
		host: '127.0.0.1',
		port: 5190
	},
	preview: {
		host: '127.0.0.1',
		port: 4190
	},
	plugins: [
		mdsvex({
			extensions: ['.md', '.svx'],
			heading_ids: true,
			unwrap_images: true,
			plugins: [
				code_blocks(),
				figures(),
				anchors(),
				toc(),
				external_links({
					target: '_blank',
					rel: ['noopener', 'noreferrer']
				}),
				page_data()
			]
		}),
		tailwindcss(),
		sveltekit({
			extensions: ['.svelte', '.md', '.svx'],
			compilerOptions: {
				// Force runes mode for project files while leaving libraries untouched.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: '404.html',
				precompress: false,
				strict: true
			}),
			prerender: {
				handleUnseenRoutes: ({ routes, message }) => {
					const unexpected = routes.filter((route) => route !== '/writing/[slug]');
					if (unexpected.length > 0) {
						throw new Error(message);
					}
				}
			},
			// Strict hash-based CSP emitted into prerendered pages without unsafe-inline/unsafe-eval.
			// TODO(security): GitHub Pages does not support custom HTTP response headers, so
			// `frame-ancestors`, `X-Frame-Options`, `X-Content-Type-Options`, and `Permissions-Policy`
			// cannot be enforced via <meta> tags alone. If fronted by a CDN/proxy (e.g. Cloudflare),
			// set `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and
			// `Content-Security-Policy: frame-ancestors 'none'` at the HTTP layer.
			csp: {
				mode: 'hash',
				directives: {
					'default-src': ['self'],
					'script-src': ['self'],
					'style-src': ['self'],
					'img-src': ['self', 'data:'],
					'font-src': ['self'],
					'connect-src': ['self'],
					'object-src': ['none'],
					'base-uri': ['self'],
					'form-action': ['self']
				}
			}
		})
	]
});
