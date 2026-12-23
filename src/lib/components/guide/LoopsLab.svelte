<!-- Mismo trabajo, dos consecuencias: una medalla (cierra) o una pista reutilizable (abre). -->
<script lang="ts">
	let { lang, ondone }: { lang: 'es' | 'en'; ondone?: () => void } = $props();
	const t = $derived(
		{
			es: {
				cols: ['Te da una medalla', 'Te da una herramienta'],
				work: 'Investigar',
				left: (n: number) => (n === 1 ? 'Falta 1 paso' : `Faltan ${n} pasos`),
				kase: (n: number) => `Caso ${n} de 4`,
				full: 'Los cuatro casos resueltos',
				got: ['Medallas', 'Herramientas'],
				tool: ['Lupa', 'Archivo', 'Contacto', 'Método'],
				out: ['16 pasos. El último caso te costó lo mismo que el primero.', '10 pasos. El último caso lo resolviste de uno.'],
				end: 'La medalla te dice que terminaste. Con la herramienta el siguiente caso te sale más fácil, y por eso dan ganas de abrirlo. A lo primero lo llamamos cierre de ciclo, y a lo segundo, bucle funcional.',
				reset: 'Volver a empezar'
			},
			en: {
				cols: ['Gives you a medal', 'Gives you a tool'],
				work: 'Investigate',
				left: (n: number) => (n === 1 ? '1 step left' : `${n} steps left`),
				kase: (n: number) => `Case ${n} of 4`,
				full: 'All four cases solved',
				got: ['Medals', 'Tools'],
				tool: ['Lens', 'Archive', 'Contact', 'Method'],
				out: ['16 steps. The last case cost you as much as the first.', '10 steps. You solved the last case in one go.'],
				end: 'The medal tells you that you finished. With the tool the next case is easier, and that is why you want to open it. We call the first a cycle closer, and the second a functional loop.',
				reset: 'Start again'
			}
		}[lang]
	);
	const need = (c: number, k: number) => (c === 0 ? 4 : 4 - k);
	let solved = $state([0, 0]);
	let step = $state([0, 0]);
	const all = $derived(solved[0] === 4 && solved[1] === 4);
	function tap(c: number) {
		if (solved[c] === 4) return;
		step[c]++;
		if (step[c] >= need(c, solved[c])) {
			solved[c]++;
			step[c] = 0;
			if (solved[0] === 4 && solved[1] === 4) ondone?.();
		}
	}
</script>

<div class="lb">
	<div class="lb-grid">
		{#each [0, 1] as c}
			{@const total = need(c, solved[c])}
			<section>
				<p class="lb-title">{t.cols[c]}</p>
				<p class="lb-small">{solved[c] === 4 ? t.full : t.kase(solved[c] + 1)}</p>
				<div class="steps" aria-hidden="true">
					{#if solved[c] < 4}{#each Array(total) as _, i}<i class:on={i < step[c]}></i>{/each}{:else}<i class="on"></i>{/if}
				</div>
				<button type="button" class="lb-btn" disabled={solved[c] === 4} onclick={() => tap(c)}>{t.work}</button>
				<p class="lb-small state" aria-live="polite">{solved[c] === 4 ? t.out[c] : t.left(total - step[c])}</p>
				<p class="lb-small got">{t.got[c]}</p>
				<ul>
					{#each Array(4) as _, i}
						<li class:has={i < solved[c]}>
							{#if c === 0}
								<svg viewBox="0 0 40 46" aria-hidden="true"><path d="M12 2h16l-5 16h-6z" /><circle cx="20" cy="30" r="13" /></svg>
							{:else}
								<svg viewBox="0 0 40 40" aria-hidden="true">
									{#if i === 0}<circle cx="17" cy="17" r="10" fill="none" stroke="currentColor" stroke-width="4" /><path d="M25 25l10 10" stroke="currentColor" stroke-width="5" stroke-linecap="round" />
									{:else if i === 1}<path d="M4 11h12l3 4h17v19H4z" />
									{:else if i === 2}<circle cx="20" cy="13" r="8" /><path d="M5 36c0-9 7-13 15-13s15 4 15 13z" />
									{:else}<path d="M7 8h26M7 20h26M7 32h26" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" /><circle cx="14" cy="8" r="5" /><circle cx="27" cy="20" r="5" /><circle cx="18" cy="32" r="5" />{/if}
								</svg>
								<span>{t.tool[i]}</span>
							{/if}
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>
	{#if all}
		<div class="lb-out lb-pop"><p>{t.end}</p></div>
		<button type="button" class="lb-btn lb-btn--soft again" onclick={() => ((solved = [0, 0]), (step = [0, 0]))}>{t.reset}</button>
	{/if}
</div>

<style>
	section {
		display: grid;
		gap: 0.7rem;
		align-content: start;
		padding: clamp(0.9rem, 2.5vw, 1.4rem);
		border-radius: var(--r-sm);
		background: #f6f4fb;
	}
	.steps {
		display: flex;
		gap: 0.4rem;
	}
	.steps i {
		flex: 1;
		height: 0.8rem;
		border-radius: 1rem;
		background: #dcd6ec;
		transition: background var(--d-fast);
	}
	.steps .on {
		background: var(--c-ember);
	}
	.state {
		min-height: 3.1em;
	}
	.got {
		font-weight: 600;
		color: var(--c-ink);
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.4rem;
	}
	li {
		display: grid;
		justify-items: center;
		align-content: start;
		gap: 0.2rem;
		min-height: 4.2rem;
		color: #d3cbe8;
		font-size: var(--t-xs);
		transition: color var(--d-base);
	}
	li svg {
		width: 2.2rem;
		height: 2.4rem;
		fill: currentColor;
	}
	li span {
		visibility: hidden;
		color: var(--c-ink-mid);
	}
	.has {
		color: var(--c-ember);
	}
	.has svg {
		animation: lb-pop 420ms var(--e-spring, ease-out);
	}
	.has span {
		visibility: visible;
	}
	.again {
		margin-top: var(--s-sm);
	}
	@media (prefers-reduced-motion: reduce) {
		* {
			animation: none !important;
		}
	}
</style>
