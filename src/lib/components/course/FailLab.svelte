<!-- Cuatro tipos de competencia: diez intentos al empezar y diez al terminar.
     En creación no hay aciertos que contar: se ven dos versiones del trabajo. -->
<script lang="ts">
	import '../../../styles/lab.css';
	import type { CourseMethod } from '$lib/content/domain/course';

	let { fail }: { fail: CourseMethod['fail'] } = $props();
	let i = $state(0);
	const c = $derived(fail.types[i]);
	const l = $derived(fail.labels);
	const stages = $derived([
		{ label: l.start, text: c.start },
		{ label: l.end, text: c.end }
	]);
	const doubts = $derived(!!c.attempts?.some((a) => a.includes('d')));
</script>

{#snippet dot(kind: string)}
	<svg viewBox="0 0 28 28" class={kind}>
		<circle cx="14" cy="14" r="12" />
		{#if kind === 'o'}<path d="M8.500 14.500l3.800 3.800 7.200-8" />{:else if kind === 'x'}<path d="M9.500 9.500l9 9M18.500 9.500l-9 9" />{:else}<path d="M10.800 11.200c.2-4 6.600-3.800 6.400 0-.1 2.200-3.200 2.300-3.200 4.800M14 19.600v.2" />{/if}
	</svg>
{/snippet}

<div class="lb">
	<div class="opts" role="group" aria-label={fail.title}>
		{#each fail.types as op, k (k)}<button type="button" class="lb-opt" aria-pressed={i === k} onclick={() => (i = k)}>{op.name}</button>{/each}
	</div>
	<div aria-live="polite">
		{#key i}
			<div class="lb-pop">
				<p class="what">{c.what} <span>{c.example}.</span></p>
				<div class="lb-grid">
					{#each stages as s, k (k)}
						<div>
							<p class="lab">{s.label}</p>
							{#if c.attempts}
								<div class="dots" aria-hidden="true">{#each c.attempts[k] as a, n (n)}{@render dot(a)}{/each}</div>
							{:else}
								<svg class="sheet" viewBox="0 0 150 96" aria-hidden="true">
									<rect x="2" y="2" width="146" height="92" rx="8" />
									{#each [0, 1, 2] as r (r)}
										<path class="line" d="M46 {24 + r * 24}h{[84, 62, 74][r]}" />
										<g transform="translate(24 {24 + r * 24})" class={k ? 'o' : 'x'}>
											<circle r="8.500" />
											<path d={k ? 'M-3.800 .4l2.600 2.600 5-5.600' : 'M-3-3l6 6M3-3l-6 6'} />
										</g>
									{/each}
								</svg>
							{/if}
							<p>{s.text}</p>
						</div>
					{/each}
				</div>
				{#if c.attempts}
					<ul class="key" aria-hidden="true">
						<li>{@render dot('o')}{l.ok}</li>
						<li>{@render dot('x')}{l.no}</li>
						{#if doubts}<li>{@render dot('d')}{l.doubt}</li>{/if}
					</ul>
				{/if}
				<p class="measure"><span class="lab">{l.measure}</span> {c.measure}</p>
				<p class="lb-note">{c.attempts ? l.note : l.noteCreation}</p>
			</div>
		{/key}
	</div>
	<!-- Todos los tipos quedan en el HTML para quien lee sin interactuar. -->
	<div class="u-sr">
		{#each fail.types as op, k (k)}{#if k !== i}<p>{op.name}: {op.what} {op.example}. {l.start}: {op.start} {l.end}: {op.end} {l.measure}: {op.measure}.</p>{/if}{/each}
	</div>
</div>

<style>
	.opts {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}
	.opts .lb-opt {
		flex: 1 1 9rem;
		min-height: 3.2rem;
		font-size: var(--t-base);
	}
	.what,
	.measure {
		max-width: none;
	}
	.what {
		margin-block: var(--s-md);
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-lg);
		line-height: 1.35;
	}
	.what span {
		font-weight: 400;
		color: var(--c-ink-mid);
	}
	.lab {
		font-size: var(--t-sm);
		font-weight: 600;
		color: var(--c-ember-lift);
	}
	.dots {
		display: grid;
		grid-template-columns: repeat(10, minmax(0, 1fr));
		gap: 0.3rem;
		max-width: 24rem;
		margin-block: 0.6rem 0.8rem;
	}
	svg {
		display: block;
		width: 100%;
		fill: none;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	path {
		stroke-width: 2.4;
	}
	.o circle {
		fill: var(--c-ember);
	}
	.o path {
		stroke: #fff;
	}
	.x circle,
	.d circle {
		stroke: var(--c-ink-soft);
		stroke-width: 1.6;
	}
	.d circle {
		stroke: var(--c-ember);
		stroke-dasharray: 3.2 3.4;
	}
	.x path {
		stroke: var(--c-ink-soft);
	}
	.d path {
		stroke: var(--c-ember);
	}
	.sheet {
		max-width: 13rem;
		margin-block: 0.6rem 0.8rem;
	}
	.sheet rect {
		fill: #f6f4fb;
		stroke: var(--c-rule);
	}
	.sheet .line {
		stroke: #c9c2de;
		stroke-width: 5;
	}
	.key {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem 1.4rem;
		list-style: none;
		margin: var(--s-md) 0 0;
		padding: 0;
		font-size: var(--t-sm);
		color: var(--c-ink-mid);
	}
	.key li {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
	.key svg {
		width: 1.2rem;
	}
	.measure {
		margin-top: var(--s-md) !important;
		padding-top: var(--s-sm);
		border-top: 1px solid var(--c-rule);
	}
	.measure .lab {
		display: inline-block;
		margin-right: 0.6rem;
	}
</style>
