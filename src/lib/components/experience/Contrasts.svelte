<!-- El mismo encargo diseñado de dos maneras, leído con GFR. Ilustrativo. -->
<script lang="ts">
	import { contrasts } from '$lib/content/experience';

	let { lang = 'es' }: { lang?: 'es' | 'en' } = $props();
	let at = $state(0);
	let bem = $state(false);
	const c = $derived(contrasts[at]);
	const v = $derived(bem ? c.bem : c.points);
	const t = $derived(
		{
			es: { a: 'Con puntos', b: 'Con BEM', g: 'Meta', f: 'Feedback', r: 'Lo que piensa la persona', note: 'Son ejemplos inventados para mostrar la diferencia.', pick: 'Encargo' },
			en: { a: 'With points', b: 'With BEM', g: 'Goal', f: 'Feedback', r: 'What the person thinks', note: 'These are made-up examples to show the difference.', pick: 'Brief' }
		}[lang]
	);
</script>

<div class="ct" class:is-bem={bem}>
	<div class="ct__top">
		<div class="tabs" role="group" aria-label={t.pick}>
			{#each contrasts as x, i}
				<button type="button" class:is-on={i === at} aria-pressed={i === at} onclick={() => (at = i)}>{x.name[lang]}</button>
			{/each}
		</div>
		<div class="toggle" role="group">
			<button type="button" aria-pressed={!bem} onclick={() => (bem = false)}>{t.a}</button>
			<button type="button" aria-pressed={bem} onclick={() => (bem = true)}>{t.b}</button>
		</div>
	</div>
	{#key `${at}${bem}`}
		<dl>
			<div style="--i:0"><dt>{t.g}</dt><dd>{v.goal[lang]}</dd></div>
			<div style="--i:1"><dt>{t.f}</dt><dd>{v.feedback[lang]}</dd></div>
			<div style="--i:2" class="feels"><dt>{t.r}</dt><dd>{v.feels[lang]}</dd></div>
		</dl>
	{/key}
	<p class="note">{t.note}</p>
</div>

<style>
	.ct {
		padding: clamp(1.2rem, 3vw, 2.25rem);
		border-radius: var(--r-md);
		background: var(--c-surface);
		border: 1px solid var(--c-rule);
		box-shadow: var(--shadow-md);
		transition: background 500ms, color 500ms;
	}
	.is-bem {
		background: #4a3d80;
		border-color: #4a3d80;
		--c-ink: #fff;
		--c-ink-mid: #dcd6ef;
		--c-ink-soft: #c4bedc;
		--c-rule: #6c5da8;
		color: #fff;
	}
	.ct__top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--s-sm);
	}
	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.2rem var(--s-sm);
	}
	button {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
		background: none;
		border: 0;
		cursor: pointer;
	}
	.tabs button {
		padding: 0.4rem 0;
		border-bottom: 3px solid transparent;
	}
	.tabs .is-on {
		color: var(--c-ink);
		border-color: currentColor;
	}
	.toggle {
		display: flex;
		padding: 0.25rem;
		border-radius: var(--r-pill);
		border: 1px solid var(--c-rule);
	}
	.toggle button {
		padding: 0.5rem 1.1rem;
		border-radius: var(--r-pill);
	}
	.toggle button[aria-pressed='true'] {
		background: var(--c-ink);
		color: #fff;
	}
	.is-bem .toggle button[aria-pressed='true'] {
		color: #4a3d80;
	}
	dl {
		margin: var(--s-md) 0 0;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--s-md);
		min-height: 12rem;
	}
	dl div {
		animation: in 460ms var(--e-out) both;
		animation-delay: calc(var(--i) * 110ms);
		border-top: 1px solid var(--c-rule);
		padding-top: var(--s-sm);
	}
	@keyframes in {
		from {
			opacity: 0;
			transform: translateY(16px);
		}
	}
	dt {
		font-family: var(--f-display);
		font-size: var(--t-sm);
		color: var(--c-ink-soft);
		margin-bottom: 0.4rem;
	}
	dd {
		margin: 0;
		font-size: var(--t-lg);
		line-height: 1.4;
	}
	.feels dd {
		font-style: italic;
	}
	.note {
		margin: var(--s-sm) 0 0;
		font-size: var(--t-xs);
		color: var(--c-ink-soft);
	}
	@media (max-width: 820px) {
		dl {
			grid-template-columns: 1fr;
		}
	}
</style>
