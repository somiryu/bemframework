<!-- Criterios de elección del subframework de onboarding, en cuatro preguntas. -->
<script lang="ts">
	let { lang, ondone }: { lang: 'es' | 'en'; ondone?: () => void } = $props();
	const t = $derived(
		{
			es: {
				qs: [
					['¿Lo básico se descubre probando?', 'Sí, sin riesgo', 'No, hay muchas variables'],
					['¿Quién llega?', 'Gente nueva en el tema', 'Gente que cree dominarlo'],
					['¿Participar es voluntario?', 'Sí', 'No, es trabajo o nota'],
					['¿Equivocarse en el sistema real cuesta caro?', 'No mucho', 'Sí']
				],
				labels: ['Recorrido', 'Encuadre', 'Canal', 'La puerta'],
				route: {
					meseta: ['Un comienzo sin amenazas', 'Un espacio pequeño en el que ya puedes hacer de todo y nada sale mal. Después agregas una idea a la vez.', 'La primera pantalla de Super Mario Bros.'],
					unfold: ['Funciones que aparecen de a una', 'Una regla nueva por sesión o por semana, y sólo cuando la anterior ya les sale sin pensar.', 'Papers, Please entrega una regla nueva cada día.'],
					academy: ['Una academia antes de entrar', 'La gente practica con casos ficticios, dentro de la historia, antes de tocar el sistema real.', '']
				},
				frame: {
					id: ['Identidad primero', 'La persona escoge quién va a ser aquí, y así entiende para qué vino.', 'World of Warcraft empieza por crear tu personaje.'],
					diss: ['Una contradicción', 'Un caso que no se resuelve con su método de siempre. Le abre la pregunta sin que tengas que decirle que no sabe.', '']
				},
				chan: {
					env: ['El entorno enseña', 'Es casi imposible no usarlo bien la primera vez, y nadie tuvo que explicarlo.', 'En Plants vs. Zombies al principio sólo te alcanza para un girasol.'],
					help: ['Ayuda que aparece cuando hace falta', 'Aparece al rato, cuando la mayoría ya resolvió. Quien va bien nunca la ve.', 'RimWorld marca una lección como aprendida cuando la usas.']
				},
				skip: ' Quien demuestre que ya sabe puede saltársela.',
				must: ' Que nada de lo que pase aquí toque la nota, el sueldo ni la reputación.',
				door: ['Una puerta que se note', 'Decide qué va a hacer sola la persona para que puedas decir que ya entró. Dale su momento: que vea el sistema completo y escoja su primera meta.', 'En Fallout 3 se abre la puerta del refugio y aparece el mundo.'],
				eg: 'Un ejemplo:',
				note: 'La sacamos de analizar 72 videojuegos. Llevarla a tu contexto es una hipótesis, así que pruébala con cinco personas antes de construir.'
			},
			en: {
				qs: [
					['Can the basics be discovered by trying?', 'Yes, without risk', 'No, there are many variables'],
					['Who is arriving?', 'People new to the subject', 'People who think they know it'],
					['Is taking part voluntary?', 'Yes', 'No, it is work or a grade'],
					['Is a mistake in the real system expensive?', 'Not very', 'Yes']
				],
				labels: ['Route', 'Frame', 'Channel', 'The door'],
				route: {
					meseta: ['A start without threats', 'A small space where you can already do everything and nothing goes wrong. Then you add one idea at a time.', 'The first screen of Super Mario Bros.'],
					unfold: ['Features that appear one at a time', 'One new rule per session or week, and only once the previous one comes without thinking.', 'Papers, Please hands out one new rule each day.'],
					academy: ['An academy before going in', 'People practise with fictional cases, inside the story, before touching the real system.', '']
				},
				frame: {
					id: ['Identity first', 'People choose who they are going to be here, and that tells them why they came.', 'World of Warcraft starts by creating your character.'],
					diss: ['A contradiction', 'A case their usual method can’t solve. It opens the question without you having to tell them they don’t know.', '']
				},
				chan: {
					env: ['The environment teaches', 'It is almost impossible not to use it well the first time, and nobody had to explain it.', 'In Plants vs. Zombies you can only afford one sunflower at first.'],
					help: ['Help that appears when needed', 'It turns up after a while, once most people have solved it. Those doing well never see it.', 'RimWorld marks a lesson as learned when you use it.']
				},
				skip: ' Anyone who shows they already know can skip it.',
				must: ' Nothing that happens here should touch grades, pay or reputation.',
				door: ['A door people notice', 'Decide what the person will do alone so that you can say they are in. Give them their moment: let them see the whole system and choose their first goal.', 'In Fallout 3 the vault door opens and the world appears.'],
				eg: 'An example:',
				note: 'We drew it from an analysis of 72 video games. Taking it to your context is a hypothesis, so test it with five people before you build.'
			}
		}[lang]
	);
	let a = $state([0, 0, 0, 0]);
	const plan = $derived.by(() => {
		const r = a[3] ? t.route.academy : a[0] ? t.route.unfold : t.route.meseta;
		const f = a[1] ? t.frame.diss : t.frame.id;
		const c = a[0] ? t.chan.help : t.chan.env;
		return [r, [f[0], f[1] + (a[2] ? t.must : ''), f[2]], [c[0], c[1] + (a[1] ? t.skip : ''), c[2]], t.door];
	});
</script>

<div class="lb">
	<div class="qs">
		{#each t.qs as [q, ...o], i}
			<div role="group" aria-label={q}>
				<p class="q">{q}</p>
				<div class="lb-opts">
					{#each o as w, v}<button type="button" class="lb-opt" aria-pressed={a[i] === v} onclick={() => ((a[i] = v), ondone?.())}>{w}</button>{/each}
				</div>
			</div>
		{/each}
	</div>
	<ol class="plan" aria-live="polite">
		{#each plan as [h, d, eg], i}
			<li>
				<small>{t.labels[i]}</small>
				{#key h}<strong class="lb-pop">{h}</strong>{/key}
				<p>{d}</p>
				{#if eg}<p class="eg">{t.eg} {eg}</p>{/if}
			</li>
		{/each}
	</ol>
	<p class="lb-note">{t.note}</p>
</div>

<style>
	.qs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--s-sm) var(--s-lg);
	}
	.q {
		font-size: var(--t-sm);
		font-weight: 600;
		margin-bottom: 0.45rem;
	}
	.plan {
		list-style: none;
		margin: var(--s-lg) 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0 clamp(0.9rem, 2vw, 1.6rem);
	}
	.plan li {
		position: relative;
		padding-top: 1.7rem;
	}
	.plan li::before {
		content: '';
		position: absolute;
		top: 0.42rem;
		left: 0;
		right: calc(-1 * clamp(0.9rem, 2vw, 1.6rem));
		height: 3px;
		background: #cfc6e6;
	}
	.plan li:last-child::before {
		right: 0;
	}
	.plan li::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		width: 1rem;
		height: 1rem;
		border-radius: 50%;
		background: var(--c-ember);
	}
	.plan li:last-child::after {
		border-radius: 3px;
	}
	.plan small {
		color: var(--c-ink-soft);
		font-size: var(--t-xs);
	}
	.plan strong {
		display: block;
		font-family: var(--f-display);
		font-size: var(--t-md);
		line-height: 1.25;
		margin-block: 0.15rem 0.5rem;
	}
	.plan p {
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
	}
	.plan .eg {
		margin-top: 0.5rem;
		color: var(--c-ember-lift);
	}
	@media (max-width: 860px) {
		.plan {
			grid-template-columns: minmax(0, 1fr);
			gap: 1.2rem;
		}
		.plan li {
			padding: 0 0 0 1.8rem;
		}
		.plan li::before {
			top: 0.3rem;
			bottom: -1.5rem;
			left: 0.42rem;
			right: auto;
			width: 3px;
			height: auto;
		}
		.plan li:last-child::before {
			display: none;
		}
		.plan li::after {
			top: 0.2rem;
		}
	}
	@media (max-width: 620px) {
		.qs {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
