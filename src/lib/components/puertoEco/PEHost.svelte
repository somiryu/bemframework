<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import PEProjector from './PEProjector.svelte';
	import { createTallerLive } from '$lib/utils/tallerLive.svelte';

	// Controles del facilitador: etapas, menú de expedientes, temporizadores, guion y
	// roster. El proyector se ve en miniatura. Pensado para el portátil del facilitador.
	let {
		code,
		initialView,
		role,
		initialHostCode = null,
		qrSvg,
		joinUrl,
		contactQr = ''
	}: {
		code: string;
		initialView: any;
		role: 'admin' | 'cohost';
		initialHostCode?: string | null;
		qrSvg: string;
		joinUrl: string;
		contactQr?: string;
	} = $props();

	// svelte-ignore state_referenced_locally
	const live = createTallerLive<any>(code, initialView, 'host');
	onMount(() => live.start());

	const view = $derived(live.view);
	const lang = $derived(page.params.lang ?? 'es');
	const isAdmin = $derived(role === 'admin');
	let busy = $state(false);

	const STAGE: Record<string, string> = {
		lobby: 'Entrada',
		intro: 'Contexto',
		ficha: 'Ficha de Puerto Eco',
		case: 'El caso',
		table: 'Discusión en mesa',
		bet: 'Apuesta y respuesta',
		reveal: 'Revelación',
		points: 'Qué significa',
		hyper: 'Chequeo de hiperescepticismo',
		hyperReveal: 'Resultado del chequeo',
		cta: 'Llamado a la acción',
		menu: 'Menú de expedientes',
		menuVote: 'Votación de la sala',
		closing: 'Cierre · muro',
		closingWall: 'Muro proyectado',
		end: 'Fin'
	};

	const nextLabel = $derived.by(() => {
		switch (view.stage) {
			case 'lobby':
				return 'Abrir el contexto';
			case 'intro':
				return view.intro && view.intro.index < view.intro.total - 1 ? 'Siguiente pantalla' : 'Abrir la ficha';
			case 'ficha':
				return 'Abrir el Expediente 0';
			case 'case':
				return view.case?.tableTalkMinutes > 0 ? 'Abrir la discusión en mesa' : 'Abrir la apuesta';
			case 'table':
				return 'Abrir la apuesta';
			case 'bet':
				return 'Cerrar y revelar';
			case 'reveal':
				return 'Ver qué significa';
			case 'points':
				return 'Seguir';
			case 'hyper':
				return 'Mostrar el resultado';
			case 'hyperReveal':
				return 'Abrir el llamado a la acción';
			case 'cta':
				return 'Terminar el caso';
			case 'menuVote':
				return 'Cerrar la votación y abrir el ganador';
			case 'closing':
				return 'Mostrar el muro';
			case 'closingWall':
				return 'Terminar';
			default:
				return null;
		}
	});

	async function act(body: Record<string, unknown>) {
		busy = true;
		try {
			// `from`: la etapa que estoy viendo. Si otro facilitador (o un doble clic) ya la movió,
			// el servidor no avanza dos veces.
			await live.post({ type: 'advance', from: view.seq, ...body });
		} finally {
			busy = false;
		}
	}

	function onKey(e: KeyboardEvent) {
		const t = e.target as HTMLElement;
		if (busy || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return;
		if ((e.key === 'ArrowRight' || e.key === 'PageDown') && nextLabel) {
			e.preventDefault();
			act({ to: 'next' });
		} else if ((e.key === 'ArrowLeft' || e.key === 'PageUp') && view.stage !== 'lobby') {
			e.preventDefault();
			act({ to: 'prev' });
		}
	}

	const TIMERS = [10, 30, 45, 60, 120, 180];
	const label = (s: number) => (s >= 60 ? `${s / 60} min` : `${s} s`);

	// ---- Código de co-facilitador y reinicio (solo facilitador principal) ----
	// svelte-ignore state_referenced_locally
	let hostCode = $state<string | null>(initialHostCode);
	let showHostCode = $state(false);
	let confirmReset = $state(false);
	let msg = $state<string | null>(null);

	async function setHostCode(action: 'generate' | 'revoke') {
		const res = await fetch(`/api/taller/${code}`, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ type: 'hostCode', action })
		}).catch(() => null);
		if (!res || !res.ok) {
			msg = 'No se pudo actualizar el código.';
			return;
		}
		hostCode = (await res.json()).hostCode;
		showHostCode = action === 'generate';
		msg = action === 'revoke' ? 'Código revocado.' : 'Código nuevo listo.';
	}

	async function reset() {
		confirmReset = false;
		await live.post({ type: 'reset' });
		msg = 'Sala reiniciada: sin participantes ni respuestas.';
	}
</script>

<svelte:window onkeydown={onKey} />

<div class="host">
	<div class="topbar">
		<div class="left">
			<span class="brand">La Mesa de Puerto Eco</span>
			<span class="pill">Sala <b>{code}</b></span>
			<span class="pill"
				>{view.stage === 'intro' && view.intro
					? `${view.intro.slide.section} · ${view.intro.index + 1} de ${view.intro.total}`
					: STAGE[view.stage]}</span
			>
			<span class="pill"><b>{view.participantCount}</b> personas</span>
			{#if view.stage === 'bet'}
				<span class="pill"><b>{view.betCount}</b> apuestas</span>
				<span class="pill"><b>{view.answerCount}</b> respuestas</span>
			{:else if ['hyper', 'menuVote', 'closing'].includes(view.stage)}
				<span class="pill"><b>{view.responseCount}</b> respuestas</span>
			{/if}
		</div>
		<a class="btn ghost" href="/{lang}/taller/{code}/proyector" target="_blank" rel="noopener">Abrir proyector ↗</a>
	</div>

	<div class="controls">
		<button class="btn" type="button" disabled={busy || view.stage === 'lobby'} onclick={() => act({ to: 'prev' })}>← Anterior</button>
		<button class="btn primary" type="button" disabled={busy || !nextLabel} onclick={() => act({ to: 'next' })}
			>{nextLabel ? `${nextLabel} →` : view.stage === 'menu' ? 'Escoge un expediente' : 'Fin de la sesión'}</button
		>
		<button
			class="btn"
			type="button"
			disabled={busy || !view.canFinish}
			onclick={() => act({ to: 'final' })}
			title="Va al cierre. Si estás a mitad de un caso, ese caso queda sin revelar.">Ir al cierre ⇥</button
		>
		<span class="sep"></span>
		<span class="muted">Temporizador:</span>
		{#each TIMERS as s}
			<button class="btn small" type="button" disabled={busy} onclick={() => live.post({ type: 'timer', seconds: s })}>{label(s)}</button>
		{/each}
		<button class="btn small" type="button" disabled={busy || !view.timer} onclick={() => live.post({ type: 'timer', seconds: null })}>Quitar</button>
		{#if live.error}<span class="err" role="alert">{live.error}</span>{/if}
	</div>

	{#if view.stage === 'menu'}
		<section class="panel">
			<h3>Escoge el siguiente expediente</h3>
			<div class="menu">
				{#each view.menu as m}
					<button class="mi" type="button" disabled={busy || m.played} onclick={() => act({ to: 'pick', caseId: m.id })}>
						<span class="tagl">{m.tag}{m.played ? ' · jugado' : ''}</span>
						<b>{m.title}</b>
						<span class="muted">{m.teaser}</span>
					</button>
				{/each}
			</div>
			<div class="controls inner">
				<button class="btn" type="button" disabled={busy} onclick={() => act({ to: 'menuVote' })}>Que vote la sala</button>
			</div>
		</section>
	{/if}

	<div class="grid">
		<PEProjector {view} {qrSvg} {joinUrl} {contactQr} />

		<aside class="side">
			{#if view.facilitatorNotes?.length}
				<section class="panel">
					<h3>Guion del facilitador</h3>
					<ul class="notes">
						{#each view.facilitatorNotes as n}<li>{n}</li>{/each}
					</ul>
				</section>
			{/if}
			{#if view.roster}
				<section class="panel">
					<h3>Roster · {view.roster.filter((r: any) => r.done).length} de {view.roster.length} completos</h3>
					<ul class="roster">
						{#each view.roster as r}
							<li class:done={r.done}>
								<span>{r.done ? '✓' : '·'}</span>
								{r.email}
								{#if r.bet !== undefined}<em>{r.bet ? 'apostó' : 'sin apuesta'} · {r.answer ? 'respondió' : 'sin respuesta'}</em>{/if}
							</li>
						{/each}
					</ul>
				</section>
			{/if}
		</aside>
	</div>

	<p class="hint">Atajos: → o Av Pág avanza, ← o Re Pág retrocede. El proyector se abre en otra ventana y se sincroniza solo.</p>

	<section class="admin">
		<div class="block">
			<span class="eyebrow">Enlace de la sala</span>
			<code>{joinUrl}</code>
		</div>
		{#if isAdmin}
			<div class="block">
				<span class="eyebrow">Co-facilitador</span>
				{#if hostCode}
					<span>Código: <code>{showHostCode ? hostCode : '••••••••'}</code></span>
					<button class="link" type="button" onclick={() => (showHostCode = !showHostCode)}>{showHostCode ? 'Ocultar' : 'Mostrar'}</button>
					<button class="link" type="button" onclick={() => setHostCode('generate')}>Generar otro</button>
					<button class="link" type="button" onclick={() => setHostCode('revoke')}>Revocar</button>
				{:else}
					<button class="link" type="button" onclick={() => setHostCode('generate')}>Generar código</button>
				{/if}
			</div>
			<div class="block">
				<span class="eyebrow">Datos</span>
				<a class="link" href="/api/taller/{code}/export">Descargar CSV</a>
				{#if confirmReset}
					<span class="warn">Se borran todos los participantes y respuestas.</span>
					<button class="link danger" type="button" onclick={reset}>Sí, reiniciar</button>
					<button class="link" type="button" onclick={() => (confirmReset = false)}>Cancelar</button>
				{:else}
					<button class="link" type="button" onclick={() => (confirmReset = true)}>Reiniciar sala</button>
				{/if}
			</div>
		{/if}
		{#if msg}<p class="muted">{msg}</p>{/if}
	</section>
</div>

<style>
	.host {
		max-width: 1400px;
		margin: 0 auto;
		padding: 16px max(16px, env(safe-area-inset-left, 0px)) 40px;
		display: flex;
		flex-direction: column;
		gap: 12px;
		font-size: 14px;
	}
	.topbar,
	.left {
		display: flex;
		align-items: center;
		gap: 8px;
		flex-wrap: wrap;
	}
	.topbar {
		justify-content: space-between;
		gap: 12px;
	}
	.brand {
		font-family: var(--f-display);
		font-weight: 700;
		letter-spacing: 0.06em;
		color: var(--brass);
		font-size: 18px;
		margin-right: 6px;
	}
	.pill {
		border: 1px solid var(--line);
		border-radius: 99px;
		padding: 3px 10px;
		font-family: var(--f-mono);
		font-size: 12px;
		color: var(--muted);
	}
	.pill b {
		color: var(--paper);
		font-weight: 500;
	}
	.controls {
		display: flex;
		gap: 8px;
		flex-wrap: wrap;
		align-items: center;
		background: var(--panel);
		border: 1px solid var(--line);
		border-radius: 8px;
		padding: 8px;
	}
	.controls.inner {
		border: 0;
		padding: 8px 0 0;
		background: none;
	}
	.sep {
		flex: 1;
	}
	.btn {
		border: 1px solid var(--line);
		background: var(--panel-2);
		border-radius: 6px;
		padding: 9px 14px;
		font-weight: 500;
		text-decoration: none;
		color: var(--paper);
	}
	.btn.small {
		padding: 5px 9px;
		font-size: 12px;
	}
	.btn:hover:not(:disabled) {
		border-color: var(--brass);
	}
	.btn:disabled {
		opacity: 0.4;
		cursor: not-allowed;
	}
	.btn.primary {
		background: var(--brass);
		border-color: var(--brass);
		color: #1a1405;
		font-weight: 600;
	}
	.btn.ghost {
		background: transparent;
	}
	.err {
		color: var(--rojo);
	}
	.grid {
		display: grid;
		grid-template-columns: minmax(0, 2fr) minmax(260px, 1fr);
		gap: 12px;
		align-items: start;
	}
	@media (max-width: 900px) {
		.grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	.side {
		display: grid;
		gap: 12px;
	}
	.panel {
		background: var(--panel);
		border: 1px solid var(--line);
		border-radius: 8px;
		padding: 12px;
		display: grid;
		gap: 8px;
	}
	.panel h3 {
		font-size: 15px;
		color: var(--brass);
	}
	.notes {
		list-style: disc;
		margin: 0;
		padding-left: 1.1em;
		display: grid;
		gap: 8px;
	}
	.roster {
		margin: 0;
		padding: 0;
		list-style: none;
		max-height: 260px;
		overflow: auto;
		font-family: var(--f-mono);
		font-size: 12px;
		color: var(--muted);
	}
	.roster em {
		font-style: normal;
		color: var(--faint);
		margin-left: 6px;
	}
	.roster li.done {
		color: var(--verde);
	}
	.menu {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 8px;
	}
	.mi {
		display: flex;
		flex-direction: column;
		gap: 4px;
		text-align: left;
		padding: 10px;
		border: 1px solid var(--line);
		border-radius: 8px;
		background: var(--panel-2);
	}
	.mi:hover:not(:disabled) {
		border-color: var(--brass);
	}
	.mi:disabled {
		opacity: 0.4;
	}
	.tagl {
		font-family: var(--f-mono);
		font-size: 12px;
		color: var(--brass);
	}
	.hint {
		font-size: 12px;
		color: var(--faint);
	}
	.admin {
		display: grid;
		gap: 10px;
		border-top: 1px solid var(--line);
		padding-top: 14px;
	}
	.block {
		display: flex;
		gap: 10px;
		align-items: center;
		flex-wrap: wrap;
	}
	code {
		font-family: var(--f-mono);
		color: var(--paper);
		background: var(--panel);
		padding: 2px 6px;
		border-radius: 4px;
		word-break: break-all;
	}
	.link {
		background: none;
		border: 0;
		padding: 0;
		color: var(--brass-hi);
		text-decoration: underline;
		font-size: 13px;
	}
	.link.danger,
	.warn {
		color: var(--rojo);
	}
</style>
