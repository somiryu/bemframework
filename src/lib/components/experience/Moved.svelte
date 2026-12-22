<!--
	Lo que te movió: anillo discreto que aparece con el primer momento. Cada
	segmento es un driver que estuvo en juego por algo que la persona hizo.
	Estado y persistencia en $lib/journey.svelte.ts.
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { page } from '$app/state';
	import { journey } from '$lib/journey.svelte';
	import { moments, momentOf } from '$lib/content/moments';
	import { driverDetails } from '$lib/content/experience';
	import { RING, arc } from './wheel';
	import type { DriverSlug } from '$lib/content/drivers';

	let { lang = 'es' }: { lang?: 'es' | 'en' } = $props();
	const FAM: Record<DriverSlug, string> = { identity: '#5e4e9d', empowerment: '#3aab49', discovery: '#3aab49', relatedness: '#f59928', mastery: '#f59928', efficiency: '#e9434b', hedonism: '#e9434b' };
	const INK: Record<DriverSlug, string> = { identity: '#4a3d80', empowerment: '#237530', discovery: '#237530', relatedness: '#9a5606', mastery: '#9a5606', efficiency: '#c22d35', hedonism: '#c22d35' };

	let dlg = $state<HTMLDialogElement>();
	let still = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	onMount(() => {
		journey.load();
		still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		return () => clearTimeout(timer);
	});
	/* El aviso se va solo, salvo que la persona esté leyéndolo. */
	const arm = () => {
		clearTimeout(timer);
		timer = setTimeout(() => journey.next(), 9000);
	};
	$effect(() => {
		if (journey.fresh) arm();
		else clearTimeout(timer);
	});
	const visible = $derived(journey.ready && !page.url.pathname.endsWith('/contact') && (journey.seen.length > 0 || journey.off));

	const t = $derived(
		{
			es: {
				open: (n: number) => `Lo que te movió: ${n} de 7 drivers`,
				toast: 'Acaba de moverte',
				title: 'Lo que te movió',
				lede: 'Este sitio usa los siete drivers contigo. Cada vez que uno entra en juego por algo que hiciste, te mostramos cuál fue y cómo está diseñado.',
				trick: 'Cómo se diseñó',
				notyet: 'Aún no',
				go: 'Ir',
				ask: 'De estos, ¿cuál te hizo seguir?',
				ans: (d: string) => `Seguiste por ${d}. Tu gente puede moverse por otra cosa: por eso un diseño no se basa en lo que le gusta a quien lo diseña.`,
				play: 'Diseñar para otros',
				off: 'Apagar esta capa',
				on: 'Volver a encenderla',
				offT: 'Está apagada. El sitio funciona igual.',
				clear: 'Borrar mi recorrido',
				close: 'Cerrar',
				priv: 'Se guarda sólo en este navegador.'
			},
			en: {
				open: (n: number) => `What moved you: ${n} of 7 drivers`,
				toast: 'You were just moved by',
				title: 'What moved you',
				lede: 'This site uses the seven drivers on you. Each time one comes into play because of something you did, we show you which one and how it is designed.',
				trick: 'How it was designed',
				notyet: 'Not yet',
				go: 'Go',
				ask: 'Which of these kept you going?',
				ans: (d: string) => `You kept going because of ${d}. Your people may be moved by something else: that is why a design is not based on what its designer likes.`,
				play: 'Design for others',
				off: 'Turn this layer off',
				on: 'Turn it back on',
				offT: 'It is off. The site works just the same.',
				clear: 'Clear my journey',
				close: 'Close',
				priv: 'Stored only in this browser.'
			}
		}[lang]
	);
	$effect(() => {
		if (!journey.open) return;
		journey.open = false;
		open();
	});
	const name = (d: DriverSlug) => driverDetails[d].short[lang];
	function open() {
		journey.queue = [];
		dlg?.showModal();
	}
</script>

{#if visible}
	<div class="dock" class:busy={journey.busy}>
		<button type="button" class="ring" class:is-off={journey.off} aria-label={t.open(journey.seen.length)} title={t.title} onclick={open}>
			<svg viewBox="-200 -200 400 400" aria-hidden="true">
				{#each RING as d, i}<path d={arc(i)} style="fill:{journey.seen.includes(d) && !journey.off ? FAM[d] : '#ddd7ec'}" class:new={journey.queue.includes(d)} />{/each}
			</svg>
		</button>
		{#if journey.fresh}
			{#key journey.fresh}
			{@const d = journey.fresh}
			<div class="toast" role="status" style="--ink:{INK[d]};--fam:{FAM[d]}" in:fly={{ y: 16, duration: still ? 0 : 280, delay: 700 }} onpointerenter={() => clearTimeout(timer)} onpointerleave={arm}>
				<p class="toast__h">{t.toast} <b>{name(d)}</b></p>
				<p>{momentOf(d, journey.from[d]).did[lang]} {momentOf(d, journey.from[d]).trick[lang]}</p>
				<button type="button" aria-label={t.close} onclick={() => journey.next()}>×</button>
			</div>
			{/key}
		{/if}
	</div>
{/if}

<dialog bind:this={dlg} aria-labelledby="moved-t" onclick={(e) => e.target === dlg && dlg?.close()}>
	<div class="sheet">
		<button type="button" class="x" aria-label={t.close} onclick={() => dlg?.close()}>×</button>
		<h2 id="moved-t">{t.title}</h2>
		{#if journey.off}
			<p>{t.offT}</p>
			<button type="button" class="btn btn--primary" onclick={() => journey.toggle()}>{t.on}</button>
		{:else}
			<p class="lede">{t.lede}</p>
			<ul>
				{#each RING as d}
					{@const on = journey.seen.includes(d)}
					<li class:on style="--fam:{FAM[d]};--ink:{INK[d]}">
						<i aria-hidden="true"></i>
						<div>
							<h3>{name(d)}</h3>
							{#if on}
								<p>{momentOf(d, journey.from[d]).did[lang]}</p>
								<p class="trick">{momentOf(d, journey.from[d]).trick[lang]}</p>
							{:else}
								<p>{moments[d].clue[lang]} <a href={`/${lang}${moments[d].href}`} onclick={() => dlg?.close()}>{t.go} →</a></p>
							{/if}
						</div>
					</li>
				{/each}
			</ul>
			{#if journey.seen.length >= 3}
				<div class="mine">
					<h3>{t.ask}</h3>
					<div class="mine__b">
						{#each journey.seen as d}<button type="button" aria-pressed={journey.mine === d} style="--ink:{INK[d]}" onclick={() => journey.choose(d)}>{name(d)}</button>{/each}
					</div>
					{#if journey.mine}<p aria-live="polite">{t.ans(name(journey.mine))} <a href={`/${lang}/games/day-90`} onclick={() => dlg?.close()}>{t.play} →</a></p>{/if}
				</div>
			{/if}
			<p class="foot">
				{t.priv}
				<button type="button" onclick={() => { journey.clear(); dlg?.close(); }}>{t.clear}</button>
				<button type="button" onclick={() => { journey.toggle(); dlg?.close(); }}>{t.off}</button>
			</p>
		{/if}
	</div>
</dialog>

<style>
	.dock {
		position: fixed;
		left: 0.75rem;
		bottom: 0.75rem;
		z-index: 40;
		display: flex;
		align-items: flex-end;
		gap: 0.7rem;
		pointer-events: none;
	}
	.dock > * {
		pointer-events: auto;
	}
	.ring {
		flex: none;
		width: 48px;
		height: 48px;
		padding: 5px;
		border: 0;
		border-radius: 50%;
		background: #fff;
		box-shadow: 0 6px 22px rgba(42, 37, 64, 0.28);
		cursor: pointer;
		transition: scale var(--d-base) var(--e-spring);
	}
	.ring:hover {
		scale: 1.1;
	}
	.ring.is-off {
		opacity: 0.6;
	}
	.ring:focus-visible,
	.sheet button:focus-visible {
		outline: 3px solid #5e4e9d;
		outline-offset: 3px;
	}
	.ring path {
		transition: fill 600ms;
	}
	.ring .new {
		animation: glow 900ms 3;
	}
	@keyframes glow {
		50% {
			transform: scale(1.14);
		}
	}
	.toast {
		position: relative;
		width: min(23rem, calc(100vw - 5.5rem));
		padding: 0.85rem 2.4rem 0.9rem 1.1rem;
		border-radius: 16px 16px 16px 4px;
		background: #fff;
		color: #2a2540;
		box-shadow: 0 14px 40px -8px rgba(42, 37, 64, 0.4);
		font-size: var(--t-sm);
		line-height: 1.5;
	}
	.toast p {
		margin: 0;
	}
	.toast__h {
		font-family: var(--f-display);
		font-weight: 500;
	}
	.toast__h b {
		color: var(--ink);
		font-size: var(--t-md);
	}
	.toast button,
	.x {
		position: absolute;
		top: 0.2rem;
		right: 0.2rem;
		width: 2.4rem;
		height: 2.4rem;
		border: 0;
		background: none;
		font-size: 1.4rem;
		line-height: 1;
		color: #6b6680;
		cursor: pointer;
	}
	dialog {
		width: min(44rem, calc(100vw - 1.5rem));
		max-height: min(88dvh, 60rem);
		margin: auto;
		padding: 0;
		border: 0;
		border-radius: 22px;
		background: #fff;
		color: #2a2540;
		box-shadow: 0 30px 90px rgba(20, 14, 45, 0.5);
	}
	dialog::backdrop {
		background: rgba(36, 29, 63, 0.62);
	}
	.sheet {
		position: relative;
		padding: clamp(1.4rem, 4vw, 2.5rem);
	}
	.x {
		top: 0.8rem;
		right: 0.8rem;
		width: 2.75rem;
		height: 2.75rem;
		font-size: 1.8rem;
	}
	.sheet h2 {
		margin: 0 0 0.6rem;
		font-size: var(--t-2xl);
	}
	.lede {
		margin: 0 0 1.4rem;
		line-height: 1.55;
		max-width: 56ch;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 1.1rem;
	}
	li {
		display: grid;
		grid-template-columns: 1.4rem 1fr;
		gap: 0.9rem;
		line-height: 1.5;
	}
	li i {
		width: 1.4rem;
		height: 1.4rem;
		margin-top: 0.15rem;
		border-radius: 50%;
		border: 2px dashed #b5aecb;
	}
	.on i {
		border: 0;
		background: var(--fam);
	}
	li h3 {
		margin: 0;
		font-size: var(--t-md);
		color: #6b6680;
	}
	.on h3 {
		color: var(--ink);
	}
	li p {
		margin: 0;
	}
	.trick {
		color: #4f4968;
		font-size: var(--t-sm);
	}
	a {
		color: #5e4e9d;
		font-weight: 600;
	}
	.mine {
		margin-top: 1.6rem;
		padding: 1.2rem;
		border-radius: 14px;
		background: #efedf6;
	}
	.mine h3 {
		margin: 0 0 0.7rem;
		font-size: var(--t-md);
	}
	.mine p {
		margin: 0.9rem 0 0;
		line-height: 1.55;
	}
	.mine__b {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.mine__b button {
		min-height: 44px;
		padding: 0 1rem;
		border: 2px solid var(--ink);
		border-radius: 999px;
		background: #fff;
		color: var(--ink);
		font: 600 var(--t-sm) var(--f-display);
		cursor: pointer;
	}
	.mine__b [aria-pressed='true'] {
		background: var(--ink);
		color: #fff;
	}
	.foot {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem 1rem;
		align-items: center;
		margin: 1.6rem 0 0;
		font-size: var(--t-sm);
		color: #6b6680;
	}
	.foot button {
		min-height: 2.6rem;
		border: 0;
		background: none;
		padding: 0;
		font: inherit;
		text-decoration: underline;
		text-underline-offset: 3px;
		color: #4f4968;
		cursor: pointer;
	}
	@media (prefers-reduced-motion: reduce) {
		.ring .new {
			animation: none;
		}
	}
	@media (max-width: 640px) {
		.busy {
			display: none;
		}
	}
	@media print {
		.dock {
			display: none;
		}
	}
</style>
