<!-- El mismo dado con tres tiempos de entrega: inmediato, diferido y tardío. -->
<script lang="ts">
	import { onMount } from 'svelte';
	let { lang, ondone }: { lang: 'es' | 'en'; ondone?: () => void } = $props();
	const t = $derived(
		{
			es: {
				names: ['Inmediato', 'Diferido', 'Tardío'],
				go: 'Lanzar',
				again: 'Lanzar otra vez',
				wait: ['', 'Rueda…', 'Lanzamiento registrado. Te avisamos.'],
				after: [
					'Llegó antes de que pudieras esperar algo. Sirve para confirmar que el botón funciona.',
					'Durante dos segundos quisiste que cayera un número. Esa expectativa no estaba en el dado: la creó la espera.',
					'Llegó el resultado de hace un rato. Es correcto, y ya no te sirve para nada.'
				],
				intro: ['El número aparece al instante.', 'El dado rueda antes de caer.', 'El resultado llega cuando ya estás en otra cosa.'],
				end: 'Tres dados iguales y tres experiencias. Tardar no fue el problema: el problema fue llegar cuando ya no importaba.'
			},
			en: {
				names: ['Immediate', 'Deferred', 'Late'],
				go: 'Roll',
				again: 'Roll again',
				wait: ['', 'Rolling…', 'Roll recorded. We’ll let you know.'],
				after: [
					'It arrived before you could expect anything. Useful to confirm the button works.',
					'For two seconds you wanted a number to come up. That anticipation wasn’t in the die: the wait created it.',
					'The result from a while ago has arrived. It is correct, and no longer any use to you.'
				],
				intro: ['The number appears at once.', 'The die rolls before it lands.', 'The result arrives when you are doing something else.'],
				end: 'Three identical dice and three experiences. Taking time wasn’t the problem: arriving once it no longer mattered was.'
			}
		}[lang]
	);
	let face = $state([0, 0, 0]);
	let busy = $state([false, false, false]);
	let done = $state([false, false, false]);
	let timers: ReturnType<typeof setTimeout>[] = [];
	const PIPS = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
	const d6 = () => 1 + Math.floor(Math.random() * 6);
	const finish = (i: number) => {
		busy[i] = false;
		done[i] = true;
		if (done.every(Boolean)) ondone?.();
	};
	function roll(i: number) {
		if (busy[i]) return;
		done[i] = false;
		if (i === 0) {
			face[0] = d6();
			finish(0);
			return;
		}
		busy[i] = true;
		if (i === 2) {
			face[2] = 0;
			timers.push(setTimeout(() => ((face[2] = d6()), finish(2)), 9000));
			return;
		}
		/* gira rápido y se va frenando */
		let wait = 60;
		const spin = () => {
			let next = d6();
			while (next === face[1]) next = d6();
			face[1] = next;
			wait *= 1.17;
			if (wait > 420) finish(1);
			else timers.push(setTimeout(spin, wait));
		};
		spin();
	}
	onMount(() => () => timers.forEach(clearTimeout));
</script>

<div class="lb">
	<ul class="dice">
		{#each t.names as n, i}
			<li>
				<p class="lb-title">{n}</p>
				<svg viewBox="0 0 100 100" class:spin={busy[i] && i === 1} class:blank={!face[i]} role="img" aria-label={done[i] ? String(face[i]) : ''}>
					<rect x="8" y="8" width="84" height="84" rx="18" />
					{#each PIPS[face[i]] as p}<circle cx={28 + (p % 3) * 22} cy={28 + Math.floor(p / 3) * 22} r="8" />{/each}
				</svg>
				<button type="button" class="lb-btn" disabled={busy[i]} onclick={() => roll(i)}>{done[i] ? t.again : t.go}</button>
				<p class="lb-small txt" aria-live="polite">{busy[i] ? t.wait[i] : done[i] ? t.after[i] : t.intro[i]}</p>
			</li>
		{/each}
	</ul>
	{#if done.every(Boolean)}<div class="lb-out lb-pop"><p>{t.end}</p></div>{/if}
</div>

<style>
	.dice {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(1rem, 3vw, 2.5rem);
	}
	li {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.8rem;
		text-align: center;
	}
	svg {
		width: 6.5rem;
	}
	rect {
		fill: var(--c-ember);
	}
	circle {
		fill: #fff;
	}
	.blank rect {
		fill: #d9d2ec;
	}
	.spin {
		animation: wob 260ms infinite alternate ease-in-out;
	}
	@keyframes wob {
		from {
			transform: rotate(-9deg) translateY(2px);
		}
		to {
			transform: rotate(9deg) translateY(-6px);
		}
	}
	.txt {
		min-height: 6.5em;
		max-width: 26ch;
	}
	@media (max-width: 640px) {
		.dice {
			grid-template-columns: minmax(0, 1fr);
		}
		li {
			display: grid;
			grid-template-columns: 5rem minmax(0, 1fr);
			justify-items: start;
			align-items: center;
			text-align: left;
			gap: 0.4rem 1rem;
		}
		li .lb-title {
			grid-column: 1 / -1;
		}
		svg {
			width: 5rem;
		}
		.txt {
			grid-column: 1 / -1;
			min-height: 4.7em;
			max-width: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.spin {
			animation: none;
		}
	}
</style>
