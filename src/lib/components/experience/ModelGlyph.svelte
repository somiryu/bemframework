<!-- Emblema geométrico de cada modelo comparado, según su propia estructura. -->
<script lang="ts">
	let { slug, size = 56 }: { slug: string; size?: number } = $props();
	const poly = (n: number, r: number, cx = 32, cy = 32, from = -Math.PI / 2) =>
		Array.from({ length: n }, (_, i) => `${(cx + Math.cos(from + (i * 2 * Math.PI) / n) * r).toFixed(1)},${(cy + Math.sin(from + (i * 2 * Math.PI) / n) * r).toFixed(1)}`);
</script>

<svg viewBox="0 0 64 64" width={size} height={size} fill="none" stroke="currentColor" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
	{#if slug === 'octalysis'}
		{@const o = poly(8, 27, 32, 32, -Math.PI / 2 + Math.PI / 8)}
		<polygon points={o.join(' ')} /><polygon points={poly(8, 15, 32, 32, -Math.PI / 2 + Math.PI / 8).join(' ')} fill="currentColor" fill-opacity=".18" />
		{#each o as p}<circle cx={p.split(',')[0]} cy={p.split(',')[1]} r="3" fill="currentColor" />{/each}
	{:else if slug === 'hexad'}
		{@const h = poly(6, 27)}
		<polygon points={h.join(' ')} />{#each h as p}<path d="M32 32L{p}" />{/each}<polygon points="32,14 44,25 41,37 32,46 22,38 18,24" fill="currentColor" fill-opacity=".2" />
	{:else if slug === 'werbach'}
		{#each Array(6) as _, i}<rect x={4 + i * 9.500} y={50 - i * 8} width="9.500" height={8 + i * 8} fill="currentColor" fill-opacity={0.080 + i * 0.090} />{/each}
	{:else if slug === 'mda'}
		<circle cx="13" cy="32" r="9" fill="currentColor" fill-opacity=".45" /><circle cx="32" cy="32" r="9" fill="currentColor" fill-opacity=".25" /><circle cx="51" cy="32" r="9" /><path d="M8 50h46m-5-4 5 4-5 4M56 14H10m5-4-5 4 5 4" />
	{:else if slug === 'sdt'}
		<circle cx="32" cy="23" r="16" fill="currentColor" fill-opacity=".14" /><circle cx="22" cy="40" r="16" fill="currentColor" fill-opacity=".14" /><circle cx="42" cy="40" r="16" fill="currentColor" fill-opacity=".14" />
	{:else if slug === 'hook'}
		<path d="M32 6a26 26 0 0 1 26 26M58 32a26 26 0 0 1-26 26M32 58A26 26 0 0 1 6 32M6 32A26 26 0 0 1 28 6.300" /><circle cx="32" cy="6" r="4.500" fill="currentColor" /><circle cx="58" cy="32" r="4.500" fill="currentColor" /><circle cx="32" cy="58" r="4.500" fill="currentColor" /><circle cx="6" cy="32" r="4.500" fill="currentColor" />
	{:else if slug === 'addie'}
		{#each Array(5) as _, i}<circle cx={8 + i * 12} cy="26" r="5" fill="currentColor" fill-opacity={0.150 + i * 0.170} />{/each}<path d="M56 36c0 16-48 16-48 0m-4 5 4-6 5 5" />
	{:else}
		<polygon points={poly(7, 27).join(' ')} fill="currentColor" fill-opacity=".12" />{#each poly(7, 18) as p}<circle cx={p.split(',')[0]} cy={p.split(',')[1]} r="4" fill="currentColor" />{/each}
	{/if}
</svg>
