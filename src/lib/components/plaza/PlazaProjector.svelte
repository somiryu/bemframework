<script lang="ts">
	import PlazaTimer from './PlazaTimer.svelte';
	import Situation from './Situation.svelte';
	import PathCard from './PathCard.svelte';
	import Sketch from './Sketch.svelte';
	import SplitBars from './SplitBars.svelte';
	import Board from './Board.svelte';
	import WordCloud from './WordCloud.svelte';
	import Emerged from './Emerged.svelte';
	import Lens from './Lens.svelte';

	// Shared screen (16:9). Everything is sized in em off the container width, so the
	// same layout works full screen, in a screen share and as the facilitator's preview.
	let {
		view,
		qrSvg,
		joinUrl,
		contactQr = ''
	}: { view: any; qrSvg: string; joinUrl: string; contactQr?: string } = $props();

	const c = $derived(view.case);
	const shortUrl = $derived(joinUrl.replace(/^https?:\/\//, ''));
	const menuMax = $derived(Math.max(1, ...(view.menuVotes ?? [0])));
</script>

<div class="frame">
	<div class="pz pzp">
		<header class="top">
			<div class="brand">
				<img src="/taller/plaza/bem-logo.png" alt="BEM" />
				<span>Behavior Is a Symptom</span>
			</div>
			<div class="meta">
				<PlazaTimer timer={view.timer} serverNow={view.serverNow} />
				{#if c && view.stage !== 'lobby'}<span class="chip">{c.tag} · {c.title}</span>{/if}
				{#if view.stage === 'choose'}
					<span class="chip">{view.betCount} bets · {view.responseCount} paths</span>
				{:else if ['anticipate', 'menuVote'].includes(view.stage)}
					<span class="chip">{view.responseCount} answers</span>
				{/if}
				<span class="chip">{view.participantCount} players</span>
			</div>
		</header>

		<main>
			{#if view.stage === 'lobby'}
				<section class="lobby">
					<div class="hero">
						<img class="logo pz-pop" src="/taller/plaza/bem-logo.png" alt="BEM" />
						<span class="pz-eyebrow">Interactive session · BEM framework</span>
						<h1>Behavior Is a Symptom</h1>
						<p class="pz-muted lead">
							How a game designer reads goals and feedback in a complex human system: six case files
							from a work tool that gamified too late.
						</p>
					</div>
					<div class="join pz-card">
						<div class="qr">{@html qrSvg}</div>
						<p class="url">{shortUrl}</p>
						<p class="pz-muted">Scan or type the link · email only, no password</p>
						<p class="count">
							<b>{view.participantCount}</b>
							{view.participantCount === 1 ? 'player' : 'players'} in
						</p>
					</div>
				</section>
			{:else if view.stage === 'intro' && view.intro}
				{@const s = view.intro.screen}
				<section class="intro">
					<span class="pz-eyebrow">{s.eyebrow} · {view.intro.index + 1} of {view.intro.total}</span>
					<h1>{s.title}</h1>
					{#if s.lead}<p class="lead">{s.lead}</p>{/if}
					<div class="items" class:five={s.items.length === 5}>
						{#each s.items as it, i (it.title)}
							<div class="item pz-card pz-rise" style="--d:{(0.1 + i * 0.1).toFixed(2)}s">
								<h3>{it.title}</h3>
								<p class="pz-muted">{it.text}</p>
							</div>
						{/each}
					</div>
					{#if s.footnote}<p class="foot">{s.footnote}</p>{/if}
				</section>
			{:else if c && view.stage === 'situation'}
				<section>
					<span class="pz-eyebrow">{c.tag} · {c.title} · The situation</span>
					<h1 class="h">{c.situation.headline}</h1>
					<Situation {c} />
				</section>
			{:else if c && view.stage === 'choose'}
				<section>
					<span class="pz-eyebrow">{c.tag} · Bet how the room splits, then choose a path</span>
					<h1 class="h">{c.question}</h1>
					<div class="paths">
						{#each c.paths as p (p.id)}<PathCard {p} />{/each}
					</div>
				</section>
			{:else if c && view.stage === 'anticipate'}
				<section>
					<span class="pz-eyebrow">{c.tag} · Anticipate · open answer</span>
					<h1 class="h">{c.anticipate.question}</h1>
					<p class="pz-muted sub">{c.anticipate.hint}</p>
					<div class="sketches">
						{#each c.paths as p (p.id)}
							<div class="pz-path {p.id} sk">
								<div class="skh">
									<span class="pz-hex">{p.id.toUpperCase()}</span><b>{p.name}</b>
								</div>
								<Sketch lines={p.sketch} path={p.id} />
							</div>
						{/each}
					</div>
				</section>
			{:else if c && view.stage === 'room' && view.split}
				<section class="room">
					<div>
						<span class="pz-eyebrow">{c.tag} · How the room chose</span>
						<h1 class="h">The room's split</h1>
						<p class="pz-muted sub">
							No path is better. Points went to whoever read the room best.
						</p>
						<SplitBars paths={c.paths} split={view.split} />
					</div>
					<div class="pz-card boardcard">
						<Board
							rows={view.board ?? []}
							title="Leaderboard · after {view.played} of {view.total}"
						/>
					</div>
				</section>
			{:else if c && view.stage === 'cloud' && view.cloud}
				<section class="cloudsec">
					<span class="pz-eyebrow">{c.tag} · What the room expects to emerge</span>
					<h1 class="h">{c.anticipate.question}</h1>
					<div class="cloudbox pz-card">
						<WordCloud words={view.cloud.words} />
					</div>
					<p class="pz-muted sub">
						{view.cloud.answers}
						{view.cloud.answers === 1 ? 'answer' : 'answers'}
					</p>
				</section>
			{:else if c && view.stage === 'emerged' && view.emerged}
				<section>
					<span class="pz-eyebrow">{c.tag} · What emerged at 8 weeks (simulated)</span>
					<h1 class="h">{view.emerged.headline}</h1>
					<Emerged paths={view.emerged.paths} />
				</section>
			{:else if c && view.stage === 'lens' && view.lens}
				<section>
					<span class="pz-eyebrow">{c.tag} · The game designer's lens</span>
					<h1 class="h">{view.lens.headline}</h1>
					<Lens lens={view.lens} />
				</section>
			{:else if view.stage === 'menu' && view.menu}
				<section>
					<span class="pz-eyebrow">Choose the next case file</span>
					<h1 class="h">Which case file do we open?</h1>
					<div class="menu">
						{#each view.menu as m (m.id)}
							<div class="mi pz-card" class:played={m.played}>
								<span class="pz-eyebrow">{m.tag}{m.played ? ' · played' : ''}</span>
								<h3>{m.title}</h3>
								<p class="pz-muted">{m.teaser}</p>
							</div>
						{/each}
					</div>
				</section>
			{:else if view.stage === 'menuVote' && view.menu}
				<section>
					<span class="pz-eyebrow">Room vote · on your phone</span>
					<h1 class="h">Which case file do we open next?</h1>
					<div class="votes">
						{#each view.menu as m, i (m.id)}
							{@const n = view.menuVotes?.[i] ?? 0}
							<div class="vrow pz-card">
								<div class="vt"><span class="pz-eyebrow">{m.tag}</span><b>{m.title}</b></div>
								<div class="vbar"><i style="width:{(100 * n) / menuMax}%"></i></div>
								<b class="vn">{n}</b>
							</div>
						{/each}
					</div>
				</section>
			{:else if view.stage === 'closing' && view.closing}
				<section class="closing">
					<div class="podium">
						<span class="pz-eyebrow">Final leaderboard</span>
						<h1 class="h">Who read the room best</h1>
						{#if view.board?.length}
							<div class="steps">
								{#each [1, 0, 2] as idx (idx)}
									{@const r = view.board[idx]}
									{#if r}
										<div
											class="step s{idx + 1} pz-rise"
											style="--d:{(0.3 + (2 - idx) * 0.35).toFixed(2)}s"
										>
											<span class="who">{r.name}</span>
											<span class="pts">{r.score} pts</span>
											<div class="block pz-path {['a', 'b', 'c'][idx]}"><span>{r.rank}</span></div>
										</div>
									{/if}
								{/each}
							</div>
							{#if view.board.length > 3}
								<p class="rest pz-muted">
									{#each view.board.slice(3, 10) as r (r.name + r.rank)}<span
											>{r.rank}. {r.name} · {r.score}</span
										>{/each}
								</p>
							{/if}
						{/if}
					</div>
					<div class="side">
						<div class="medals">
							{#each view.closing.medals as m (m.tag)}
								<div class="md" class:off={!m.played} title={m.text}>
									<img src={m.img} alt="" />
									<span>{m.title}</span>
								</div>
							{/each}
						</div>
						<div class="contact pz-card">
							{#if contactQr}<div class="qr small">{@html contactQr}</div>{/if}
							<div>
								<span class="pz-eyebrow">Keep playing</span>
								<p><b>{view.closing.contact.name}</b></p>
								<p class="pz-muted">{view.closing.contact.label}</p>
							</div>
						</div>
					</div>
				</section>
			{:else if view.stage === 'end' && view.closing}
				<section class="end">
					<div>
						<span class="pz-eyebrow">For Monday</span>
						<h1 class="h">{view.closing.monday.title}</h1>
						<ul>
							{#each view.closing.monday.questions as q (q)}<li class="pz-rise">{q}</li>{/each}
						</ul>
						<p class="summary">{view.closing.summary}</p>
					</div>
					<div class="contact big pz-card">
						{#if contactQr}<div class="qr">{@html contactQr}</div>{/if}
						<span class="pz-eyebrow">{view.closing.contact.title}</span>
						<p><b>{view.closing.contact.name}</b></p>
						<p class="pz-muted">{view.closing.contact.role}</p>
						<p class="pz-muted">{view.closing.contact.label}</p>
					</div>
				</section>
			{:else}
				<section class="center"><p class="pz-muted">Waiting for the facilitator…</p></section>
			{/if}
		</main>

		{#if !['lobby', 'closing', 'end'].includes(view.stage)}
			<footer>
				<div class="mini">{@html qrSvg}</div>
				<span>Join: <b>{shortUrl}</b></span>
			</footer>
		{/if}
	</div>
</div>

<style>
	.frame {
		container-type: inline-size;
		width: 100%;
	}
	.pzp {
		aspect-ratio: 16 / 9;
		width: 100%;
		font-size: 1.35cqw;
		padding: 1.4em 2em 1.2em;
		display: flex;
		flex-direction: column;
		gap: 0.9em;
		overflow: hidden;
		position: relative;
		background:
			radial-gradient(circle at 100% 0, var(--violet-tint), transparent 35%),
			radial-gradient(circle at 0 100%, var(--green-tint), transparent 30%), var(--bg);
	}
	.top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1em;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.6em;
		font-weight: 600;
		font-size: 0.85em;
		color: var(--violet);
	}
	.brand img {
		width: 2em;
	}
	.meta {
		display: flex;
		gap: 0.5em;
		align-items: center;
		font-size: 0.75em;
	}
	.chip {
		padding: 0.25em 0.8em;
		border-radius: 999px;
		background: #fff;
		border: 1px solid var(--line);
		color: var(--grey);
		font-weight: 500;
	}
	main {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
	}
	main > section {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		gap: 0.6em;
	}
	h1 {
		font-size: 2.4em;
	}
	h1.h {
		font-size: 1.8em;
	}
	.sub {
		font-size: 0.85em;
	}
	.lead {
		font-size: 1.05em;
		max-width: 46em;
	}
	.center {
		align-items: center;
		justify-content: center;
	}

	/* Lobby */
	.lobby {
		flex-direction: row !important;
		align-items: center;
		gap: 3em !important;
	}
	.hero {
		flex: 1;
		display: grid;
		gap: 0.8em;
	}
	.hero .logo {
		width: 6em;
	}
	.hero h1 {
		font-size: 3.4em;
		color: var(--ink);
	}
	.join {
		width: 19em;
		padding: 1.4em;
		display: grid;
		gap: 0.5em;
		justify-items: center;
		text-align: center;
	}
	.qr {
		width: 100%;
		aspect-ratio: 1;
	}
	.qr :global(svg) {
		width: 100%;
		height: 100%;
		display: block;
	}
	.qr.small {
		width: 6em;
		flex: none;
	}
	.url {
		font-weight: 700;
		font-size: 1.2em;
		color: var(--violet);
	}
	.join .pz-muted {
		font-size: 0.75em;
	}
	.count {
		margin-top: 0.4em;
		font-size: 1em;
	}
	.count b {
		font-size: 1.6em;
		color: var(--green-ink);
	}

	/* Intro */
	.items {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.8em;
		margin-top: 0.6em;
	}
	.items.five {
		grid-template-columns: repeat(5, minmax(0, 1fr));
	}
	.item {
		padding: 1em 1.1em;
		display: grid;
		gap: 0.4em;
		align-content: start;
		border-top: 0.3em solid var(--violet);
	}
	.item:nth-child(4n + 2) {
		border-top-color: var(--green);
	}
	.item:nth-child(4n + 3) {
		border-top-color: var(--orange);
	}
	.item:nth-child(4n + 4) {
		border-top-color: var(--red);
	}
	.item h3 {
		font-size: 1.05em;
	}
	.item p {
		font-size: 0.85em;
	}
	.foot {
		margin-top: auto;
		font-size: 0.8em;
		color: var(--grey);
		background: var(--violet-tint);
		border-radius: 0.6em;
		padding: 0.6em 0.9em;
	}

	/* Paths */
	.paths {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.7em;
		font-size: 0.95em;
	}
	.sketches {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.8em;
		align-items: start;
	}
	.skh {
		display: flex;
		align-items: center;
		gap: 0.5em;
		margin-bottom: 0.45em;
		font-size: 0.9em;
	}
	.skh .pz-hex {
		--s: 1.6em;
		font-size: 0.85em;
	}

	/* Room */
	.room {
		display: grid !important;
		grid-template-columns: 1.2fr 1fr;
		gap: 2em !important;
		align-items: start;
	}
	.room > div:first-child {
		display: grid;
		gap: 0.6em;
	}
	.boardcard {
		padding: 1em 1.1em;
		font-size: 0.9em;
	}

	/* Cloud */
	.cloudbox {
		flex: 1;
		display: grid;
		place-items: center;
		padding: 1.2em 2em;
		font-size: 1.3em;
	}

	/* Menu */
	.menu {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.8em;
	}
	.mi {
		padding: 1em 1.1em;
		display: grid;
		gap: 0.3em;
		align-content: start;
	}
	.mi.played {
		opacity: 0.4;
	}
	.votes {
		display: grid;
		gap: 0.55em;
	}
	.vrow {
		display: grid;
		grid-template-columns: 18em 1fr 2.5em;
		gap: 1em;
		align-items: center;
		padding: 0.6em 1em;
	}
	.vt {
		display: grid;
	}
	.vbar {
		height: 1em;
		border-radius: 999px;
		background: var(--violet-tint);
		overflow: hidden;
	}
	.vbar i {
		display: block;
		height: 100%;
		background: var(--violet);
		border-radius: 999px;
		transition: width 0.4s ease;
	}
	.vn {
		text-align: right;
		font-size: 1.3em;
		color: var(--violet);
	}

	/* Closing */
	.closing {
		display: grid !important;
		grid-template-columns: 1.3fr 1fr;
		gap: 2em !important;
	}
	.podium {
		display: flex;
		flex-direction: column;
		gap: 0.5em;
	}
	.steps {
		flex: 1;
		display: flex;
		justify-content: center;
		align-items: flex-end;
		gap: 0.8em;
		min-height: 0;
	}
	.step {
		width: 9em;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.25em;
	}
	.who {
		font-weight: 700;
		font-size: 1.1em;
		text-align: center;
		max-width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.pts {
		font-size: 0.85em;
		color: var(--grey);
	}
	.block {
		width: 100%;
		background: var(--c);
		border-radius: 0.6em 0.6em 0 0;
		display: grid;
		place-items: start center;
		padding-top: 0.4em;
		color: #fff;
		font-weight: 700;
		font-size: 2em;
	}
	.s1 .block {
		height: 5em;
	}
	.s2 .block {
		height: 3.6em;
	}
	.s3 .block {
		height: 2.6em;
	}
	.rest {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3em 1em;
		justify-content: center;
		font-size: 0.8em;
	}
	.side {
		display: grid;
		gap: 1em;
		align-content: start;
	}
	.medals {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.6em;
	}
	.md {
		display: grid;
		justify-items: center;
		text-align: center;
		gap: 0.2em;
		font-size: 0.72em;
		font-weight: 600;
	}
	.md img {
		width: 3.6em;
	}
	.md.off {
		opacity: 0.3;
		filter: grayscale(1);
	}
	.contact {
		display: flex;
		gap: 1em;
		align-items: center;
		padding: 0.9em 1em;
	}

	/* End */
	.end {
		display: grid !important;
		grid-template-columns: 1.5fr 1fr;
		gap: 2.5em !important;
		align-items: center;
	}
	.end ul {
		margin: 0.6em 0 1em;
		padding: 0;
		list-style: none;
		display: grid;
		gap: 0.5em;
	}
	.end li {
		font-size: 1.25em;
		font-weight: 600;
		padding-left: 1em;
		border-left: 0.25em solid var(--orange);
	}
	.summary {
		font-size: 0.9em;
		color: var(--grey);
	}
	.contact.big {
		flex-direction: column;
		text-align: center;
		gap: 0.35em;
		padding: 1.4em;
	}
	.contact.big .qr {
		width: 12em;
		margin-bottom: 0.5em;
	}

	footer {
		position: absolute;
		left: 2em;
		bottom: 0.8em;
		display: flex;
		align-items: center;
		gap: 0.5em;
		font-size: 0.65em;
		color: var(--grey);
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 0.6em;
		padding: 0.3em 0.6em 0.3em 0.3em;
	}
	.mini {
		width: 3.2em;
		height: 3.2em;
	}
	.mini :global(svg) {
		width: 100%;
		height: 100%;
		display: block;
	}
</style>
