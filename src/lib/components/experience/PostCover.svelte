<!--
	Portada generada para cada artículo: el motivo depende de la categoría y
	la composición, del slug. Sólo violetas: el color queda para los drivers.
-->
<script lang="ts">
	let { slug, category }: { slug: string; category: string } = $props();
	const kind = $derived(/ux|loop|bucle/i.test(category) ? 'loop' : /l&d|aprend|educa/i.test(category) ? 'climb' : /psic|psych/i.test(category) ? 'mind' : 'system');

	const art = $derived.by(() => {
		let h = 7;
		for (const c of slug) h = (h * 31 + c.charCodeAt(0)) % 2147483647;
		const rnd = () => (h = (h * 16807) % 2147483647) / 2147483647;
		for (let i = 0; i < 5; i++) rnd();
		return {
			dark: rnd() < 0.45,
			a: rnd() * 360,
			n: 3 + Math.floor(rnd() * 5),
			x: 120 + rnd() * 120,
			y: 80 + rnd() * 50,
			v: Array.from({ length: 24 }, rnd)
		};
	});
	const c = $derived(art.dark ? { bg: '#2f2660', a: '#7a6bbd', b: '#b9aff0', d: '#fff' } : { bg: '#e6e1f4', a: '#5e4e9d', b: '#b9aff0', d: '#241d3f' });
	const at = (cx: number, cy: number, r: number, deg: number) => [cx + Math.cos((deg * Math.PI) / 180) * r, cy + Math.sin((deg * Math.PI) / 180) * r].map((n) => n.toFixed(1));
</script>

<svg viewBox="0 0 360 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
	<rect width="360" height="210" fill={c.bg} />
	{#if kind === 'loop'}
		{#each Array(art.n) as _, i}
			{@const r = 28 + i * 26}{@const p = at(art.x, art.y, r, art.v[i] * 360)}
			<circle cx={art.x} cy={art.y} {r} fill="none" stroke={i % 2 ? c.b : c.a} stroke-width={3 + art.v[i + 8] * 9} stroke-dasharray={art.v[i + 12] > 0.6 ? '2 14' : `${r * (2 + art.v[i] * 3)} ${r * 1.5}`} stroke-linecap="round" transform="rotate({art.v[i + 5] * 360} {art.x} {art.y})" />
			<circle cx={p[0]} cy={p[1]} r={6 + art.v[i + 3] * 6} fill={c.d} />
		{/each}
	{:else if kind === 'climb'}
		{#each Array(8) as _, i}
			{@const h = 24 + i * 17 + art.v[i] * 34}
			<rect x={14 + i * 42} y={210 - h} width="34" height={h + 10} rx="7" fill={i % 3 === art.n % 3 ? c.a : c.b} opacity={0.55 + art.v[i + 8] * 0.45} />
			{#if art.v[i + 9] > 0.52}<circle cx={31 + i * 42} cy={210 - h - 12} r="9" fill={c.d} />{/if}
		{/each}
	{:else if kind === 'mind'}
		{#each Array(9) as _, i}
			{@const y = 14 + i * 23}
			<path d="M-10 {y} C {70 + art.v[i] * 40} {y - 50 * art.v[i + 9]}, {170 + art.v[i + 4] * 60} {y + 70 * art.v[i + 6]}, 370 {y + (art.v[i + 10] - 0.5) * 50}" fill="none" stroke={i === art.n ? c.d : i % 2 ? c.a : c.b} stroke-width={i === art.n ? 9 : 3.5} stroke-linecap="round" />
		{/each}
	{:else}
		{#each Array(7) as _, i}
			{@const p = at(art.x + 30, art.y + 10, 78, art.a + (i * 360) / 7)}{@const q = at(art.x + 30, art.y + 10, 78, art.a + ((i + 2 + (art.n % 2)) * 360) / 7)}
			<path d="M{p} L{q}" stroke={c.b} stroke-width={1.5 + art.v[i] * 5} />
		{/each}
		{#each Array(7) as _, i}
			{@const p = at(art.x + 30, art.y + 10, 78, art.a + (i * 360) / 7)}
			<circle cx={p[0]} cy={p[1]} r={8 + art.v[i + 7] * 13} fill={i % 3 === 0 ? c.d : c.a} />
		{/each}
	{/if}
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>
