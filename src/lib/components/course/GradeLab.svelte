<!-- Dos estudiantes con la misma nota. Primero hay que decidir qué practicar
     con la nota sola; después se abre el perfil por criterio. -->
<script lang="ts">
	import '../../../styles/lab.css';
	import type { CourseMethod } from '$lib/content/domain/course';

	let { lang, grade }: { lang: 'es' | 'en'; grade: CourseMethod['grade'] } = $props();
	const t = $derived(grade.lab);
	const fmt = $derived(new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
	const total = (p: number) => grade.criteria.reduce((n, c) => n + (c.weight * c.scores[p]) / 100, 0);
	/* Lo que cada quien necesita: el más bajo de los dos primeros criterios. */
	const need = $derived([0, 1].map((p) => (grade.criteria[0].scores[p] < grade.criteria[1].scores[p] ? 0 : 1)));

	let pick = $state<(number | null)[]>([null, null]);
	let open = $state(false);
	const ready = $derived(pick.every((p) => p !== null));
	const hits = $derived(pick.filter((p, i) => p === need[i]).length);
	function reset() {
		pick = [null, null];
		open = false;
	}
</script>

<div class="lb">
	<p class="lb-title">{t.title}</p>
	<p class="ask">{t.ask}</p>
	<div class="lb-grid">
		{#each t.who as who, p (p)}
			<section aria-label={who}>
				<p class="top"><b>{who}</b><span class="n">{fmt.format(total(p))}</span><small>{t.outOf}</small></p>
				<div class="lb-opts" role="group" aria-label={`${t.practise}: ${who}`}>
					{#each [0, 1] as k (k)}
						<button type="button" class="lb-opt" aria-pressed={pick[p] === k} disabled={open} onclick={() => (pick[p] = k)}>{t.practise}: {grade.criteria[k].name.toLowerCase()}</button>
					{/each}
				</div>
				{#if open}
					<ul class="lb-pop">
						{#each grade.criteria as c, k (k)}
							<li class:weak={k === need[p]}>
								<span>{c.name} <small>{c.weight} %</small></span>
								<i style:--v={c.scores[p] / 5} aria-hidden="true"></i>
								<b>{fmt.format(c.scores[p])}</b>
								{#if k === need[p]}<em>{t.weak}</em>{/if}
							</li>
						{/each}
					</ul>
				{/if}
			</section>
		{/each}
	</div>
	<div class="foot" aria-live="polite">
		{#if open}
			<div class="lb-out lb-pop"><strong>{t.result[hits]}</strong><p>{t.end}</p></div>
			<button type="button" class="lb-btn lb-btn--soft" onclick={reset}>{t.again}</button>
		{:else}
			<button type="button" class="lb-btn" disabled={!ready} onclick={() => (open = true)}>{ready ? t.reveal : t.wait}</button>
		{/if}
	</div>
	<p class="lb-note">{t.note}</p>
</div>

<style>
	.ask {
		margin-block: 0.3rem var(--s-md);
		color: var(--c-ink-mid);
	}
	.top {
		display: flex;
		align-items: baseline;
		gap: 0.6rem;
		padding-bottom: 0.7rem;
	}
	.top b {
		flex: 1;
		font-family: var(--f-display);
		font-size: var(--t-lg);
	}
	.n {
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-3xl);
		line-height: 1;
		color: var(--c-ember);
	}
	small {
		font-size: var(--t-xs);
		font-weight: 400;
		color: var(--c-ink-soft);
	}
	.lb-opts .lb-opt {
		flex: 1 1 9rem;
	}
	.lb-opt:disabled {
		color: var(--c-ink-mid);
		cursor: default;
	}
	ul {
		list-style: none;
		margin: var(--s-sm) 0 0;
		padding: 0;
	}
	/* Alto fijo: las filas de las dos personas quedan a la misma altura. */
	li {
		position: relative;
		display: grid;
		grid-template-columns: 8.2rem minmax(0, 1fr) 2rem;
		align-items: center;
		gap: 0 0.8rem;
		height: 3.1rem;
		font-size: var(--t-sm);
	}
	li i {
		height: 0.7rem;
		border-radius: 1rem;
		background: linear-gradient(var(--c-ember), var(--c-ember)) no-repeat #e6e1f4;
		background-size: calc(var(--v) * 100%) 100%;
	}
	li b {
		text-align: right;
	}
	li em {
		position: absolute;
		left: 9rem;
		bottom: -0.15rem;
		font-size: var(--t-xs);
		font-style: normal;
		font-weight: 600;
		color: var(--c-ember-lift);
	}
	.weak {
		font-weight: 600;
	}
	.weak i {
		background-color: #cfc6ea;
	}
	.foot {
		display: grid;
		justify-items: start;
		gap: var(--s-sm);
		margin-top: var(--s-md);
	}
	.foot .lb-out {
		margin: 0;
		width: 100%;
	}
	.foot p {
		margin-top: 0.4rem;
	}
	@media (max-width: 720px) {
		section + section {
			padding-top: var(--s-md);
			border-top: 1px solid var(--c-rule);
		}
	}
</style>
