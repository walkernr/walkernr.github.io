import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SCHOLAR_DATA_PATH = resolve(__dirname, '../src/lib/data/scholar.json');
const SCHOLAR_URL = 'https://scholar.google.ca/citations?hl=en&user=QXNsLS4AAAAJ&pagesize=100';

const EXCLUDED_PATTERNS = [
	/aps march meeting/i,
	/bulletin of the american physical society/i,
	/lsu scholarly repositor/i,
	/mdpi stays neutral/i,
	/computer science glossary/i
];

function decodeHtml(input) {
	return input
		.replace(/<[^>]+>/g, '')
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/\s+/g, ' ')
		.trim();
}

function normalizeTitle(title) {
	return title
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, ' ')
		.trim();
}

async function main() {
	const current = JSON.parse(await readFile(SCHOLAR_DATA_PATH, 'utf8'));
	const beforeMetrics = JSON.stringify(current.metrics);
	const beforePaperCites = JSON.stringify(current.papers.map((p) => p.citations));

	const response = await fetch(SCHOLAR_URL, {
		headers: {
			'User-Agent': 'Mozilla/5.0',
			'Accept-Language': 'en-US,en;q=0.9'
		}
	});

	if (!response.ok) {
		throw new Error(`Google Scholar returned HTTP ${response.status}`);
	}

	const html = await response.text();
	if (/captcha|unusual traffic/i.test(html)) {
		throw new Error('Google Scholar requested human verification; keeping existing scholar.json.');
	}

	const metricMatches = [...html.matchAll(/<td class="gsc_rsb_std">([^<]+)<\/td>/g)].map((m) =>
		Number.parseInt(m[1].replace(/,/g, ''), 10)
	);

	if (metricMatches.length >= 6 && metricMatches.every(Number.isFinite)) {
		current.metrics = {
			citations: metricMatches[0],
			citationsSince2021: metricMatches[1],
			hIndex: metricMatches[2],
			hIndexSince2021: metricMatches[3],
			i10Index: metricMatches[4],
			i10IndexSince2021: metricMatches[5]
		};
	}

	const rowMatches = [...html.matchAll(/<tr class="gsc_a_tr">([\s\S]*?)<\/tr>/g)];
	const fetchedByTitle = new Map();

	for (const match of rowMatches) {
		const row = match[1];
		const titleMatch = row.match(/class="gsc_a_at">([\s\S]*?)<\/a>/);
		const grays = [...row.matchAll(/<div class="gs_gray">([\s\S]*?)<\/div>/g)].map((g) =>
			decodeHtml(g[1])
		);
		const citeMatch = row.match(/class="gsc_a_ac[^"]*">([^<]*)<\/a>/);

		if (!titleMatch) continue;
		const title = decodeHtml(titleMatch[1]);
		const venue = grays[1] ?? '';

		if (EXCLUDED_PATTERNS.some((pattern) => pattern.test(title) || pattern.test(venue))) {
			continue;
		}

		const citations = citeMatch && citeMatch[1].trim() ? Number.parseInt(citeMatch[1], 10) : 0;
		fetchedByTitle.set(normalizeTitle(title), { title, citations });
	}

	const knownTitles = new Set();
	for (const paper of current.papers) {
		const key = normalizeTitle(paper.title);
		knownTitles.add(key);
		const match = fetchedByTitle.get(key);
		if (match && Number.isFinite(match.citations)) {
			paper.citations = match.citations;
		}
	}

	for (const [key, entry] of fetchedByTitle.entries()) {
		if (!knownTitles.has(key)) {
			console.warn(`New non-conference entry detected on Scholar (add manually): "${entry.title}"`);
		}
	}

	const afterMetrics = JSON.stringify(current.metrics);
	const afterPaperCites = JSON.stringify(current.papers.map((p) => p.citations));

	if (beforeMetrics === afterMetrics && beforePaperCites === afterPaperCites) {
		console.log('Google Scholar metrics unchanged; no file update needed.');
		return;
	}

	current.lastSynced = new Date().toISOString().slice(0, 10);
	await writeFile(SCHOLAR_DATA_PATH, `${JSON.stringify(current, null, '\t')}\n`, 'utf8');

	console.log(
		`Synced Scholar metrics: ${current.metrics.citations} citations, h-index ${current.metrics.hIndex}, i10-index ${current.metrics.i10Index} (${current.lastSynced}).`
	);
}

main().catch((err) => {
	console.error(err.message);
	process.exitCode = 1;
});
