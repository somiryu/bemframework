<!-- El mismo esfuerzo visto en una tabla general y en una liga de pares. Datos inventados. -->
<script lang="ts">
	let { lang, ondone }: { lang: 'es' | 'en'; ondone?: () => void } = $props();
	const t = $derived(
		{
			es: {
				cols: ['Tabla general', 'Liga de pares'],
				sub: ['240 personas, desde siempre', 'Cinco personas de nivel parecido, esta temporada'],
				go: 'Esforzarme esta semana',
				week: (n: number) => (n ? `Semana ${n} de 3. Ganaste 120 puntos cada semana.` : 'Todavía no empiezas.'),
				you: 'Nico (tú)',
				says: [
					['Vas en el puesto 214.', 'Vas quinto. Te faltan 90 puntos para el cuarto.'],
					['Subiste al 211. Te faltan 9.260 para el primero.', 'Pasaste a Iván. El tercer puesto está a 70 puntos.'],
					['Subiste al 209. La distancia con el primero creció.', 'Eres tercero. Sara te lleva 60 puntos.'],
					['Vas en el 206. Con este ritmo no llegas nunca.', 'Eres segundo. La próxima semana puede cambiar todo.']
				],
				end: 'Hiciste exactamente lo mismo en las dos. Con la primera dan ganas de rendirse, y con la segunda ya sabes qué hacer el lunes.',
				reset: 'Reiniciar'
			},
			en: {
				cols: ['General board', 'Peer league'],
				sub: ['240 people, all time', 'Five people of a similar level, this season'],
				go: 'Put in the effort this week',
				week: (n: number) => (n ? `Week ${n} of 3. You earned 120 points each week.` : 'You haven’t started yet.'),
				you: 'Nico (you)',
				says: [
					['You are number 214.', 'You are fifth, 90 points behind fourth.'],
					['You climbed to 211. You are 9,260 behind first place.', 'You passed Iván. Third place is 70 points away.'],
					['You climbed to 209. The gap with first place grew.', 'You are third. Sara is 60 points ahead.'],
					['You are number 206. At this pace you will never get there.', 'You are second. Next week could change everything.']
				],
				end: 'You did exactly the same in both. The first makes you want to give up, and with the second you already know what to do on Monday.',
				reset: 'Restart'
			}
		}[lang]
	);
	let w = $state(0);
	const f = (n: number) => n.toLocaleString(lang);
	const nico = $derived(140 + 120 * w);
	const RANK = [214, 211, 209, 206];
	/* general: los de arriba ganan más por semana; liga: ritmos parecidos */
	const general = $derived([
		{ pos: 1, n: 'Rita', p: 9390 + 130 * w },
		{ pos: 2, n: 'Omar', p: 9105 + 125 * w },
		{ pos: 3, n: 'Lía', p: 8870 + 120 * w },
		{ pos: 0, n: '', p: 0 },
		{ pos: RANK[w], n: t.you, p: nico, me: true }
	]);
	const PEERS: [string, number[]][] = [
		['Alma', [420, 480, 530, 560]],
		['Sara', [360, 400, 440, 470]],
		['Beto', [290, 330, 365, 400]],
		['Iván', [230, 250, 280, 310]]
	];
	const league = $derived(
		[...PEERS.map(([n, p]) => ({ n, p: p[w], me: false })), { n: t.you, p: nico, me: true }].sort((a, b) => b.p - a.p)
	);
	function go() {
		if (w < 3) w++;
		if (w === 3) ondone?.();
	}
</script>

<div class="lb">
	<div class="lb-grid">
		<section>
			<p class="lb-title">{t.cols[0]}</p>
			<p class="lb-small">{t.sub[0]}</p>
			<ol>
				{#each general as r}
					{#if r.pos}<li class:me={r.me}><span class="u-nums">{r.pos}</span><b>{r.n}</b><span class="u-nums">{f(r.p)}</span></li>{:else}<li class="gap" aria-hidden="true">⋮</li>{/if}
				{/each}
			</ol>
			<p class="say" aria-live="polite">{t.says[w][0]}</p>
		</section>
		<section>
			<p class="lb-title">{t.cols[1]}</p>
			<p class="lb-small">{t.sub[1]}</p>
			<ol>
				{#each league as r, i (r.me ? 'me' : r.n)}<li class:me={r.me}><span class="u-nums">{i + 1}</span><b>{r.n}</b><span class="u-nums">{f(r.p)}</span></li>{/each}
			</ol>
			<p class="say" aria-live="polite">{t.says[w][1]}</p>
		</section>
	</div>
	<div class="ctl">
		{#if w < 3}<button type="button" class="lb-btn" onclick={go}>{t.go}</button>{:else}<button type="button" class="lb-btn lb-btn--soft" onclick={() => (w = 0)}>{t.reset}</button>{/if}
		<p class="lb-small">{t.week(w)}</p>
	</div>
	{#if w === 3}<div class="lb-out lb-pop"><p>{t.end}</p></div>{/if}
</div>

<style>
	section {
		padding: clamp(0.9rem, 2.5vw, 1.4rem);
		border-radius: var(--r-sm);
		background: #f6f4fb;
	}
	ol {
		list-style: none;
		margin: 0.9rem 0;
		padding: 0;
		display: grid;
		gap: 0.3rem;
	}
	li {
		display: grid;
		grid-template-columns: 2.6rem minmax(0, 1fr) auto;
		align-items: center;
		min-height: 2.6rem;
		padding: 0.35rem 0.8rem;
		border-radius: 6px;
		background: var(--c-surface);
		font-size: var(--t-sm);
	}
	li b {
		font-weight: 500;
	}
	.me {
		background: var(--c-ember);
		color: #fff;
	}
	.me b {
		color: inherit;
		font-weight: 700;
	}
	.gap {
		display: block;
		text-align: center;
		background: none;
		color: var(--c-ink-soft);
	}
	.say {
		min-height: 3.2em;
		font-weight: 600;
	}
	.ctl {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem 1.2rem;
		margin-top: var(--s-md);
	}
</style>
