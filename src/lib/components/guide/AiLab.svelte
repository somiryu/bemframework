<!-- Tres formas de anunciar la misma herramienta y lo que oye cada persona. -->
<script lang="ts">
	let { lang, ondone }: { lang: 'es' | 'en'; ondone?: () => void } = $props();
	const t = $derived(
		{
			es: {
				ask: '¿Cómo la presentas?',
				say: [
					'«Hace en diez minutos lo que hoy toma dos días.»',
					'«Es obligatoria desde el lunes. Habrá una tabla con quién la usa más.»',
					'«El sistema propone y ustedes deciden. Probémosla con tres casos viejos.»'
				],
				who: ['Dora, analista desde hace doce años', 'Leo, llegó hace dos meses', 'Marta, dirige el equipo'],
				hear: [
					['«Entonces, ¿qué queda de lo que sé hacer?»', '«Voy a aprender a apretar un botón.»', '«¿Y quién responde si se equivoca?»'],
					['«La abro todas las mañanas para que cuente y sigo con mi método.»', '«Hago veinte consultas seguidas y subo en la tabla.»', '«El informe dice que todos la usan.»'],
					['«En el caso dos se equivocó, y yo sé por qué.»', '«Dora me mostró qué revisar.»', '«Ya sabemos para qué sirve y para qué no.»']
				],
				res: [
					['Dicen que sí y nada cambia', 'El beneficio es real, pero lo contaste como algo que les quitan. Nadie sabe qué papel le queda.'],
					['Mucho uso, poco cambio', 'Premiaste la actividad, así que ahora tienes mucha actividad. El tablero está en verde y el trabajo sigue igual.'],
					['Hay de qué hablar', 'Cada persona conserva su criterio y gana una tarea nueva, que es juzgar a la herramienta. Eso no garantiza que la adopten, pero ya están conversando sobre lo que importa.']
				],
				note: 'La situación y los personajes son inventados. Tómalo como una hipótesis para probar en un piloto.'
			},
			en: {
				ask: 'How do you introduce it?',
				say: [
					'“It does in ten minutes what takes two days today.”',
					'“It is mandatory from Monday. There will be a board showing who uses it most.”',
					'“The system proposes and you decide. Let’s test it on three old cases.”'
				],
				who: ['Dora, an analyst for twelve years', 'Leo, joined two months ago', 'Marta, leads the team'],
				hear: [
					['“So what is left of what I know how to do?”', '“I’ll be learning to press a button.”', '“And who answers when it’s wrong?”'],
					['“I open it every morning so it counts, then use my own method.”', '“I run twenty queries in a row and climb the board.”', '“The report says everyone is using it.”'],
					['“It got case two wrong, and I know why.”', '“Dora showed me what to check.”', '“Now we know what it is good for and what it isn’t.”']
				],
				res: [
					['They say yes and nothing changes', 'The benefit is real, but you told it as something being taken from them. Nobody knows what role is left for them.'],
					['A lot of use, little change', 'You gave prizes for activity, so now you have plenty of activity. The dashboard is green and the work is the same.'],
					['There is something to talk about', 'Everyone keeps their judgement and gains a new task, which is judging the tool. That doesn’t guarantee they will adopt it, but they are already talking about what matters.']
				],
				note: 'The situation and the characters are made up. Take it as a hypothesis to test in a pilot.'
			}
		}[lang]
	);
	let c = $state(0);
	const TONE = ['#7a6bbd', '#5fc06c', '#f8b45f'];
</script>

<div class="lb">
	<p class="lb-title">{t.ask}</p>
	<div class="says">
		{#each t.say as s, i}<button type="button" class="lb-opt" aria-pressed={c === i} onclick={() => ((c = i), i === 2 && ondone?.())}>{s}</button>{/each}
	</div>
	<div aria-live="polite">
		<ul>
			{#each t.who as w, i}
				<li>
					<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="20" r="12" fill={TONE[i]} /><path d="M6 58c0-15 10-23 24-23s24 8 24 23z" fill={TONE[i]} /></svg>
					<div>
						{#key c}<p class="lb-pop bubble" style="animation-delay:{i * 140}ms">{t.hear[c][i]}</p>{/key}
						<p class="lb-small">{w}</p>
					</div>
				</li>
			{/each}
		</ul>
		<div class="lb-out"><strong>{t.res[c][0]}</strong><p>{t.res[c][1]}</p></div>
	</div>
	<p class="lb-note">{t.note}</p>
</div>

<style>
	.says {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.6rem;
		margin-block: 0.7rem var(--s-md);
	}
	.says .lb-opt {
		font-size: var(--t-base);
		padding: 0.9rem 1rem;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
	}
	li {
		display: grid;
		grid-template-columns: 3rem minmax(0, 1fr);
		gap: 0.7rem;
		align-items: start;
	}
	li svg {
		width: 3rem;
	}
	.bubble {
		padding: 0.7rem 0.9rem;
		border-radius: 4px 14px 14px 14px;
		background: #ece8f7;
		font-size: var(--t-sm);
		min-height: 5.6em;
		animation-fill-mode: backwards;
	}
	li .lb-small {
		margin-top: 0.4rem;
		font-size: var(--t-xs);
	}
	.lb-out p {
		margin-top: 0.3rem;
	}
	@media (max-width: 860px) {
		.says,
		ul {
			grid-template-columns: minmax(0, 1fr);
		}
		.bubble {
			min-height: 0;
		}
	}
</style>
