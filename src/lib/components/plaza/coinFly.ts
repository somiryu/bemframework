// Coins earned on the phone: they pop up mid-screen, then each one flies (curved, eased,
// spinning) into the coin counter, one after another, and the counter glows as they land.

const TRAVEL = 950; // ms per coin flight
const FIRST = 520; // ms the coins stay visible before the first one leaves
const GAP = 170; // ms between departures
// Start spots around the middle of the screen, so all five are seen from the start.
const SPOTS = [
	[-78, 14],
	[-40, -16],
	[0, 10],
	[40, -16],
	[78, 14]
];

const GLOW: Keyframe[] = [
	{ transform: 'scale(1)', boxShadow: '0 0 0 0 rgb(245 153 40 / 0)' },
	{
		transform: 'scale(1.18)',
		boxShadow: '0 0 0 4px rgb(245 153 40 / 0.35), 0 0 18px 4px rgb(245 153 40 / 0.75)',
		offset: 0.3
	},
	{ transform: 'scale(1)', boxShadow: '0 0 0 0 rgb(245 153 40 / 0)' }
];

/** Glow the counter once (also used alone when motion is reduced). */
export function glow(target: HTMLElement) {
	target.animate(GLOW, { duration: 750, easing: 'ease-out' });
}

/**
 * Fly `n` coins into `target`. `onLand(i)` runs as coin i lands (to count it on the
 * counter); the promise resolves when the last one is in.
 */
export function flyCoins(
	target: HTMLElement,
	n = 5,
	onLand: (i: number) => void = () => {}
): Promise<void> {
	const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reduced) {
		for (let i = 0; i < n; i++) onLand(i);
		glow(target);
		return Promise.resolve();
	}

	const to = target.getBoundingClientRect();
	const tx = to.left + 14;
	const ty = to.top + to.height / 2;
	const cx = innerWidth / 2;
	const cy = innerHeight / 2;

	const layer = document.createElement('div');
	layer.setAttribute('aria-hidden', 'true');
	layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999;';
	document.body.appendChild(layer);

	const flights: Promise<void>[] = [];
	for (let i = 0; i < n; i++) {
		const [ox, oy] = SPOTS[i % SPOTS.length];
		const sx = cx + ox;
		const sy = cy + oy;
		const delay = FIRST + i * GAP;
		const total = delay + TRAVEL;

		// Three nested boxes: x and y move with different easings (a curved path), the coin
		// itself pops in, spins and shrinks.
		const xBox = document.createElement('div');
		const yBox = document.createElement('div');
		const coin = document.createElement('div');
		xBox.style.cssText = `position:absolute;left:${sx - 16}px;top:${sy - 16}px;`;
		coin.textContent = 'B';
		coin.style.cssText =
			'width:32px;height:32px;border-radius:50%;display:grid;place-items:center;' +
			'background:radial-gradient(circle at 35% 30%,#ffd28a,#f59928 60%,#d97e12);' +
			'color:#fff;font:800 15px Poppins,system-ui,sans-serif;' +
			'box-shadow:inset 0 0 0 2.5px #ffc46b,0 3px 8px rgb(0 0 0 / .18);opacity:0;';
		yBox.appendChild(coin);
		xBox.appendChild(yBox);
		layer.appendChild(xBox);

		const at = (ms: number) => Math.min(1, ms / total);
		coin.animate(
			[
				{ offset: 0, opacity: 0, transform: 'scale(0) rotateY(0deg) rotate(-20deg)' },
				{ offset: at(200), opacity: 1, transform: 'scale(1.2) rotateY(0deg) rotate(8deg)' },
				{ offset: at(320), opacity: 1, transform: 'scale(1) rotateY(0deg) rotate(0deg)' },
				{ offset: at(delay), opacity: 1, transform: 'scale(1) rotateY(0deg) rotate(0deg)' },
				{
					offset: at(delay + TRAVEL * 0.85),
					opacity: 1,
					transform: 'scale(0.72) rotateY(900deg) rotate(25deg)'
				},
				{ offset: 1, opacity: 0, transform: 'scale(0.35) rotateY(1080deg) rotate(30deg)' }
			],
			{ duration: total, fill: 'forwards' }
		);
		// x eases in and out; y first dips a little, then rushes up: a curved flight.
		xBox.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${tx - sx}px)` }], {
			duration: TRAVEL,
			delay,
			easing: 'cubic-bezier(0.45, 0, 0.25, 1)',
			fill: 'both'
		});
		const fly = yBox.animate(
			[{ transform: 'translateY(0)' }, { transform: `translateY(${ty - sy}px)` }],
			{ duration: TRAVEL, delay, easing: 'cubic-bezier(0.55, -0.35, 0.6, 1)', fill: 'both' }
		);
		flights.push(
			fly.finished.then(() => {
				onLand(i);
				glow(target);
			})
		);
	}

	return Promise.all(flights).then(() => {
		setTimeout(() => layer.remove(), 100);
	});
}
