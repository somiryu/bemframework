<!-- Siete palancas sobre una meta mala. Tres respuestas: puedo, me importa, vale la pena. -->
<script lang="ts">
	let { lang, ondone }: { lang: 'es' | 'en'; ondone?: () => void } = $props();
	const t = $derived(
		{
			es: {
				goal: 'Completar el módulo de atención al cliente',
				before: 'Antes',
				levers: [
					['Deseabilidad', 'Porque lo pide el área', 'El lunes atiendes tu primer caso real'],
					['Progreso visible', '0 de 40 páginas', 'Tres casos: ves cuál llevas y cuál falta'],
					['Dificultad', 'Un solo intento', 'Puedes repetir cada caso'],
					['Plazo', 'Antes del 30 de junio', 'Hoy, el primer caso: doce minutos'],
					['Medición', 'Evaluado por el comité', 'Aprueba si el cliente entendió qué sigue'],
					['Agencia', 'En el orden indicado', 'Eliges por cuál caso empezar'],
					['Esfuerzo', 'Leer las 40 páginas', 'Lees sólo lo que el caso te pide']
				],
				qs: ['¿Puedo lograrlo?', '¿Me importa?', '¿Vale lo que me cuesta?'],
				a: ['No', 'Tal vez', 'Sí'],
				none: 'Tres veces no. Esto se queda para el último día.',
				some: 'Todavía hay un «no», y las otras respuestas no alcanzan a compensarlo.',
				almost: 'Ya no hay ningún «no», aunque quedan dudas. Prueba otra palanca.',
				ok: (n: number) => (n < 7 ? `Tres veces sí con ${n} palancas, y no hizo falta moverlas todas.` : 'Tres veces sí. Prueba a apagar algunas, que con menos también funciona.'),
				note: 'Es un ejemplo ilustrativo. A cada persona le pesan distinto las palancas, así que siempre hay que probar.'
			},
			en: {
				goal: 'Complete the customer service module',
				before: 'Before',
				levers: [
					['Desirability', 'Because the department asks for it', 'On Monday you handle your first real case'],
					['Visible progress', '0 of 40 pages', 'Three cases: you see which one you are on'],
					['Difficulty', 'One attempt only', 'You can repeat each case'],
					['Deadline', 'Before 30 June', 'Today, the first case: twelve minutes'],
					['Measurement', 'Assessed by the committee', 'You pass if the customer knows what comes next'],
					['Agency', 'In the order given', 'You choose which case to start with'],
					['Effort', 'Read all 40 pages', 'You read only what the case needs']
				],
				qs: ['Can I do it?', 'Do I care?', 'Is it worth the cost?'],
				a: ['No', 'Maybe', 'Yes'],
				none: 'Three times no. This is staying put until the last day.',
				some: 'There is still a “no”, and the other answers can’t make up for it.',
				almost: 'There is no “no” left, although some doubts remain. Try another lever.',
				ok: (n: number) => (n < 7 ? `Three times yes with ${n} levers, and you didn’t need to move them all.` : 'Three times yes. Try switching some off, because it works with fewer too.'),
				note: 'This is an illustrative example. The levers weigh differently for each person, so you always have to test.'
			}
		}[lang]
	);
	/* aporte de cada palanca a [puedo, me importa, vale] */
	const W = [[0, 2, 0], [1, 0, 1], [1, 0, 0], [0, 0, 1], [1, 0, 0], [0, 1, 0], [0, 0, 1]];
	let on = $state<boolean[]>(Array(7).fill(false));
	const sums = $derived([0, 1, 2].map((q) => Math.min(2, W.reduce((n, w, i) => n + (on[i] ? w[q] : 0), 0))));
	const n = $derived(on.filter(Boolean).length);
	const won = $derived(sums.every((s) => s === 2));
	const msg = $derived(won ? t.ok(n) : n === 0 ? t.none : sums.some((s) => s === 0) ? t.some : t.almost);
	function flip(i: number) {
		on[i] = !on[i];
		if ([0, 1, 2].every((q) => W.reduce((k, w, j) => k + (on[j] ? w[q] : 0), 0) >= 2)) ondone?.();
	}
</script>

<div class="lb">
	<p class="lb-title">{t.goal}</p>
	<div class="wrap">
		<ul class="levers">
			{#each t.levers as [name, off, good], i}
				<li>
					<button type="button" role="switch" aria-checked={on[i]} onclick={() => flip(i)}>
						<i aria-hidden="true"></i>
						<span><small>{name}</small>{#key on[i]}<b class="lb-pop">{on[i] ? good : off}</b>{/key}</span>
					</button>
				</li>
			{/each}
		</ul>
		<div class="face">
			<ul>
				{#each t.qs as q, i}
					<li class="s{sums[i]}"><span>{q}</span>{#key sums[i]}<strong class="lb-pop">{t.a[sums[i]]}</strong>{/key}</li>
				{/each}
			</ul>
			<p class="msg" class:won aria-live="polite">{msg}</p>
		</div>
	</div>
	<p class="lb-note">{t.note}</p>
</div>

<style>
	.wrap {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
		gap: clamp(1rem, 3vw, 2.2rem);
		margin-top: var(--s-sm);
		align-items: center;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.levers {
		display: grid;
		gap: 0.35rem;
	}
	.levers button {
		width: 100%;
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 0.55rem 0.7rem;
		border: 0;
		border-radius: var(--r-sm);
		background: #f6f4fb;
		color: inherit;
		font: inherit;
		text-align: left;
		cursor: pointer;
	}
	.levers button:hover {
		background: #ece8f7;
	}
	.levers i {
		flex: none;
		position: relative;
		width: 2.5rem;
		height: 1.45rem;
		border-radius: 1rem;
		background: #c9c2de;
		transition: background var(--d-fast);
	}
	.levers i::after {
		content: '';
		position: absolute;
		top: 0.2rem;
		left: 0.2rem;
		width: 1.05rem;
		height: 1.05rem;
		border-radius: 50%;
		background: #fff;
		transition: transform var(--d-base) var(--e-spring, ease);
	}
	[aria-checked='true'] i {
		background: var(--c-ember);
	}
	[aria-checked='true'] i::after {
		transform: translateX(1.05rem);
	}
	small {
		display: block;
		font-size: var(--t-xs);
		color: var(--c-ink-soft);
	}
	.levers b {
		display: block;
		font-weight: 500;
		font-size: var(--t-sm);
		line-height: 1.35;
	}
	[aria-checked='true'] b {
		font-weight: 600;
		color: var(--c-ember-lift);
	}
	.face li {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.8rem 0;
		border-bottom: 1px solid var(--c-rule);
		line-height: 1.3;
	}
	.face strong {
		font-family: var(--f-display);
		font-size: var(--t-xl);
		color: var(--c-ink-soft);
	}
	.face .s2 strong {
		color: var(--c-ember);
	}
	.msg {
		min-height: 4.8em;
		padding-top: var(--s-sm);
	}
	.msg.won {
		font-weight: 600;
	}
	@media (max-width: 720px) {
		.wrap {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
