<!-- Dos puntos de ventaja, siempre. Lo que cambia es el total. -->
<script lang="ts">
	let { lang, ondone }: { lang: 'es' | 'en'; ondone?: () => void } = $props();
	const t = $derived(
		{
			es: {
				range: 'Puntos que lleva Luna',
				ten: 'Multiplicar todo por diez',
				pct: (p: string) => `Mateo lleva un ${p} % más`,
				say: ['«Me dobla. No lo alcanzo»', '«Va lejos»', '«Va adelante»', '«Estamos empatados»'],
				note: ['La misma ventaja se siente enorme al comienzo. Van parejos, y Luna ya cree que perdió en el primer minuto.', 'La brecha todavía pesa. Aquí le ayudaría más ver cuánto le falta que ver quién va primero.', 'La diferencia empieza a parecer alcanzable.', 'A estas alturas dos puntos ya no dicen nada, y cualquiera de los dos puede ganar.'],
				x10: 'Todo creció diez veces y se siente igual, porque la proporción es la misma.'
			},
			en: {
				range: 'Points Luna has',
				ten: 'Multiply everything by ten',
				pct: (p: string) => `Mateo has ${p}% more`,
				say: ['“He has double. I can’t catch up”', '“He’s far ahead”', '“He’s ahead”', '“We’re level”'],
				note: ['The same lead feels huge at the start. They are level, and Luna already thinks she lost in the first minute.', 'The gap still weighs. Here it would help her more to see how far she has to go than to see who is first.', 'The difference starts to look reachable.', 'By now two points say nothing, and either of them can win.'],
				x10: 'Everything grew tenfold and it feels the same, because the proportion is the same.'
			}
		}[lang]
	);
	let luna = $state(2);
	let ten = $state(false);
	const k = $derived(ten ? 10 : 1);
	const pct = $derived((2 / luna) * 100);
	const lvl = $derived(pct >= 66 ? 0 : pct >= 25 ? 1 : pct >= 9 ? 2 : 3);
	const f = (n: number) => n.toLocaleString(lang);
</script>

<div class="lb">
	<div class="bars">
		<p><span>Mateo</span><i class="m"></i><strong class="u-nums">{f((luna + 2) * k)}</strong></p>
		<p><span>Luna</span><i style="--w:{(luna / (luna + 2)) * 100}%"></i><strong class="u-nums">{f(luna * k)}</strong></p>
	</div>
	<label class="rng"><span>{t.range}</span><input type="range" min="2" max="60" bind:value={luna} oninput={() => luna >= 45 && ondone?.()} aria-valuetext={`${luna * k}`} /></label>
	<label class="chk"><input type="checkbox" bind:checked={ten} /> {t.ten}</label>
	<div class="lb-out" aria-live="polite">
		<strong>{t.say[lvl]}</strong>
		<p class="lb-small">{t.pct(pct.toLocaleString(lang, { maximumFractionDigits: 0 }))}</p>
		<p class="txt">{ten ? t.x10 : t.note[lvl]}</p>
	</div>
</div>

<style>
	.bars {
		display: grid;
		gap: 0.8rem;
	}
	.bars p {
		display: grid;
		grid-template-columns: 4rem minmax(0, 1fr) 3.4rem;
		align-items: center;
		gap: 0.8rem;
	}
	.bars i {
		height: 2.4rem;
		width: var(--w, 100%);
		border-radius: 4px;
		background: var(--c-ember);
		transition: width 160ms linear;
	}
	.bars .m {
		background: #a99ccf;
	}
	.bars strong {
		font-family: var(--f-display);
		font-size: var(--t-lg);
		text-align: right;
	}
	.rng {
		display: grid;
		gap: 0.4rem;
		margin-top: var(--s-md);
		font-size: var(--t-sm);
	}
	input[type='range'] {
		width: 100%;
		height: 2rem;
		accent-color: var(--c-ember);
	}
	.chk {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		min-height: 2.75rem;
		font-size: var(--t-sm);
		cursor: pointer;
	}
	.chk input {
		width: 1.2rem;
		height: 1.2rem;
		accent-color: var(--c-ember);
	}
	.txt {
		margin-top: 0.6rem !important;
		min-height: 3.2em;
	}
	@media (max-width: 480px) {
		.txt {
			min-height: 6.2em;
		}
	}
</style>
