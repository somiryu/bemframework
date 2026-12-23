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
					0: 'La gente lo hace por los demás. Con un premio se vuelve una tarea y pierde el sentido. Muéstrale a quién le sirvió.',
					1: 'Si la acción pide criterio, el premio empuja a la gente a la respuesta rápida. Prueba con retos y con feedback sobre la calidad.',
					2: 'El premio va perdiendo fuerza y después te toca subirlo. Hazlo más corto, o diseña una razón que dure más que él.',
					3: 'La gente va a mejorar el número y se va a olvidar del trabajo. Antes de poner un premio, cambia lo que cuentas.',
					4: 'Si le pagas a alguien por lo que ya le gusta, puede dejar de gustarle. Pregunta por qué lo disfruta y cuida eso.'
				} as Record<number, string>,
				yes: 'Esta tarea aguanta un premio. Piensa desde ahora por qué seguiría la gente cuando se acabe, y avisa desde el comienzo que se va a acabar.',
				note: 'Úsalo para conversar con tu equipo. La decisión sigue siendo de ustedes.'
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
					0: 'People do it for others. With a prize it turns into a task and loses its meaning. Show them who it helped.',
					1: 'If the action calls for judgement, a prize pushes people to the quick answer. Try challenges and feedback on quality.',
					2: 'The prize loses strength and then you have to raise it. Make it shorter, or design a reason that outlasts it.',
					3: 'People will improve the number and forget about the work. Before putting a prize on it, change what you count.',
					4: 'If you pay someone for what they already like, they may stop liking it. Ask why they enjoy it and look after that.'
				} as Record<number, string>,
				yes: 'This task can take a prize. Start thinking now about why people would go on when it ends, and tell them from the start that it will end.',
				note: 'Use it to talk it over with your team. The decision is still yours.'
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
