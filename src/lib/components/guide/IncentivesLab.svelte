<!-- Cinco preguntas para saber si una acción admite premio. Responde quien visita. -->
<script lang="ts">
	let { lang, ondone }: { lang: 'es' | 'en'; ondone?: () => void } = $props();
	const t = $derived(
		{
			es: {
				pick: 'La acción',
				acts: ['Registrar las visitas del día', 'Avisar de un accidente en la vía', 'Proponer una mejora al proceso', 'Responder una duda en el foro'],
				qs: [
					'¿La gente la haría sólo por ayudar a otros?',
					'¿Es repetitiva y se hace casi siempre igual?',
					'¿El programa dura pocas semanas (ocho o menos)?',
					'¿Alguien podría subir el número sin hacer lo que importa?',
					'¿Ya hay gente que la hace por gusto?'
				],
				yn: ['Sí', 'No'],
				head: { never: 'No la premies', no: 'Todavía no', yes: 'Sí, con fecha de salida', wait: 'Responde las cinco preguntas' },
				why: {
					0: 'Es un gesto por los demás. Un premio lo convierte en una tarea y le quita el sentido. Muestra a quién le sirvió.',
					1: 'Si pide criterio, el premio empuja a la respuesta rápida. Usa retos y retroalimentación sobre la calidad.',
					2: 'Un premio pierde fuerza con el tiempo y después hay que subirlo. Acórtalo, o diseña un motivo que dure más que él.',
					3: 'La gente va a mejorar el número, no el trabajo. Cambia lo que se cuenta antes de premiarlo.',
					4: 'Pagar por algo que ya gusta puede apagar ese gusto. Pregunta qué lo hace agradable y protégelo.'
				} as Record<number, string>,
				yes: 'La tarea lo admite. Decide desde ahora qué va a sostener la conducta cuando el premio termine, y anúncialo desde el principio.',
				note: 'Es una lectura para conversar con tu equipo, no un veredicto.'
			},
			en: {
				pick: 'The action',
				acts: ['Logging the day’s visits', 'Reporting an accident on the road', 'Suggesting a process improvement', 'Answering a question on the forum'],
				qs: [
					'Would people do it just to help others?',
					'Is it repetitive and done almost the same way each time?',
					'Does the programme last a few weeks (eight or fewer)?',
					'Could someone raise the number without doing what matters?',
					'Are there people who already do it because they like it?'
				],
				yn: ['Yes', 'No'],
				head: { never: 'Don’t attach a prize', no: 'Not yet', yes: 'Yes, with an end date', wait: 'Answer the five questions' },
				why: {
					0: 'It is a gesture towards others. A prize turns it into a task and takes its meaning away. Show who it helped.',
					1: 'If it calls for judgement, a prize pushes people to the quick answer. Use challenges and feedback on quality.',
					2: 'A prize loses strength over time and then has to grow. Shorten it, or design a motive that outlasts it.',
					3: 'People will improve the number, not the work. Change what you count before you reward it.',
					4: 'Paying for something people already enjoy can switch off that enjoyment. Ask what makes it pleasant and protect it.'
				} as Record<number, string>,
				yes: 'The task allows it. Decide now what will sustain the behaviour when the prize ends, and say so from the start.',
				note: 'It is a reading to discuss with your team, not a verdict.'
			}
		}[lang]
	);
	const GOOD = [1, 0, 0, 1, 1]; // índice de la respuesta que permite premiar
	let act = $state(0);
	let ans = $state<(number | null)[]>([null, null, null, null, null]);
	const left = $derived(ans.filter((a) => a === null).length);
	const bad = $derived(ans.flatMap((a, i) => (a !== null && a !== GOOD[i] ? [i] : [])));
	const verdict = $derived(bad.includes(0) ? 'never' : left ? 'wait' : bad.length ? 'no' : 'yes');
	function set(i: number, v: number) {
		ans[i] = v;
		if (ans.every((a) => a !== null) || (i === 0 && v === 0)) ondone?.();
	}
	function choose(i: number) {
		act = i;
		ans = [null, null, null, null, null];
	}
</script>

<div class="lb">
	<p class="lb-title">{t.pick}</p>
	<div class="lb-opts acts">
		{#each t.acts as a, i}<button type="button" class="lb-opt" aria-pressed={act === i} onclick={() => choose(i)}>{a}</button>{/each}
	</div>
	<div class="wrap">
		<ol>
			{#each t.qs as q, i}
				<li>
					<span id={`iq${i}`}>{q}</span>
					<span class="yn" role="group" aria-labelledby={`iq${i}`}>
						{#each t.yn as w, v}<button type="button" class="lb-opt" aria-pressed={ans[i] === v} onclick={() => set(i, v)}>{w}</button>{/each}
					</span>
				</li>
			{/each}
		</ol>
		<div class="lb-out" aria-live="polite">
			<p class="lb-small">{t.acts[act]}</p>
			{#key verdict}<strong class="lb-pop">{t.head[verdict as keyof typeof t.head]}</strong>{/key}
			{#if verdict === 'yes'}<p class="gap">{t.yes}</p>{/if}
			{#each verdict === 'never' ? [0] : bad as i}<p class="gap">{t.why[i]}</p>{/each}
		</div>
	</div>
	<p class="lb-note">{t.note}</p>
</div>

<style>
	.acts {
		margin-block: 0.7rem var(--s-md);
	}
	.wrap {
		display: grid;
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
		gap: clamp(1rem, 3vw, 2rem);
	}
	ol {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.6rem 0;
		border-top: 1px solid var(--c-rule);
		font-size: var(--t-sm);
		line-height: 1.4;
	}
	.yn {
		flex: none;
		display: flex;
		gap: 0.35rem;
	}
	.yn .lb-opt {
		padding-inline: 0.8rem;
	}
	.lb-out {
		margin: 0;
		min-height: 15rem;
	}
	.gap {
		margin-top: 0.7rem !important;
		font-size: var(--t-sm);
	}
	@media (max-width: 720px) {
		.wrap {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
