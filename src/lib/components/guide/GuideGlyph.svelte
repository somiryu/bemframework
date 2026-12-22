<!--
	Una imagen por tema de la guía: dibuja la idea central, sin palabras (la
	explica el título que la acompaña). Personas en color de familia; objetos en
	violeta y neutro.
-->
<script lang="ts">
	import type { GuideSlug } from '$lib/content/guide';
	let { slug }: { slug: GuideSlug } = $props();
	const V = '#5e4e9d';
	const L = '#a99ccf';
	const D = '#4a3d80';
</script>

{#snippet who(x: number, y: number, c: string, z = 1)}
	<g transform="translate({x} {y}) scale({z})" fill={c}><circle cy="-34" r="11" /><path d="M-19 0c0-14 8-21 19-21s19 7 19 21z" /></g>
{/snippet}
{#snippet head(x: number, y: number, r: number, c = V)}<path d="M-9 -7L3 0L-9 7" transform="translate({x} {y}) rotate({r})" fill="none" stroke={c} stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />{/snippet}

<svg class="g" viewBox="0 0 320 200" aria-hidden="true">
	<rect width="320" height="200" rx="14" fill="#e6e1f4" />
	{#if slug === 'goals'}
		<path d="M66 158C110 158 104 112 150 112S196 70 246 70" fill="none" stroke="#cdc4e6" stroke-width="16" stroke-linecap="round" />
		{#each [[108, 138], [150, 112], [196, 90]] as [x, y], i}<circle cx={x} cy={y} r="11" fill={i < 1 ? V : '#fff'} stroke={V} stroke-width="4" />{/each}
		<path d="M250 78V26" stroke={D} stroke-width="6" stroke-linecap="round" /><path d="M252 26l40 13-40 15z" fill={V} />
		{@render who(54, 160, '#5fc06c', 1.25)}
	{:else if slug === 'feedback'}
		{#each [[50, '#fff'], [34, '#cfc8e6'], [17, V]] as [r, f]}<circle cx="238" cy="98" r={r as number} fill={f as string} />{/each}
		<path d="M100 82C130 48 156 46 180 60" fill="none" stroke={L} stroke-width="5" stroke-linecap="round" stroke-dasharray="2 11" />{@render head(184, 63, 32, L)}
		<circle cx="210" cy="72" r="9" fill="#f8b45f" stroke="#241d3f" stroke-width="3" />
		<path d="M184 142C156 162 128 160 106 142" fill="none" stroke={V} stroke-width="6" stroke-linecap="round" />{@render head(104, 140, 222)}
		{@render who(66, 142, '#f8b45f', 1.35)}
	{:else if slug === 'loops'}
		<path d="M30 100H96" stroke={L} stroke-width="6" stroke-linecap="round" />{@render head(98, 100, 0, L)}
		<path d="M116 58h22l-5 20h-12z" fill={L} /><circle cx="127" cy="102" r="20" fill={L} /><path d="M127 90l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" fill="#e6e1f4" />
		<path d="M160 40V160" stroke="#c3b9df" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" />
		<path d="M276 82A44 44 0 1 1 252 58" fill="none" stroke={V} stroke-width="8" stroke-linecap="round" />{@render head(256, 60, 24)}
		<circle cx="230" cy="96" r="13" fill="none" stroke={D} stroke-width="6" /><path d="M240 106l12 12" stroke={D} stroke-width="7" stroke-linecap="round" />
	{:else if slug === 'points'}
		<path d="M40 160H140M180 160H280" stroke="#c3b9df" stroke-width="4" stroke-linecap="round" />
		<rect x="54" y="126" width="30" height="34" rx="4" fill={V} /><rect x="96" y="92" width="30" height="68" rx="4" fill={L} />
		<rect x="194" y="46" width="30" height="114" rx="4" fill={V} /><rect x="236" y="36" width="30" height="124" rx="4" fill={L} />
		<path d="M69 118V92M69 92l-6 8M69 92l6 8" stroke={D} stroke-width="4" fill="none" stroke-linecap="round" />
	{:else if slug === 'incentives'}
		{@render who(82, 160, '#7a6bbd', 1.4)}{@render who(186, 160, '#f8b45f', 1.4)}
		<path d="M134 84c-20-14-25-23-19-33 5-8 15-7 19 1 4-8 14-9 19-1 6 10 1 19-19 33z" fill={V} />
		<circle cx="262" cy="76" r="26" fill="#d3cbe8" /><circle cx="262" cy="76" r="17" fill="none" stroke="#b9aed8" stroke-width="4" /><path d="M238 104L288 48" stroke="#241d3f" stroke-width="7" stroke-linecap="round" />
	{:else if slug === 'competition'}
		{#each [[34, 28], [80, 40], [126, 52], [172, 62]] as [x, h], i}<rect {x} y={168 - h} width="42" height={h} rx="4" fill={i === 1 ? V : '#c3b9df'} />{@render who(x + 21, 166 - h, i === 1 ? '#5fc06c' : ['#f8b45f', '', '#7a6bbd', '#f0747a'][i] || '#f8b45f', 0.85)}{/each}
		<path d="M250 168V22M286 168V22" stroke={L} stroke-width="5" stroke-linecap="round" />{#each [40, 64, 88, 112, 136] as y}<path d="M250 {y}H286" stroke={L} stroke-width="5" />{/each}
	{:else if slug === 'onboarding'}
		<path d="M176 166V46h84v120" fill="#fff" stroke={D} stroke-width="6" stroke-linejoin="round" /><path d="M176 46l42 18v118l-42-16z" fill={V} /><circle cx="208" cy="118" r="4" fill="#fff" />
		<path d="M20 166H300" stroke="#c3b9df" stroke-width="5" stroke-linecap="round" />
		{#each [[40, 66], [80, 46], [120, 26]] as [x, h]}<path d="M{x} 166V{166 - h}" stroke={L} stroke-width="7" stroke-linecap="round" />{/each}
		{@render who(146, 164, '#5fc06c', 1.3)}
	{:else if slug === 'failure'}
		<path d="M20 132H150V182H20zM206 132H300V182H206z" fill="#c3b9df" />
		<path d="M112 130V84" stroke={D} stroke-width="5" stroke-linecap="round" /><path d="M114 84l28 10-28 11z" fill={V} />
		<path d="M178 150C186 76 132 40 98 66" fill="none" stroke={V} stroke-width="6" stroke-linecap="round" stroke-dasharray="2 11" />{@render head(92, 72, 140)}
		{@render who(74, 131, '#f8b45f', 1.25)}
		<path d="M250 104l6 12 13 2-10 9 3 13-12-6-12 6 3-13-10-9 13-2z" fill={V} />
	{:else if slug === 'learning'}
		<circle cx="160" cy="100" r="62" fill="none" stroke="#c3b9df" stroke-width="7" /><path d="M160 38A62 62 0 0 1 214 131" fill="none" stroke={V} stroke-width="7" />
		{#each [0, 1, 2, 3, 4, 5] as k}
			{@const a = (k / 6) * Math.PI * 2 - Math.PI / 2}
			{#if k === 2 || k === 3}<circle cx={160 + 62 * Math.cos(a)} cy={100 + 62 * Math.sin(a)} r="14" fill="#5fc06c" stroke="#fff" stroke-width="4" />{:else}<rect x={147 + 62 * Math.cos(a)} y={87 + 62 * Math.sin(a)} width="26" height="26" rx="6" fill={k < 2 ? V : L} stroke="#fff" stroke-width="4" />{/if}
		{/each}
		{@render who(160, 122, '#5fc06c', 1)}
	{:else if slug === 'metrics'}
		<rect x="206" y="32" width="66" height="128" rx="8" fill="#fff" /><path d="M40 160H284" stroke="#c3b9df" stroke-width="4" stroke-linecap="round" />
		<path d="M44 140C110 138 150 128 184 104S238 56 268 50" fill="none" stroke={V} stroke-width="7" stroke-linecap="round" />
		<path d="M44 140C120 138 200 122 268 106" fill="none" stroke={L} stroke-width="5" stroke-linecap="round" stroke-dasharray="2 11" />
		<circle cx="268" cy="50" r="9" fill={V} stroke="#fff" stroke-width="4" />
	{:else}
		<path d="M70 164H250" stroke="#c3b9df" stroke-width="7" stroke-linecap="round" />
		{@render who(98, 160, '#5fc06c', 1.5)}
		<rect x="196" y="78" width="60" height="46" rx="12" fill={V} /><circle cx="215" cy="100" r="6" fill="#fff" /><circle cx="237" cy="100" r="6" fill="#fff" /><path d="M226 78V62" stroke={V} stroke-width="5" /><circle cx="226" cy="58" r="6" fill={V} /><rect x="204" y="130" width="44" height="30" rx="8" fill={L} />
		<rect x="132" y="86" width="44" height="54" rx="5" fill="#fff" /><path d="M142 102h22M142 114h16" stroke="#c3b9df" stroke-width="4" stroke-linecap="round" /><path d="M146 128l7 7 15-17" fill="none" stroke="#5e4e9d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
	{/if}
</svg>

<style>
	.g {
		display: block;
		width: 100%;
		height: auto;
		border-radius: var(--r-md);
	}
</style>
