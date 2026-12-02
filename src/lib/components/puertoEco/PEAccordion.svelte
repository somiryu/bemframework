<script lang="ts">
	import PEScreen from './PEScreen.svelte';
	import PEAccordion from './PEAccordion.svelte';
	import type { IntroItem } from '$lib/content/talleres/puertoEco';

	// Acordeón de las pantallas de entrada, en el celular. Arranca cerrado y su estado es
	// local de este celular: no se sincroniza ni se guarda. Los juegos de cada rol van
	// anidados con el mismo componente.
	let { item, nested = false }: { item: IntroItem; nested?: boolean } = $props();
</script>

<details class="acc" class:nested>
	<summary>
		<span class="head">
			<span class="title">{item.title}</span>
			<span class="sum">{item.summary}</span>
		</span>
		<span class="chev" aria-hidden="true">›</span>
	</summary>
	<div class="inner">
		{#if item.meta}<p class="meta">{item.meta}</p>{/if}
		{#if item.body}<PEScreen blocks={item.body} />{/if}
		{#if item.lens}<p class="lens"><b>Para mirar como diseñador:</b> {item.lens}</p>{/if}
		{#if item.link}
			<a class="link" href={item.link} target="_blank" rel="noopener">{item.link.replace(/^https?:\/\/(www\.)?/, '')} ↗</a>
		{/if}
		{#if item.children?.length}
			<div class="kids">
				{#each item.children as child (child.id)}<PEAccordion item={child} nested />{/each}
			</div>
		{/if}
	</div>
</details>

<style>
	.acc {
		border: 1px solid var(--line);
		border-radius: 10px;
		background: var(--panel);
	}
	.acc.nested {
		background: var(--panel-2);
	}
	summary {
		list-style: none;
		display: flex;
		align-items: flex-start;
		gap: 10px;
		padding: 12px 14px;
		cursor: pointer;
		-webkit-tap-highlight-color: transparent;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	.head {
		display: grid;
		gap: 3px;
		flex: 1;
		min-width: 0;
	}
	.title {
		font-family: var(--f-display);
		font-weight: 600;
		font-size: 17px;
		line-height: 1.25;
	}
	.nested .title {
		font-size: 16px;
	}
	.sum {
		color: var(--muted);
		font-size: 14.5px;
		line-height: 1.4;
	}
	.chev {
		flex: none;
		color: var(--brass-hi);
		font-size: 22px;
		line-height: 1;
		transition: transform 0.2s ease;
	}
	.acc[open] > summary .chev {
		transform: rotate(90deg);
	}
	.inner {
		display: grid;
		gap: 10px;
		padding: 0 14px 14px;
		font-size: 15px;
		line-height: 1.5;
		overflow-wrap: anywhere;
	}
	.meta {
		margin: 0;
		font-family: var(--f-mono);
		font-size: 12px;
		letter-spacing: 0.02em;
		color: var(--brass-hi);
	}
	.lens {
		margin: 0;
		border-left: 2px solid var(--brass);
		padding-left: 10px;
	}
	.link {
		color: var(--brass-hi);
		font-family: var(--f-mono);
		font-size: 13px;
	}
	.kids {
		display: grid;
		gap: 8px;
	}
</style>
