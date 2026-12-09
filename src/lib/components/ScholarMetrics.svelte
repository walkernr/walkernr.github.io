<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { formatCount, scholarProfile } from '#lib/data/publications.js';

	interface Props {
		compact?: boolean;
	}

	let { compact = false }: Props = $props();

	const stats = [
		{
			label: 'Citations',
			value: formatCount(scholarProfile.metrics.citations),
			recent: `${formatCount(scholarProfile.metrics.citationsSince2021)} since 2021`
		},
		{
			label: 'h-index',
			value: String(scholarProfile.metrics.hIndex),
			recent: `${scholarProfile.metrics.hIndexSince2021} since 2021`
		},
		{
			label: 'i10-index',
			value: String(scholarProfile.metrics.i10Index),
			recent: `${scholarProfile.metrics.i10IndexSince2021} since 2021`
		}
	];
</script>

<div
	class="rounded-3xl border border-outline-variant/50 bg-surface-container-low p-5 sm:p-6 print:rounded-none print:border-0 print:bg-transparent print:p-0"
>
	<div class="flex flex-wrap items-center justify-between gap-3 print:hidden">
		<div class="flex items-center gap-2">
			<span
				class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-container text-on-primary-container"
			>
				<Icon name="graduation-cap" size={16} />
			</span>
			<div>
				<p class="text-sm font-semibold text-on-surface">Google Scholar Metrics</p>
				<p class="font-mono text-[11px] text-on-surface-variant">
					Synced {scholarProfile.lastSynced}
				</p>
			</div>
		</div>

		<a
			href={scholarProfile.profileUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/70 bg-surface-container-lowest/70 px-3.5 py-1.5 text-xs font-semibold text-on-surface transition-colors hover:bg-secondary-container hover:text-on-secondary-container"
		>
			<span>View profile</span>
			<Icon name="arrow-up-right" size={14} />
		</a>
	</div>

	<dl class="mt-5 grid grid-cols-3 gap-2.5 sm:gap-4 print:mt-2 print:gap-2">
		{#each stats as stat (stat.label)}
			<div
				class="rounded-2xl bg-surface-container p-3.5 sm:p-4 print:rounded print:border print:border-neutral-400 print:bg-transparent print:p-2"
			>
				<dt class="text-xs font-medium text-on-surface-variant print:text-[10px]">{stat.label}</dt>
				<dd
					class="mt-1 font-mono text-2xl font-bold tracking-tight text-primary sm:text-3xl print:text-base"
				>
					{stat.value}
				</dd>
				{#if !compact}
					<dd class="mt-1 font-mono text-[11px] text-on-surface-variant print:text-[10px]">
						{stat.recent}
					</dd>
				{/if}
			</div>
		{/each}
	</dl>
</div>
