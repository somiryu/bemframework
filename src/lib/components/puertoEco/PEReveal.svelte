<script lang="ts">
	// Revelación de un caso: reparto real de la sala, dato del estudio si lo hay e
	// histograma de apuestas por deciles. Sin puntos, sin ranking.
	import CountUp from './CountUp.svelte';

	let {
		reveal,
		mineAnswer = null,
		histogram = 'all',
		delay = 0
	}: {
		/** Segundos de espera antes de que arranquen las animaciones (cuenta regresiva). */
		delay?: number;
		reveal: any;
		/** Opción que eligió la persona (solo celular). */
		mineAnswer?: number | null;
		/** 'all': un histograma por opción (proyector). 'mine': solo el de la opción elegida. */
		histogram?: 'all' | 'mine';
	} = $props();

	const at = (i: number, extra = 0) => `--d:${(delay + i * 0.18 + extra).toFixed(2)}s`;
	const hasRef = $derived(!!reveal.referencePct);
	const maxH = $derived(Math.max(1, ...reveal.histogram.flat()));
	const DECILES = ['0–10', '11–20', '21–30', '31–40', '41–50', '51–60', '61–70', '71–80', '81–90', '91–100'];
</script>

<div class="rv" class:wide={histogram === 'all'}>
	{#each reveal.options as o, i}
		<div class="opt rise" style={at(i)} class:correct={reveal.correctOption === i} class:mine={mineAnswer === i}>
			<div class="head">
				<span class="letter">{o.id.toUpperCase()}</span>
				<span class="lbl">{o.label}</span>
				{#if reveal.correctOption === i}<span class="tag ok popin" style={at(i, 0.9)}>Respuesta del estudio</span>{/if}
				{#if mineAnswer === i}<span class="tag rev popin" style={at(i, 0.5)}>Tu elección</span>{/if}
			</div>
			<div class="bars">
				<div class="line">
					<span class="who">Sala</span>
					<div class="bar"><i class="growx" style="width:{reveal.roomPct[i]}%;{at(i, 0.3)}"></i></div>
					<b><CountUp value={reveal.roomPct[i]} delay={delay + i * 0.18 + 0.3} suffix=" %" /></b>
				</div>
				{#if hasRef}
					<div class="line study">
						<span class="who">Estudio</span>
						<div class="bar"><i class="growx" style="width:{reveal.referencePct[i]}%;{at(i, 0.5)}"></i></div>
						<b><CountUp value={reveal.referencePct[i]} delay={delay + i * 0.18 + 0.5} suffix=" %" /></b>
					</div>
				{/if}
			</div>
			{#if histogram === 'all' || mineAnswer === i}
				<div class="hist" role="img" aria-label="Histograma de apuestas para la opción {o.id.toUpperCase()}">
					{#each reveal.histogram[i] as n, d}
						<div class="col" title="{DECILES[d]} %: {n}">
							<i class="growy" style="height:{(100 * n) / maxH}%;--d:{(delay + i * 0.18 + 0.6 + d * 0.05).toFixed(2)}s"></i>
							<small>{d === 0 ? '0' : d === 9 ? '100' : ''}</small>
						</div>
					{/each}
				</div>
			{/if}
		</div>
	{/each}
	<p class="muted note">
		{reveal.n} {reveal.n === 1 ? 'respuesta' : 'respuestas'} · {reveal.bettors}
		{reveal.bettors === 1 ? 'apuesta' : 'apuestas'}. Las columnas muestran cuántas apuestas cayeron en cada tramo de 10 puntos.
	</p>
</div>

<style>
	.rv {
		display: grid;
		gap: 0.9em;
	}
	.opt {
		display: grid;
		gap: 0.4em;
		padding: 0.6em 0.8em;
		border: 1px solid var(--line);
		border-radius: 0.5em;
		background: var(--panel);
	}
	.wide .opt {
		grid-template-columns: 1fr 1fr;
		align-items: center;
		gap: 0.4em 1.4em;
		padding: 0.8em 1.1em;
	}
	.wide .head {
		grid-column: 1 / -1;
	}
	.wide {
		gap: 0.9em;
	}
	.wide .hist {
		height: 3em;
	}
	.opt.correct {
		border-color: var(--brass);
	}
	.opt.mine {
		box-shadow: inset 3px 0 0 var(--steel);
	}
	.head {
		display: flex;
		align-items: center;
		gap: 0.6em;
		flex-wrap: wrap;
	}
	.lbl {
		font-weight: 600;
	}
	.line {
		display: grid;
		grid-template-columns: 4.2em 1fr 3.4em;
		align-items: center;
		gap: 0.6em;
	}
	.line b {
		text-align: right;
		font-family: var(--f-mono);
		font-weight: 500;
	}
	.who {
		font-size: 0.8em;
		color: var(--muted);
	}
	.study .bar > i {
		background: var(--steel);
	}
	.hist {
		display: grid;
		grid-template-columns: repeat(10, 1fr);
		gap: 3px;
		height: 3.4em;
		align-items: end;
	}
	.col {
		position: relative;
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		align-items: stretch;
	}
	.col i {
		display: block;
		background: color-mix(in srgb, var(--brass) 70%, transparent);
		border-radius: 2px 2px 0 0;
		min-height: 2px;
	}
	.col small {
		font-size: 0.6em;
		color: var(--faint);
		text-align: center;
		height: 1.2em;
	}
	.note {
		font-size: 0.8em;
	}
</style>
