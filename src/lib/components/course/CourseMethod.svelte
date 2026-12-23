<!--
	Secciones propias de la página de cursos. Contenido en
	$lib/content/domain/course; aquí sólo el orden y la composición.
-->
<script lang="ts">
	import { courseMethod } from '$lib/content/domain/course';
	import { reveal } from '$lib/components/experience/reveal';
	import GradeLab from './GradeLab.svelte';
	import FailLab from './FailLab.svelte';
	import MissionPicker from './MissionPicker.svelte';

	let { lang }: { lang: 'es' | 'en' } = $props();
	const c = $derived(courseMethod[lang]);
</script>

<section class="section section--alt" id="nota">
	<div class="container">
		<h2 class="q">{c.grade.title}</h2>
		<blockquote><p>{c.grade.rule}</p><footer>{c.grade.ruleBy}</footer></blockquote>
		{#key lang}<GradeLab {lang} grade={c.grade} />{/key}
		<div class="three">
			<div use:reveal><h3>{c.grade.fitsTitle}</h3><ul class="yes">{#each c.grade.fits as f (f)}<li>{f}</li>{/each}</ul></div>
			<div use:reveal><h3>{c.grade.notTitle}</h3><ul class="no">{#each c.grade.not as f (f)}<li>{f}</li>{/each}</ul></div>
			<div use:reveal><h3>{c.grade.checkTitle}</h3><p>{c.grade.check}</p></div>
		</div>
	</div>
</section>

<section class="section" id="fallo">
	<div class="container">
		<h2 class="q">{c.fail.title}</h2>
		<p class="intro">{c.fail.intro}</p>
		<FailLab fail={c.fail} />
		<div class="two">
			<div>
				<h3>{c.fail.rateTitle}</h3>
				<ol>{#each c.fail.rate as r (r.name)}<li use:reveal><strong>{r.name}</strong><p>{r.text}</p></li>{/each}</ol>
			</div>
			<div>
				<h3>{c.fail.lossTitle}</h3>
				<dl>{#each c.fail.loss as r (r.name)}<div use:reveal><dt>{r.name}</dt><dd>{r.text}</dd></div>{/each}</dl>
			</div>
		</div>
	</div>
</section>

<section class="section section--alt" id="misiones">
	<div class="container">
		<h2 class="q">{c.missions.title}</h2>
		<p class="intro">{c.missions.intro}</p>
		<MissionPicker {lang} missions={c.missions} />
		<dl class="rules">{#each c.missions.rules as r (r.name)}<div use:reveal><dt>{r.name}</dt><dd>{r.text}</dd></div>{/each}</dl>
	</div>
</section>

<section class="section" id="prueba">
	<div class="container">
		<h2 class="q">{c.test.title}</h2>
		<p class="intro">{c.test.intro}</p>
		<div class="three stages">
			{#each c.test.stages as s, i (i)}
				<div use:reveal>
					<svg viewBox="0 0 200 84" aria-hidden="true">
						{#if i === 0}
							<!-- Cinco participantes; una persona suele quedarse atrás. -->
							{#each [0, 1, 2, 3, 4] as p (p)}<g transform="translate({24 + p * 38} {p === 3 ? 6 : 0})" class:hot={p === 3}><circle cy="26" r="11" /><path d="M-15 70c0-26 30-26 30 0" /></g>{/each}
						{:else if i === 1}
							<!-- Mirar sin hablar, con dos minutos de espera. -->
							<path d="M14 44c20-30 62-30 82 0-20 30-62 30-82 0Z" /><circle cx="55" cy="44" r="11" class="full" />
							<g class="hot"><circle cx="152" cy="46" r="28" /><path d="M152 28v18M146 10h12M152 10v8" /></g><text x="152" y="66">2:00</text>
						{:else}
							<!-- El mismo tropiezo en dos personas pesa más que uno suelto. -->
							{#each [0, 1, 2, 3, 4] as p (p)}<circle cx={24 + p * 38} cy="24" r="12" class:full={p === 1 || p === 2} /><circle cx={24 + p * 38} cy="62" r="12" class:pale={p === 3} />{/each}
							<path class="hot" d="M74 24h14" />
						{/if}
					</svg>
					<h3>{s.name}</h3>
					<ul>{#each s.items as x (x)}<li>{x}</li>{/each}</ul>
				</div>
			{/each}
		</div>
		<p class="limit">{c.test.limit}</p>
		<h3 class="run">{c.test.runningTitle}</h3>
		<dl class="rules four">{#each c.test.running as r (r.name)}<div use:reveal><dt>{r.name}</dt><dd>{r.text}</dd></div>{/each}</dl>
	</div>
</section>

<style>
	.q {
		font-size: var(--t-2xl);
		max-width: 24ch;
	}
	.intro {
		margin: 0.7rem 0 var(--s-md);
		max-width: 56ch;
		font-size: var(--t-md);
		line-height: 1.6;
		color: var(--c-ink-mid);
	}
	h3 {
		font-size: var(--t-lg);
		line-height: 1.3;
	}
	blockquote {
		margin: var(--s-md) 0 var(--s-lg);
		max-width: 46rem;
	}
	blockquote p {
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-xl);
		line-height: 1.35;
		color: var(--c-ember-lift);
	}
	blockquote footer {
		margin-top: 0.5rem;
		font-size: var(--t-sm);
		color: var(--c-ink-soft);
	}
	.three,
	.two {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--s-lg) clamp(1.5rem, 4vw, 3.5rem);
		margin-top: var(--s-lg);
	}
	.two {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
	ul,
	ol,
	dl {
		list-style: none;
		margin: 0.8rem 0 0;
		padding: 0;
	}
	li,
	dd,
	.three p {
		line-height: 1.6;
		color: var(--c-ink-mid);
	}
	.three p {
		margin-top: 0.8rem;
	}
	.three li {
		position: relative;
		padding: 0.35rem 0 0.35rem 1.5rem;
	}
	.three li::before {
		position: absolute;
		left: 0;
		font-weight: 700;
		color: var(--c-ember);
		content: '·';
	}
	.three .yes li::before {
		content: '✓' / '';
	}
	.three .no li::before {
		content: '×' / '';
		color: var(--c-ink-soft);
	}
	ol {
		counter-reset: r;
	}
	ol li {
		counter-increment: r;
		position: relative;
		padding: 0.6rem 0 0.6rem 2.4rem;
	}
	ol li::before {
		content: counter(r);
		position: absolute;
		left: 0;
		font-family: var(--f-display);
		font-weight: 700;
		font-size: var(--t-lg);
		line-height: 1.2;
		color: var(--c-ember);
	}
	ol strong,
	dt {
		font-family: var(--f-display);
		font-weight: 700;
		line-height: 1.35;
		color: var(--c-ink);
	}
	dl div {
		padding-block: 0.6rem;
	}
	dd {
		margin: 0.2rem 0 0;
	}
	.rules {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.6rem clamp(1.5rem, 4vw, 3.5rem);
		margin-top: var(--s-md);
	}
	.four {
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
		margin-top: 0.4rem;
	}
	.stages svg {
		display: block;
		width: 100%;
		max-width: 13rem;
		margin-bottom: 0.9rem;
		fill: none;
		stroke: #b3a9d3;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.stages .hot {
		stroke: var(--c-ember);
	}
	.stages .full {
		fill: var(--c-ember);
		stroke: var(--c-ember);
	}
	.stages .pale {
		fill: #d6cfe9;
	}
	.stages text {
		font: 700 15px var(--f-display);
		text-anchor: middle;
		fill: var(--c-ember-lift);
		stroke: none;
	}
	.limit {
		margin-top: var(--s-lg);
		max-width: 60ch;
		font-size: var(--t-md);
		line-height: 1.6;
	}
	.run {
		margin-top: var(--s-lg);
	}
	@media (max-width: 860px) {
		.three,
		.two {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 620px) {
		.rules {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
