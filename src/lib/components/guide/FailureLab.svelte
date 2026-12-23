<!-- Tres candados. Ronda 1: el error te devuelve al inicio y no dice nada.
     Ronda 2: te quedas donde ibas, recibes una pista y al tercer fallo una ayuda. -->
<script lang="ts">
	let { lang, ondone }: { lang: 'es' | 'en'; ondone?: () => void } = $props();
	const t = $derived(
		{
			es: {
				rounds: ['Ronda 1: el error castiga', 'Ronda 2: el error enseña'],
				rule: ['Cada candado se abre con un número del 1 al 9.', 'Cambiamos los números. El reto es el mismo.'],
				lock: (n: number) => `Candado ${n} de 3`,
				start: 'Escoge un número.',
				bad: 'Incorrecto. Vuelves al primer candado.',
				hi: (n: number) => `No es ${n}. Es un número menor. Sigues en este candado.`,
				lo: (n: number) => `No es ${n}. Es un número mayor. Sigues en este candado.`,
				help: 'Llevas varios intentos: te descartamos los que ya no pueden ser.',
				ok: 'Se abrió.',
				quit: 'Me rindo',
				quitNote: 'Rendirse también es un resultado, y con estas reglas nos parece muy razonable.',
				next: 'Pasar a la ronda 2',
				gave: 'Lo dejaste',
				won: 'Abriste los tres',
				tries: (n: number) => (n === 1 ? '1 error' : `${n} errores`),
				end: 'Los candados eran igual de difíciles. En la primera ronda cada error te devolvió al comienzo sin explicarte nada, y en la segunda te fue acercando. Esa diferencia la decide quien diseña.',
				again: 'Jugar de nuevo'
			},
			en: {
				rounds: ['Round 1: errors punish', 'Round 2: errors teach'],
				rule: ['Each lock opens with a number from 1 to 9.', 'We changed the numbers. The challenge is the same.'],
				lock: (n: number) => `Lock ${n} of 3`,
				start: 'Pick a number.',
				bad: 'Incorrect. Back to the first lock.',
				hi: (n: number) => `Not ${n}. It is a lower number. You stay on this lock.`,
				lo: (n: number) => `Not ${n}. It is a higher number. You stay on this lock.`,
				help: 'You have tried several times: we ruled out the ones it can’t be.',
				ok: 'It opened.',
				quit: 'I give up',
				quitNote: 'Giving up is a result too, and with these rules we find it very reasonable.',
				next: 'Go to round 2',
				gave: 'You gave up',
				won: 'You opened all three',
				tries: (n: number) => (n === 1 ? '1 error' : `${n} errors`),
				end: 'The locks were just as hard. In the first round each error sent you back to the start without explaining anything, and in the second it brought you closer. Whoever designs it decides that difference.',
				again: 'Play again'
			}
		}[lang]
	);
	const code = () => [0, 0, 0].map(() => 1 + Math.floor(Math.random() * 9));
	let codes = $state([code(), code()]);
	let round = $state(0);
	let at = $state(0);
	let errs = $state([0, 0]);
	let here = $state(0);
	let result = $state<(null | 'won' | 'gave')[]>([null, null]);
	let msg = $state('');
	let lo = $state(1);
	let hi = $state(9);
	const over = $derived(result[round] !== null);
	const aided = $derived(round === 1 && here >= 3);
	function pick(n: number) {
		const c = codes[round][at];
		if (n === c) {
			at++;
			here = 0;
			lo = 1;
			hi = 9;
			msg = t.ok;
			if (at === 3) close('won');
			return;
		}
		errs[round]++;
		if (round === 0) {
			at = 0;
			msg = t.bad;
			return;
		}
		here++;
		if (n > c) hi = Math.min(hi, n - 1);
		else lo = Math.max(lo, n + 1);
		msg = (n > c ? t.hi(n) : t.lo(n)) + (here === 3 ? ' ' + t.help : '');
	}
	function close(r: 'won' | 'gave') {
		result[round] = r;
		if (round === 1) ondone?.();
	}
	function second() {
		round = 1;
		at = 0;
		msg = '';
	}
	function reset() {
		codes = [code(), code()];
		round = at = here = 0;
		errs = [0, 0];
		result = [null, null];
		lo = 1;
		hi = 9;
		msg = '';
	}
</script>

<div class="lb">
	<p class="lb-title">{t.rounds[round]}</p>
	<p class="lb-small">{t.rule[round]}</p>
	{#if !result[1]}
		<div class="locks" aria-hidden="true">
			{#each [0, 1, 2] as i}
				<svg viewBox="0 0 60 74" class:open={i < at} class:now={i === at && !over}>
					<path class="bow" d="M16 34V22a14 14 0 0 1 28 0v12" /><rect x="8" y="32" width="44" height="36" rx="8" /><circle cx="30" cy="48" r="5" /><path class="key" d="M30 50v8" />
				</svg>
			{/each}
		</div>
		{#if !over}
			<p class="lb-small now-l">{t.lock(at + 1)} · {t.tries(errs[round])}</p>
			<div class="pad">
				{#each [1, 2, 3, 4, 5, 6, 7, 8, 9] as n}
					<button type="button" class="lb-btn lb-btn--soft" disabled={aided && (n < lo || n > hi)} onclick={() => pick(n)}>{n}</button>
				{/each}
			</div>
		{/if}
		<p class="msg" aria-live="polite">{over ? (result[0] === 'gave' ? t.quitNote : t.won) : msg || t.start}</p>
		{#if over}
			<button type="button" class="lb-btn" onclick={second}>{t.next}</button>
		{:else if round === 0 && errs[0] >= 5}
			<button type="button" class="lb-btn lb-btn--soft" onclick={() => close('gave')}>{t.quit}</button>
		{/if}
	{:else}
		<dl class="lb-pop">
			{#each [0, 1] as r}
				<div><dt>{t.rounds[r]}</dt><dd><strong>{result[r] === 'gave' ? t.gave : t.won}</strong>{t.tries(errs[r])}</dd></div>
			{/each}
		</dl>
		<div class="lb-out"><p>{t.end}</p></div>
		<button type="button" class="lb-btn lb-btn--soft again" onclick={reset}>{t.again}</button>
	{/if}
</div>

<style>
	.lb {
		min-height: 27rem;
	}
	.locks {
		display: flex;
		gap: 1rem;
		margin-block: var(--s-md) var(--s-xs);
	}
	.locks svg {
		width: 3.6rem;
		opacity: 0.35;
		transition: opacity var(--d-base);
	}
	.locks .now,
	.locks .open {
		opacity: 1;
	}
	rect {
		fill: var(--c-ember);
	}
	.open rect {
		fill: #a99ccf;
	}
	.bow {
		fill: none;
		stroke: #4f4968;
		stroke-width: 6;
		transition: transform 380ms var(--e-spring, ease);
	}
	.open .bow {
		transform: translateY(-9px);
	}
	circle {
		fill: #fff;
	}
	.key {
		stroke: #fff;
		stroke-width: 4;
		stroke-linecap: round;
	}
	.pad {
		display: grid;
		grid-template-columns: repeat(9, minmax(0, 1fr));
		gap: 0.45rem;
		margin-top: 0.7rem;
	}
	.pad .lb-btn {
		padding: 0;
		border-radius: var(--r-sm);
		font-size: var(--t-md);
	}
	.msg {
		min-height: 4.8em;
		padding-block: var(--s-sm);
	}
	dl {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
		margin: var(--s-md) 0 0;
	}
	dl div {
		padding: 1rem;
		border-radius: var(--r-sm);
		border: 1px solid var(--c-rule);
	}
	dt {
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
	}
	dd {
		margin: 0.4rem 0 0;
	}
	dd strong {
		display: block;
		font-family: var(--f-display);
		font-size: var(--t-lg);
	}
	.again {
		margin-top: var(--s-sm);
	}
	@media (max-width: 560px) {
		.pad {
			grid-template-columns: repeat(5, minmax(0, 1fr));
		}
		dl {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
