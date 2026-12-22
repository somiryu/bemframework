<!--
	Escenas del sitio, vistas desde arriba como el logo: una mesa y gente
	alrededor. Regla de color (codigo_cromatico_drivers): las personas llevan
	el color de la familia de su driver; los objetos, violetas y neutros.
	Son decorativas (aria-hidden): lo que cuentan ya está en el texto.
-->
<script lang="ts">
	import { inView } from './reveal';

	let { id, ratio = '480 / 300' }: { id: string; ratio?: string } = $props();
	let play = $state(false);

	/* p: propósito · c: control/descubrir · v: vínculo/maestría · e: eficiencia/placer */
	const BODY = { p: '#7a6bbd', c: '#5fc06c', v: '#f8b45f', e: '#f0747a', n: '#b7b0cc' };
	const HEAD = { p: '#4a3d80', c: '#237530', v: '#b96a0c', e: '#b3262e', n: '#6b6680' };
	type K = keyof typeof BODY;
	const seven: K[] = ['p', 'c', 'v', 'e', 'e', 'v', 'c'];
	const polar = (cx: number, cy: number, r: number, a: number) => ({ x: +(cx + Math.cos(a) * r).toFixed(1), y: +(cy + Math.sin(a) * r).toFixed(1) });
	const ring = (n: number, cx: number, cy: number, r: number, from = -Math.PI / 2) =>
		Array.from({ length: n }, (_, i) => {
			const a = from + (i * 2 * Math.PI) / n;
			return { ...polar(cx, cy, r, a), rot: Math.round((a * 180) / Math.PI + 180), k: seven[i % 7] };
		});
	const hepta = (cx: number, cy: number, r: number) =>
		Array.from({ length: 7 }, (_, i) => polar(cx, cy, r, -Math.PI / 2 + (i * 2 * Math.PI) / 7))
			.map((q) => `${q.x},${q.y}`)
			.join(' ');
</script>

<!-- Persona vista desde arriba; mira hacia +x. -->
{#snippet man(x: number, y: number, rot: number, k: K, s = 1, arms = true, delay = 0)}
	<g transform="translate({x} {y}) rotate({rot}) scale({s})">
		<g class="sway" style="animation-delay:{delay}s">
			<ellipse cx="2" cy="4" rx="13" ry="22" fill="#241d3f" opacity=".13" />
			{#if arms}
				<path d="M2 -16 Q16 -17 19 -8 M2 16 Q16 17 19 8" fill="none" stroke={BODY[k]} stroke-width="7" stroke-linecap="round" />
			{/if}
			<ellipse rx="11" ry="20" fill={BODY[k]} />
			<circle r="10.500" fill={HEAD[k]} />
			<circle cx="-2.500" cy="-3" r="5" fill="#fff" opacity=".14" />
		</g>
	</g>
{/snippet}

<!-- Persona que camina por un trazado (offset-path). -->
{#snippet walker(path: string, k: K, dur: number, delay = 0, s = 0.95)}
	<g class="walk" style="offset-path:path('{path}');animation-duration:{dur}s;animation-delay:{delay}s">
		<g transform="scale({s})">
			<ellipse cx="2" cy="4" rx="12" ry="20" fill="#241d3f" opacity=".13" />
			<g class="step"><ellipse cx="7" cy="-9" rx="8" ry="5" fill={HEAD[k]} opacity=".55" /><ellipse cx="-7" cy="9" rx="8" ry="5" fill={HEAD[k]} opacity=".55" /></g>
			<ellipse rx="10" ry="18" fill={BODY[k]} />
			<circle r="10" fill={HEAD[k]} />
			<circle cx="-2.500" cy="-3" r="4.500" fill="#fff" opacity=".14" />
		</g>
	</g>
{/snippet}

{#snippet plant(x: number, y: number, s = 1)}
	<g transform="translate({x} {y}) scale({s})">
		<circle r="17" fill="#fff" /><circle r="17" fill="#241d3f" opacity=".06" />
		{#each [0, 60, 120, 180, 240, 300] as a}<ellipse cx="11" rx="13" ry="5.500" fill="#8a7dbd" transform="rotate({a})" />{/each}
		<circle r="4" fill="#5e4e9d" />
	</g>
{/snippet}

{#snippet laptop(x: number, y: number, rot: number)}
	<g transform="translate({x} {y}) rotate({rot})">
		<rect x="-11" y="-15" width="16" height="30" rx="2.500" fill="#cfc8e6" /><rect x="5" y="-15" width="4" height="30" rx="1.500" fill="#241d3f" />
	</g>
{/snippet}

{#snippet card(x: number, y: number, rot: number, fill = '#fff')}
	<rect x="-8" y="-11" width="16" height="22" rx="3" {fill} stroke="#b9aff0" stroke-width="1.500" transform="translate({x} {y}) rotate({rot})" />
{/snippet}

<svg viewBox="0 0 480 300" class="scene" class:play style="aspect-ratio:{ratio}" aria-hidden="true" preserveAspectRatio="xMidYMid slice" use:inView={(v) => (play = v)}>
	<rect width="480" height="300" fill="#e6e1f4" />

	{#if id === 'rrhh'}
		<rect x="0" y="0" width="480" height="300" fill="#e6e1f4" />
		<path d="M0 60H480M0 120H480M0 180H480M0 240H480M80 0V300M160 0V300M240 0V300M320 0V300M400 0V300" stroke="#dad3ee" stroke-width="2" />
		<polygon points={hepta(240, 154, 82)} fill="#241d3f" opacity=".12" transform="translate(4 7)" />
		<polygon points={hepta(240, 150, 82)} fill="#fff" />
		{#each ring(7, 240, 150, 100) as q, i}{@render man(q.x, q.y, q.rot, q.k, 1.150, true, i * -0.7)}{/each}
		<g class="turn" style="transform-origin:240px 150px">
			{#each ring(7, 240, 150, 26) as q}<circle cx={q.x} cy={q.y} r="6" fill={BODY[q.k]} />{/each}
		</g>
		{@render plant(52, 52, 1.200)}{@render plant(430, 250, 1.300)}

	{:else if id === 'formacion'}
		<rect x="110" y="14" width="260" height="24" rx="5" fill="#241d3f" />
		<path class="draw" d="M150 26 C180 14 200 38 230 26 S280 16 330 26" fill="none" stroke="#b9aff0" stroke-width="4" stroke-linecap="round" />
		{#each [0, 1, 2, 3] as c}{#each [0, 1] as r}
			{@const x = 90 + c * 100}{@const y = 118 + r * 98}
			<rect x={x - 32} y={y - 13} width="64" height="32" rx="7" fill="#fff" />
			{@render card(x - 9, y + 3, 80)}
			{@render man(x, y + 33, -90, seven[(c * 2 + r * 3 + 1) % 7], 0.950, true, -(c + r))}
		{/each}{/each}
		{@render walker('M40 70 H440 V166 H40 Z', 'p', 22)}
		<g class="pop" style="transform-origin:212px 96px"><circle cx="212" cy="92" r="15" fill="#5e4e9d" /><path d="M205 92h13m-5-5 5 5-5 5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" /></g>

	{:else if id === 'producto-saas'}
		<rect x="96" y="22" width="292" height="266" rx="34" fill="#241d3f" opacity=".12" />
		<rect x="92" y="14" width="292" height="266" rx="34" fill="#241d3f" />
		<rect x="104" y="26" width="268" height="242" rx="24" fill="#fff" />
		<path id="pth" d="M140 236 H300 Q332 236 332 200 T300 164 H180 Q148 164 148 128 T180 92 H330" fill="none" stroke="#dcd6ef" stroke-width="26" stroke-linecap="round" />
		{#each [[200, 236], [332, 200], [230, 164], [148, 128], [240, 92]] as [x, y], i}<circle cx={x} cy={y} r="7" fill="#fff" stroke="#5e4e9d" stroke-width="3.500" class="ping" style="animation-delay:{i * 1.600}s" />{/each}
		{#each [['c', 0], ['v', -3], ['e', -6]] as [k, d]}{@render walker('M140 236 H300 Q332 236 332 200 T300 164 H180 Q148 164 148 128 T180 92 H330', k as K, 9, d as number)}{/each}
		{@render man(424, 150, 180, 'p', 1.150)}{@render man(48, 92, 0, 'v', 1.150, true, -2)}

	{:else if id === 'eventos'}
		<path d="M120 0H360L330 62H150Z" fill="#241d3f" /><path d="M150 62H330L312 78H168Z" fill="#4a3d80" />
		<path d="M240 40 90 300H390Z" fill="#fff" opacity=".35" class="beam" />
		{@render man(240, 36, 90, 'p', 1.100)}
		<g stroke="#5e4e9d" stroke-width="2.500" stroke-dasharray="3 7" class="flow" fill="none">
			<path d="M92 142 172 196 260 160 338 212 402 148M172 196 128 254M260 160 236 250 338 212" />
		</g>
		{#each [[92, 142, 30, 'c'], [172, 196, -20, 'v'], [260, 160, 150, 'e'], [338, 212, 210, 'p'], [402, 148, 140, 'v'], [128, 254, -50, 'e'], [236, 250, -80, 'c'], [330, 128, 190, 'c'], [420, 262, 220, 'p'], [58, 206, 0, 'p']] as [x, y, r, k], i}{@render man(x as number, y as number, r as number, k as K, 0.950, true, -i)}{/each}

	{:else if id === 'marketing'}
		<rect x="300" y="60" width="180" height="180" fill="#fff" /><rect x="292" y="116" width="16" height="68" fill="#e6e1f4" />
		<path d="M300 60V116M300 184V240" stroke="#241d3f" stroke-width="8" />
		{#each ['M-20 40 C120 30 180 140 310 150', 'M-20 150 H310', 'M-20 260 C120 270 180 160 310 150'] as p}<path d={p} fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" />{/each}
		{@render walker('M-20 40 C120 30 180 140 310 150 H420', 'c', 11)}{@render walker('M-20 150 H420', 'p', 10, -4)}{@render walker('M-20 260 C120 270 180 160 310 150 H420', 'v', 12, -7)}{@render walker('M-20 40 C120 30 180 140 310 150 H420', 'e', 11, -6)}
		<rect x="392" y="104" width="40" height="92" rx="9" fill="#5e4e9d" />{@render man(456, 150, 180, 'p', 1.100)}
		{@render plant(210, 34, 0.900)}{@render plant(210, 268, 0.900)}

	{:else if id === 'lealtad'}
		<rect x="60" y="36" width="360" height="228" rx="14" fill="#fff" /><rect x="60" y="126" width="12" height="60" fill="#e6e1f4" />
		{#each [150, 214, 278] as x}<rect {x} y="60" width="26" height="82" rx="6" fill="#cfc8e6" />{#each [0, 1, 2, 3] as i}<circle cx={x + 13} cy={74 + i * 18} r="5.500" fill="#5e4e9d" opacity={0.300 + i * 0.200} />{/each}{/each}
		<rect x="352" y="80" width="26" height="128" rx="9" fill="#5e4e9d" />{@render man(400, 142, 180, 'p')}
		<path d="M20 156 H110 Q130 156 130 180 V200 Q130 226 160 226 H290 Q326 226 326 190 V170 Q326 156 300 156 H20" fill="none" stroke="#b9aff0" stroke-width="3" stroke-dasharray="3 8" class="flow" />
		{#each [['v', 0], ['c', -5], ['e', -10]] as [k, d]}{@render walker('M20 156 H110 Q130 156 130 180 V200 Q130 226 160 226 H290 Q326 226 326 190 V170 Q326 156 300 156 H20', k as K, 15, d as number)}{/each}

	{:else if id === 'webinars'}
		{#each [0, 1, 2] as c}{#each [0, 1] as r}
			{@const x = 34 + c * 142}{@const y = 24 + r * 132}{@const i = c + r * 3}
			<rect {x} {y} width="128" height="118" rx="14" fill={i === 1 ? '#5e4e9d' : '#fff'} />
			<rect x={x + 34} y={y + 14} width="60" height="34" rx="7" fill={i === 1 ? '#7a6bbd' : '#efedf6'} />
			{@render laptop(x + 64, y + 34, -90)}
			{@render man(x + 64, y + 74, -90, i === 1 ? 'n' : seven[(i + 1) % 7], 1.100, true, -i)}
		{/each}{/each}
		<g class="pop" style="transform-origin:130px 180px"><circle cx="134" cy="178" r="13" fill="#241d3f" /><path d="M134 184v-12m-5 5 5-5 5 5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" /></g>
		<path d="M170 215 C200 200 210 130 240 120M382 215 C350 200 290 160 262 122" fill="none" stroke="#241d3f" stroke-width="2.500" stroke-dasharray="3 7" class="flow" />

	{:else if id === 'diseno'}
		<rect x="70" y="40" width="340" height="226" rx="10" fill="#4a3d80" transform="rotate(-3 240 150)" />
		<g transform="rotate(-3 240 150)">
			<path d="M90 80H390M90 120H390M90 160H390M90 200H390M90 240H390M110 50V256M160 50V256M210 50V256M260 50V256M310 50V256M360 50V256" stroke="#6657a3" stroke-width="1" />
			<path class="draw" d="M240 78a72 72 0 1 1-.1 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" />
			{#each [[240, 78, 'c'], [302, 186, 'v'], [178, 186, 'e']] as [x, y, k]}<circle cx={x as number} cy={y as number} r="17" fill={BODY[k as K]} stroke="#fff" stroke-width="4" />{/each}
		</g>
		{@render man(424, 218, 200, 'p', 1.500)}{@render man(66, 76, 20, 'v', 1.400, true, -2)}
		{@render card(116, 236, 20)}{@render card(142, 246, -8)}

	{:else if id === 'consultoria'}
		<path d="M-10 210 C80 210 90 90 180 90 H238" fill="none" stroke="#fff" stroke-width="34" /><path d="M300 104 C370 120 350 224 490 224" fill="none" stroke="#fff" stroke-width="34" />
		<path d="M238 73l10 9-8 9 9 8-11 8M300 87l-9 8 8 9-9 9 10 8" fill="none" stroke="#b9aff0" stroke-width="3" />
		{@render walker('M-10 210 C80 210 90 90 180 90 H222', 'c', 7)}{@render walker('M-10 210 C80 210 90 90 180 90 H222', 'e', 7, -3.500)}
		<g class="scan"><circle cx="270" cy="98" r="58" fill="#b9aff0" opacity=".35" /><circle cx="270" cy="98" r="58" fill="none" stroke="#241d3f" stroke-width="9" /><path d="M312 140 366 194" stroke="#241d3f" stroke-width="15" stroke-linecap="round" /></g>
		{@render man(396, 236, 225, 'p', 1.500)}

	{:else if id === 'talleres'}
		{#each [[128, 168], [352, 168]] as [x, y], m}
			<circle cx={x + 3} cy={y + 6} r="58" fill="#241d3f" opacity=".1" /><circle cx={x} cy={y} r="58" fill="#fff" />
			{#each [[-20, -12, 12], [6, -20, -16], [22, 8, 30], [-8, 18, -30]] as [a, b, r], i}{@render card(x + a, y + b, r, i === m ? '#5e4e9d' : '#fff')}{/each}
			{#each ring(5, x, y, 76, 0.300 + m) as q, i}{@render man(q.x, q.y, q.rot, seven[(i * 2 + m) % 7], 0.950, true, -i)}{/each}
		{/each}
		<rect x="180" y="10" width="120" height="18" rx="4" fill="#241d3f" />
		{@render walker('M240 60 V250 V60', 'p', 14, 0, 1)}

	{:else if id === 'direccion'}
		<rect width="480" height="300" fill="#cdc5ea" />
		<g class="wave" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"><path d="M20 40h50M160 24h70M330 44h50M80 262h60M250 276h50M390 256h60M430 120h40M0 160h30M520 40h50M660 24h70M580 262h60M750 276h50" /></g>
		<path d="M34 150 C60 104 130 100 240 100 S420 104 452 150 C420 196 350 200 240 200 S60 196 34 150Z" fill="#241d3f" opacity=".14" transform="translate(3 9)" />
		<path d="M34 150 C60 104 130 100 240 100 S420 104 452 150 C420 196 350 200 240 200 S60 196 34 150Z" fill="#fff" />
		<path d="M66 150 C90 122 140 118 240 118 S390 122 414 150 C390 178 340 182 240 182 S90 178 66 150Z" fill="#e6e1f4" />
		{#each [130, 190, 250, 310] as x, i}
			<g class="oar" style="transform-origin:{x + 14}px 134px"><path d="M{x + 14} 134 L{x - 6} 40" stroke="#4a3d80" stroke-width="6" stroke-linecap="round" /><ellipse cx={x - 8} cy="34" rx="8" ry="17" fill="#4a3d80" transform="rotate(-12 {x - 8} 34)" /></g>
			<g class="oar oar--b" style="transform-origin:{x + 14}px 166px"><path d="M{x + 14} 166 L{x - 6} 260" stroke="#4a3d80" stroke-width="6" stroke-linecap="round" /><ellipse cx={x - 8} cy="266" rx="8" ry="17" fill="#4a3d80" transform="rotate(12 {x - 8} 266)" /></g>
			{@render man(x, 150, 0, (['c', 'v', 'e', 'v'] as K[])[i], 1.050, true, 0)}
		{/each}
		{@render man(380, 150, 180, 'p', 1.150)}

	{:else if id === 'arg-congreso-b2b'}
		<g fill="#fff"><rect x="20" y="20" width="130" height="92" rx="8" /><rect x="330" y="20" width="130" height="92" rx="8" /><rect x="20" y="188" width="130" height="92" rx="8" /><rect x="330" y="188" width="130" height="92" rx="8" /></g>
		<rect x="190" y="104" width="100" height="92" rx="10" fill="#4a3d80" /><path d="M190 114l50 40 50-40" fill="none" stroke="#b9aff0" stroke-width="4" /><circle class="ping" cx="240" cy="158" r="12" fill="#fff" />
		<g fill="none" stroke="#5e4e9d" stroke-width="2.500" stroke-dasharray="3 7" class="flow"><path d="M170 60 V150 H190M310 60 V150 H290M170 250 V150M310 250 V150M240 60 V104M240 250 V196" /></g>
		{#each [[50, 50], [84, 50], [118, 50], [50, 84], [84, 84], [360, 224], [394, 224], [428, 224], [360, 256], [394, 256]] as [x, y]}{@render man(x, y, 90, 'n', 0.620, false)}{/each}
		{#each [[170, 48, 90, 'p'], [310, 52, 90, 'c'], [240, 46, 90, 'v'], [170, 254, -90, 'e'], [310, 250, -90, 'v'], [240, 262, -90, 'c'], [322, 150, 180, 'e']] as [x, y, r, k], i}{@render man(x as number, y as number, r as number, k as K, 0.950, true, -i)}{/each}

	{:else if id === 'evento-corporativo-narrativo'}
		<path d="M36 40 132 22 228 44 326 24 446 44V262L326 278 228 258 132 280 36 260Z" fill="#fff" /><path d="M132 22V280M228 44V258M326 24V278" stroke="#e0dcec" stroke-width="3" />
		<path d="M72 216 C120 130 150 230 196 170 S260 70 306 130 S372 220 408 98" fill="none" stroke="#5e4e9d" stroke-width="4" stroke-dasharray="4 9" class="flow" />
		{#each [[72, 216], [160, 194], [240, 108], [330, 164]] as [x, y]}<circle cx={x} cy={y} r="9" fill="#5e4e9d" />{/each}
		<g class="pop" style="transform-origin:408px 92px"><path d="M394 78l28 28M422 78l-28 28" stroke="#241d3f" stroke-width="8" stroke-linecap="round" /></g>
		<g class="turn" style="transform-origin:86px 88px"><circle cx="86" cy="88" r="30" fill="#efedf6" /><path d="M86 64l8 24-8 24-8-24Z" fill="#4a3d80" /></g>
		{#each [['c', 0], ['v', -4], ['e', -8], ['p', -12]] as [k, d]}{@render walker('M72 216 C120 130 150 230 196 170 S260 70 306 130 S372 220 408 98', k as K, 16, d as number)}{/each}

	{:else if id === 'afiliados-conciertos'}
		<circle cx="240" cy="150" r="46" fill="#241d3f" /><circle class="ping" cx="240" cy="150" r="54" fill="none" stroke="#5e4e9d" stroke-width="3" />{@render man(240, 150, 90, 'n', 1.200)}
		{#each ring(7, 240, 150, 94) as q, i}
			{@const o = polar(240, 150, 150, -Math.PI / 2 + (i * 2 * Math.PI) / 7)}
			<path d="M{q.x} {q.y} L{(o.x - 240) * 1.350 + 240} {(o.y - 150) * 1 + 150}" stroke={BODY[q.k]} stroke-width="3" stroke-dasharray="3 7" class="flow" />
			{#each [-0.160, 0, 0.160] as d, j}{@const f = polar(240, 150, 134 + (j % 2) * 14, -Math.PI / 2 + (i * 2 * Math.PI) / 7 + d)}<circle cx={(f.x - 240) * 1.450 + 240} cy={(f.y - 150) * 0.980 + 150} r="6" fill={BODY[q.k]} />{/each}
			{@render man(q.x, q.y, q.rot + 180, q.k, 1, true, -i)}
		{/each}

	{:else if id === 'B'}
		{#each ['M-10 150 H190', 'M190 150 C260 150 280 50 490 44', 'M190 150 H490', 'M190 150 C260 150 280 250 490 256'] as p}<path d={p} fill="none" stroke="#fff" stroke-width="40" stroke-linecap="round" />{/each}
		<path class="choose" d="M190 150 C260 150 280 50 490 44" fill="none" stroke="#5e4e9d" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round" />
		{@render man(150, 150, 0, 'c', 1.700)}
		<g class="pop" style="transform-origin:150px 80px"><circle cx="150" cy="74" r="23" fill="#241d3f" /><path d="M143 68q0-9 8-9t8 8c0 6-8 6-8 13M151 88v.5" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" /></g>
		{@render plant(340, 98, 1)}{@render plant(340, 204, 0.900)}

	{:else if id === 'E'}
		<ellipse cx="240" cy="150" rx="150" ry="98" fill="none" stroke="#fff" stroke-width="46" />
		<ellipse cx="240" cy="150" rx="150" ry="98" fill="none" stroke="#b9aff0" stroke-width="3" stroke-dasharray="4 10" class="flow" />
		{#each [[240, 52], [390, 150], [240, 248], [90, 150]] as [x, y], i}<circle cx={x} cy={y} r="13" fill="#5e4e9d" class="ping" style="animation-delay:{i * 2}s" />{/each}
		{@render walker('M240 52 A150 98 0 1 1 239.900 52', 'v', 8, 0, 1.300)}
		<polygon points={hepta(240, 150, 42)} fill="#241d3f" /><path class="draw" d="M222 156l12 12 26-32" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />

	{:else if id === 'M'}
		<polygon points={hepta(130, 150, 104)} fill="#fff" />
		<path d="M150 150 H440" stroke="#fff" stroke-width="44" stroke-linecap="round" />
		{#each ring(7, 130, 150, 62) as q}<circle cx={q.x} cy={q.y} r="11" fill={BODY[q.k]} />{/each}
		{@render man(330, 150, 0, 'p', 1.800)}
		{@render man(410, 104, 190, 'c', 1, true, -1)}{@render man(424, 200, 200, 'v', 1, true, -2)}
		<path d="M352 132 390 112M352 170 402 194" stroke="#5e4e9d" stroke-width="3" stroke-dasharray="3 7" class="flow" />

	{:else if id === 'P1'}
		<circle cx="240" cy="150" r="92" fill="none" stroke="#fff" stroke-width="34" /><circle class="flow" cx="240" cy="150" r="92" fill="none" stroke="#5e4e9d" stroke-width="3" stroke-dasharray="4 10" />
		{#each [[240, 58, 0], [327, 122, 72], [294, 224, 144], [186, 224, 216], [153, 122, 288]] as [x, y, r], i}<rect x="-24" y="-18" width="48" height="36" rx="9" fill={i % 2 ? '#7a6bbd' : '#4a3d80'} transform="translate({x} {y}) rotate({r})" />{/each}
		{@render man(240, 150, -60, 'p', 1.500)}{@render card(80, 80, -14)}{@render card(104, 90, 10)}{@render card(396, 228, 16)}

	{:else if id === 'P2'}
		<rect x="60" y="40" width="360" height="224" rx="12" fill="#fff" /><rect x="222" y="256" width="62" height="14" fill="#e6e1f4" />
		<circle cx="240" cy="142" r="40" fill="#5e4e9d" /><path d="M240 142V116M240 142h18" stroke="#fff" stroke-width="5" stroke-linecap="round" class="turn" style="transform-origin:240px 142px" />
		{#each ring(9, 240, 146, 86) as q, i}{@render man(q.x, q.y, q.rot, q.k, 0.950, true, -i)}{/each}
		{@render walker('M252 320 V240 H372 V90', 'v', 9)}

	{:else if id === 'P3'}
		<path d="M50 222 C130 222 120 80 206 80 S300 222 372 170 S420 70 450 70" fill="none" stroke="#fff" stroke-width="36" stroke-linecap="round" />
		{#each [[58, 222], [176, 92], [300, 178], [442, 72]] as [x, y], i}<circle cx={x} cy={y} r="25" fill={i === 3 ? '#5e4e9d' : '#efedf6'} stroke="#5e4e9d" stroke-width="3" />{/each}
		<path d="M48 226l14-14 6 6-14 14h-6ZM168 84h16v16h-16ZM292 172h16M292 182h10" stroke="#4a3d80" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round" /><path d="M432 72l7 8 14-16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
		{#each [['p', 0], ['v', -0.900], ['c', -1.800], ['e', -2.700]] as [k, d]}{@render walker('M50 222 C130 222 120 80 206 80 S300 222 372 170 S420 70 450 70', k as K, 11, d as number)}{/each}

	{:else if id === 'P4'}
		{#each Array(12) as _, i}{@const q = polar(240, 150, 104, -Math.PI / 2 + (i * Math.PI) / 6)}<rect x="-19" y="-15" width="38" height="30" rx="8" fill={i < 5 ? '#5e4e9d' : '#fff'} transform="translate({q.x} {q.y}) rotate({i * 30})" />{/each}
		<g class="turn" style="transform-origin:240px 150px"><path d="M240 150V76" stroke="#241d3f" stroke-width="5" stroke-linecap="round" /><circle cx="240" cy="74" r="7" fill="#241d3f" /></g>
		{#each ring(4, 240, 150, 46, 0.400) as q, i}{@render man(q.x, q.y, q.rot, (['p', 'v', 'c', 'e'] as K[])[i], 1, true, -i)}{/each}<circle cx="240" cy="150" r="17" fill="#fff" />

	{:else if id === 'P5'}
		<rect x="150" y="54" width="180" height="200" rx="16" fill="#241d3f" opacity=".12" transform="translate(4 8)" /><rect x="150" y="50" width="180" height="200" rx="16" fill="#fff" />
		<rect x="196" y="82" width="88" height="124" rx="6" fill="#efedf6" stroke="#b9aff0" stroke-width="2" /><path d="M210 102h60M210 116h60M210 130h42" stroke="#a79fc4" stroke-width="4" stroke-linecap="round" /><path class="draw" d="M212 182c10-20 16-20 14-6s10-14 16-6 8-4 24-4" fill="none" stroke="#4a3d80" stroke-width="4" stroke-linecap="round" />
		{#each [94, 150, 206] as y, i}{@render man(120, y, 0, (['v', 'e', 'c'] as K[])[i], 1.150, true, -i)}{/each}{@render man(362, 122, 180, 'p', 1.150)}{@render man(362, 184, 180, 'c', 1.150, true, -2)}

	{:else if id === 'cinta'}
		<rect x="64" y="86" width="290" height="140" rx="18" fill="#241d3f" opacity=".14" transform="translate(5 9)" />
		<rect x="64" y="86" width="290" height="140" rx="18" fill="#4a3d80" /><rect x="82" y="102" width="254" height="108" rx="8" fill="#241d3f" />
		<clipPath id="cinta-banda"><rect x="82" y="102" width="254" height="108" rx="8" /></clipPath>
		<g clip-path="url(#cinta-banda)"><g class="belt" stroke="#5e4e9d" stroke-width="4"><path d="M96 102V210M132 102V210M168 102V210M204 102V210M240 102V210M276 102V210M312 102V210M348 102V210M384 102V210" /></g></g>
		<path d="M64 86H82V226H64M336 86H376V226H336Z" fill="#4a3d80" /><rect x="348" y="110" width="20" height="92" rx="6" fill="#b9aff0" />
		<g transform="translate(190 156) scale(1.900)"><g class="step"><ellipse cx="9" cy="-9" rx="9" ry="5" fill="#6b6680" /><ellipse cx="-9" cy="9" rx="9" ry="5" fill="#6b6680" /></g><ellipse rx="10" ry="18" fill={BODY.n} /><circle r="10" fill={HEAD.n} /></g>
		<path d="M196 156 H262" stroke="#fff" stroke-width="3" /><g class="dangle" style="transform-origin:262px 156px"><circle cx="286" cy="156" r="24" fill="#fff" /><text x="286" y="163" text-anchor="middle" font-size="20" font-weight="700" font-family="Poppins, sans-serif" fill="#2a2540">+10</text></g>
		{#each [[420, 60, 'p'], [440, 236, 'c']] as [x, y, k]}{@render man(x as number, y as number, 200, k as K, 1.100)}{/each}
	{/if}
</svg>

<style>
	.scene {
		display: block;
		width: 100%;
		height: auto;
	}
	.scene :global(*) {
		transform-box: view-box;
	}
	.sway,
	.step,
	.walk,
	.turn,
	.flow,
	.ping,
	.pop,
	.draw,
	.belt,
	.dangle,
	.oar,
	.wave,
	.scan,
	.beam {
		animation-play-state: paused;
	}
	.play :is(.sway, .step, .walk, .turn, .flow, .ping, .pop, .draw, .belt, .dangle, .oar, .wave, .scan, .beam) {
		animation-play-state: running;
	}
	.sway {
		animation: sway 5s ease-in-out infinite alternate;
		transform-origin: 0 0;
	}
	@keyframes sway {
		0%,
		35% {
			transform: rotate(-9deg);
		}
		60%,
		100% {
			transform: rotate(10deg);
		}
	}
	.walk {
		offset-rotate: auto;
		animation: walk 12s linear infinite;
	}
	@keyframes walk {
		0% {
			offset-distance: 0%;
			opacity: 0;
		}
		5%,
		93% {
			opacity: 1;
		}
		100% {
			offset-distance: 100%;
			opacity: 0;
		}
	}
	.step {
		animation: step 460ms ease-in-out infinite alternate;
	}
	@keyframes step {
		from {
			transform: scaleX(1);
		}
		to {
			transform: scaleX(-1);
		}
	}
	.turn {
		animation: turn 24s linear infinite;
	}
	@keyframes turn {
		to {
			transform: rotate(360deg);
		}
	}
	.flow {
		animation: flow 2.4s linear infinite;
	}
	@keyframes flow {
		to {
			stroke-dashoffset: -40;
		}
	}
	.ping {
		transform-box: fill-box !important;
		transform-origin: center;
		animation: ping 3.2s ease-in-out infinite;
	}
	@keyframes ping {
		0%,
		60%,
		100% {
			transform: scale(1);
		}
		30% {
			transform: scale(1.35);
		}
	}
	.pop {
		animation: pop 4.5s var(--e-spring) infinite;
	}
	@keyframes pop {
		0%,
		8% {
			transform: scale(0);
		}
		18%,
		88% {
			transform: scale(1);
		}
		100% {
			transform: scale(0);
		}
	}
	.draw {
		stroke-dasharray: 460;
		animation: draw 7s ease-in-out infinite;
	}
	@keyframes draw {
		0% {
			stroke-dashoffset: 460;
		}
		45%,
		90% {
			stroke-dashoffset: 0;
		}
		100% {
			stroke-dashoffset: -460;
		}
	}
	.belt {
		animation: belt 700ms linear infinite;
	}
	@keyframes belt {
		to {
			transform: translateX(-36px);
		}
	}
	.dangle {
		animation: dangle 1.4s ease-in-out infinite alternate;
	}
	@keyframes dangle {
		from {
			transform: rotate(-9deg);
		}
		to {
			transform: rotate(9deg);
		}
	}
	.oar {
		animation: oar 2.2s ease-in-out infinite alternate;
	}
	.oar--b {
		animation-name: oarb;
	}
	@keyframes oar {
		from {
			transform: rotate(-16deg);
		}
		to {
			transform: rotate(20deg);
		}
	}
	@keyframes oarb {
		from {
			transform: rotate(16deg);
		}
		to {
			transform: rotate(-20deg);
		}
	}
	.wave {
		animation: wave 9s linear infinite;
	}
	@keyframes wave {
		to {
			transform: translateX(-500px);
		}
	}
	.scan {
		animation: scan 6s ease-in-out infinite alternate;
	}
	@keyframes scan {
		from {
			transform: translate(-24px, 6px);
		}
		to {
			transform: translate(14px, -4px);
		}
	}
	.beam {
		animation: beam 5s ease-in-out infinite alternate;
	}
	@keyframes beam {
		from {
			opacity: 0.2;
		}
		to {
			opacity: 0.5;
		}
	}
	.choose {
		animation: flow 1.6s linear infinite;
	}
	@media (prefers-reduced-motion: reduce) {
		.scene :global(*) {
			animation: none !important;
		}
		.walk {
			offset-distance: 45%;
		}
	}
</style>
