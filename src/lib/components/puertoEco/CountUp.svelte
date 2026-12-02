<script lang="ts">
	import { untrack } from 'svelte';

	// Número que sube hasta su valor. Se retrasa `delay` segundos la primera vez
	// (para esperar la cuenta regresiva de la revelación).
	let {
		value,
		delay = 0,
		duration = 900,
		suffix = ''
	}: { value: number; delay?: number; duration?: number; suffix?: string } = $props();

	let shown = $state(0);
	let first = true;

	$effect(() => {
		const target = value;
		const from = untrack(() => shown);
		const wait = first ? delay * 1000 : 0;
		first = false;
		let raf = 0;
		const t = setTimeout(() => {
			const t0 = performance.now();
			const step = (now: number) => {
				const k = Math.min(1, (now - t0) / duration);
				shown = Math.round(from + (target - from) * (1 - Math.pow(1 - k, 3)));
				if (k < 1) raf = requestAnimationFrame(step);
			};
			raf = requestAnimationFrame(step);
		}, wait);
		return () => {
			clearTimeout(t);
			cancelAnimationFrame(raf);
		};
	});
</script>

{shown}{suffix}
