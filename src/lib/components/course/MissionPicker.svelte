<!-- Ocho misiones voluntarias. Al escoger una aparece su cuidado; si se
     acumulan demasiadas, el aviso recuerda por qué conviene empezar con una. -->
<script lang="ts">
	import { drivers, driverName } from '$lib/content/drivers';
	import type { CourseMethod } from '$lib/content/domain/course';

	let { lang, missions }: { lang: 'es' | 'en'; missions: CourseMethod['missions'] } = $props();
	let on = $state<boolean[]>([]);
	const n = $derived(on.filter(Boolean).length);
	const say = $derived(missions.say[n === 0 ? 0 : n === 1 ? 1 : n < 4 ? 2 : 3]);
	const color = (slug: string) => `var(${drivers.find((d) => d.slug === slug)?.colorVar})`;
</script>

<ul>
	{#each missions.list as m, i (m.name)}
		<li style:--dr={color(m.driver)}>
			<button type="button" aria-pressed={!!on[i]} onclick={() => (on[i] = !on[i])}>
				<span class="dr">{driverName(m.driver, lang)}</span>
				<strong>{m.name}</strong>
				<span class="tx">{m.text}</span>
				<span class="care" class:show={on[i]}><b>{missions.care}:</b> {m.care}</span>
			</button>
		</li>
	{/each}
</ul>
<p class="say" class:many={n > 3} aria-live="polite">{say}</p>

<style>
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
		gap: 0.9rem;
	}
	button {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		width: 100%;
		height: 100%;
		padding: 1.1rem 1.1rem 1.2rem;
		border: 2px solid var(--c-rule);
		border-radius: var(--r-md);
		background: var(--c-surface);
		color: var(--c-ink);
		font: inherit;
		text-align: left;
		cursor: pointer;
		touch-action: manipulation;
		transition: border-color var(--d-fast);
	}
	button:hover,
	[aria-pressed='true'] {
		border-color: var(--dr);
	}
	.dr {
		font-size: var(--t-sm);
		font-weight: 600;
		line-height: 1.35;
		color: var(--dr);
	}
	strong {
		margin-top: 0.5rem;
		font-family: var(--f-display);
		font-size: var(--t-md);
		line-height: 1.3;
	}
	.tx {
		margin-top: 0.3rem;
		font-size: var(--t-base);
		line-height: 1.5;
		color: var(--c-ink-mid);
	}
	/* El cuidado siempre está en el HTML; al escoger, se ve. */
	.care {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	.care.show {
		position: static;
		width: auto;
		height: auto;
		clip-path: none;
		white-space: normal;
		margin-top: 0.8rem;
		padding-top: 0.8rem;
		border-top: 1px solid var(--c-rule);
		font-size: var(--t-sm);
		line-height: 1.5;
	}
	.say {
		margin: var(--s-md) 0 0;
		min-height: 3.2em;
		max-width: 60ch;
		font-size: var(--t-md);
		line-height: 1.6;
	}
	.many {
		font-weight: 600;
	}
</style>
