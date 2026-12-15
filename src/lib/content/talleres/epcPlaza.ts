// «Behavior Is a Symptom» — live voting game for the EPC talk (Dec 15 2026, online,
// experienced designers). Content in English, copied from the deck:
// bem-outputs/programas_cursos/EPC/02_deck_behavior_is_a_symptom_v4.pptx (v5 adjusts
// slides 2 and 7 for scoring). Design: 01_research_and_session_design_v3.md.
//
// The server (src/lib/server/epcPlaza.ts) only stores room state and answers; scores
// and splits are computed there.
//
// Per case file: read the situation → bet how the room will split across paths A–D and
// choose a path (a contradiction can be unlocked for BEM coins) → the room's split, coins
// and leaderboard → what emerged (simulated) → the game designer's lens.
// No path is ever marked as better. Two separate counters: ranking points, earned only
// by reading the room (base 25, plus 20–30 per path depending on how close the bet
// was to the real share), and BEM coins, earned by taking part and spent on contradictions.

export const WORKSHOP_ID = 'epc-plaza';
export const WORKSHOP_TITLE = 'Behavior Is a Symptom';

export type PathId = 'a' | 'b' | 'c' | 'd';

/** Paths A–D always use the four BEM colors, in this order. */
export const PATH_COLORS: Record<PathId, { main: string; ink: string; tint: string }> = {
	a: { main: '#5E4E9D', ink: '#4A3D80', tint: '#EFEDF6' },
	b: { main: '#3AAB49', ink: '#2C8A39', tint: '#EAF6EC' },
	c: { main: '#F59928', ink: '#B86A0C', tint: '#FEF3E5' },
	d: { main: '#E9434B', ink: '#C22D35', tint: '#FDECED' }
};

export interface Figure {
	figure: string;
	text: string;
}

export interface PlazaPath {
	id: PathId;
	name: string;
	mechanic: string;
	text: string;
	why: string;
	contradiction: string;
	/** Interface sketch lines (first line is the panel title). */
	sketch: string[];
	gained: Figure[];
	cost: Figure[];
	lens: { title: string; text: string };
}

/** Weekly meter screen (Momentum): the team's view and the admin's view by area. */
export interface MeterMock {
	kind: 'meter';
	team: string;
	area: string;
	period: string;
	value: number;
	unit: string;
	target: number;
	peers: number;
	areasLabel: string;
	areas: { name: string; value: number }[];
}

/** Year one's dashboards (opening case): one tile per piece, each with its own owner. */
export interface DashboardsMock {
	kind: 'dashboards';
	tiles: { name: string; metric: string; value: string; owner: string }[];
}

/** A person's profile with presence and response signals (the green dot). */
export interface ProfileMock {
	kind: 'profile';
	initials: string;
	name: string;
	role: string;
	presence: string;
	badge: string;
	stat: string;
	note: string;
}

/** Pulse: the team streak, the week and one check-in. */
export interface StreakMock {
	kind: 'streak';
	streak: string;
	days: string[];
	author: string;
	tag: string;
	time: string;
	lines: { label: string; text: string }[];
}

/** Flows: an automation's steps and the error at the end. */
export interface FlowMock {
	kind: 'flow';
	steps: { label: string; text: string }[];
	error: string;
	retry: string;
}

/** The 9 p.m. notification, the read receipt and the weekly digest. */
export interface NightMock {
	kind: 'night';
	time: string;
	app: string;
	title: string;
	body: string;
	receiptLabel: string;
	receipt: string;
	digestLabel: string;
	digest: string;
}

export type TodayMock =
	| MeterMock
	| DashboardsMock
	| ProfileMock
	| StreakMock
	| FlowMock
	| NightMock;

export interface PlazaCase {
	id: string;
	n: number;
	tag: string;
	title: string;
	teaser: string;
	situation: {
		headline: string;
		intro: string;
		panelLabel: string | null;
		panel: string[];
		/** A drawn «today» screen that replaces the generic panel when present. */
		mock?: TodayMock;
		symptoms: Figure[];
	};
	question: string;
	anticipate: { question: string; hint: string };
	paths: PlazaPath[];
	emergedHeadline: string;
	lens: {
		headline: string;
		concepts: { title: string; how: string; source: string; badge: string }[];
	};
	medal: { title: string; text: string; img: string };
	studies?: { headline: string; source: string; items: { title: string; text: string }[] };
}

// ─── Scoring ──────────────────────────────────────────────────────────────

/** Ranking points: everyone starts with BASE_POINTS and earns only by reading the room. */
export const BASE_POINTS = 25;

/** BEM coins, a separate currency (not on the leaderboard): everyone starts with START_COINS; each case file pays BET_COINS for a bet
 * and PATH_COINS for choosing a path; unlocking a contradiction costs UNLOCK_COST. The
 * balance never goes below zero: without enough coins a contradiction stays locked. */
export const START_COINS = 5;
export const BET_COINS = 5;
export const PATH_COINS = 5;
export const UNLOCK_COST = 5;

/** Points one path's bet earns: MAX for an exact read, MIN when off by FAR_OFF or more. */
export const MAX_BET_POINTS = 30;
export const MIN_BET_POINTS = 20;
export const FAR_OFF = 36;

/**
 * Points for one path's bet, by closeness to the real share: from 30 (exact) down to 20
 * (off by 36 or more), in a straight line, rounded. Missing high or low costs the same.
 * The floor keeps the race close (big numbers, small relative gaps: the «law of small
 * numbers»), while the order of who read the room best stays the same.
 */
export function betPoints(roomPct: number, betPct: number) {
	const off = Math.min(FAR_OFF, Math.abs(roomPct - betPct));
	return Math.round(MAX_BET_POINTS - ((MAX_BET_POINTS - MIN_BET_POINTS) * off) / FAR_OFF);
}

export const SCORING_RULE =
	'For each path, bet the share of the room you expect to choose it; your bets add up to 100%. The closer your bet is to the real share, the more you earn: 30 points for an exact bet, down to 20 if you are off by 36 or more. Missing high or low costs the same.';

export const COINS_RULE =
	'BEM coins are separate from your points: you start with 5, earn +5 for your bet and +5 for choosing a path in each case file, and spend 5 to open a contradiction. No coins, no contradiction: you can’t go below zero.';

// ─── Opening screens ────────────────────────────────────────────────────────

export interface IntroScreen {
	id: string;
	eyebrow: string;
	title: string;
	lead?: string;
	items: { title: string; text: string }[];
	footnote?: string;
}

export const INTRO: IntroScreen[] = [
	{
		id: 'quest',
		eyebrow: 'Before we start',
		title: 'What this session is for',
		lead: 'The main quest: see how a game designer looks at a complex human system, and how they work through it.',
		items: [
			{
				title: 'Gamification as the design of complex systems',
				text: "We design goals and feedback, and people's behavior emerges from them. That behavior can't be fully predicted, only read and redesigned."
			},
			{
				title: "The game designer's lens",
				text: 'In every case file: who plays, which goal they chose, what feedback they get, who else reads it, and what emerges.'
			},
			{
				title: 'Dilemmas with no right answer',
				text: 'Every path is defensible and every path has a cost. No path earns more than another: your points come from reading the room.'
			}
		]
	},
	{
		id: 'premise',
		eyebrow: 'The premise',
		title: 'Behavior is a symptom',
		items: [
			{
				title: 'Behavior emerges',
				text: 'When goals and feedback meet people in short work cycles, behavior nobody designed appears: shortcuts, cheating, rituals, peer pressure, abandonment.'
			},
			{
				title: 'It is a symptom',
				text: 'That behavior is not the problem. It is the symptom of the system that produced it, and the system is what a game designer redesigns.'
			},
			{
				title: "You can't copy it",
				text: "Copying Duolingo's streak or a rival's badges won't give the same result. Each system needs its own design, and what emerges has to be watched."
			}
		]
	},
	{
		id: 'plaza',
		eyebrow: 'The case',
		title: 'Plaza, one year later',
		lead: 'Plaza is a team workspace used by about 40,000 organizations. A year ago, facing Questline, a rival born gamified, leadership asked for “points, badges and a leaderboard”. You are the new design team.',
		items: [
			{ title: 'Momentum', text: 'Team task meter' },
			{ title: 'Lightning', text: 'Reply time and badge' },
			{ title: 'Pulse', text: 'Check-in and team streak' },
			{ title: 'Flows academy', text: 'Lessons and badges' },
			{ title: 'Growth notices', text: 'Pushes to bring people back' }
		],
		footnote:
			'All Plaza figures are fictional, except cited studies. Tests ran by team, for eight weeks or more.'
	},
	{
		id: 'how',
		eyebrow: 'How each case file plays',
		title: 'Read, bet, choose, see what emerged',
		items: [
			{
				title: '1 · Read the case file',
				text: 'The situation, the symptoms and what Plaza shows today.'
			},
			{
				title: '2 · Bet and choose',
				text: 'Bet how the room will split across the four paths, then choose yours. Each contradiction stays locked until you spend BEM coins on it.'
			},
			{
				title: '3 · See what emerged',
				text: 'How the room voted and bet, your points, the leaderboard, and simulated eight-week results for every path.'
			},
			{
				title: '4 · Take the lens',
				text: 'The concepts a game designer uses to read the case, and a medal.'
			}
		],
		footnote: `${COINS_RULE} ${SCORING_RULE}`
	}
];

// ─── Closing ────────────────────────────────────────────────────────────────

export const CONTACT = {
	title: "Want to go deeper into gamification? Let's talk",
	name: 'Javier Velásquez',
	role: 'CEO, Free to Play · Creator of the BEM framework',
	label: 'linkedin.com/in/javier-velasquez-game',
	url: 'https://www.linkedin.com/in/javier-velasquez-game/'
};

// ─── Case files (generated from the deck) ───────────────────────────────────

export const CASES: PlazaCase[] = [
	{
		id: 'legacy',
		n: 0,
		tag: 'Case file 0',
		title: 'The legacy',
		teaser: 'Five pieces on top, and a rival built on missions',
		situation: {
			headline: 'Five pieces on top, and a rival built on missions',
			intro:
				'Year one shipped five pieces on top of Plaza without touching how Plaza works. Each piece has its own team, metric and dashboard. Leadership wants a year-two strategy within a month, while Questline, a rival built around missions from day one, keeps winning young teams with a weaker product.',
			panelLabel: 'TODAY: FIVE DASHBOARDS, FIVE OWNERS',
			panel: [
				'Momentum',
				'Tasks per week',
				'Product',
				'Lightning',
				'Reply time',
				'Product',
				'Pulse',
				'Streak days',
				'Product',
				'Academy',
				'Lessons done',
				'Education',
				'Growth',
				'Daily users',
				'Growth'
			],
			mock: {
				kind: 'dashboards',
				tiles: [
					{ name: 'Momentum', metric: 'Tasks per week', value: '+38%', owner: 'Product' },
					{ name: 'Lightning', metric: 'Reply time', value: '11 min', owner: 'Product' },
					{ name: 'Pulse', metric: 'Streak days', value: '212', owner: 'Product' },
					{ name: 'Academy', metric: 'Lessons done', value: '+31%', owner: 'Education' },
					{ name: 'Growth', metric: 'Daily users', value: '+12%', owner: 'Growth' }
				]
			},
			symptoms: [
				{
					figure: '41%',
					text: 'of teams now use Tasks, up from 22%. Daily sessions rose 9%.'
				},
				{
					figure: '−6 pts',
					text: 'in satisfaction among the people who use Plaza, while satisfaction among buyers rose 4 points.'
				},
				{
					figure: 'Weekly',
					text: 'support tickets use the word “surveillance”.'
				},
				{
					figure: '+8 pts',
					text: 'higher one-year retention for Questline among new teams.'
				}
			]
		},
		question: 'Which game strategy should Plaza follow in year two?',
		anticipate: {
			question: 'What do you expect to emerge that nobody designed?',
			hint: "Take the path you voted for. In one sentence: what will people do with it in eight weeks? There is no right answer; the room's answers become a word cloud."
		},
		paths: [
			{
				id: 'a',
				name: 'One progress system',
				mechanic: 'Levels and seasons',
				text: 'Merge the five pieces into a single progression: every module feeds one team level, with quarterly seasons and season rewards.',
				why: 'Five scoreboards that ignore each other become one loop that people, and buyers, can read.',
				contradiction:
					'It strengthens a game layer that lives outside the work, and that layer starts competing with the work for attention.',
				sketch: [
					'Design team · Level 7',
					'Season 3 · ends in 12 days',
					'Momentum +40',
					'Pulse +25',
					'Season reward: Steady crew'
				],
				gained: [
					{
						figure: '+5%',
						text: 'daily sessions across 50 pilot companies'
					},
					{
						figure: '1 story',
						text: 'for sales instead of five dashboards'
					}
				],
				cost: [
					{
						figure: '−3 pts',
						text: 'more in user satisfaction'
					},
					{
						figure: 'Spikes',
						text: "of activity at each season's end, then drops"
					}
				],
				lens: {
					title: 'Core vs enhancing service',
					text: 'A layer must serve the work. When it competes with the work, the layer wins the sessions and the work loses.'
				}
			},
			{
				id: 'b',
				name: 'Make the work the game',
				mechanic: 'Missions in the core loop',
				text: "Rebuild Plaza's core loop around missions: every thread has a goal, an owner and an ending, and feedback lives inside the thread instead of in dashboards.",
				why: 'It is what Questline did from day one: the game is the structure of the work, not a layer on top.',
				contradiction:
					'A two-year rebuild that breaks the habits of millions, and nobody knows yet whether people want game structure inside their chat.',
				sketch: [
					'Pricing page thread',
					'Mission: pick a headline',
					'Owner',
					'Ana · due Fri',
					'Step 2 of 3 done',
					'Decision made: option B'
				],
				gained: [
					{
						figure: '3×',
						text: 'faster decisions in 12 prototype teams'
					},
					{
						figure: '20→75%',
						text: 'threads with a clear owner'
					}
				],
				cost: [
					{
						figure: '40%',
						text: 'of teams drop the structure within three weeks'
					},
					{
						figure: '2 years',
						text: 'of rebuild ahead, on the evidence of 12 teams'
					}
				],
				lens: {
					title: 'Born gamified vs retrofitted',
					text: 'Rebuilding the core changes architecture and habits at once. A game designer prototypes the loop before the system.'
				}
			},
			{
				id: 'c',
				name: 'Retire the surveillance pieces',
				mechanic: 'Feedback only to the player',
				text: "Remove the three pieces that report people to someone else: the public response-time statistic, the Lightning badge and the managers' view by area. Keep the mechanics whose feedback goes to the person doing the work.",
				why: 'In games, feedback speaks to the player. Less surface also means less behavior nobody designed.',
				contradiction:
					'Sales loses the dashboard behind renewals, and leadership will read it as a retreat against Questline.',
				sketch: [
					'Your week',
					'Tasks you closed',
					'12',
					'Focus blocks kept',
					'4 of 5',
					'Only you see this',
					'Removed: response statistic, Lightning, area view'
				],
				gained: [
					{
						figure: '−60%',
						text: 'complaints about surveillance in 200 teams'
					},
					{
						figure: '+4 pts',
						text: 'user satisfaction'
					}
				],
				cost: [
					{
						figure: '41→36%',
						text: 'teams using Tasks'
					},
					{
						figure: '2 accounts',
						text: 'question the renewal without the area view'
					}
				],
				lens: {
					title: 'Who receives the feedback',
					text: 'A signal built to report the player to someone else is an evaluation, not play.'
				}
			},
			{
				id: 'd',
				name: 'House rules per company',
				mechanic: 'Configurable rule set',
				text: 'Turn the five pieces into a rule set each company switches on, off or tunes, like house rules in a board game, and learn from what companies pick.',
				why: 'It admits uncertainty and respects different work cultures.',
				contradiction:
					'It hands design to buyers who have no design criteria, and companies that pick differently were already different before they picked.',
				sketch: [
					'Admin · House rules',
					'Momentum meter',
					'Lightning badge',
					'Pulse team streak',
					"Managers' area view"
				],
				gained: [
					{
						figure: '30%',
						text: 'of companies tune a rule, which shows what each culture wants'
					},
					{
						figure: 'Flexibility',
						text: 'becomes a sales argument'
					}
				],
				cost: [
					{
						figure: '70%',
						text: 'of admins switch everything on the first day'
					},
					{
						figure: 'No clean read',
						text: 'companies that chose differently were already different'
					}
				],
				lens: {
					title: 'Obligation gradient',
					text: 'When an admin switches a mechanic on for everyone, playing stops being a choice.'
				}
			}
		],
		emergedHeadline: 'Each strategy helped one audience and strained another',
		lens: {
			headline: 'How a game designer reads the legacy',
			concepts: [
				{
					title: 'Core vs enhancing service',
					how: 'First decide whether the game is the product or a layer on top of another service. A layer has to serve that service, never compete with it.',
					source: 'Huotari & Hamari (2017)',
					badge: '/taller/plaza/hex-0-0.png'
				},
				{
					title: "A game doesn't fix the product",
					how: 'If the work itself is broken, a game on top amplifies the problem. A game designer looks at the core loop before adding pieces.',
					source: 'Palmquist (2019)',
					badge: '/taller/plaza/hex-0-1.png'
				},
				{
					title: 'Born gamified vs retrofitted',
					how: 'Gamifying a system that already exists costs architecture, habits and shifting requirements. When the game arrives limits what can be designed.',
					source: 'Uchôa et al. (2024)',
					badge: '/taller/plaza/hex-0-2.png'
				},
				{
					title: 'Dual audience and obligation',
					how: 'The buyer is not the player. The more mandatory it is to take part, the less the design can rely on goals people chose.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-0-3.png'
				}
			]
		},
		medal: {
			title: 'Game or layer?',
			text: 'Decide whether the game is the work or a layer on it.',
			img: '/taller/plaza/medal-0.png'
		}
	},
	{
		id: 'momentum',
		n: 1,
		tag: 'Case file 1',
		title: 'Momentum',
		teaser: "How do you redesign Momentum's goal and keep its adoption?",
		situation: {
			headline: 'Momentum: the goal that split',
			intro:
				'Momentum shows every team a meter of tasks closed per week, with a suggested target by team size and an anonymous comparison with similar teams. Admins see the totals by area. It delivered what it promised: Tasks adoption rose, and teams that never planned now plan.',
			panelLabel: 'TODAY: MOMENTUM',
			panel: [
				'Design team',
				'47',
				'tasks closed this week',
				'Target 40 · Similar teams 38',
				'Admin view by area',
				'Design',
				'Dev',
				'Sales',
				'Support'
			],
			mock: {
				kind: 'meter',
				team: 'Design team',
				area: 'Design',
				period: 'this week',
				value: 47,
				unit: 'tasks closed',
				target: 40,
				peers: 38,
				areasLabel: 'Tasks closed this week, by area',
				areas: [
					{ name: 'Design', value: 47 },
					{ name: 'Dev', value: 61 },
					{ name: 'Sales', value: 29 },
					{ name: 'Support', value: 52 }
				]
			},
			symptoms: [
				{
					figure: '+38%',
					text: 'tasks closed, while the median task got 52% smaller.'
				},
				{
					figure: '14%',
					text: 'of tasks are created and closed the same day, titled “review” or “follow-up”.'
				},
				{
					figure: '0%',
					text: 'change in how long projects take from start to finish.'
				},
				{
					figure: '1:1s',
					text: 'Several managers now bring the meter into their one-on-ones.'
				}
			]
		},
		question: "How do you redesign Momentum's goal and keep its adoption?",
		anticipate: {
			question: 'What do you expect to emerge that nobody designed?',
			hint: "Take the path you voted for. In one sentence: what will people do with it in eight weeks? There is no right answer; the room's answers become a word cloud."
		},
		paths: [
			{
				id: 'a',
				name: 'Score effort, not count',
				mechanic: 'Weighted points',
				text: 'When the team creates a task, it gives it 1, 3 or 5 effort points. The meter adds points instead of counting tasks.',
				why: 'It keeps the short daily loop that drove adoption and makes splitting tasks pointless.',
				contradiction:
					'Estimating becomes the new game, and every new task takes a few more seconds to create.',
				sketch: [
					'Momentum · Design team',
					'34 of 40 effort points this week',
					'Small 1',
					'Medium 3',
					'Large 5',
					'Points are set when the task is created'
				],
				gained: [
					{
						figure: '14→6%',
						text: 'same-day “ghost” tasks'
					},
					{
						figure: '41%',
						text: 'adoption holds; the meter still moves daily'
					}
				],
				cost: [
					{
						figure: '18→33%',
						text: 'tasks marked “large” in six weeks'
					},
					{
						figure: '+10 s',
						text: 'to create each task'
					}
				],
				lens: {
					title: "Goodhart's law",
					text: 'Whatever the meter counts becomes the game. Expect the new unit to be gamed from day one.'
				}
			},
			{
				id: 'b',
				name: 'Switch to state goals',
				mechanic: 'State goals',
				text: "Each cycle the team picks one state it wants to reach, such as “the beta's week-4 retention above 35%”. No task makes users stay: the team has to work out which moves make it more likely. Momentum shows the distance to the state, and each task is a bet on closing it.",
				why: 'The meter points at what the organization actually wants, and the team talks about which moves work instead of how much it did.',
				contradiction:
					'Feedback is slow and uncertain: retention takes weeks to move, a good bet can show nothing, and some teams find that wait draining.',
				sketch: [
					'State goal · Beta team',
					'Week-4 retention 28% · goal 35%',
					'Bets this cycle',
					'3 in play',
					'Each task is a bet that raises the odds, not a point'
				],
				gained: [
					{
						figure: '−9%',
						text: 'project time in teams that set a state goal'
					},
					{
						figure: 'Planning',
						text: 'talk moves from volume to which bets work'
					}
				],
				cost: [
					{
						figure: '35%',
						text: 'of teams manage to write a usable state goal'
					},
					{
						figure: '6 weeks',
						text: 'before the state moves; meter visits drop meanwhile'
					}
				],
				lens: {
					title: 'Action vs state goals',
					text: 'No move guarantees a state: good bets only raise the odds. If a trick or farming can reach it, it was an action goal.'
				}
			},
			{
				id: 'c',
				name: 'A private scoreboard',
				mechanic: 'Feedback without an audience',
				text: 'Only the team sees its meter, like a personal score nobody else reads. Admins get adoption data, not performance data.',
				why: "It removes the manager's gaze, which is what turned a signal into an evaluation.",
				contradiction:
					'The buyer loses what justifies the renewal, and teams that liked being seen lose their engine.',
				sketch: [
					'Momentum · Design team',
					'47 tasks closed this week',
					'Hidden from admins',
					'Admins see how many teams use Tasks, nothing else'
				],
				gained: [
					{
						figure: '14→4%',
						text: 'same-day “ghost” tasks'
					},
					{
						figure: '40%',
						text: 'of teams keep using Tasks'
					}
				],
				cost: [
					{
						figure: '3 accounts',
						text: 'ask for the area view back'
					},
					{
						figure: '−10%',
						text: 'planned tasks in teams that liked comparing'
					}
				],
				lens: {
					title: 'The audience',
					text: 'The same meter is feedback for the team and an evaluation for the manager. Decide who reads it before what it counts.'
				}
			},
			{
				id: 'd',
				name: 'Scoring rules that close the loophole',
				mechanic: 'Scoring rules',
				text: 'Change how tasks score: a task created and closed the same day scores zero, a reopened task takes its points off the team’s meter, and a task older than two weeks scores double when it closes.',
				why: 'It keeps a count everyone understands and makes the shortcut worthless.',
				contradiction: 'Every rule is a new rule to game, and the score gets harder to explain.',
				sketch: [
					'How tasks score',
					'Created and closed today',
					'0 pts',
					'Reopened',
					'−its points',
					'Older than 2 weeks',
					'×2',
					'Score 41 of 40'
				],
				gained: [
					{
						figure: '14→9%',
						text: 'same-day “ghost” tasks'
					},
					{
						figure: '+25%',
						text: 'old tasks finally closed'
					}
				],
				cost: [
					{
						figure: '−70%',
						text: 'reopenings: people open new tasks instead'
					},
					{
						figure: '1 in 3',
						text: "teams can't explain how the score works"
					}
				],
				lens: {
					title: 'Cobra effect',
					text: 'Every rule that pays or charges opens a new market. Play the loophole in your head before you write the rule.'
				}
			}
		],
		emergedHeadline: 'Every goal redesign solved one problem and opened another',
		lens: {
			headline: 'How a game designer reads Momentum',
			concepts: [
				{
					title: 'Action vs state goals',
					how: "An action goal is something you control, like closing tasks. A state goal is a condition you can't reach directly: good moves raise the odds but never guarantee it. If you can farm it, it's an action.",
					source: 'BEM framework',
					badge: '/taller/plaza/hex-1-0.png'
				},
				{
					title: 'Want and have',
					how: 'Ask what the person wants to gain, keep, remove or avoid. Lifting retention is a gain; keeping it there is maintenance, and its emotion is fear of losing ground.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-1-1.png'
				},
				{
					title: 'Goodhart, Campbell, cobra',
					how: 'When a measure becomes the target, people optimize the measure. Any target people can push directly will be gamed.',
					source: 'Goodhart (1975); Campbell (1979)',
					badge: '/taller/plaza/hex-1-2.png'
				},
				{
					title: 'The audience',
					how: 'Who sees a signal changes what it means: the same meter is feedback for the team and an evaluation for its manager.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-1-3.png'
				}
			]
		},
		medal: {
			title: 'Action vs state',
			text: 'Know whether the goal is an action or a state.',
			img: '/taller/plaza/medal-1.png'
		}
	},
	{
		id: 'green-dot',
		n: 2,
		tag: 'Case file 2',
		title: 'The green dot',
		teaser: 'How do you redesign the presence and response signals?',
		situation: {
			headline: 'The green dot that never goes out',
			intro:
				"Plaza shows presence with a green dot. A year ago it added average response time to every profile, plus the Lightning badge for replies under five minutes, because Questline had something similar. Teams spread across time zones, like Tomás's, rely on the dot to know whom to write to and when.",
			panelLabel: 'TODAY: A PROFILE IN PLAZA',
			panel: [
				'AR',
				'Ana R. · Senior designer',
				'Active now · in 40 channels',
				'Lightning',
				'Avg. response: 11 min',
				'Lightning: badge for replies under 5 minutes'
			],
			mock: {
				kind: 'profile',
				initials: 'AR',
				name: 'Ana R.',
				role: 'Senior designer',
				presence: 'Active now · in 40 channels',
				badge: 'Lightning',
				stat: '11 min',
				note: 'Lightning: badge for replies under 5 minutes'
			},
			symptoms: [
				{
					figure: '42→11',
					text: 'minutes: the average response time.'
				},
				{
					figure: '−23%',
					text: 'focus blocks in calendars. Ana stopped blocking her mornings to design.'
				},
				{
					figure: '3 in 10',
					text: 'interviewees use tricks to keep the dot on, such as mouse-jiggler apps.'
				},
				{
					figure: '“Shop window”',
					text: 'is how diary studies describe being behind the dot.'
				}
			]
		},
		question: 'How do you redesign the presence and response signals?',
		anticipate: {
			question: 'What do you expect to emerge that nobody designed?',
			hint: "Take the path you voted for. In one sentence: what will people do with it in eight weeks? There is no right answer; the room's answers become a word cloud."
		},
		paths: [
			{
				id: 'a',
				name: 'Three player states',
				mechanic: 'Explicit states',
				text: "Split the dot into three states each person controls (Available, Focus and Away), shown as a ring around the avatar and switched automatically from the calendar, like a player's status in a game lobby.",
				why: 'Today green means both “online” and “available”. Separate states give each signal one meaning again.',
				contradiction:
					'States nobody updates end up lying, and three states are harder to read at a glance than one dot.',
				sketch: [
					'AR',
					'Ana R.',
					'Available',
					'Focus',
					'Away',
					'Focus until 12:00 · set from your calendar'
				],
				gained: [
					{
						figure: '−40%',
						text: 'tricks to keep the dot on'
					},
					{
						figure: '2 h',
						text: 'of protected mornings for people who use Focus'
					}
				],
				cost: [
					{
						figure: '58%',
						text: 'never change their state after week one'
					},
					{
						figure: 'Seniors',
						text: 'use Focus most; juniors stay “Available”'
					}
				],
				lens: {
					title: 'Feedback state machine',
					text: 'One meaning per state, one trigger per change. States people must update by hand drift from the truth.'
				}
			},
			{
				id: 'b',
				name: 'A public commitment',
				mechanic: 'Commitment contract',
				text: 'Each person sets a commitment on their profile, such as “I reply within two hours”, and holds a Reliable seal while they keep it.',
				why: 'It makes the expectation explicit and protects focus without hiding information.',
				contradiction:
					'It creates a new goal, keeping the seal, with its own shortcut (promise 24 hours) and a compliance figure managers will read.',
				sketch: [
					'AR',
					'Ana R.',
					'Reliable · replies within 2 h',
					'Commitment kept this month: 92%'
				],
				gained: [
					{
						figure: '+15%',
						text: 'focus time in calendars'
					},
					{
						figure: '70%',
						text: 'make a commitment, so expectations are explicit'
					}
				],
				cost: [
					{
						figure: '22%',
						text: 'promise 24 hours to keep the seal safe'
					},
					{
						figure: '1:1s',
						text: 'managers start asking about the commitment'
					}
				],
				lens: {
					title: 'In signum',
					text: 'A seal signals a state. Once losing it costs something, people protect the seal, not the behavior.'
				}
			},
			{
				id: 'c',
				name: 'Show it only when asked',
				mechanic: 'Pull instead of push',
				text: 'Retire the public dot, the statistic and the badge. Availability appears only when you start writing to someone: “Tomás usually replies in the afternoon.”',
				why: 'The signal reaches whoever needs it, when they need it. With no shop window, there is nothing to fake.',
				contradiction:
					'The guess can be wrong, reading calendar and activity is still surveillance even if nobody sees it, and distributed teams lose a signal they coordinate with.',
				sketch: [
					'New message to Tomás',
					'Tomás usually replies in the afternoon (his time)',
					'No public dot, statistic or badge on profiles'
				],
				gained: [
					{
						figure: '0',
						text: 'tricks to keep the dot on: nothing left to fake'
					},
					{
						figure: '+6 pts',
						text: 'satisfaction in teams in one time zone'
					}
				],
				cost: [
					{
						figure: '+35%',
						text: 'reply delay across time zones'
					},
					{
						figure: '2 customers',
						text: 'ask what data Plaza uses to guess availability'
					}
				],
				lens: {
					title: 'Push vs pull',
					text: 'Push reaches everyone, needed or not; pull appears when someone asks. Choose the channel for each signal.'
				}
			},
			{
				id: 'd',
				name: 'A badge for unblocking',
				mechanic: 'Peer recognition',
				text: 'Replace Lightning with “You unblocked me”, a recognition given by whoever received help and tied to a specific thread.',
				why: 'The badge stops rewarding speed and starts rewarding contribution.',
				contradiction:
					'Colleagues trade recognitions, popular people win, quiet work stays invisible, and the green dot stays exactly as it was.',
				sketch: [
					'You unblocked me · from Lucas',
					'Thread',
					'API keys for the demo',
					'Given by the person who received help'
				],
				gained: [
					{
						figure: '1,200',
						text: 'recognitions in month one: help becomes visible'
					},
					{
						figure: 'Ends',
						text: 'the speed race Lightning started'
					}
				],
				cost: [
					{
						figure: '31%',
						text: 'of recognitions go between the same pairs'
					},
					{
						figure: '10%',
						text: "of people receive half; dot tricks don't change"
					}
				],
				lens: {
					title: 'Emotional and cognitive feedback',
					text: 'Recognition carries emotion. It must also say what was valuable, or it becomes a popularity score.'
				}
			}
		],
		emergedHeadline: "Each signal protected someone's time and cost someone else's",
		lens: {
			headline: 'How a game designer reads the green dot',
			concepts: [
				{
					title: 'In signum',
					how: '“Insignia” comes from in signum, “a sign”. Every medal is an insignia, but not every insignia is a medal: decide whether a sign informs or rewards.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-2-0.png'
				},
				{
					title: 'The feedback state machine',
					how: 'Each state means one thing and each change has one trigger. A state that means two things invites people to fake it.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-2-1.png'
				},
				{
					title: 'Static vs fluid, push vs pull',
					how: 'A badge describes who you are; a dot describes right now. Push interrupts everyone; pull waits until someone asks.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-2-2.png'
				},
				{
					title: 'Emotional and cognitive',
					how: 'Good feedback makes you feel something and tells you what to change. One without the other misleads.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-2-3.png'
				}
			]
		},
		medal: {
			title: 'One meaning per signal',
			text: 'Give every signal one meaning and the right channel.',
			img: '/taller/plaza/medal-2.png'
		}
	},
	{
		id: 'pulse',
		n: 3,
		tag: 'Case file 3',
		title: 'Pulse',
		teaser: 'What does Plaza do with the team streak?',
		situation: {
			headline: 'Pulse: the streak nobody wants to break',
			intro:
				'Pulse replaced the daily stand-up meeting: each person writes a three-line check-in, and the team builds a streak for as long as everyone reports. It was the best-loved piece of the program, especially in distributed teams.',
			panelLabel: 'TODAY: PULSE',
			panel: [
				'212-day team streak',
				'M',
				'T',
				'W',
				'T',
				'F',
				'S',
				'S',
				'Marta (on leave) · 7:58 AM',
				'Yesterday: same as yesterday',
				'Blockers: none'
			],
			mock: {
				kind: 'streak',
				streak: '212-day team streak',
				days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
				author: 'Marta',
				tag: 'On leave',
				time: '7:58 AM',
				lines: [
					{ label: 'Yesterday', text: 'Same as yesterday' },
					{ label: 'Blockers', text: 'None' }
				]
			},
			symptoms: [
				{
					figure: '60%',
					text: 'of teams dropped their daily meeting. Check-ins rose 40%.'
				},
				{
					figure: '26%',
					text: 'of check-ins say “same as yesterday”.'
				},
				{
					figure: 'Hospital',
					text: 'People report on vacation and on leave. Support got a case of someone reporting from hospital to save the team streak.'
				},
				{
					figure: '212 days',
					text: 'A team on this streak asked HR not to approve overlapping vacations.'
				}
			]
		},
		question: 'What does Plaza do with the team streak?',
		anticipate: {
			question: 'What do you expect to emerge that nobody designed?',
			hint: "Take the path you voted for. In one sentence: what will people do with it in eight weeks? There is no right answer; the room's answers become a word cloud."
		},
		paths: [
			{
				id: 'a',
				name: 'Automatic freeze on absence',
				mechanic: 'Freeze tokens',
				text: 'The streak freezes by itself whenever an absence is logged in the calendar or the HR system, like a freeze token the game spends for you.',
				why: 'It removes the cruelest trap and keeps the ritual.',
				contradiction:
					'It needs absence data, which is sensitive, misses informal absences, and the streak is still the goal. For the 212-day team nothing changes.',
				sketch: ['212-day team streak', 'M', 'T', 'W', 'T', 'F', 'Frozen Thursday: Marta on leave'],
				gained: [
					{
						figure: '58%',
						text: 'of teams still without a daily meeting'
					},
					{
						figure: '−80%',
						text: 'reports sent during absences'
					}
				],
				cost: [
					{
						figure: '30%',
						text: 'of customers connect absence data'
					},
					{
						figure: '212 days',
						text: 'team unchanged: the streak is still the goal'
					}
				],
				lens: {
					title: 'Maintenance goal',
					text: "A long streak becomes a goal of keeping, driven by fear of loss. A freeze eases the fear; it doesn't change the goal."
				}
			},
			{
				id: 'b',
				name: 'Personal streaks, by choice',
				mechanic: 'Opt-in streak',
				text: 'The team streak disappears. Anyone who wants a streak switches on a personal one.',
				why: 'It removes the pressure between colleagues.',
				contradiction:
					'It loses the ritual that replaced the meeting, and voluntary streaks get switched on by the people who need them least.',
				sketch: ['Your check-ins', 'Personal streak', '9-day personal streak', 'No team streak'],
				gained: [
					{
						figure: '0',
						text: 'pressure between colleagues to report'
					},
					{
						figure: '18%',
						text: 'switch on a personal streak and like it'
					}
				],
				cost: [
					{
						figure: '−35%',
						text: 'check-ins'
					},
					{
						figure: '1 in 4',
						text: 'teams bring the daily meeting back'
					}
				],
				lens: {
					title: 'The return layer',
					text: "The streak brings people back; it doesn't make the check-in useful. Remove it and the return goes with it."
				}
			},
			{
				id: 'c',
				name: 'A weekly team quest with repair',
				mechanic: 'Quest with repair',
				text: 'The team completes the weekly quest when 80% of its members check in on at least three days, and it can repair a missed week the following week.',
				why: 'It allows absences, lowers the daily pressure and allows repair, which protects continuity most.',
				contradiction:
					'A known threshold gets gamed right at the threshold, some people ride on others, and the feedback gets slower.',
				sketch: [
					'Weekly team quest',
					'8 of 10 people checked in 3+ days',
					'Quest complete',
					'Repair ready'
				],
				gained: [
					{
						figure: 'Half',
						text: 'as many “same as yesterday” check-ins'
					},
					{
						figure: '55%',
						text: 'of teams still without a daily meeting'
					}
				],
				cost: [
					{
						figure: '40%',
						text: 'of weeks met at exactly 80%'
					},
					{
						figure: '2 or 3',
						text: 'people carry the quest in some teams'
					}
				],
				lens: {
					title: 'Repair as design',
					text: 'Repair protects continuity after a miss. A known threshold still pulls behavior to the threshold.'
				}
			},
			{
				id: 'd',
				name: 'Score unblocking, not attendance',
				mechanic: 'Cooperative score',
				text: "Remove the streak. The team board counts blockers flagged, blockers resolved and colleagues' replies to check-ins, as a score the team builds together.",
				why: 'It points at the purpose of the ritual, which was to unblock work.',
				contradiction:
					'It invites people to invent blockers to show activity, and it loses the simple loop that made Pulse loved.',
				sketch: [
					'Team board this week',
					'Blockers flagged',
					'6',
					'Blockers resolved',
					'4',
					'Replies to check-ins',
					'11'
				],
				gained: [
					{
						figure: '3×',
						text: 'blockers flagged in month one'
					},
					{
						figure: '2×',
						text: 'replies from colleagues to check-ins'
					}
				],
				cost: [
					{
						figure: 'Noise',
						text: "managers complain; by month three it's back to baseline"
					},
					{
						figure: '47%',
						text: 'of teams still without a daily meeting'
					}
				],
				lens: {
					title: 'Cooperative goal',
					text: 'A shared goal changes who you play against, but the scored action still becomes the target.'
				}
			}
		],
		emergedHeadline: 'Each path traded the ritual against the pressure',
		lens: {
			headline: 'How a game designer reads Pulse',
			concepts: [
				{
					title: 'The streak as a goal',
					how: 'A streak is a maintenance action goal. Its emotion is fear of losing what you built, and it grows with every day.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-3-0.png'
				},
				{
					title: 'Return layer vs content',
					how: "A streak brings people back; it doesn't make what they do valuable. Design both layers, separately.",
					source: 'BEM framework',
					badge: '/taller/plaza/hex-3-1.png'
				},
				{
					title: 'A healthy streak',
					how: 'Secondary, voluntary and recoverable. When a streak becomes the main goal, mandatory or unforgiving, it harms.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-3-2.png'
				},
				{
					title: 'Repair as design',
					how: 'Planning how a player recovers after a miss protects continuity more than punishing the miss.',
					source: 'Silverman & Barasch (2023)',
					badge: '/taller/plaza/hex-3-3.png'
				}
			]
		},
		medal: {
			title: 'Repair over punishment',
			text: 'Design how people recover, not only how they keep going.',
			img: '/taller/plaza/medal-3.png'
		},
		studies: {
			headline: 'A broken streak costs more than having no streak at all',
			source: 'Silverman & Barasch (2023), Journal of Consumer Research',
			items: [
				{
					title: 'Blame makes it worse',
					text: 'The drop is larger when people blame themselves, and smaller when the streak can be repaired.'
				},
				{
					title: 'Lower the bar, offer freezes',
					text: 'Duolingo: cutting the daily requirement to one lesson and allowing freezes improved continuity.'
				},
				{
					title: 'One missed day is fine',
					text: 'Lally et al.: skipping a single day does not derail habit formation.'
				},
				{
					title: 'People pay to repair',
					text: 'Bits of Freedom: a quarter of young respondents had paid to restore a Snapchat streak.'
				}
			]
		}
	},
	{
		id: 'flows',
		n: 4,
		tag: 'Case file 4',
		title: 'Flows',
		teaser: 'How does Plaza turn the error into a challenge worth taking on?',
		situation: {
			headline: 'Flows: the error nobody retries',
			intro:
				"Flows is Plaza's automation builder and the main reason customers buy the enterprise plan. Year one added an academy with lessons and badges for completing them. People who get one automation working stay: their retention is five times higher.",
			panelLabel: 'TODAY: BUILDING AN AUTOMATION',
			panel: [
				'Trigger',
				'New form reply',
				'Filter',
				'Region = LATAM',
				'Action',
				'Post to #sales',
				'Something went wrong.',
				'Try again'
			],
			mock: {
				kind: 'flow',
				steps: [
					{ label: 'Trigger', text: 'New form reply' },
					{ label: 'Filter', text: 'Region = LATAM' },
					{ label: 'Action', text: 'Post to #sales' }
				],
				error: 'Something went wrong.',
				retry: 'Try again'
			},
			symptoms: [
				{
					figure: '55%',
					text: "of people who see “Something went wrong” never try again. The message doesn't say what failed."
				},
				{
					figure: '12%',
					text: 'finish the academy, and nearly all its badges go to people who already knew how to automate.'
				},
				{
					figure: '5%',
					text: 'of users can build automations. These experts became the bottleneck: everyone asks them to build theirs.'
				},
				{
					figure: '5×',
					text: 'higher retention for people with one working automation.'
				}
			]
		},
		question: 'How does Plaza turn the error into a challenge worth taking on?',
		anticipate: {
			question: 'What do you expect to emerge that nobody designed?',
			hint: "Take the path you voted for. In one sentence: what will people do with it in eight weeks? There is no right answer; the room's answers become a word cloud."
		},
		paths: [
			{
				id: 'a',
				name: 'Levels and certification',
				mechanic: 'Progression and credentials',
				text: 'Experience points for every automation created, levels along the way, and a certification badge at the end.',
				why: 'It gives a clear goal, scaffolding by stages and recognition people can show.',
				contradiction:
					'It rewards quantity, not usefulness, and in a work tool a certification tends to become a requirement: the goal stops being chosen.',
				sketch: ['Level 4 automator', '620 of 800 XP to level 5', 'Certified builder · locked'],
				gained: [
					{
						figure: '×2.4',
						text: 'automations created'
					},
					{
						figure: '12→30%',
						text: 'people who finish the academy'
					}
				],
				cost: [
					{
						figure: '45%',
						text: 'of new automations never run'
					},
					{
						figure: '3 customers',
						text: 'ask to make the certification mandatory'
					}
				],
				lens: {
					title: 'Point types',
					text: 'Points must describe progress that matters. Counting creations rewards quantity, not mastery.'
				}
			},
			{
				id: 'b',
				name: 'A practice level that shows where you fell',
				mechanic: 'Safe failure with clear signal',
				text: 'Every automation runs first in practice mode on simulated data. When it fails, the message names the exact step and why, and you retry from that step, like a game level that shows where you fell.',
				why: 'Retrying is cheap and the signal says what to change.',
				contradiction:
					"It is expensive to build, what works on simulated data doesn't always work on real data, and with no goal people explore for a while and leave.",
				sketch: [
					'Trigger',
					'Filter',
					'Action',
					'Step 2 failed: the field “Region” is empty',
					'Retry from step 2'
				],
				gained: [
					{
						figure: '+60%',
						text: 'automations running in production'
					},
					{
						figure: '55→31%',
						text: 'people who quit after an error'
					}
				],
				cost: [
					{
						figure: '2 quarters',
						text: 'to build the practice mode'
					},
					{
						figure: '1 in 5',
						text: 'automations that pass practice fail on real data'
					}
				],
				lens: {
					title: 'Fail Smart',
					text: 'The harder the challenge, the lighter the penalty, and the clearer the signal about what to change.'
				}
			},
			{
				id: 'c',
				name: 'Remix with credit',
				mechanic: 'Shared levels',
				text: "Start from a colleague's working automation and remix it. Its author gets credit every time it is reused, like shared levels in a level editor.",
				why: 'It skips the first error, where half the people are lost, and recognizes the experts.',
				contradiction:
					'Nobody learns to build, fragile automations that nobody understands pile up, and dependence on the experts grows.',
				sketch: [
					'Lead routing to sales',
					'by Camila',
					'reused 48 times',
					'Remix this',
					'Top author'
				],
				gained: [
					{
						figure: '×2',
						text: 'automations running in production'
					},
					{
						figure: 'Credit',
						text: "makes the experts' work visible"
					}
				],
				cost: [
					{
						figure: '40%',
						text: 'break when someone edits the original'
					},
					{
						figure: '70%',
						text: 'of originals come from the same 5% of experts'
					}
				],
				lens: {
					title: 'Learned helplessness',
					text: 'People who never build never see that their actions cause results, and dependence grows.'
				}
			},
			{
				id: 'd',
				name: 'Weekly challenges, free failure',
				mechanic: 'Chosen challenge',
				text: 'One automation challenge a week with rising difficulty. Failing costs nothing and you can retry as often as you like.',
				why: 'Fail Smart in its purest form: the challenge is chosen and failing costs nothing.',
				contradiction:
					'It is detached from real work, competes for attention inside a work tool, and gets played by those who already know how.',
				sketch: [
					'Challenge of the week',
					'Level 3 of 5',
					'No penalty',
					'Your attempts',
					'4',
					'Two of three checks passing'
				],
				gained: [
					{
						figure: '4',
						text: 'attempts per challenge on average: failing is no longer feared'
					},
					{
						figure: '70%',
						text: 'of attempted challenges completed'
					}
				],
				cost: [
					{
						figure: '9%',
						text: 'of Flows users take part'
					},
					{
						figure: '80%',
						text: 'of them were already advanced'
					}
				],
				lens: {
					title: 'Paradox of failure',
					text: "People avoid failing, yet seek games that make them fail. Failure is welcome when it's chosen and retrying is cheap."
				}
			}
		],
		emergedHeadline: 'More automations, or more people who understand them',
		lens: {
			headline: 'How a game designer reads Flows',
			concepts: [
				{
					title: 'Fail Smart',
					how: 'The harder the challenge, the lighter the penalty. Make retrying cheap and make the signal say what to change.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-4-0.png'
				},
				{
					title: 'Learned helplessness',
					how: 'Four causes: competitive pits, punished error, action cut off from outcome, and difficulty without scaffolding. Remove all four.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-4-1.png'
				},
				{
					title: 'The paradox of failure',
					how: 'People avoid failing, yet love games that make them fail. The difference is choice and a fair chance to try again.',
					source: 'Juul (2013)',
					badge: '/taller/plaza/hex-4-2.png'
				},
				{
					title: 'Point types',
					how: 'Experience is never lost; hindrance points must always be recoverable. Points describe progress, not punishment.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-4-3.png'
				}
			]
		},
		medal: {
			title: 'Fail Smart',
			text: 'Make failing cheap and the signal specific.',
			img: '/taller/plaza/medal-4.png'
		}
	},
	{
		id: 'nine-pm',
		n: 5,
		tag: 'Case file 5',
		title: 'The 9 p.m. notification',
		teaser: 'What ships to production, and what counts as winning?',
		situation: {
			headline: 'The 9 p.m. notification',
			intro:
				"Growth's goal for the quarter is daily active users. Its experiment combined three pieces: a “Your team is waiting for you” notification when mentions go unread, read receipts visible to managers, and a weekly digest naming the “most responsive manager” in each area. Growth wants to ship it to every customer.",
			panelLabel: null,
			panel: [
				'9:04 PM',
				'Plaza',
				'Your team is waiting for you',
				'3 unread mentions',
				'Read receipt',
				'Seen by Lucas at 9:06 PM · visible to his manager',
				'Weekly digest',
				'Most responsive manager in Sales: Diego'
			],
			mock: {
				kind: 'night',
				time: '9:04 PM',
				app: 'Plaza',
				title: 'Your team is waiting for you',
				body: '3 unread mentions',
				receiptLabel: 'Read receipt',
				receipt: 'Seen by Lucas at 9:06 PM · visible to his manager',
				digestLabel: 'Weekly digest',
				digest: 'Most responsive manager in Sales: Diego'
			},
			symptoms: [
				{
					figure: '+12%',
					text: 'daily active users, and weekend activity up 30%.'
				},
				{
					figure: '−8 pts',
					text: 'in user satisfaction. Licenses lost at 90 days: unchanged.'
				},
				{
					figure: '2',
					text: 'customers in countries with right-to-disconnect laws asked in writing for after-hours controls.'
				},
				{
					figure: 'Viral',
					text: 'A screenshot of the 9 p.m. notification circulated with “my boss now knows when I read”.'
				}
			]
		},
		question: 'What ships to production, and what counts as winning?',
		anticipate: {
			question: 'What do you expect to emerge that nobody designed?',
			hint: "Take the path you voted for. In one sentence: what will people do with it in eight weeks? There is no right answer; the room's answers become a word cloud."
		},
		paths: [
			{
				id: 'a',
				name: 'Ship it all, with admin rules',
				mechanic: 'Rules set by the buyer',
				text: 'All three pieces ship, and each company sets the hours and what managers can see.',
				why: "It respects each customer's regulation and culture and keeps the growth.",
				contradiction:
					'It hands the ethics to the buyer. The person who receives the notification decides nothing, and some companies will pick the harshest setup.',
				sketch: [
					'Admin · Notifications',
					'Quiet hours 8 PM to 7 AM',
					'Read receipts for managers',
					'Responsive manager digest'
				],
				gained: [
					{
						figure: '+12%',
						text: 'daily active users kept'
					},
					{
						figure: '60%',
						text: 'of companies keep the moderate defaults'
					}
				],
				cost: [
					{
						figure: '15%',
						text: 'of companies make the defaults harsher'
					},
					{
						figure: 'HR',
						text: "complaints move from Plaza to each customer's HR"
					}
				],
				lens: {
					title: 'Power asymmetry',
					text: "When the buyer sets the rules and the user can't leave, usage data becomes surveillance."
				}
			},
			{
				id: 'b',
				name: 'Turns and urgent tokens',
				mechanic: 'Turn rhythm and scarce tokens',
				text: 'Messages sent outside working hours wait and arrive as a morning digest, like turns in a turn-based game. Each person holds three “urgent” tokens a week to break through the quiet hours.',
				why: "It protects people's time without losing information, and urgency keeps its meaning because it is scarce.",
				contradiction: 'Growth misses its goal, and people find ways around the limit.',
				sketch: [
					'9:04 PM · Quiet hours',
					'5 messages will arrive at 8:00 AM',
					'Urgent tokens: 2 of 3 left'
				],
				gained: [
					{
						figure: '+10 pts',
						text: 'user satisfaction'
					},
					{
						figure: '−40%',
						text: 'activity after hours'
					}
				],
				cost: [
					{
						figure: '−7%',
						text: 'daily active users against the experiment'
					},
					{
						figure: 'Trading',
						text: 'people ask colleagues to spend their urgent tokens'
					}
				],
				lens: {
					title: 'Temporal dark patterns',
					text: "Playing by appointment pulls people back on the system's clock. A game designer gives the rhythm back to the player."
				}
			},
			{
				id: 'c',
				name: 'Team house rules',
				mechanic: 'Rules set by the players',
				text: 'Each team writes its own rules for reply times and quiet hours. Plaza shows the rules in every channel and asks before you break them.',
				why: 'The norm goes back to the group instead of being imposed by the tool.',
				contradiction:
					'Keeping the rules becomes a new figure to watch, and the person with the most power in the team writes them.',
				sketch: [
					'#design · House rules',
					'Replies within 4 working hours · nothing after 7 PM',
					"It's 9:04 PM. Send in the morning?"
				],
				gained: [
					{
						figure: '45%',
						text: 'of teams write their own rules'
					},
					{
						figure: '80%',
						text: 'of those teams keep their quiet hours'
					}
				],
				cost: [
					{
						figure: '1 in 3',
						text: 'rule sets written by the manager alone'
					},
					{
						figure: 'Reviews',
						text: 'keeping the rules appears in performance reviews'
					}
				],
				lens: {
					title: 'Social pressure',
					text: "A norm the group can't negotiate is pressure, even when the group wrote it."
				}
			},
			{
				id: 'd',
				name: 'Change the win condition',
				mechanic: 'A new win condition',
				text: 'Stop judging the program by daily active users and judge it by how long it takes to unblock a request.',
				why: 'It rewards value instead of attention and removes the incentive that produced the notification.',
				contradiction:
					'A new win condition is a new target to game, it costs more to track, and leadership and investors understand daily activity, not this.',
				sketch: [
					'How the program wins',
					'Was',
					'daily active users',
					'Now',
					'time to unblock',
					'6.2 h · goal under 6 h'
				],
				gained: [
					{
						figure: '−8%',
						text: 'time to unblock a request'
					},
					{
						figure: '0',
						text: 're-engagement pushes: they no longer pay off'
					}
				],
				cost: [
					{
						figure: '+50%',
						text: 'requests marked “unblocked” within a minute'
					},
					{
						figure: 'Board',
						text: 'asks why daily active users flattened'
					}
				],
				lens: {
					title: 'Goodhart on the win condition',
					text: 'The win condition shapes every move. Change it, and players will find the fastest way to win the new one.'
				}
			}
		],
		emergedHeadline: 'Each path protected time and gave something up for it',
		lens: {
			headline: 'How a game designer reads the 9 p.m. notification',
			concepts: [
				{
					title: 'Dark patterns',
					how: "Temporal (playing by appointment), social (obligation to others) and psychological (fear of loss). Each pulls people back on the system's terms.",
					source: 'Zagal et al. (2013); Niknejad et al. (2024)',
					badge: '/taller/plaza/hex-5-0.png'
				},
				{
					title: 'Power asymmetry',
					how: 'When one side watches and the other is watched, usage data becomes surveillance, whatever the intention.',
					source: 'BEM framework',
					badge: '/taller/plaza/hex-5-1.png'
				},
				{
					title: 'The right to disconnect',
					how: 'Some countries already protect time outside work. The rhythm of the game has to fit inside that time, not around it.',
					source: 'Varies by country (to verify)',
					badge: '/taller/plaza/hex-5-2.png'
				},
				{
					title: 'The win condition',
					how: 'What counts as winning shapes every move. Change it, and expect players to find the fastest way to win the new one.',
					source: 'Goodhart (1975)',
					badge: '/taller/plaza/hex-5-3.png'
				}
			]
		},
		medal: {
			title: "The player's rhythm",
			text: 'Give the rhythm back to the player.',
			img: '/taller/plaza/medal-5.png'
		}
	}
];

export const CLOSING_SUMMARY =
	'Behavior is a symptom. Every shortcut, ritual and abandonment in these case files came from a goal and a feedback loop. Before adding a mechanic, a game designer asks who plays, which goal they chose, what feedback they get, who else reads it, and what will emerge.';

export const MONDAY = {
	title: 'Which behavior in your product is a symptom?',
	questions: [
		'Of which goal?',
		'Of which feedback, and who else reads it?',
		'What would a game designer change first?'
	]
};

export const CASE_BY_ID = new Map(CASES.map((c) => [c.id, c]));
/** Case file 0 opens the session; the room picks the rest from the menu. */
export const OPENING_CASE = CASES[0];
export const MENU_CASES = CASES.slice(1);
