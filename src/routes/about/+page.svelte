<script lang="ts">
	import portrait from '#lib/assets/portrait.jpg';
	import Icon from '#lib/components/Icon.svelte';
	import ScholarMetrics from '#lib/components/ScholarMetrics.svelte';
	import { aboutData } from '#lib/data/about.js';
	import { papers } from '#lib/data/publications.js';
	import { siteConfig } from '#lib/data/site.js';
	import { conferenceTalks } from '#lib/data/talks.js';

	function handlePrintCv() {
		if (typeof window !== 'undefined') {
			window.print();
		}
	}
</script>

<svelte:head>
	<title>About &amp; CV · {siteConfig.name}</title>
	<meta name="description" content={aboutData.headline} />
</svelte:head>

<div class="cv-document space-y-12 print:space-y-6">
	<!-- Print-only CV Header -->
	<div class="hidden border-b border-black/20 pb-3 print:block">
		<h1 class="text-2xl font-bold tracking-tight text-black">{siteConfig.name}</h1>
		<p class="mt-0.5 text-sm font-medium text-black/80">
			{siteConfig.role} · {siteConfig.location}
		</p>
		<p class="mt-1 font-mono text-xs text-black/70">
			walkernr.github.io · linkedin.com/in/walkernr256 · github.com/walkernr
		</p>
	</div>

	<!-- Intro Card -->
	<section
		class="cv-card rounded-[2rem] border border-outline-variant/50 bg-surface-container-low p-7 sm:p-10 print:rounded-none print:border-0 print:bg-transparent print:p-0"
	>
		<div class="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
			<div class="min-w-0 flex-1">
				<div class="flex flex-wrap items-center gap-2 print:hidden">
					<span
						class="inline-flex items-center rounded-full bg-secondary-container px-3.5 py-1 text-xs font-semibold text-on-secondary-container"
					>
						About &amp; CV
					</span>
					<span
						class="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-3 py-1 text-xs font-medium text-on-surface-variant"
					>
						<Icon name="map-pin" size={13} />
						<span>{siteConfig.location}</span>
					</span>
				</div>

				<h1
					class="mt-4 text-3xl font-bold tracking-tight text-on-surface sm:text-4xl print:mt-0 print:text-base print:font-semibold"
				>
					{aboutData.headline}
				</h1>

				<div
					class="mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-on-surface-variant print:mt-2 print:max-w-none print:space-y-2 print:text-xs"
				>
					{#each aboutData.paragraphs as paragraph, i (i)}
						<p>{paragraph}</p>
					{/each}
				</div>

				<div class="mt-7 flex flex-wrap items-center gap-2.5 print:hidden">
					{#each siteConfig.socials as social (social.href)}
						<a
							href={social.href}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-2 rounded-full bg-primary-container px-4 py-2 text-xs font-semibold text-on-primary-container transition-opacity hover:opacity-90"
						>
							<Icon name={social.icon} size={15} />
							<span>{social.label} ({social.handle})</span>
							<Icon name="arrow-up-right" size={14} />
						</a>
					{/each}

					<button
						type="button"
						onclick={handlePrintCv}
						class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-outline-variant/70 bg-surface-container-lowest/70 px-4 py-2 text-xs font-semibold text-on-surface transition-colors hover:bg-surface-container-high"
					>
						<Icon name="printer" size={15} />
						<span>Print / Save CV</span>
					</button>
				</div>
			</div>

			<div class="shrink-0 self-start print:hidden">
				<img
					src={portrait}
					alt="Stylized portrait of Nicholas Walker"
					width="640"
					height="762"
					class="h-28 w-24 rounded-3xl object-cover object-top ring-2 ring-primary/35 sm:h-36 sm:w-30"
				/>
			</div>
		</div>
	</section>

	<!-- Now Card (web-only) -->
	<section
		aria-labelledby="now-heading"
		class="rounded-3xl border border-outline-variant/40 bg-tertiary-container/45 p-6 sm:p-8 print:hidden"
	>
		<div class="flex flex-wrap items-center justify-between gap-2">
			<h2
				id="now-heading"
				class="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-on-tertiary-container"
			>
				<Icon name="compass" size={18} />
				<span>What I'm focused on now</span>
			</h2>
			<span class="font-mono text-xs text-on-tertiary-container/80">
				Updated {aboutData.now.updated}
			</span>
		</div>

		<ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-on-tertiary-container/90">
			{#each aboutData.now.items as item (item)}
				<li class="flex items-start gap-2.5">
					<span
						class="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-on-tertiary-container"
						aria-hidden="true"
					></span>
					<span>{item}</span>
				</li>
			{/each}
		</ul>
	</section>

	<!-- Experience Timeline -->
	<section aria-labelledby="experience-heading" class="space-y-4 print:space-y-2.5">
		<h2
			id="experience-heading"
			class="text-xl font-bold tracking-tight text-on-surface sm:text-2xl print:border-b print:border-black/20 print:pb-1 print:text-base"
		>
			Experience
		</h2>

		<div class="space-y-3 print:space-y-3">
			{#each aboutData.experience as item (item.role + item.organization + item.period)}
				<article
					class="cv-card rounded-3xl border border-outline-variant/50 bg-surface-container-low p-6 print:rounded-none print:border-0 print:bg-transparent print:p-0"
				>
					<div
						class="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline print:flex-row print:items-baseline"
					>
						<div>
							<h3 class="text-base font-semibold text-on-surface print:text-sm">{item.role}</h3>
							<p class="text-sm font-medium text-primary print:text-xs">
								{item.organization}
								<span class="font-normal text-on-surface-variant">· {item.location}</span>
							</p>
						</div>
						<span class="font-mono text-xs text-on-surface-variant">{item.period}</span>
					</div>

					<ul
						class="mt-4 space-y-2 text-sm leading-relaxed text-on-surface-variant print:mt-1.5 print:space-y-1 print:text-xs"
					>
						{#each item.highlights as point (point)}
							<li class="flex items-start gap-2.5">
								<span
									class="cv-bullet mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
									aria-hidden="true"
								></span>
								<span>{point}</span>
							</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</section>

	<!-- Education -->
	<section aria-labelledby="education-heading" class="space-y-4 print:space-y-2.5">
		<h2
			id="education-heading"
			class="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-on-surface sm:text-2xl print:flex print:w-full print:border-b print:border-black/20 print:pb-1 print:text-base"
		>
			<Icon name="graduation-cap" size={22} class="text-primary print:hidden" />
			<span>Education</span>
		</h2>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2 print:gap-4">
			{#each aboutData.education as item (item.institution + item.degree)}
				<article
					class="cv-card rounded-3xl border border-outline-variant/50 bg-surface-container-low p-6 print:rounded-none print:border-0 print:bg-transparent print:p-0"
				>
					<span class="font-mono text-xs text-on-surface-variant">{item.period}</span>
					<h3 class="mt-2 text-base font-semibold text-on-surface print:mt-0.5 print:text-sm">
						{item.degree}
					</h3>
					<p class="mt-1 text-sm font-medium text-primary print:text-xs">{item.institution}</p>
					{#if item.details}
						<p class="mt-2 text-xs text-on-surface-variant print:mt-1">{item.details}</p>
					{/if}
					{#if item.linkUrl}
						<a
							href={item.linkUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3.5 py-1 text-xs font-semibold text-on-primary-container transition-opacity hover:opacity-90 print:hidden"
						>
							<Icon name="file-text" size={12} />
							<span>{item.linkLabel ?? 'View'}</span>
							<Icon name="arrow-up-right" size={12} />
						</a>
					{/if}
				</article>
			{/each}
		</div>
	</section>

	<!-- Honors & Competitions -->
	<section aria-labelledby="honors-heading" class="cv-card space-y-4 print:space-y-2">
		<h2
			id="honors-heading"
			class="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-on-surface sm:text-2xl print:flex print:w-full print:border-b print:border-black/20 print:pb-1 print:text-base"
		>
			<Icon name="award" size={20} class="text-primary print:hidden" />
			<span>Honors &amp; Competitions</span>
		</h2>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2 print:gap-4">
			<div
				class="rounded-3xl border border-outline-variant/50 bg-surface-container-low p-6 print:rounded-none print:border-0 print:bg-transparent print:p-0"
			>
				<h3 class="text-sm font-semibold text-primary print:text-xs">Competitions</h3>
				<ul class="mt-4 space-y-4 print:mt-1.5 print:space-y-2">
					{#each aboutData.honors.competitions as item (item.title)}
						<li class="space-y-1.5">
							<div class="flex items-start justify-between gap-4">
								<p
									class="min-w-0 flex-1 text-sm leading-snug font-semibold text-on-surface print:text-xs"
								>
									{item.title}
								</p>
								<span
									class="shrink-0 pt-0.5 text-right font-mono text-xs text-on-surface-variant print:text-[10px]"
								>
									{item.year}
								</span>
							</div>
							{#if item.distinction}
								<span
									class="inline-flex items-center rounded-full bg-primary-container px-2.5 py-0.5 font-mono text-[11px] font-semibold text-on-primary-container print:rounded print:border print:border-neutral-400 print:bg-transparent print:px-1.5 print:text-[10px] print:text-black"
								>
									{item.distinction}
								</span>
							{/if}
							<p class="text-xs text-on-surface-variant print:text-[11px]">{item.organization}</p>
						</li>
					{/each}
				</ul>
			</div>

			<div
				class="rounded-3xl border border-outline-variant/50 bg-surface-container-low p-6 print:rounded-none print:border-0 print:bg-transparent print:p-0"
			>
				<h3 class="text-sm font-semibold text-primary print:text-xs">Academic Honors</h3>
				<ul class="mt-4 space-y-3.5 print:mt-1.5 print:space-y-2">
					{#each aboutData.honors.awards as item (item.title)}
						<li class="space-y-1">
							<div class="flex items-start justify-between gap-4">
								<p
									class="min-w-0 flex-1 text-sm leading-snug font-semibold text-on-surface print:text-xs"
								>
									{item.title}
								</p>
								<span
									class="shrink-0 pt-0.5 text-right font-mono text-xs text-on-surface-variant print:text-[10px]"
								>
									{item.year}
								</span>
							</div>
							<p class="text-xs text-on-surface-variant print:text-[11px]">{item.organization}</p>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>

	<!-- Research Impact (paired with full bibliography on /research) -->
	<section aria-labelledby="research-summary-heading" class="cv-card space-y-4 print:space-y-2">
		<div class="flex flex-wrap items-end justify-between gap-3 print:block">
			<div>
				<h2
					id="research-summary-heading"
					class="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-on-surface sm:text-2xl print:flex print:w-full print:border-b print:border-black/20 print:pb-1 print:text-base"
				>
					<Icon name="file-text" size={20} class="text-primary print:hidden" />
					<span>Research Impact</span>
				</h2>
				<p class="mt-1 text-sm text-on-surface-variant print:text-xs">
					PhD dissertation · {papers.length} papers · {conferenceTalks.length} conference presentations
					(ICML &amp; APS)
				</p>
			</div>

			<a
				href="/research"
				class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-secondary-container px-4 py-2 text-xs font-semibold text-on-secondary-container transition-opacity hover:opacity-90 print:hidden"
			>
				<span>Browse full research</span>
				<Icon name="arrow-right" size={14} />
			</a>
		</div>

		<ScholarMetrics />
	</section>

	<!-- Layer 1: Fields & Domains -->
	<section aria-labelledby="domains-heading" class="cv-card space-y-4 print:space-y-2">
		<div>
			<h2
				id="domains-heading"
				class="text-xl font-bold tracking-tight text-on-surface sm:text-2xl print:border-b print:border-black/20 print:pb-1 print:text-base"
			>
				Fields &amp; Domains
			</h2>
			<p class="mt-1 text-sm text-on-surface-variant print:hidden">
				Core disciplines spanning AI/ML, full-stack &amp; HPC computing, and the physical sciences.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-4 md:grid-cols-3 print:grid-cols-3 print:gap-3">
			{#each aboutData.domainGroups as group (group.title)}
				<div
					class="rounded-3xl border border-outline-variant/50 bg-surface-container-low p-6 print:rounded-none print:border-0 print:bg-transparent print:p-0"
				>
					<h3 class="text-sm font-semibold text-primary print:text-xs">{group.title}</h3>
					<ul class="mt-3.5 flex flex-wrap gap-1.5 print:mt-1 print:gap-1">
						{#each group.items as item (item)}
							<li
								class="rounded-full bg-surface-container-high px-3 py-1 text-xs font-medium text-on-surface print:rounded print:border print:border-neutral-400 print:bg-transparent print:px-1.5 print:py-0.5 print:text-[10px]"
							>
								{item}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>

	<!-- Layer 2: Technical Stack -->
	<section aria-labelledby="stack-heading" class="cv-card space-y-4 print:space-y-2">
		<div>
			<h2
				id="stack-heading"
				class="text-xl font-bold tracking-tight text-on-surface sm:text-2xl print:border-b print:border-black/20 print:pb-1 print:text-base"
			>
				Technical Stack
			</h2>
			<p class="mt-1 text-sm text-on-surface-variant print:hidden">
				Languages, agentic &amp; ML frameworks, cloud/CI/CD platforms, and HPC simulation software.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2 print:gap-3">
			{#each aboutData.techStack as group (group.title)}
				<div
					class="rounded-3xl border border-outline-variant/50 bg-surface-container-low p-6 print:rounded-none print:border-0 print:bg-transparent print:p-0"
				>
					<h3 class="text-sm font-semibold text-on-surface print:text-xs">{group.title}</h3>
					<ul class="mt-4 flex flex-wrap gap-1.5 print:mt-1 print:gap-1">
						{#each group.items as item (item)}
							<li
								class="rounded-full bg-surface-container-high px-3 py-1 font-mono text-xs font-medium text-on-surface-variant print:rounded print:border print:border-neutral-400 print:bg-transparent print:px-1.5 print:py-0.5 print:text-[10px]"
							>
								{item}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>

	<!-- Layer 3: Research, Teaching & Leadership -->
	<section aria-labelledby="leadership-heading" class="cv-card space-y-4 print:space-y-2">
		<div>
			<h2
				id="leadership-heading"
				class="text-xl font-bold tracking-tight text-on-surface sm:text-2xl print:border-b print:border-black/20 print:pb-1 print:text-base"
			>
				Research, Teaching &amp; Leadership
			</h2>
			<p class="mt-1 text-sm text-on-surface-variant print:hidden">
				Communication, advisory, and scholarly craft behind technical execution.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-3 print:grid-cols-3 print:gap-3">
			{#each aboutData.leadershipHighlights as item (item.title)}
				<article
					class="rounded-3xl border border-outline-variant/50 bg-surface-container-low p-6 print:rounded-none print:border-0 print:bg-transparent print:p-0"
				>
					<span
						class="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-secondary-container text-on-secondary-container print:hidden"
					>
						<Icon name={item.icon} size={17} />
					</span>
					<h3 class="mt-4 text-sm font-semibold text-on-surface print:mt-0 print:text-xs">
						{item.title}
					</h3>
					<p
						class="mt-2 text-xs leading-relaxed text-on-surface-variant print:mt-1 print:text-[11px]"
					>
						{item.summary}
					</p>
				</article>
			{/each}
		</div>
	</section>

	<!-- Beyond Work & Personal Tinkering (web-only so printed CV stays crisp) -->
	<section aria-labelledby="beyond-work-heading" class="space-y-4 print:hidden">
		<div>
			<h2
				id="beyond-work-heading"
				class="text-xl font-bold tracking-tight text-on-surface sm:text-2xl"
			>
				Beyond Work &amp; Tinkering
			</h2>
			<p class="mt-1 max-w-2xl text-sm leading-relaxed text-on-surface-variant">
				{aboutData.beyondWork.intro}
			</p>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
			{#each aboutData.beyondWork.items as item (item.title)}
				<article class="rounded-3xl border border-outline-variant/50 bg-surface-container-low p-6">
					<span
						class="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container"
					>
						<Icon name={item.icon} size={17} />
					</span>
					<h3 class="mt-4 text-sm font-semibold text-on-surface">{item.title}</h3>
					<p class="mt-2 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
						{item.summary}
					</p>
				</article>
			{/each}
		</div>
	</section>
</div>
