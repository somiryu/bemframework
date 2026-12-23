<!-- El ciclo de seis etapas del modelo de aprendizaje BEM, con un ejemplo de ventas. -->
<script lang="ts">
	let { lang, ondone }: { lang: 'es' | 'en'; ondone?: () => void } = $props();
	const t = $derived(
		{
			es: {
				who: ['El sistema', 'La persona'],
				ex: 'En el ejemplo',
				make: 'Lo que se diseña',
				next: 'Siguiente etapa',
				again: 'Otra vuelta, con el estado nuevo',
				lap: (n: number) => `Vuelta ${n}`,
				st: [
					['Meta', 0, 'El cliente acaba de decir que es caro. Tu meta: que siga la conversación.', 'Un objetivo cercano y la información para entender en qué punto está.'],
					['Llamado a la acción', 0, 'El cliente mira la puerta. Tienes que decir algo ya.', 'Una presión o una invitación a decidir. Puede ser una orden, aunque hay opciones mejores.'],
					['Lo que piensa', 1, '¿Defiendo el precio, pregunto o bajo la oferta?', 'Opciones que valga la pena comparar. Esta etapa el sistema no la ve.'],
					['Lo que hace', 1, 'Escoge preguntar: «¿Caro frente a qué?»', 'Una acción que deje evidencia, porque es lo único que vas a poder evaluar.'],
					['La evaluación', 0, 'El sistema revisa si la respuesta abre o cierra la conversación.', 'Una regla clara, igual para todos.'],
					['Feedback y cambio de estado', 0, 'El cliente se sienta y cuenta con quién lo compara. Ahora sabes algo que no sabías.', 'Una señal que explique el resultado y deje el tablero distinto.']
				] as [string, number, string, string][]
			},
			en: {
				who: ['The system', 'The person'],
				ex: 'In the example',
				make: 'What you design',
				next: 'Next stage',
				again: 'Another turn, from the new state',
				lap: (n: number) => `Turn ${n}`,
				st: [
					['Goal', 0, 'The client has just said it is expensive. Your goal: keep the conversation going.', 'A nearby objective and the information to understand where things stand.'],
					['Call to action', 0, 'The client glances at the door. You have to say something now.', 'A pressure or an invitation to decide. It can be an order, although there are better options.'],
					['What they think', 1, 'Do I defend the price, ask a question or lower the offer?', 'Options worth comparing. The system can’t see this stage.'],
					['What they do', 1, 'They choose to ask: “Expensive compared with what?”', 'An action that leaves evidence, because it is the only thing you will be able to assess.'],
					['The assessment', 0, 'The system checks whether the answer opens or closes the conversation.', 'A clear rule, the same for everyone.'],
					['Feedback and change of state', 0, 'The client sits down and says who they are comparing you with. You now know something you didn’t.', 'A signal that explains the result and leaves the board different.']
				] as [string, number, string, string][]
			}
		}[lang]
	);
	let i = $state(0);
	let lap = $state(1);
	const pos = (k: number) => {
		const a = (k / 6) * Math.PI * 2 - Math.PI / 2;
		return [150 + 108 * Math.cos(a), 150 + 108 * Math.sin(a)];
	};
	function next() {
		if (i === 5) {
			lap++;
			i = 0;
		} else i++;
		if (i === 5) ondone?.();
	}
</script>

<div class="lb wrap">
	<div class="ring">
		<svg viewBox="0 0 300 300" aria-hidden="true">
			<circle cx="150" cy="150" r="108" class="track" />
			<circle cx="150" cy="150" r="108" class="run" pathLength="6" stroke-dasharray="{i} 6" transform="rotate(-90 150 150)" />
		</svg>
		<p class="lap"><strong>{t.lap(lap)}</strong><span>{t.who[t.st[i][1]]}</span></p>
		{#each t.st as s, k}
			{@const [x, y] = pos(k)}
			<button type="button" class:person={s[1] === 1} aria-pressed={i === k} aria-label={s[0]} style="left:{x / 3}%;top:{y / 3}%" onclick={() => ((i = k), k === 5 && ondone?.())}>{k + 1}</button>
		{/each}
	</div>
	<div class="txt" aria-live="polite">
		{#key i}
			<div class="lb-pop">
				<p class="lb-small">{t.who[t.st[i][1]]}</p>
				<p class="name">{i + 1}. {t.st[i][0]}</p>
				<p><small>{t.ex}</small>{t.st[i][2]}</p>
				<p><small>{t.make}</small>{t.st[i][3]}</p>
			</div>
		{/key}
		<button type="button" class="lb-btn" onclick={next}>{i === 5 ? t.again : t.next}</button>
	</div>
</div>

<style>
	.wrap {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
		gap: clamp(1rem, 4vw, 3rem);
		align-items: center;
	}
	.ring {
		position: relative;
		width: min(100%, 21rem);
		margin-inline: auto;
	}
	svg {
		display: block;
		width: 100%;
	}
	circle {
		fill: none;
		stroke-width: 8;
	}
	.track {
		stroke: #e3ddf2;
	}
	.run {
		stroke: var(--c-ember);
		transition: stroke-dasharray 420ms var(--e-out);
	}
	.lap {
		position: absolute;
		inset: 0;
		display: grid;
		place-content: center;
		text-align: center;
		color: var(--c-ink-mid);
		font-size: var(--t-sm);
	}
	.lap strong {
		font-family: var(--f-display);
		font-size: var(--t-xl);
		color: var(--c-ink);
	}
	button:not(.lb-btn) {
		position: absolute;
		width: 3.2rem;
		height: 3.2rem;
		transform: translate(-50%, -50%);
		border: 3px solid var(--c-ember);
		border-radius: var(--r-sm);
		background: var(--c-surface);
		color: var(--c-ember-lift);
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-md);
		cursor: pointer;
		transition: transform var(--d-fast);
	}
	button.person {
		border-radius: 50%;
	}
	button:not(.lb-btn):hover {
		transform: translate(-50%, -50%) scale(1.07);
	}
	button[aria-pressed='true'] {
		background: var(--c-ember);
		color: #fff;
	}
	.txt > div {
		min-height: 17rem;
	}
	.name {
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-xl);
		line-height: 1.2 !important;
		margin-bottom: 0.9rem !important;
	}
	.txt p + p {
		margin-bottom: 0.8rem;
	}
	small {
		display: block;
		font-size: var(--t-xs);
		color: var(--c-ink-soft);
	}
	@media (max-width: 760px) {
		.wrap {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
