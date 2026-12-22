<!-- De qué teorías viene cada driver. Al tocar un driver quedan sólo sus conceptos. -->
<script lang="ts">
	import { foundations, theories, theoryRefs } from '$lib/content/foundations';
	import { drivers, type DriverSlug } from '$lib/content/drivers';
	let { lang }: { lang: 'es' | 'en' } = $props();
	const t = $derived(foundations[lang].theory);
	const INK: Record<DriverSlug, string> = { identity: '#4a3d80', empowerment: '#237530', discovery: '#237530', relatedness: '#8f5005', mastery: '#8f5005', efficiency: '#b8262e', hedonism: '#b8262e' };
	const FAM: Record<DriverSlug, string> = { identity: '#5e4e9d', empowerment: '#3aab49', discovery: '#3aab49', relatedness: '#f59928', mastery: '#f59928', efficiency: '#e9434b', hedonism: '#e9434b' };
	const name = (d: DriverSlug) => drivers.find((x) => x.slug === d)!.name[lang];
	let on = $state<DriverSlug | null>(null);
</script>

<h2 class="q">{t.q}</h2>
<p class="answer answer--plain">{t.answer}</p>
<p class="pick">{t.pick}</p>
<div class="chips" role="group" aria-label={t.pick}>
	{#each drivers as d}<button type="button" aria-pressed={on === d.slug} style="--i:{INK[d.slug]};--f:{FAM[d.slug]}" onclick={() => (on = on === d.slug ? null : d.slug)}>{d.name[lang]}</button>{/each}
	{#if on}<button type="button" class="all" onclick={() => (on = null)}>{t.all}</button>{/if}
</div>
<div class="grid">
	{#each theories as th}
		<section class:off={on && !th.links.some((l) => l.drivers.includes(on!))}>
			<h3>{th.name[lang]}</h3>
			<p class="by">{th.by}</p>
			<ul>
				{#each th.links as l}
					<li class:off={on && !l.drivers.includes(on)}>
						<span>{l.concept[lang]}</span>
						<span class="to">{#each l.drivers as d}<b style="--i:{INK[d]};--f:{FAM[d]}">{name(d)}</b>{/each}</span>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</div>
<p class="note">{t.note}</p>
<details class="refs">
	<summary>{t.refs}</summary>
	<ul>{#each theoryRefs as r}<li>{#if r.url}<a href={r.url} target="_blank" rel="noopener noreferrer">{r.label}</a>{:else}{r.label}{/if}</li>{/each}</ul>
</details>

<style>
	.q {
		font-size: var(--t-2xl);
		max-width: 26ch;
		margin-bottom: var(--s-sm);
	}
	.pick {
		margin-top: var(--s-md);
		color: var(--c-ink-mid);
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.6rem;
	}
	button {
		min-height: 2.75rem;
		padding: 0.4rem 1rem;
		border: 1.5px solid var(--f, var(--c-rule));
		border-radius: var(--r-pill);
		background: var(--c-surface);
		color: var(--i, var(--c-ink-mid));
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		cursor: pointer;
	}
	button[aria-pressed='true'] {
		background: var(--i);
		border-color: var(--i);
		color: #fff;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 20rem), 1fr));
		gap: var(--s-lg) clamp(1.5rem, 4vw, 3.5rem);
		margin-top: var(--s-lg);
	}
	section,
	.grid li {
		transition: opacity var(--d-base);
	}
	.off {
		opacity: 0.28;
	}
	section.off .off {
		opacity: 1;
	}
	h3 {
		font-size: var(--t-lg);
	}
	.by {
		font-size: var(--t-sm);
		color: var(--c-ink-soft);
	}
	ul {
		list-style: none;
		margin: 0.6rem 0 0;
		padding: 0;
	}
	.grid li {
		display: grid;
		gap: 0.15rem;
		padding-block: 0.7rem;
		border-top: 1px solid var(--c-rule);
		line-height: 1.45;
	}
	.to {
		display: flex;
		flex-wrap: wrap;
		gap: 0.1rem 1rem;
	}
	b {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-family: var(--f-display);
		font-weight: 600;
		font-size: var(--t-sm);
		color: var(--i);
	}
	b::before {
		content: '';
		width: 0.65rem;
		height: 0.65rem;
		border-radius: 50%;
		background: var(--f);
	}
	.note {
		margin-top: var(--s-md);
		font-size: var(--t-sm);
		color: var(--c-ink-soft);
	}
	.refs {
		margin-top: 0.6rem;
		font-size: var(--t-sm);
	}
	.refs summary {
		min-height: 2.2rem;
		cursor: pointer;
		font-weight: 600;
	}
	.refs li {
		padding-block: 0.25rem;
		line-height: 1.5;
	}
	.refs a {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
</style>
