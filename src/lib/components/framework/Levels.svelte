<!-- Los tres niveles de madurez de quien diseña, cada uno con su dibujo. -->
<script lang="ts">
	import { foundations } from '$lib/content/foundations';
	let { lang }: { lang: 'es' | 'en' } = $props();
	const t = $derived(foundations[lang].levels);
</script>

<h2 class="q">{t.q}</h2>
<p class="answer answer--plain">{t.answer}</p>
<ol>
	{#each t.items as it, i}
		<li>
			<svg viewBox="0 0 300 160" aria-hidden="true">
				<rect width="300" height="160" rx="12" fill="#e6e1f4" />
				{#if i === 0}
					<rect x="84" y="48" width="132" height="86" rx="6" fill="#c3b9df" /><path d="M102 74h96M102 92h96M102 110h60" stroke="#e6e1f4" stroke-width="7" stroke-linecap="round" />
					{#each [[92, 44, -8], [150, 34, 4], [206, 50, 10]] as [x, y, r]}<g transform="translate({x} {y}) rotate({r})"><path d="M-9 8h18l-4 22-5-5-5 5z" fill="#4a3d80" /><circle r="17" fill="#5e4e9d" /><path d="M0 -9l3 6 6 1-5 5 1 6-5-3-5 3 1-6-5-5 6-1z" fill="#fff" /></g>{/each}
				{:else if i === 1}
					<path d="M194 60A52 52 0 1 0 202 86" fill="none" stroke="#5e4e9d" stroke-width="9" stroke-linecap="round" /><path d="M206 44l-8 20-20-7" fill="none" stroke="#5e4e9d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
					<rect x="126" y="60" width="48" height="48" rx="9" fill="#fff" transform="rotate(-8 150 84)" /><g fill="#4a3d80" transform="rotate(-8 150 84)"><circle cx="138" cy="72" r="4.6" /><circle cx="150" cy="84" r="4.6" /><circle cx="162" cy="96" r="4.6" /></g>
				{:else}
					<!-- Una huerta: quien diseña prepara la tierra, mira qué crece y anota. -->
					<path d="M118 132h162v10a8 8 0 0 1-8 8H126a8 8 0 0 1-8-8z" fill="#a99ccf" /><path d="M20 150H292" stroke="#c3b9df" stroke-width="5" stroke-linecap="round" />
					{#each [[144, 18], [180, 44], [216, 30], [252, 74]] as [x, h]}<path d="M{x} 132V{132 - h}" stroke="#4a3d80" stroke-width="5" stroke-linecap="round" /><path d="M{x} {136 - h}c-16 0-20-10-19-17 11 0 19 6 19 17zM{x} {136 - h}c16 0 20-10 19-17-11 0-19 6-19 17z" fill="#5e4e9d" />{/each}
					<g transform="translate(62 148)" fill="#5fc06c"><circle cy="-58" r="17" /><path d="M-30 0c0-23 13-33 30-33s30 10 30 33z" /></g><rect x="78" y="106" width="26" height="33" rx="3" fill="#fff" transform="rotate(10 91 122)" /><path d="M85 115l13 2M84 123l13 2M82 131l8 1.500" stroke="#c3b9df" stroke-width="3" stroke-linecap="round" />
				{/if}
			</svg>
			<h3><span class="u-nums">{i + 1}</span> {it.name}</h3>
			<dl>{#each it.cells as c, k}<div><dt>{t.label[k]}</dt><dd>{c}</dd></div>{/each}</dl>
		</li>
	{/each}
</ol>

<style>
	.q {
		font-size: var(--t-2xl);
		max-width: 26ch;
		margin-bottom: var(--s-sm);
	}
	ol {
		list-style: none;
		margin: var(--s-lg) 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		column-gap: clamp(1.2rem, 3vw, 2.6rem);
	}
	/* Las cuatro respuestas quedan a la misma altura en las tres columnas. */
	li {
		display: grid;
		grid-template-rows: subgrid;
		grid-row: span 6;
	}
	svg {
		display: block;
		width: 100%;
	}
	h3 {
		margin-top: 1rem;
		font-size: var(--t-lg);
	}
	h3 span {
		color: var(--c-ember);
	}
	dl {
		display: contents;
	}
	dl div {
		padding-block: 0.7rem;
		border-bottom: 1px solid var(--c-rule);
	}
	dt {
		font-size: var(--t-sm);
		color: var(--c-ink-soft);
	}
	dd {
		margin: 0;
		line-height: 1.55;
	}
	@media (max-width: 860px) {
		li + li {
			margin-top: var(--s-lg);
		}
		ol {
			grid-template-columns: minmax(0, 1fr);
			max-width: 30rem;
			row-gap: 0;
		}
	}
</style>
