<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import TallerFrame from '$lib/components/taller/TallerFrame.svelte';
	import HostLive from './HostLive.svelte';
	import SalaHost from '$lib/components/sala/SalaHost.svelte';
	import SalaFonts from '$lib/components/sala/SalaFonts.svelte';
	import '$lib/components/sala/sala.css';
	import PEHost from '$lib/components/puertoEco/PEHost.svelte';
	import PlazaHost from '$lib/components/plaza/PlazaHost.svelte';
	import PlazaFonts from '$lib/components/plaza/PlazaFonts.svelte';
	import '$lib/components/plaza/plaza.css';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	const lang = $derived(page.params.lang ?? 'es');
</script>

<svelte:head>
	<title>Facilitador · Sala {data.code}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#if data.role && data.isSala && data.salaView}
	<SalaFonts />
	<div class="sala">
		<SalaHost
			code={data.code}
			initialView={data.salaView}
			role={data.role}
			initialHostCode={data.hostCode}
			qrSvg={data.qr}
			joinUrl={data.joinUrl}
		/>
	</div>
{:else if data.role && data.isPlaza && data.plazaView}
	<PlazaFonts />
	<PlazaHost
		code={data.code}
		initialView={data.plazaView}
		role={data.role}
		initialHostCode={data.hostCode}
		qrSvg={data.qr}
		joinUrl={data.joinUrl}
		contactQr={data.contactQr}
	/>
{:else if data.role && data.isPE && data.peView}
	<SalaFonts />
	<div class="sala">
		<PEHost
			code={data.code}
			initialView={data.peView}
			role={data.role}
			initialHostCode={data.hostCode}
			qrSvg={data.qr}
			joinUrl={data.joinUrl}
			contactQr={data.contactQr}
		/>
	</div>
{:else if data.role && data.view}
	<HostLive
		code={data.code}
		initialView={data.view}
		role={data.role}
		initialHostCode={data.hostCode}
	/>
{:else if data.isPlaza}
	<!-- Co-facilitator gate for the EPC room: BEM look, not the Uniandes slide frame. -->
	<PlazaFonts />
	<div class="pz pzgate">
		<form method="POST" action="?/cohostLogin" class="pz-card" use:enhance>
			<img src="/taller/plaza/bem-logo.png" alt="BEM" width="56" height="56" />
			<span class="pz-eyebrow">Sala {data.code} · Facilitador</span>
			<h1>Behavior Is a Symptom</h1>
			<p class="pz-muted">
				Escribe el código de co-facilitador que te dio el facilitador principal.
			</p>
			<label for="hostCode" class="pz-eyebrow">Código de co-facilitador</label>
			<input
				id="hostCode"
				name="hostCode"
				autocomplete="off"
				autocapitalize="characters"
				spellcheck="false"
				placeholder="Ej.: K7M2QX9A"
				required
			/>
			{#if form?.error}<p class="err">{form.error}</p>{/if}
			<button class="pz-btn" type="submit">Entrar a los controles</button>
			<p class="pz-muted small">
				¿Eres el facilitador principal? <a href="/{lang}/taller?facilitador">Entra con tu cuenta</a
				>.
			</p>
		</form>
	</div>
{:else}
	<TallerFrame code={data.code} badge="Facilitador">
		<div class="tl-stack gate">
			<h1>Controles de la sala</h1>
			<p class="lead">Escribe el código de co-facilitador que te dio el facilitador principal.</p>
			<form method="POST" action="?/cohostLogin" class="tl-card form" use:enhance>
				<label for="hostCode" class="tl-eyebrow">Código de co-facilitador</label>
				<input
					id="hostCode"
					name="hostCode"
					class="tl-input code"
					autocomplete="off"
					autocapitalize="characters"
					spellcheck="false"
					placeholder="Ej.: K7M2QX9A"
					required
				/>
				{#if form?.error}<p class="tl-error">{form.error}</p>{/if}
				<button class="tl-btn" type="submit">Entrar a los controles</button>
			</form>
			<p class="tl-muted">
				¿Eres el facilitador principal? <a href="/{lang}/taller?facilitador">Entra con tu cuenta</a
				>.
			</p>
		</div>
	</TallerFrame>
{/if}

<style>
	.pzgate {
		min-height: 100dvh;
		display: grid;
		place-items: center;
		padding: 1.5rem;
		background: #f6f5fa;
	}
	.pzgate form {
		width: min(26rem, 100%);
		display: grid;
		gap: 0.7rem;
		padding: 1.6rem;
	}
	.pzgate h1 {
		font-size: 1.6rem;
	}
	.pzgate input {
		font: inherit;
		font-size: 1.2rem;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		padding: 0.7rem 0.9rem;
		border: 1px solid #e3e0ec;
		border-radius: 0.7rem;
	}
	.pzgate .err {
		color: #e9434b;
	}
	.pzgate .small {
		font-size: 0.85rem;
	}
	.pzgate a {
		color: #5e4e9d;
	}

	.gate {
		max-width: 560px;
		margin: 0 auto;
	}

	.lead {
		font-size: 1.12rem;
		color: var(--tl-fg-2);
	}

	.form {
		display: grid;
		gap: 12px;
	}

	.code {
		text-transform: uppercase;
		letter-spacing: 0.14em;
		font-weight: 500;
	}

	a {
		color: var(--tl-purple-ink);
	}
</style>
