<script lang="ts">
	import type {
		DashboardsMock,
		FlowMock,
		NightMock,
		ProfileMock,
		StreakMock
	} from '$lib/content/talleres/epcPlaza';

	// «Today» screens drawn as small app windows, so the room reads what Plaza shows at a
	// glance (the Momentum meter has its own component, MeterMock).
	let {
		m,
		label = ''
	}: { m: DashboardsMock | ProfileMock | StreakMock | FlowMock | NightMock; label?: string } =
		$props();

	// Owners of the opening case's dashboards, each in its own color.
	const OWNER: Record<string, string> = {
		Product: 'violet',
		Education: 'green',
		Growth: 'orange'
	};
	// A rising line for every dashboard: each owner sees its number go up.
	const SPARKS = [
		'0,18 10,16 20,17 30,12 40,11 50,7 60,4',
		'0,4 10,6 20,9 30,10 40,13 50,16 60,18',
		'0,18 10,15 20,13 30,10 40,8 50,5 60,2',
		'0,17 10,16 20,12 30,13 40,9 50,8 60,5',
		'0,16 10,17 20,13 30,11 40,10 50,6 60,5'
	];
</script>

<div class="tm" class:night={m.kind === 'night'}>
	<div class="bar">
		<i></i><i></i><i></i>{#if label}<span>{label}</span>{/if}
	</div>

	{#if m.kind === 'dashboards'}
		<div class="dash">
			{#each m.tiles as t, i (t.name)}
				<div class="tile {OWNER[t.owner] ?? 'violet'}">
					<div class="nm"><b>{t.name}</b><span class="metric">{t.metric}</span></div>
					<svg viewBox="0 0 60 20" preserveAspectRatio="none" aria-hidden="true">
						<polyline points={SPARKS[i % SPARKS.length]} />
					</svg>
					<b class="val">{t.value}</b>
					<span class="owner">{t.owner}</span>
				</div>
			{/each}
		</div>
	{:else if m.kind === 'profile'}
		<div class="prof">
			<div class="avatar">
				{m.initials}<i class="dot" title="Active now"></i>
			</div>
			<div class="who">
				<b>{m.name}</b>
				<span>{m.role}</span>
				<span class="presence"><i class="dot sm"></i>{m.presence}</span>
			</div>
		</div>
		<div class="signals">
			<span class="badge"><span aria-hidden="true">⚡</span> {m.badge}</span>
			<div class="stat"><span>Avg. response</span><b>{m.stat}</b></div>
		</div>
		<p class="note"><span aria-hidden="true">ⓘ</span> {m.note}</p>
	{:else if m.kind === 'streak'}
		<div class="streak">
			<span class="flame" aria-hidden="true">🔥</span>
			<b>{m.streak}</b>
		</div>
		<div class="week">
			{#each m.days as d, i (i)}
				<span class="day"><span class="chk" aria-hidden="true">✓</span>{d}</span>
			{/each}
		</div>
		<div class="checkin">
			<div class="crow">
				<span class="av">{m.author[0]}</span>
				<b>{m.author}</b>
				<span class="tag">{m.tag}</span>
				<span class="time">{m.time}</span>
			</div>
			{#each m.lines as l (l.label)}
				<p><span>{l.label}:</span> {l.text}</p>
			{/each}
		</div>
	{:else if m.kind === 'flow'}
		<div class="flow">
			{#each m.steps as st, i (st.label)}
				<div class="step" class:fail={i === m.steps.length - 1}>
					<span class="num">{i + 1}</span>
					<div>
						<span class="slbl">{st.label}</span>
						<b>{st.text}</b>
					</div>
					{#if i === m.steps.length - 1}<span class="x" aria-hidden="true">✕</span>{/if}
				</div>
				{#if i < m.steps.length - 1}<span class="link" aria-hidden="true"></span>{/if}
			{/each}
		</div>
		<div class="err">
			<span aria-hidden="true">⚠</span>
			<b>{m.error}</b>
			<span class="retry">{m.retry}</span>
		</div>
	{:else if m.kind === 'night'}
		<div class="lock">
			<span class="clock">{m.time}</span>
			<div class="notif">
				<span class="app"><span class="appicon">P</span>{m.app}<span class="now">now</span></span>
				<b>{m.title}</b>
				<span>{m.body}</span>
			</div>
		</div>
		<div class="extras">
			<div class="receipt">
				<span class="xlbl">{m.receiptLabel}</span>
				<span class="bubble">Can you check the deck tonight?</span>
				<span class="seen">✓✓ {m.receipt}</span>
			</div>
			<div class="digest">
				<span class="xlbl">{m.digestLabel}</span>
				<span><span aria-hidden="true">🏆</span> {m.digest}</span>
			</div>
		</div>
	{/if}
</div>

<style>
	.tm {
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 0.8em;
		overflow: hidden;
		font-size: 0.85em;
		container-type: inline-size;
	}
	.bar {
		display: flex;
		align-items: center;
		gap: 0.3em;
		padding: 0.45em 0.7em;
		background: var(--violet-tint);
		border-bottom: 1px solid var(--line);
	}
	.bar i {
		width: 0.5em;
		height: 0.5em;
		border-radius: 50%;
		background: color-mix(in srgb, var(--violet) 40%, #fff);
	}
	.bar span {
		margin-left: 0.5em;
		font-size: 0.72em;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--violet);
	}

	/* ── Dashboards: one row per piece ── */
	.dash {
		display: grid;
		gap: 0.35em;
		padding: 0.7em 0.85em 0.8em;
	}
	.tile {
		--k: var(--violet);
		display: grid;
		grid-template-columns: minmax(0, 1fr) 3.6em 3.6em 5.6em;
		align-items: center;
		gap: 0.6em;
		border: 1px solid var(--line);
		border-left: 4px solid var(--k);
		border-radius: 0.45em;
		padding: 0.3em 0.6em;
	}
	.tile.green {
		--k: var(--green);
	}
	.tile.orange {
		--k: var(--orange);
	}
	.nm {
		display: flex;
		align-items: baseline;
		gap: 0.45em;
		min-width: 0;
		font-size: 0.9em;
	}
	.metric {
		font-size: 0.82em;
		color: var(--grey);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.tile svg {
		width: 100%;
		height: 1.1em;
		overflow: visible;
	}
	.tile polyline {
		fill: none;
		stroke: var(--k);
		stroke-width: 2;
		stroke-linejoin: round;
		vector-effect: non-scaling-stroke;
	}
	.val {
		text-align: right;
		color: var(--ink);
	}
	.owner {
		justify-self: end;
		font-size: 0.72em;
		font-weight: 700;
		color: #fff;
		background: var(--k);
		border-radius: 1em;
		padding: 0.1em 0.6em;
	}

	/* ── Profile ── */
	.prof {
		display: flex;
		align-items: center;
		gap: 0.8em;
		padding: 0.85em 0.95em 0.5em;
	}
	.avatar {
		position: relative;
		flex: none;
		width: 3.1em;
		height: 3.1em;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: var(--violet);
		color: #fff;
		font-weight: 700;
		font-size: 1.05em;
	}
	.dot {
		position: absolute;
		right: 0;
		bottom: 0.05em;
		width: 0.8em;
		height: 0.8em;
		border-radius: 50%;
		background: var(--green);
		border: 2.5px solid #fff;
		box-sizing: content-box;
	}
	.dot.sm {
		position: static;
		display: inline-block;
		width: 0.6em;
		height: 0.6em;
		border: 0;
		margin-right: 0.35em;
	}
	.who {
		display: grid;
		gap: 0.05em;
	}
	.who b {
		font-size: 1.1em;
	}
	.who span {
		font-size: 0.85em;
		color: var(--grey);
	}
	.who .presence {
		color: #2e8a3b;
		font-weight: 600;
	}
	.signals {
		display: flex;
		align-items: center;
		gap: 0.6em;
		padding: 0.2em 0.95em 0.6em;
	}
	.badge {
		font-weight: 700;
		font-size: 0.85em;
		color: #8a5a12;
		background: #fef3e5;
		border: 1px solid #f5992866;
		border-radius: 1em;
		padding: 0.2em 0.7em;
	}
	.stat {
		display: flex;
		align-items: baseline;
		gap: 0.4em;
		font-size: 0.85em;
		color: var(--grey);
	}
	.stat b {
		font-size: 1.25em;
		color: var(--ink);
	}
	.note {
		margin: 0;
		padding: 0.5em 0.95em 0.65em;
		font-size: 0.75em;
		color: var(--grey);
		background: var(--bg);
		border-top: 1px dashed var(--line);
	}

	/* ── Streak ── */
	.streak {
		display: flex;
		align-items: center;
		gap: 0.4em;
		padding: 0.8em 0.95em 0.35em;
		font-size: 1.15em;
	}
	.flame {
		font-size: 1.3em;
	}
	.week {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		gap: 0.3em;
		padding: 0.2em 0.95em 0.6em;
	}
	.day {
		display: grid;
		place-items: center;
		gap: 0.05em;
		font-size: 0.72em;
		font-weight: 700;
		color: #b8650c;
		background: #fef3e5;
		border-radius: 0.45em;
		padding: 0.25em 0;
	}
	.chk {
		width: 1.4em;
		height: 1.4em;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: var(--orange);
		color: #fff;
		font-size: 0.85em;
	}
	.checkin {
		margin: 0 0.95em 0.8em;
		border: 1px solid var(--line);
		border-radius: 0.6em;
		padding: 0.55em 0.7em;
		display: grid;
		gap: 0.2em;
	}
	.crow {
		display: flex;
		align-items: center;
		gap: 0.45em;
		margin-bottom: 0.15em;
	}
	.av {
		width: 1.6em;
		height: 1.6em;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: var(--violet-tint);
		color: var(--violet);
		font-weight: 700;
		font-size: 0.85em;
	}
	.tag {
		font-size: 0.68em;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: #fff;
		background: var(--red);
		border-radius: 1em;
		padding: 0.1em 0.55em;
	}
	.time {
		margin-left: auto;
		font-size: 0.75em;
		color: var(--grey);
	}
	.checkin p {
		margin: 0;
		font-size: 0.85em;
	}
	.checkin p span {
		color: var(--grey);
	}

	/* ── Flow ── */
	.flow {
		padding: 0.8em 0.95em 0.5em;
		display: grid;
	}
	.step {
		display: flex;
		align-items: center;
		gap: 0.6em;
		border: 1px solid var(--line);
		border-radius: 0.6em;
		padding: 0.4em 0.6em;
		background: #fff;
	}
	.step .num {
		flex: none;
		width: 1.6em;
		height: 1.6em;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: var(--violet-tint);
		color: var(--violet);
		font-weight: 700;
		font-size: 0.8em;
	}
	.step div {
		display: grid;
		flex: 1;
	}
	.slbl {
		font-size: 0.68em;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--grey);
	}
	.step b {
		font-size: 0.92em;
	}
	.step.fail {
		border-color: color-mix(in srgb, var(--red) 55%, #fff);
		background: #fdf2f3;
	}
	.step.fail .num {
		background: var(--red);
		color: #fff;
	}
	.x {
		color: var(--red);
		font-weight: 800;
	}
	.link {
		display: block;
		width: 2px;
		height: 0.7em;
		margin-left: 1.25em;
		background: var(--line);
	}
	.err {
		display: flex;
		align-items: center;
		gap: 0.5em;
		margin: 0 0.95em 0.85em;
		padding: 0.5em 0.7em;
		border-radius: 0.6em;
		background: var(--ink);
		color: #fff;
		font-size: 0.88em;
	}
	.err b {
		flex: 1;
		font-weight: 600;
	}
	.retry {
		font-size: 0.85em;
		font-weight: 700;
		color: var(--ink);
		background: #fff;
		border-radius: 0.4em;
		padding: 0.15em 0.6em;
	}

	/* ── Night ── */
	.lock {
		background: linear-gradient(160deg, #24204a, #3d3373);
		color: #fff;
		padding: 0.75em 0.95em 0.85em;
		display: grid;
		gap: 0.5em;
	}
	.clock {
		text-align: center;
		font-size: 1.9em;
		font-weight: 700;
		letter-spacing: 0.02em;
		line-height: 1;
	}
	.notif {
		background: rgb(255 255 255 / 0.92);
		color: var(--ink);
		border-radius: 0.8em;
		padding: 0.5em 0.7em;
		display: grid;
		gap: 0.1em;
	}
	.app {
		display: flex;
		align-items: center;
		gap: 0.4em;
		font-size: 0.72em;
		font-weight: 700;
		color: var(--grey);
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}
	.appicon {
		width: 1.5em;
		height: 1.5em;
		border-radius: 0.35em;
		display: grid;
		place-items: center;
		background: var(--violet);
		color: #fff;
	}
	.now {
		margin-left: auto;
		text-transform: none;
		font-weight: 500;
	}
	.notif span:not(.app):not(.appicon):not(.now) {
		font-size: 0.85em;
		color: var(--grey);
	}
	.extras {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.5em;
		padding: 0.7em 0.95em 0.85em;
	}
	.receipt,
	.digest {
		border: 1px solid var(--line);
		border-radius: 0.6em;
		padding: 0.5em 0.6em;
		display: grid;
		gap: 0.3em;
		align-content: start;
		font-size: 0.82em;
	}
	.xlbl {
		font-size: 0.75em;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--grey);
	}
	.bubble {
		justify-self: end;
		background: var(--violet);
		color: #fff;
		border-radius: 0.8em 0.8em 0.2em 0.8em;
		padding: 0.3em 0.6em;
		font-size: 0.92em;
	}
	.seen {
		justify-self: end;
		text-align: right;
		font-size: 0.85em;
		color: var(--red-ink, #c22f37);
		font-weight: 600;
	}
	.digest {
		background: #fef8ee;
	}
	@container (max-width: 22em) {
		.extras {
			grid-template-columns: 1fr;
		}
	}
</style>
