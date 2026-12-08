import type { Component } from 'svelte';

export interface PostMeta {
	slug: string;
	title: string;
	date: string;
	summary: string;
	tags: string[];
	readTime: string;
	published: boolean;
}

export interface LoadedPost {
	meta: PostMeta;
	component: Component;
	previous: PostMeta | null;
	next: PostMeta | null;
}

interface RawMetadataModule {
	metadata?: Record<string, unknown>;
}

interface RawPostModule {
	default: Component;
	metadata?: Record<string, unknown>;
}

const SLUG_PATTERN = /^[a-z0-9-]+$/;

const metadataModules = import.meta.glob<RawMetadataModule>('/src/content/writing/*.md', {
	query: '?metadata',
	eager: true
});

const postModules = import.meta.glob<RawPostModule>('/src/content/writing/*.md');

function slugFromPath(filePath: string): string | null {
	const fileName = filePath.split('/').pop();
	if (!fileName || !fileName.endsWith('.md')) return null;
	const slug = fileName.slice(0, -3);
	return SLUG_PATTERN.test(slug) ? slug : null;
}

function normalizePostMeta(
	slug: string,
	raw: Record<string, unknown> | undefined
): PostMeta | null {
	if (!raw) return null;
	const title = typeof raw.title === 'string' ? raw.title.trim() : '';
	const date = typeof raw.date === 'string' ? raw.date.trim() : '';
	const summary = typeof raw.summary === 'string' ? raw.summary.trim() : '';
	const readTime = typeof raw.readTime === 'string' ? raw.readTime.trim() : '3 min read';
	const published = raw.published !== false;
	const tags = Array.isArray(raw.tags)
		? raw.tags.filter((tag): tag is string => typeof tag === 'string' && tag.trim().length > 0)
		: [];

	if (!title || !date) return null;

	return {
		slug,
		title,
		date,
		summary,
		tags,
		readTime,
		published
	};
}

export function getAllPosts(): PostMeta[] {
	const posts: PostMeta[] = [];

	for (const [path, mod] of Object.entries(metadataModules)) {
		const slug = slugFromPath(path);
		if (!slug) continue;
		const meta = normalizePostMeta(slug, mod?.metadata);
		if (meta && meta.published) {
			posts.push(meta);
		}
	}

	return posts.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

export function getRecentPosts(limit = 3): PostMeta[] {
	return getAllPosts().slice(0, limit);
}

export function getWritingTags(): string[] {
	const set = new Set<string>();
	for (const post of getAllPosts()) {
		for (const tag of post.tags) {
			set.add(tag);
		}
	}
	return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export async function getPostBySlug(slug: string): Promise<LoadedPost | null> {
	if (!SLUG_PATTERN.test(slug)) return null;

	const targetPath = `/src/content/writing/${slug}.md`;
	const loader = postModules[targetPath];
	if (!loader) return null;

	const allPosts = getAllPosts();
	const index = allPosts.findIndex((item) => item.slug === slug);
	if (index === -1) return null;

	const mod = await loader();
	return {
		meta: allPosts[index],
		component: mod.default,
		previous: allPosts[index + 1] ?? null,
		next: allPosts[index - 1] ?? null
	};
}

export function formatDate(isoDate: string): string {
	const parsed = new Date(`${isoDate}T00:00:00Z`);
	if (Number.isNaN(parsed.getTime())) return isoDate;
	return new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		timeZone: 'UTC'
	}).format(parsed);
}
