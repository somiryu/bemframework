<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import PlazaProjector from './PlazaProjector.svelte';

	import { createTallerLive } from '$lib/utils/tallerLive.svelte';

	// Panel del facilitador (en español, es para Javier): etapas, menú de expedientes,
	// temporizador, los caminos completos en desplegables, roster y la vista del
	// proyector en miniatura. Lo que ve la sala está en inglés.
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
	const lang = $derived(page.params.lang ?? 'en');
	const isAdmin = $derived(role === 'admin');
	let busy = $state(false);

	const STAGE: Record<string, string> = {
		lobby: 'Entrada',
		intro: 'Apertura',
		situation: 'La situación',
		choose: 'Apuesta y camino',
		room: 'La sala, puntos y podio',
		emerged: 'Qué emergió',
		lens: 'La lente',
		menu: 'Menú de expedientes',
		menuVote: 'Votación de la sala',
		closing: 'Podio final',
		end: 'Para el lunes · contacto'
	};

	const nextLabel = $derived.by(() => {
		switch (view.stage) {
			case 'lobby':
				return 'Empezar';
			case 'intro':
				return view.intro && view.intro.index < view.intro.total - 1
					? 'Siguiente pantalla'
					: 'Abrir el Expediente 0';
			case 'situation':
				return 'Abrir apuesta y camino';
			case 'choose':
				return 'Cerrar votación y revelar la sala';
			case 'room':
				return 'Qué emergió';
			case 'emerged':
				return 'La lente';
			case 'lens':
				return view.played < view.total ? 'Ir al menú' : 'Ir al podio final';
			case 'menuVote':
				return 'Cerrar votación y abrir el ganador';
			case 'closing':
				return 'Para el lunes y contacto';
			default:
				return null;
		}
	});

	async function act(body: Record<string, unknown>) {
		busy = true;
		try {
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

	const TIMERS = [30, 60, 90, 120, 180];
	const label = (s: number) => (s >= 60 ? `${s / 60} min` : `${s} s`);

	// ---- Co-facilitador y reinicio (solo facilitador principal) ----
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

<div class="pz host">
	<div class="topbar">
		<div class="left">
			<img src="/taller/plaza/bem-logo.png" alt="" />
			<b class="brand">Behavior Is a Symptom</b>
			<span class="pill">Sala <b>{code}</b></span>
			<span class="pill"
				>{view.stage === 'intro' && view.intro
					? `Apertura · ${view.intro.index + 1} de ${view.intro.total}`
					: STAGE[view.stage]}{view.case &&
				!['menu', 'menuVote', 'closing', 'end'].includes(view.stage)
					? ` · ${view.case.tag}`
					: ''}</span
			>
			<span class="pill"><b>{view.participantCount}</b> jugadores</span>
			<span class="pill"><b>{view.played}</b> de {view.total} expedientes jugados</span>
			{#if view.stage === 'choose'}
				<span class="pill"><b>{view.betCount}</b> apuestas</span>
				<span class="pill"><b>{view.responseCount}</b> caminos</span>
			{:else if view.stage === 'menuVote'}
				<span class="pill"><b>{view.responseCount}</b> respuestas</span>
			{/if}
		</div>
		<a class="pz-btn ghost sm" href="/{lang}/taller/{code}/proyector" target="_blank" rel="noopener"
			>Abrir proyector ↗</a
		>
	</div>

	<div class="controls">
		<button
			class="pz-btn ghost"
			type="button"
			disabled={busy || view.stage === 'lobby'}
			onclick={() => act({ to: 'prev' })}>← Anterior</button
		>
		<button
			class="pz-btn"
			type="button"
			disabled={busy || !nextLabel}
			onclick={() => act({ to: 'next' })}
			>{nextLabel
				? `${nextLabel} →`
				: view.stage === 'menu'
					? 'Escoge un expediente abajo'
					: 'Fin de la sesión'}</button
		>
		<button
			class="pz-btn ghost"
			type="button"
			disabled={busy || !view.canFinish}
			onclick={() => act({ to: 'final' })}
			title="Salta al podio final. Si estás a mitad de un expediente, ese expediente no suma puntos."
			>Finalizar → podio ⇥</button
		>
		<span class="sep"></span>
		<span class="pz-muted">Temporizador:</span>
		{#each TIMERS as s (s)}
			<button
				class="tbtn"
				type="button"
				disabled={busy}
				onclick={() => live.post({ type: 'timer', seconds: s })}>{label(s)}</button
			>
		{/each}
		<button
			class="tbtn"
			type="button"
			disabled={busy || !view.timer}
			onclick={() => live.post({ type: 'timer', seconds: null })}>Quitar</button
		>
		{#if live.error}<span class="err" role="alert">{live.error}</span>{/if}
	</div>

	{#if view.stage === 'menu' && view.menu}
		<section class="panel">
			<h3>Escoge el siguiente expediente, o que vote la sala</h3>
			<div class="menu">
				{#each view.menu as m (m.id)}
					<button
						class="mi"
						type="button"
						disabled={busy || m.played}
						onclick={() => act({ to: 'pick', caseId: m.id })}
					>
						<span class="pz-eyebrow">{m.tag}{m.played ? ' · jugado' : ''}</span>
						<b>{m.title}</b>
						<span class="pz-muted">{m.teaser}</span>
					</button>
				{/each}
			</div>
			<div class="row">
				<button
					class="pz-btn"
					type="button"
					disabled={busy || view.menu.every((m: any) => m.played)}
					onclick={() => act({ to: 'menuVote' })}>Que vote la sala</button
				>
				<button
					class="pz-btn ghost"
					type="button"
					disabled={busy}
					onclick={() => act({ to: 'final' })}>Finalizar → podio</button
				>
			</div>
		</section>
	{/if}

	{#if view.case && ['situation', 'choose', 'room'].includes(view.stage)}
		<section class="panel">
			<h3>Los cuatro caminos · {view.case.tag}</h3>
			<p class="pz-muted small">
				El proyector muestra solo nombre y descripción. En el teléfono, cada jugador ve por qué
				convence y paga 5 BEM coins por abrir una contradicción.
			</p>
			<div class="paths">
				{#each view.case.paths as p (p.id)}
					<details class="pdet pz-path {p.id}">
						<summary>
							<span class="pz-hex">{p.id.toUpperCase()}</span>
							<span><b>{p.name}</b> <span class="pz-muted">· {p.mechanic}</span></span>
						</summary>
						<p>{p.text}</p>
						<p><b class="why">Por qué convence:</b> {p.why}</p>
						<p class="contra"><b>La contradicción:</b> {p.contradiction}</p>
					</details>
				{/each}
			</div>
		</section>
	{/if}

	<div class="grid">
		<PlazaProjector {view} {qrSvg} {joinUrl} {contactQr} />

		<aside class="side">
			{#if view.board && view.stage !== 'room'}
				<section class="panel">
					<h3>Podio completo</h3>
					<ol class="full">
						{#each view.board as r (r.name + r.rank)}<li>
								{r.rank}. {r.name} · <b>{r.score}</b>
							</li>{/each}
					</ol>
				</section>
			{:else if view.board}
				<section class="panel">
					<h3>Podio completo · tras {view.played}</h3>
					<ol class="full">
						{#each view.board as r (r.name + r.rank)}<li>
								{r.rank}. {r.name} · <b>{r.score}</b>
								<span class="pz-muted">({r.delta > 0 ? '+' : ''}{r.delta})</span>
							</li>{/each}
					</ol>
				</section>
			{/if}
			{#if view.roster}
				<section class="panel">
					<h3>Roster · {view.roster.filter((r: any) => r.done).length} de {view.roster.length}</h3>
					<ul class="roster">
						{#each view.roster as r (r.email)}
							<li class:done={r.done}>
								<span>{r.done ? '✓' : '·'}</span>
								<span class="rn">{r.name}</span>
								{#if r.bet !== undefined}<em
										>{r.bet ? 'apostó' : 'sin apuesta'} · {r.done ? 'eligió' : 'sin camino'}</em
									>{/if}
							</li>
						{/each}
					</ul>
				</section>
			{/if}
		</aside>
	</div>

	<p class="pz-muted small">
		Atajos: → o Av Pág avanza, ← o Re Pág retrocede. El proyector se abre en otra ventana y se
		sincroniza solo: compártelo en la llamada.
	</p>

	<section class="admin">
		<div class="block">
			<span class="pz-eyebrow">Enlace de la sala</span>
			<code>{joinUrl}</code>
		</div>
		{#if isAdmin}
			<div class="block">
				<span class="pz-eyebrow">Co-facilitador</span>
				{#if hostCode}
					<span>Código: <code>{showHostCode ? hostCode : '••••••••'}</code></span>
					<button class="link" type="button" onclick={() => (showHostCode = !showHostCode)}
						>{showHostCode ? 'Ocultar' : 'Mostrar'}</button
					>
					<button class="link" type="button" onclick={() => setHostCode('generate')}
						>Generar otro</button
					>
					<button class="link" type="button" onclick={() => setHostCode('revoke')}>Revocar</button>
				{:else}
					<button class="link" type="button" onclick={() => setHostCode('generate')}
						>Generar código</button
					>
				{/if}
			</div>
			<div class="block">
				<span class="pz-eyebrow">Datos</span>
				<a class="link" href="/api/taller/{code}/export">Descargar CSV</a>
				{#if confirmReset}
					<span class="warn">Se borran todos los participantes y respuestas.</span>
					<button class="link danger" type="button" onclick={reset}>Sí, reiniciar</button>
					<button class="link" type="button" onclick={() => (confirmReset = false)}>Cancelar</button
					>
				{:else}
					<button class="link" type="button" onclick={() => (confirmReset = true)}
						>Reiniciar sala</button
					>
				{/if}
			</div>
		{/if}
		{#if msg}<p class="pz-muted">{msg}</p>{/if}
	</section>
</div>

<style>
	.host {
		min-height: 100vh;
		max-width: 1440px;
		margin: 0 auto;
		padding: 14px 16px 40px;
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
	}
	.left img {
		width: 28px;
	}
	.brand {
		color: var(--violet);
		margin-right: 6px;
	}
	.pill {
		border: 1px solid var(--line);
		background: #fff;
		border-radius: 99px;
		padding: 3px 10px;
		font-size: 12px;
		color: var(--grey);
	}
	.pill b {
		color: var(--ink);
	}
	.sm {
		padding: 6px 14px;
		font-size: 13px;
	}
	.controls {
		display: flex;
		gap: 8px;
		flex-wrap: wrap;
		align-items: center;
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 12px;
		padding: 8px;
	}
	.controls .pz-btn {
		padding: 8px 16px;
	}
	.sep {
		flex: 1;
	}
	.tbtn {
		border: 1px solid var(--line);
		background: var(--bg);
		border-radius: 8px;
		padding: 4px 9px;
		font-size: 12px;
	}
	.err {
		color: var(--red-ink);
		font-weight: 600;
	}
	.panel {
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 12px;
		padding: 12px;
		display: grid;
		gap: 10px;
	}
	.panel h3 {
		font-size: 14px;
	}
	.menu {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
		gap: 8px;
	}
	.mi {
		display: grid;
		gap: 3px;
		text-align: left;
		background: var(--bg);
		border: 1px solid var(--line);
		border-radius: 10px;
		padding: 10px;
	}
	.mi:hover:not(:disabled) {
		border-color: var(--violet);
	}
	.mi:disabled {
		opacity: 0.4;
	}
	.row {
		display: flex;
		gap: 8px;
	}
	.grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 300px;
		gap: 12px;
		align-items: start;
	}
	.grid > :global(.frame) {
		border: 1px solid var(--line);
		border-radius: 12px;
		overflow: hidden;
	}
	.side {
		display: grid;
		gap: 12px;
	}
	.full,
	.roster {
		margin: 0;
		padding: 0;
		list-style: none;
		max-height: 360px;
		overflow: auto;
		display: grid;
		gap: 3px;
		font-size: 13px;
	}
	.roster li {
		display: flex;
		gap: 6px;
		color: var(--grey);
	}
	.roster li.done {
		color: var(--ink);
	}
	.rn {
		flex: 1;
	}
	.roster em {
		font-size: 11px;
	}
	.small {
		font-size: 12px;
	}
	.admin {
		display: flex;
		gap: 24px;
		flex-wrap: wrap;
		align-items: flex-start;
		border-top: 1px solid var(--line);
		padding-top: 12px;
	}
	.block {
		display: flex;
		gap: 8px;
		align-items: center;
		flex-wrap: wrap;
	}
	.link {
		background: none;
		border: 0;
		padding: 0;
		color: var(--violet);
		text-decoration: underline;
		font-size: 13px;
	}
	.link.danger,
	.warn {
		color: var(--red-ink);
	}
	@media (max-width: 1000px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
	.paths {
		display: grid;
		gap: 0.4em;
	}
	.pdet {
		border: 1px solid var(--line);
		border-left: 0.3em solid var(--c);
		border-radius: 0.6em;
		padding: 0.45em 0.7em;
		background: #fff;
	}
	.pdet summary {
		display: flex;
		align-items: center;
		gap: 0.6em;
		cursor: pointer;
	}
	.pdet summary .pz-hex {
		--s: 1.6em;
		font-size: 0.8em;
	}
	.pdet p {
		margin: 0.45em 0 0;
	}
	.pdet .why {
		color: var(--green-ink);
	}
	.pdet .contra {
		background: var(--ct);
		border-radius: 0.4em;
		padding: 0.35em 0.55em;
	}
	.pdet .contra b {
		color: var(--ci);
	}
</style>
