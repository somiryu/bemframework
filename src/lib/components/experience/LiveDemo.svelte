<!--
	Una ronda de «¿Quién tiene la cabeza?» en miniatura: votas en el celular y
	el proyector revela la sala. La sala es SIMULADA (se rotula) y se genera
	al azar en cada partida. Caso tomado del juego real.
-->
<script lang="ts">
	let { lang = 'es' }: { lang?: 'es' | 'en' } = $props();

	const PEOPLE = 24;
	let step = $state<'read' | 'wait' | 'show'>('read');
	let mine = $state<number | null>(null);
	let votes = $state<number[]>([]);
	let timers: ReturnType<typeof setTimeout>[] = [];

	const t = $derived(
		{
			es: {
				title: 'El laboratorio contaminado',
				story: 'Un viernes por la noche, Laura le pide a la IA un juego de escape de 50 minutos sobre estequiometría. En veinte minutos tiene la historia, cinco candados y una carta escrita con tinta invisible. El lunes arma el salón. Sus estudiantes piden repetirlo.',
				q: '¿Quién pensó de verdad?',
				o: ['Laura', 'Los dos', 'La máquina'],
				phone: 'Tu celular',
				screen: 'El proyector',
				waiting: 'Esperando los votos de la sala…',
				voted: 'Voto enviado. Mira el proyector.',
				yours: 'Tú',
				read: 'La lectura del diseñador',
				lens: 'La idea, la historia y la estructura salieron de la IA. Laura puso la ejecución, y fue impecable. Funcionó muy bien y aun así la cabeza fue de la máquina. Por eso este caso suele dividir al grupo.',
				ask: 'Ahora la sala habla: ¿qué tendría que haber decidido Laura para que la idea fuera suya?',
				again: 'Votar otra vez',
				sim: 'Sala simulada con 24 personas. En el juego real, los votos son de tu grupo.',
				idle: 'Vota para revelar la sala'
			},
			en: {
				title: 'The contaminated lab',
				story: 'One Friday night, Laura asks AI for a 50-minute escape game about stoichiometry. Twenty minutes later she has the story, five locks and a letter in invisible ink. On Monday she sets up the classroom. Her students ask to do it again.',
				q: 'Who really did the thinking?',
				o: ['Laura', 'Both', 'The machine'],
				phone: 'Your phone',
				screen: 'The projector',
				waiting: 'Waiting for the room to vote…',
				voted: 'Vote sent. Look at the projector.',
				yours: 'You',
				read: 'The designer’s reading',
				lens: 'The idea, the story and the structure came from AI. Laura did the execution, and it was flawless. It worked very well, and still the head was the machine’s. That is why this case tends to split the group.',
				ask: 'Now the room talks: what would Laura have needed to decide for the idea to be hers?',
				again: 'Vote again',
				sim: 'Simulated room of 24 people. In the real game, the votes come from your group.',
				idle: 'Vote to reveal the room'
			}
		}[lang]
	);

	function vote(i: number) {
		mine = i;
		votes = [];
		step = 'wait';
		const room: number[] = Array.from({ length: PEOPLE - 1 }, () => {
			const r = Math.random();
			return r < 0.3 ? 0 : r < 0.62 ? 1 : 2;
		});
		room.splice((Math.random() * room.length) | 0, 0, i);
		room.forEach((v, k) => timers.push(setTimeout(() => votes.push(v), 350 + k * 75)));
		timers.push(setTimeout(() => (step = 'show'), 350 + PEOPLE * 75 + 500));
	}
	function reset() {
		timers.forEach(clearTimeout);
		timers = [];
		mine = null;
		votes = [];
		step = 'read';
	}
	$effect(() => () => timers.forEach(clearTimeout));
	const count = (i: number) => votes.filter((v) => v === i).length;
</script>

<div class="demo">
	<div class="phone">
		<p class="tag">{t.phone}</p>
		<div class="phone__screen">
			<h3>{t.title}</h3>
			<p>{t.story}</p>
			<p class="q">{t.q}</p>
			<div class="opts">
				{#each t.o as o, i}
					<button type="button" disabled={mine !== null} class:is-mine={mine === i} onclick={() => vote(i)}>{o}</button>
				{/each}
			</div>
			<p class="sent" aria-live="polite">{mine !== null ? t.voted : ''}</p>
		</div>
	</div>

	<div class="proj">
		<p class="tag">{t.screen}</p>
		<div class="proj__screen">
			<img src="/taller/caso-escape.webp" alt="" loading="lazy" class:dim={step !== 'read'} />
			{#if step === 'read'}
				<p class="idle">{t.idle}</p>
			{:else}
				<div class="cols">
					{#each t.o as o, i}
						<div class="col">
							<div class="dots">
								{#each Array(count(i)) as _, k}<i class:me={i === mine && k === 0}></i>{/each}
							</div>
							<strong class="u-nums">{count(i)}</strong>
							<span>{o}</span>
						</div>
					{/each}
				</div>
			{/if}
		</div>
		<div class="after" aria-live="polite">
			{#if step === 'show'}
				<div class="after__in">
					<p class="u-label">{t.read}</p>
					<p>{t.lens}</p>
					<p class="ask">{t.ask}</p>
					<button type="button" class="btn btn--secondary" onclick={reset}>{t.again}</button>
				</div>
			{:else if step === 'wait'}
				<p>{t.waiting}</p>
			{/if}
		</div>
		<p class="sim">{t.sim}</p>
	</div>
</div>

<style>
	.demo {
		display: grid;
		grid-template-columns: 19rem minmax(0, 1fr);
		gap: clamp(1.5rem, 4vw, 3.5rem);
		align-items: start;
	}
	.tag {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
		margin: 0 0 0.6rem;
	}
	.phone__screen {
		border: 10px solid #17122b;
		border-radius: 2.2rem;
		background: #f7f6fb;
		color: #2a2540;
		padding: 1.5rem 1.1rem;
		box-shadow: var(--shadow-lg);
		font-size: var(--t-sm);
		line-height: 1.5;
	}
	.phone h3 {
		color: #2a2540;
		font-size: var(--t-md);
		margin-bottom: 0.5rem;
	}
	.q {
		font-family: var(--f-display);
		font-weight: 700;
		margin-top: 1rem;
	}
	.opts {
		display: grid;
		gap: 0.5rem;
		margin-top: 0.6rem;
	}
	.opts button {
		padding: 0.8rem;
		border-radius: var(--r-sm);
		border: 2px solid #5e4e9d;
		background: #fff;
		color: #4a3d80;
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		cursor: pointer;
		transition: transform 100ms;
	}
	.opts button:hover:not(:disabled) {
		background: #efedf6;
	}
	.opts button:active {
		transform: scale(0.97);
	}
	.opts button:disabled {
		opacity: 0.45;
		cursor: default;
	}
	.opts .is-mine:disabled {
		opacity: 1;
		background: #5e4e9d;
		color: #fff;
	}
	.sent {
		min-height: 1.5em;
		margin: 0.7rem 0 0;
		text-align: center;
	}
	.proj__screen {
		position: relative;
		aspect-ratio: 16 / 9;
		overflow: hidden;
		border-radius: var(--r-md);
		background: #17122b;
		box-shadow: var(--shadow-lg);
	}
	.proj__screen img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: opacity 600ms, transform 1200ms var(--e-out);
	}
	.dim {
		opacity: 0.12;
		transform: scale(1.06);
	}
	.idle {
		position: absolute;
		left: 50%;
		bottom: 1rem;
		transform: translateX(-50%);
		margin: 0;
		padding: 0.5rem 1rem;
		border-radius: var(--r-pill);
		background: rgba(23, 18, 43, 0.88);
		color: #fff;
		font-size: var(--t-sm);
		white-space: nowrap;
	}
	.cols {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		padding: 1rem;
		color: #fff;
		text-align: center;
	}
	.col {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		align-items: center;
		font-size: var(--t-sm);
	}
	.col strong {
		color: #fff;
		font-family: var(--f-display);
		font-size: var(--t-xl);
		line-height: 1.2;
	}
	.dots {
		display: flex;
		flex-wrap: wrap-reverse;
		justify-content: center;
		align-content: flex-start;
		gap: 5px;
		width: 104px;
		margin-bottom: 0.5rem;
	}
	.dots i {
		width: 22px;
		height: 22px;
		border-radius: 50%;
		background: #b9aff0;
		animation: drop 420ms cubic-bezier(0.3, 1.4, 0.6, 1);
	}
	.dots .me {
		background: #fff;
		box-shadow: 0 0 0 3px #7466c8;
	}
	@keyframes drop {
		from {
			transform: translateY(-180px);
			opacity: 0;
		}
	}
	.after {
		min-height: 13rem;
		padding-top: var(--s-sm);
		line-height: 1.6;
	}
	.after__in {
		animation: up 500ms var(--e-out);
	}
	@keyframes up {
		from {
			opacity: 0;
			transform: translateY(14px);
		}
	}
	.ask {
		font-family: var(--f-display);
		font-weight: 600;
		margin-block: 0.7rem 1rem;
	}
	.sim {
		font-size: var(--t-xs);
		color: var(--c-ink-soft);
	}
	@media (max-width: 860px) {
		.demo {
			grid-template-columns: minmax(0, 1fr);
		}
		.phone {
			max-width: 22rem;
			width: 100%;
			margin-inline: auto;
		}
		.dots {
			width: 78px;
		}
		.dots i {
			width: 15px;
			height: 15px;
		}
	}
</style>
