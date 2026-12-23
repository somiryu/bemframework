<!-- MCPFT: la misma actividad cambia de sentido a lo largo del espectro. -->
<script lang="ts">
	import { spectrum } from '$lib/content/experience';

	let { lang = 'es' }: { lang?: 'es' | 'en' } = $props();
	let a = $state(0);
	let s = $state(0);
	const act = $derived(spectrum.activities[a]);
	const t = $derived(
		{
			es: { want: 'Quiero hacerlo', must: 'Me toca hacerlo', slider: 'Mueve la actividad por el espectro', same: 'Sigue siendo la misma actividad, y lo que cambió fue tu razón para hacerla.' },
			en: { want: 'I want to', must: 'I have to', slider: 'Move the activity along the spectrum', same: 'It is still the same activity, and what changed was your reason for doing it.' }
		}[lang]
	);
</script>

<div class="sp" style="--s:{s}">
	<div class="acts" role="group">
		{#each spectrum.activities as x, i}
			<button type="button" class:is-on={i === a} aria-pressed={i === a} onclick={() => (a = i)}>{x.name[lang]}</button>
		{/each}
	</div>
	<div class="scene">
		{#key `${a}${s}`}
			<div class="scene__in">
				<p class="name">{act.name[lang]} <span>{lang === 'es' ? 'como' : 'as a'}</span> {spectrum.stages[s].name[lang].toLowerCase()}</p>
				<p class="line">{act.scenes[s][lang]}</p>
			</div>
		{/key}
	</div>
	<input type="range" min="0" max="4" step="1" bind:value={s} aria-label={t.slider} aria-valuetext={spectrum.stages[s].name[lang]} />
	<div class="stops">
		{#each spectrum.stages as g, i}
			<button type="button" class:is-on={i === s} onclick={() => (s = i)}><strong>{g.name[lang]}</strong><span>{g.note[lang]}</span></button>
		{/each}
	</div>
	<p class="ends"><span>← {t.want}</span><span>{t.must} →</span></p>
	<p class="same">{t.same}</p>
</div>

<style>
	.sp {
		margin-top: var(--s-lg);
	}
	.acts {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.acts button {
		padding: 0.5rem 1rem;
		border-radius: var(--r-pill);
		border: 1px solid var(--c-rule);
		background: var(--c-surface);
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
		cursor: pointer;
	}
	.acts .is-on {
		background: var(--c-ink);
		border-color: var(--c-ink);
		color: var(--c-paper);
	}
	.scene {
		min-height: 11rem;
		display: flex;
		align-items: center;
	}
	.scene__in {
		animation: in 380ms var(--e-out);
	}
	@keyframes in {
		from {
			opacity: 0;
			transform: translateY(14px);
		}
	}
	.name {
		font-family: var(--f-display);
		font-weight: 600;
		color: var(--c-lila-ink);
		margin: 0 0 0.4rem;
	}
	.name span {
		font-weight: 400;
	}
	.line {
		margin: 0;
		font-size: var(--t-xl);
		line-height: 1.35;
		max-width: 32ch;
		text-wrap: balance;
	}
	input {
		width: 100%;
		margin: 0;
		appearance: none;
		height: 2rem;
		background: linear-gradient(var(--c-rule), var(--c-rule)) center / 100% 6px no-repeat;
		cursor: grab;
	}
	input::-webkit-slider-thumb {
		appearance: none;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
		background: var(--c-ember);
		border: 5px solid var(--c-surface);
		box-shadow: var(--shadow-md);
	}
	input::-moz-range-thumb {
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 50%;
		background: var(--c-ember);
		border: 5px solid var(--c-surface);
	}
	.stops {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 0.5rem;
		margin-top: 0.3rem;
	}
	.stops button {
		border: 0;
		background: none;
		padding: 0.3rem 0;
		font: inherit;
		font-size: var(--t-sm);
		line-height: 1.35;
		color: var(--c-ink-soft);
		text-align: center;
		cursor: pointer;
	}
	.stops button:first-child {
		text-align: left;
	}
	.stops button:last-child {
		text-align: right;
	}
	.stops strong {
		display: block;
		font-family: var(--f-display);
	}
	.stops .is-on {
		color: var(--c-ink);
	}
	.ends {
		display: flex;
		justify-content: space-between;
		margin: var(--s-sm) 0 0;
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
	}
	.same {
		margin-top: var(--s-sm);
		font-family: var(--f-display);
		font-weight: 600;
	}
	@media (max-width: 640px) {
		.stops span {
			display: none;
		}
		.stops {
			font-size: var(--t-xs);
		}
	}
</style>
