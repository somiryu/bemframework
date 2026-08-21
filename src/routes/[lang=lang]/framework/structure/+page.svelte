<script lang="ts">
	import type { PageData } from './$types';
	import SEO from '$lib/components/SEO.svelte';
	import FrameworkArticle from '$lib/components/framework/FrameworkArticle.svelte';
	import { mdInline } from '$lib/utils/markdown';

	let { data }: { data: PageData } = $props();
	const lang = $derived(data.lang as 'en' | 'es');

	const t = $derived(
		{
			en: {
				title: 'BEM System Structure: the MCPFT Action Model & Organismic Integration',
				desc: 'Learn the architectural schemas of BEM. Study the MCPFT action classification and Organismic Integration Theory (OIT) in gamification.',
				eyebrow: 'Structure',
				header: 'How BEM classifies action',
				sub: 'Two schemas that answer the same question from opposite directions: what is a user actually doing, and why.',
				summary:
					'MCPFT classifies every activity in a system by its motivational profile — from Missions to mandatory Tasks. Organismic Integration Theory classifies every goal by how well it aligns with what the user already wants.',
				mcpftTitle: '1. The MCPFT action model',
				mcpftQuestion: 'What is the MCPFT model in BEM?',
				mcpftAnswer:
					'MCPFT classifies every human activity inside a gamified system by its motivational and cognitive profile:',
				mcpftList: [
					'**Missions**: high-purpose, voluntary activities tied directly to Epic Identity. They define long-term meaning and direction.',
					'**Challenges**: difficult but attainable activities designed for Mastery and Discovery. The primary driver is Flow — overcoming the hurdle.',
					'**Pleasurable**: voluntary, low-cognitive-load activities sought purely for sensory delight and Hedonism.',
					'**Farming**: mercenary, "work-for-an-outcome" activities driven by Efficiency. The user doesn’t value the action itself, only the extrinsic outcome.',
					'**Tasks**: mandatory chores done purely to avoid negative consequences. They violate autonomy, causing cognitive friction and anxiety.'
				],
				mcpftNote:
					'Most gamified systems live almost entirely in Farming and Tasks. The design work is moving weight toward Missions and Challenges — not eliminating Farming, which has a real place, but not letting it be the whole system.',
				oitTitle: '2. Organismic Integration Theory (OIT)',
				oitQuestion: 'How does BEM align goals with human motivation?',
				oitAnswer:
					'Instead of a simple binary of "intrinsic vs. extrinsic," BEM maps goals across three operational levels of self-determination:',
				oitList: [
					'**Intrinsic goals**: activities that are naturally enjoyable. The user engages with no external push — the action *is* the reward.',
					'**Regulatory goals**: extrinsic rewards completely misaligned with the action (a coffee coupon for doing maths). They turn play into mercenary work.',
					'**Introjected / Integrated goals**: the format BEM designs for. External milestones that align directly with intrinsic drives — unlocking a harder tournament by defeating a boss. They amplify engagement instead of distracting from it.'
				]
			},
			es: {
				title: 'Estructura del Sistema BEM: el Modelo de Acciones MCPFT e Integración Organísmica',
				desc: 'Aprende los esquemas arquitectónicos de BEM. Estudia la clasificación de acciones MCPFT y la Teoría de la Integración Organísmica (OIT).',
				eyebrow: 'Estructura',
				header: 'Cómo clasifica BEM la acción',
				sub: 'Dos esquemas que responden la misma pregunta desde direcciones opuestas: qué está haciendo un usuario de verdad, y por qué.',
				summary:
					'MCPFT clasifica cada actividad de un sistema por su perfil motivacional — de Misiones a Tareas obligatorias. La Teoría de la Integración Organísmica clasifica cada meta por cuánto se alinea con lo que el usuario ya quiere.',
				mcpftTitle: '1. El modelo de acciones MCPFT',
				mcpftQuestion: '¿Qué es el modelo MCPFT en BEM?',
				mcpftAnswer:
					'MCPFT clasifica todas las actividades humanas dentro de un sistema gamificado según su perfil motivacional y cognitivo:',
				mcpftList: [
					'**Misiones**: actividades voluntarias de alto propósito ligadas a la Identidad Épica. Definen el rumbo y el significado a largo plazo.',
					'**Retos**: acciones difíciles pero alcanzables orientadas a la Maestría y el Descubrimiento. El motor principal es el Flow — superar el obstáculo.',
					'**Placer**: actividades voluntarias de baja carga cognitiva buscadas por puro Hedonismo y deleite sensorial.',
					'**Farming**: acciones mercenarias, de "trabajo por resultado", orientadas a la Eficiencia. El usuario no valora la acción en sí, sólo el resultado extrínseco.',
					'**Tareas**: obligaciones realizadas sólo para evitar consecuencias negativas. Violan la autonomía y causan fricción cognitiva y ansiedad.'
				],
				mcpftNote:
					'La mayoría de sistemas gamificados viven casi enteramente en Farming y Tareas. El trabajo de diseño es mover peso hacia Misiones y Retos — no eliminar el Farming, que tiene un lugar legítimo, sino evitar que sea todo el sistema.',
				oitTitle: '2. Teoría de la Integración Organísmica (OIT)',
				oitQuestion: '¿Cómo alinea BEM las metas con la motivación humana?',
				oitAnswer:
					'En lugar de una división binaria simple entre "intrínseco y extrínseco", BEM estructura las metas en tres niveles operacionales de autodeterminación:',
				oitList: [
					'**Metas intrínsecas**: actividades que se disfrutan por sí mismas. El usuario participa sin presión externa; la acción *es* el premio.',
					'**Metas regulatorias**: recompensas externas totalmente desconectadas de la acción (un cupón de café por resolver una suma). Convierten el juego en trabajo mercenario.',
					'**Metas integradas o introyectadas**: el formato para el que diseña BEM. Logros externos alineados directamente con los impulsos intrínsecos — desbloquear un torneo más difícil al vencer a un jefe. Amplifican el engagement en vez de distraer de él.'
				]
			}
		}[lang]
	);
</script>

<SEO title={t.title} description={t.desc} {lang} />

<FrameworkArticle {lang} eyebrow={t.eyebrow} title={t.header} lede={t.sub} summary={t.summary}>
	<section class="article-section">
		<h2 class="article-section__title">{t.mcpftTitle}</h2>
		<h3 class="article-section__q">{t.mcpftQuestion}</h3>
		<p class="article-section__a">{t.mcpftAnswer}</p>
		<ul class="article-list">
			{#each t.mcpftList as item}
				<li>{@html mdInline(item)}</li>
			{/each}
		</ul>
		<p class="note">{t.mcpftNote}</p>
	</section>

	<section class="article-section">
		<h2 class="article-section__title">{t.oitTitle}</h2>
		<h3 class="article-section__q">{t.oitQuestion}</h3>
		<p class="article-section__a">{t.oitAnswer}</p>
		<ul class="article-list">
			{#each t.oitList as item}
				<li>{@html mdInline(item)}</li>
			{/each}
		</ul>
	</section>
</FrameworkArticle>

<style>
	.note {
		margin-top: var(--s-md);
		padding-left: var(--s-sm);
		border-left: 2px solid var(--c-ember);
		font-size: var(--t-sm);
		line-height: 1.6;
		color: var(--c-ink-mid);
		max-width: 56ch;
	}
</style>
