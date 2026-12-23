<!--
	La tesis del sitio, para tocar: dos sistemas con la misma gente. Al apagar
	los premios, uno se vacía y el otro no. Es una simulación CONCEPTUAL: las
	reglas de cada lado son la tesis, no datos medidos, y el pie lo dice.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { inView } from './reveal';
	import { journey } from '$lib/journey.svelte';

	let { lang = 'es' }: { lang?: 'es' | 'en' } = $props();

	const N = 38;
	let on = $state(true);
	let touched = $state(false);
	let left = $state(0);
	let right = $state(0);
	let canvas: HTMLCanvasElement;
	let visible = false;

	const t = $derived(
		{
			es: {
				a: 'Con puntos',
				b: 'Con BEM',
				off: 'Apaga los premios',
				on: 'Vuelve a encenderlos',
				people: 'personas activas',
				hintOn: 'Los dos sistemas parecen funcionar igual de bien. Prueba a apagar los premios.',
				hintOff: 'Los puntos trajeron a mucha gente, y casi toda se fue con ellos.',
				note: 'Es una simulación para mostrar la idea, así que no la leas como datos medidos.',
				aria: 'Simulación: dos grupos de personas alrededor de dos sistemas. Al apagar los premios, el de puntos se vacía y el de BEM se mantiene.'
			},
			en: {
				a: 'With points',
				b: 'With BEM',
				off: 'Switch the prizes off',
				on: 'Switch them back on',
				people: 'active people',
				hintOn: 'Both systems seem to work equally well. Try switching the prizes off.',
				hintOff: 'Points brought in plenty of people, and almost all of them left with the points.',
				note: 'This is a simulation to show the idea, so don’t read it as measured data.',
				aria: 'Simulation: two groups of people around two systems. When prizes are switched off, the points one empties and the BEM one holds.'
			}
		}[lang]
	);

	interface P {
		side: 0 | 1;
		x: number;
		y: number;
		a: number;
		r: number;
		sp: number;
		wait: number;
		c: string;
		here: boolean;
		s: number;
	}

	let ps: P[] = [];
	let coins: { x: number; y: number; life: number }[] = [];
	let changedAt = 0;

	function toggle() {
		on = !on;
		if (!on) setTimeout(() => journey.moved('empowerment'), 3200);
		touched = true;
		changedAt = performance.now();
		for (const p of ps) p.wait = 200 + Math.random() * 3000;
	}

	onMount(() => {
		const ctx = canvas.getContext('2d')!;
		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const FAMILY = ['#5e4e9d', '#3aab49', '#f59928', '#e9434b'];
		const logo = new Image();
		logo.src = '/bem-logo.png';
		let W = 0;
		let H = 0;
		let raf = 0;
		let last = performance.now();

		const size = () => {
			const b = canvas.getBoundingClientRect();
			const d = Math.min(devicePixelRatio || 1, 2);
			W = b.width;
			H = b.height;
			canvas.width = W * d;
			canvas.height = H * d;
			ctx.setTransform(d, 0, 0, d, 0, 0);
		};
		size();

		for (let i = 0; i < N * 2; i++) {
			const side = (i % 2) as 0 | 1;
			ps.push({
				side,
				x: W * (side ? 0.75 : 0.25) + (Math.random() - 0.5) * W * 0.5,
				y: Math.random() < 0.5 ? -20 : H + 20,
				a: Math.random() * 6.283,
				r: 0.5 + Math.random() * 0.5,
				sp: (Math.random() < 0.5 ? -1 : 1) * (0.12 + Math.random() * 0.22),
				wait: Math.random() * (side ? 2600 : 900),
				c: side ? FAMILY[i % 4 === 1 ? (i >> 2) % 4 : ((i >> 2) + 2) % 4] : '#8b85a3',
				here: false,
				s: 4 + Math.random() * 2
			});
		}
		changedAt = last;

		const draw = (now: number) => {
			const dt = Math.min(48, now - last) / 1000;
			last = now;
			const hub = Math.min(W * 0.075, 34);
			const reach = Math.min(W * 0.215, H * 0.4);
			ctx.clearRect(0, 0, W, H);

			ctx.strokeStyle = 'rgba(94,78,157,.16)';
			ctx.setLineDash([3, 6]);
			ctx.beginPath();
			ctx.moveTo(W / 2, 12);
			ctx.lineTo(W / 2, H - 12);
			ctx.stroke();
			ctx.setLineDash([]);

			let l = 0;
			let r = 0;
			for (const p of ps) {
				const cx = W * (p.side ? 0.75 : 0.25);
				const cy = H / 2;
				const stay = on || p.side === 1;
				p.a += p.sp * dt * (p.side ? 1 : on ? 1.6 : 0.3);
				const acting = now - changedAt > p.wait || reduced;
				let tx: number;
				let ty: number;
				if (stay || !acting) {
					const rad = hub + 14 + (reach - hub) * (p.r - 0.35);
					tx = cx + Math.cos(p.a) * rad;
					ty = cy + Math.sin(p.a) * rad;
				} else {
					tx = cx + Math.cos(p.a) * W * 0.6 - W * 0.1;
					ty = cy + (Math.sin(p.a) > 0 ? 1 : -1) * H * 0.75;
				}
				if (on && !acting && !p.here) continue;
				const k = reduced ? 1 : 1 - Math.exp(-dt * (stay ? 2.2 : 0.7));
				p.x += (tx - p.x) * k;
				p.y += (ty - p.y) * k;
				p.here = Math.hypot(p.x - cx, p.y - cy) < reach * 1.25;
				if (p.here) p.side ? r++ : l++;
			}

			/* Vínculos: sólo el lado BEM teje relaciones entre la gente. */
			const bem = ps.filter((p) => p.side && p.here);
			ctx.lineWidth = 1;
			for (let i = 0; i < bem.length; i++)
				for (let j = i + 1; j < bem.length; j++) {
					const d = Math.hypot(bem[i].x - bem[j].x, bem[i].y - bem[j].y);
					if (d < 38) {
						ctx.strokeStyle = `rgba(94,78,157,${0.34 * (1 - d / 38)})`;
						ctx.beginPath();
						ctx.moveTo(bem[i].x, bem[i].y);
						ctx.lineTo(bem[j].x, bem[j].y);
						ctx.stroke();
					}
				}

			for (const p of ps) {
				if (p.x < 0 || p.x > W || (p.side ? p.x < W / 2 : p.x > W / 2 + 8)) continue;
				ctx.fillStyle = p.c;
				ctx.beginPath();
				ctx.arc(p.x, p.y, p.s, 0, 6.283);
				ctx.fill();
			}

			/* Centro con puntos: una moneda que reparte «+10». */
			const ax = W * 0.25;
			const cy = H / 2;
			ctx.globalAlpha = on ? 1 : 0.35;
			ctx.fillStyle = on ? '#2a2540' : '#fff';
			ctx.strokeStyle = '#2a2540';
			ctx.lineWidth = 2;
			ctx.setLineDash(on ? [] : [4, 4]);
			ctx.beginPath();
			ctx.arc(ax, cy, hub, 0, 6.283);
			ctx.fill();
			ctx.stroke();
			ctx.setLineDash([]);
			ctx.fillStyle = on ? '#fff' : '#2a2540';
			ctx.font = `700 ${hub * 0.62}px Poppins, sans-serif`;
			ctx.textAlign = 'center';
			ctx.textBaseline = 'middle';
			ctx.fillText(on ? '+10' : '0', ax, cy + 1);
			ctx.globalAlpha = 1;

			if (on && !reduced && Math.random() < dt * 5) {
				const w = ps.filter((p) => !p.side && p.here);
				if (w.length) {
					const p = w[(Math.random() * w.length) | 0];
					coins.push({ x: p.x, y: p.y, life: 1 });
				}
			}
			coins = coins.filter((c) => (c.life -= dt * 1.1) > 0);
			ctx.font = '600 11px Poppins, sans-serif';
			for (const c of coins) {
				ctx.fillStyle = `rgba(42,37,64,${c.life})`;
				ctx.fillText('+10', c.x, c.y - 12 - (1 - c.life) * 20);
			}

			if (logo.complete && logo.naturalWidth) {
				const s = hub * 2.5;
				ctx.save();
				ctx.translate(W * 0.75, cy);
				if (!reduced) ctx.rotate(Math.sin(now / 2600) * 0.12);
				ctx.drawImage(logo, -s / 2, -s / 2, s, s);
				ctx.restore();
			}

			left = l;
			right = r;
			if (visible) raf = requestAnimationFrame(draw);
		};

		start = () => {
			cancelAnimationFrame(raf);
			last = performance.now();
			raf = requestAnimationFrame(draw);
		};
		if (visible) start();
		const ro = new ResizeObserver(size);
		ro.observe(canvas);
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
		};
	});

	let start: () => void = () => {};
	function seen(v: boolean) {
		visible = v;
		if (v) start();
	}
</script>

<figure class="sim" use:inView={seen}>
	<div class="sim__heads">
		<p><strong>{t.a}</strong><span class="u-nums">{left}</span> {t.people}</p>
		<p><strong>{t.b}</strong><span class="u-nums">{right}</span> {t.people}</p>
	</div>
	<canvas bind:this={canvas} role="img" aria-label={t.aria}></canvas>
	<div class="sim__bar">
		<button type="button" class="switch" class:is-on={on} class:pulse={!touched} role="switch" aria-checked={on} onclick={toggle}>
			<span class="switch__track" aria-hidden="true"><i></i></span>
			{on ? t.off : t.on}
		</button>
		<p class="sim__hint" aria-live="polite">{on ? t.hintOn : t.hintOff}</p>
	</div>
	<figcaption>{t.note}</figcaption>
</figure>

<style>
	.sim {
		margin: 0;
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		border-radius: var(--r-md);
		box-shadow: var(--shadow-lg);
		overflow: hidden;
	}
	.sim__heads {
		display: grid;
		grid-template-columns: 1fr 1fr;
		padding: var(--s-sm) var(--s-sm) 0;
		text-align: center;
		font-size: var(--t-xs);
		color: var(--c-ink-soft);
	}
	.sim__heads strong {
		display: block;
		font-family: var(--f-display);
		font-size: var(--t-md);
		color: var(--c-ink);
	}
	.sim__heads span {
		font-family: var(--f-display);
		font-weight: 700;
		color: var(--c-lila-ink);
		font-variant-numeric: tabular-nums;
	}
	canvas {
		display: block;
		width: 100%;
		height: clamp(15rem, 32vw, 21rem);
	}
	.sim__bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem var(--s-sm);
		padding: var(--s-sm);
		border-top: 1px solid var(--c-rule);
	}
	.sim__hint {
		flex: 1 1 14rem;
		margin: 0;
		font-size: var(--t-sm);
		line-height: 1.45;
		color: var(--c-ink-mid);
	}
	.switch {
		display: inline-flex;
		align-items: center;
		gap: 0.65rem;
		padding: 0.65rem 1.1rem 0.65rem 0.75rem;
		border: 0;
		border-radius: var(--r-sm);
		background: var(--c-ember);
		color: #fff;
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		cursor: pointer;
	}
	.switch:hover {
		background: var(--c-ember-lift);
	}
	.switch__track {
		width: 2.3rem;
		height: 1.3rem;
		border-radius: 1rem;
		background: rgba(255, 255, 255, 0.3);
		padding: 0.15rem;
	}
	.switch__track i {
		display: block;
		width: 1rem;
		height: 1rem;
		border-radius: 50%;
		background: #fff;
		transition: transform var(--d-base) var(--e-out);
	}
	.is-on .switch__track i {
		transform: translateX(1rem);
	}
	.pulse {
		animation: pulse 2s infinite;
	}
	@keyframes pulse {
		0% {
			box-shadow: 0 0 0 0 rgba(94, 78, 157, 0.5);
		}
		70%,
		100% {
			box-shadow: 0 0 0 14px rgba(94, 78, 157, 0);
		}
	}
	figcaption {
		padding: 0 var(--s-sm) var(--s-sm);
		font-size: var(--t-xs);
		color: var(--c-ink-soft);
	}
</style>
