/* BEM design guide in English. Same structure and claims as ./es.ts. */
import type { GuideSlug, GuideText } from './types';

export const guideEn: Record<GuideSlug, GuideText> = {
	goals: {
		nav: 'Goals',
		title: 'How do you design a goal that moves people?',
		desc: 'The three questions a person asks before starting, the seven levers that answer them, and the difference between asking for actions and asking for results.',
		answer:
			'A goal moves people when they answer yes to three questions: can I do it, do I care, and is it worth what it will cost me? If one fails, the others do not make up for it. Design influences those answers through seven levers: desirability, visible progress, difficulty, deadline, measurement, agency and effort.',
		lab: {
			title: 'Fix this goal',
			intro: 'It is a typical office goal and nobody wants to start it. Switch on the levers one by one and watch the three answers change.'
		},
		sections: [
			{
				q: 'Should you ask for an action or a result?',
				body: 'By default, a result. “Make 50 calls” dictates how to work and can be met by dialling at random. “Get 10 meetings with new clients” lets each person choose the route and is harder to fake. BEM calls the first an action goal and the second a state goal.',
				table: {
					head: ['', 'Action goal', 'State goal'],
					rows: [
						['Example', 'Make 50 calls', 'Get 10 meetings with new clients'],
						['Who decides how', 'The system', 'The person'],
						['Risk', 'Complying without contributing', 'Leaving someone unsure where to start'],
						['When to use it', 'To install a short, bounded routine', 'For almost everything else']
					]
				}
			},
			{
				q: 'When is an action goal the right choice?',
				body: 'When three conditions hold at once: the action repeats without calling for judgement and has a clear ceiling, it helps install a routine, and it is worth doing for its own sake. A daily language lesson meets all three. So does a safety protocol, where the how is exactly what matters.'
			},
			{
				q: 'What moves a person towards a goal?',
				body: 'Two things: whether they want it and whether they already have it. Crossing them gives four situations, each with its own emotion. The ones that play on loss tend to activate more people in the short run. Acquisition builds a better relationship with the system over time.',
				table: {
					head: ['Situation', 'What they are after', 'Emotion'],
					rows: [
						['I want it and don’t have it', 'To get it', 'Hope'],
						['I have it and don’t want it', 'To get rid of it', 'Relief'],
						['I have it and want it', 'To keep it', 'Fear of losing it'],
						['I don’t have it or want it', 'To keep it away', 'Caution']
					]
				}
			},
			{
				q: 'Does a deadline motivate?',
				body: 'It produces compliance, not participation. Activity stays flat and spikes on the last day, at the minimum quality that will pass. A date works well as the end of a story: it sets a boundary, gives the ending meaning and makes scarcity credible. It does not work as an engine.',
				points: [
					{ term: 'Warning sign', text: 'The system mentions the date more often than it shows progress.' },
					{ term: 'The test', text: 'Remove the date. If nobody would have a reason to act today, design is missing.' }
				]
			}
		],
		check: [
			'Does the person look forward to something they want to live or achieve?',
			'Can they see how far they have to go at any moment?',
			'Can they fail and try again?',
			'Is there a first step that fits in today?',
			'Can they predict how their result will be judged?',
			'Do they decide how to do it?'
		],
		faq: [
			{
				q: 'Do all goals have to be voluntary?',
				a: 'No. Main goals can be mandatory: they give the system direction. Secondary goals are always voluntary. What turns an obligation toxic is its consequence: being real, impossible to correct and a source of anxiety.'
			},
			{
				q: 'Do you score the seven levers?',
				a: 'No. Each one describes a tendency between two extremes, and sometimes it pays to leave the usual end. An event with a fixed date needs that date. You check real perception with the people who will use the system.'
			}
		]
	},

	feedback: {
		nav: 'Feedback',
		title: 'When should feedback arrive?',
		desc: 'Immediate, deferred or scheduled: why taking time is not the same as being late, what to say when someone fails and when to interrupt.',
		answer:
			'While the person can still use it. Feedback can be immediate, deferred on purpose to build anticipation, or scheduled to build a routine. All three work. What does not work is late feedback: the kind that arrives when nothing can be corrected, or when you have to rack your memory to understand it.',
		lab: {
			title: 'Roll the same die three times',
			intro: 'The odds never change. Only the moment the result arrives does. Notice what you do while you wait.'
		},
		sections: [
			{
				q: 'What makes feedback useful?',
				body: 'Having only one possible reading. If a red light can mean “you are running out of time” or “you got it wrong”, people spend their attention decoding the signal. Each state of the system needs its own signal, with a meaning that does not change from one day to the next.',
				points: [{ term: 'The test', text: 'Someone new should be able to say what the signal means without checking anything else.' }]
			},
			{
				q: 'What do you tell someone who failed?',
				body: 'What went wrong and why, never the answer. Handing over the solution takes away the moment of discovery. A hint reduces uncertainty and leaves the last step in their hands. Explain more at the start; once they know the subject, that much explanation gets in the way and should be withdrawn.',
				table: {
					head: ['What you say', 'What it causes'],
					rows: [
						['“Incorrect”', 'A beginner does not know what to change'],
						['“The answer was 42”', 'They copy the number and miss the path'],
						['“You added before multiplying. Check the order”', 'They understand the error and try again']
					]
				}
			},
			{
				q: 'When is a notification worth the interruption?',
				body: 'When ignoring it has serious consequences and responding takes less than a minute. Every alert charges attention, so compare the effort it asks for with what is lost by ignoring it.',
				table: {
					head: ['', 'Matters a lot', 'Matters little'],
					rows: [
						['Takes a minute', 'Direct alert, with the action inside the message', 'Quiet signal: a dot on the icon'],
						['Takes days', 'Always in view, with alerts only at critical moments', 'Remove it or make it small']
					]
				}
			},
			{
				q: 'Can encouragement replace a good explanation?',
				body: 'No. They are two separate channels. Emotional support helps people tolerate the error, and explanation helps them correct it. A medal does not make up for a confusing message, and a good analysis comforts nobody. Design them separately, each in its own measure.'
			}
		],
		check: [
			'Does each signal have a single meaning?',
			'Does it arrive while something can still be done with it?',
			'Does the error message say what to check?',
			'Do people who know the subject get less explanation?',
			'Is every notification worth the interruption?'
		],
		faq: [
			{
				q: 'Is immediate feedback always better?',
				a: 'No. It is essential for quick decisions and to confirm that something worked. But a result that keeps you waiting a little builds anticipation, and one that arrives at a fixed time builds routine. If the wait drags on, anticipation turns into anxiety.'
			},
			{
				q: 'What is the difference between feedback and assessment?',
				a: 'Assessment judges a result. Feedback reports the change of state an action produced and makes the next one possible. A final grade with no explanation assesses, but gives no feedback.'
			}
		]
	},

	loops: {
		nav: 'Loops',
		title: 'Why do people leave after they win?',
		desc: 'The difference between a prize that closes the cycle and one that opens the next, the loops that sustain a system and the test to tell which one you have.',
		answer:
			'Because the prize closed the cycle. A diploma, a medal or a free coffee ends the story: once you have it, there is nothing new to do. A loop works the other way round: the result of an action changes what the person can do, and that gives them a reason to come back.',
		lab: {
			title: 'Solve cases in two systems',
			intro: 'The work is the same. On the left, each case gives you a medal. On the right, something you can use on the next one.'
		},
		sections: [
			{
				q: 'What kinds of loop are there?',
				body: 'BEM tells them apart by what they give back. A healthy system combines short and long loops. The most common problem is relying on the work loop alone, because it is the easiest to build.',
				points: [
					{ term: 'Work loop', text: 'You repeat an action to accumulate something you exchange later. It stretches the road, and closes when you buy.' },
					{ term: 'Functional loop', text: 'What you get makes you better at the same action.' },
					{ term: 'Progress loop', text: 'What you earn opens challenges you could not face before.' },
					{ term: 'Learning loop', text: 'What changes is not in the system: you now understand something you did not.' }
				]
			},
			{
				q: 'Can a loop run out of control?',
				body: 'Yes. Some feedback amplifies: whoever is ahead gets advantages and pulls away. Some feedback balances: the system helps those behind or makes it harder for those ahead. The first speeds things up and adds excitement. The second keeps the game open. You almost always need both.'
			},
			{
				q: 'How often should people come back?',
				body: 'At the natural rhythm of the activity. A daily work tool allows loops per working day. Something used twice a year has no cycle to build on, so the game has to fit in a single session. Forcing a daily streak onto something occasional produces alerts, not a habit.',
				points: [
					{ term: 'The question that opens options', text: 'Today’s rhythm is not a sentence. Can a long task be split into several short conversations, each with something of value?' }
				]
			}
		],
		check: [
			'After the prize, can the person do something they could not do before?',
			'Is there a reason to come back tomorrow besides the alert?',
			'Does the short loop feed a longer one?',
			'Do those behind have a way to catch up?',
			'Does the frequency match real use?'
		],
		faq: [
			{
				q: 'So diplomas and medals are useless?',
				a: 'They are good for closing. A course, a season or an event needs a clear ending. The mistake is expecting an ending to produce continuity: for that you have to design what opens next.'
			},
			{
				q: 'Isn’t a loop the same as an addiction?',
				a: 'It should not be. The test is who benefits from the repetition. If each turn leaves the person more capable or closer to something they care about, the loop has meaning. If only time on screen goes up, it is a dark pattern.'
			}
		]
	},

	points: {
		nav: 'Points',
		title: 'When are points, badges and leaderboards useful?',
		desc: 'Points are a language: what each kind can say, why currency and progress should not be mixed, and what happens with small numbers.',
		answer:
			'When they communicate something the person needs to know. In BEM, points, badges and leaderboards are a language for giving feedback, not the mechanic itself. That is why they are designed last: first you decide which states the person must know about, then which signal communicates each one without ambiguity.',
		lab: {
			title: 'A two-point difference',
			intro: 'Mateo is always two points ahead of Luna. Move the slider so both accumulate more and watch how the distance changes.'
		},
		sections: [
			{
				q: 'What is the difference between a point and a score?',
				body: 'A point does something inside the system: it is spent, it unlocks, it limits. A score only informs. Confusing them is the classic mistake in loyalty programmes: if the same number is both currency and status, people stop spending it for fear of losing their level.',
				table: {
					head: ['Kind', 'What it says', 'Rule'],
					rows: [
						['Experience', 'The road travelled', 'Never lost, never ranked'],
						['Performance', 'The quality of this attempt', 'Informs; does not punish'],
						['Currency', 'What you can spend', 'Limited to one use, with controlled supply'],
						['Persistence', 'How long you have kept at it', 'Counted as a positive, not as failures'],
						['Bet', 'How sure you are of your answer', 'Shows the gap between believing and knowing'],
						['Exploration', 'How much of the map you know', 'Values breadth, not speed']
					]
				}
			},
			{
				q: 'What should you call a point?',
				body: 'By what it measures. “You earned 10 points” says nothing. “10 critical analysis points” ties the action to its meaning and teaches what the system values. Things can carry points too: a bug with resistance 3, a room with 8 for harmony.'
			},
			{
				q: 'Why do leaderboards discourage people?',
				body: 'Because almost everyone is losing. For the person in first place it is a trophy; for number 200, a daily reminder that effort changes nothing. If you compare, compare peers of a similar level and show how far the next place is, not the first.'
			},
			{
				q: 'Do more points and badges motivate more?',
				body: 'No. They are hygiene factors: without them people get lost and frustrated; with extra, commitment does not grow. What sustains participation is decisions with consequences, emotion, autonomy and a story that matters.'
			}
		],
		check: [
			'Does each score answer a question the person has?',
			'Does its name say what it measures?',
			'Is currency separate from level?',
			'Do badges recognise something difficult, or do they reward paperwork?',
			'Does the scale make distances feel the way you want?'
		],
		faq: [
			{
				q: 'Is BEM against points and badges?',
				a: 'No. Removing them would be like banning vocabulary because someone wrote a bad text with it. BEM is against sticking them onto an activity and expecting that to make it interesting.'
			},
			{
				q: 'Does multiplying everything by ten fix the gap?',
				a: 'No. Between 10 and 20 you feel the same “double” as between 1 and 2. What changes perception is the size of the increment against the accumulated total. It helps to start everyone with a base, or to wait until there are enough points before comparing.'
			}
		]
	},

	incentives: {
		nav: 'Incentives',
		title: 'When does it make sense to give a prize?',
		desc: 'Five questions to decide whether an action can carry a prize, which ones should never carry one, and how to design incentives that do not depend on money.',
		answer:
			'When the task is repetitive, the period is short and there is no way to raise the number without doing what matters. Outside that, the prize displaces the original motive: people do the minimum that pays and stop when it ends. And some actions should never carry a prize: the ones people do to help.',
		lab: {
			title: 'Can this action carry a prize?',
			intro: 'Pick an action and answer five questions. They are the same ones we use to review a design before adding prizes.'
		},
		sections: [
			{
				q: 'Why shouldn’t you pay people who help?',
				body: 'Because the prize changes the meaning of the gesture. Someone who reported an accident to protect others starts reporting to score, and when points get boring no other reason is left. Encourage those actions by showing who they helped, not by paying for them.'
			},
			{
				q: 'What do you decide when you design an incentive?',
				body: 'Much more than its cost. BEM reviews it along six axes, and there is usually more room in the other five than in money.',
				points: [
					{ term: 'Appeal', text: 'Whether it hooks quickly and wears off, or asks for more and leaves something that lasts.' },
					{ term: 'Duration', text: 'Whether it is used once, expires or stays.' },
					{ term: 'Link to the system', text: 'Whether it is useful inside the activity, around it or outside.' },
					{ term: 'Who it reaches', text: 'Me, my team, the community or strangers.' },
					{ term: 'Motive', text: 'Which driver it speaks to, and whether it matches the activity.' },
					{ term: 'What it changes', text: 'The rules, the information available or nothing: an external goal.' }
				]
			},
			{
				q: 'What does a redesigned incentive look like?',
				body: 'A walking programme pays a bonus for reaching 10,000 steps. People hang their phones from a fan. In the redesigned version, the team’s steps add up to plant trees, and walkers can see the route the group is following. This is an illustrative example: what changes is who benefits, the meaning and what cheating gets you.'
			},
			{
				q: 'What can I offer without a budget?',
				body: 'Access, a voice, recognition and status. They cost little and do not create a debt that grows with every user.',
				points: [
					{ term: 'Early access', text: 'Knowing something before everyone else.' },
					{ term: 'A vote that counts', text: 'Choosing a flavour, a feature or next month’s topic. Hand it out sparingly, so nobody votes for the sake of it.' },
					{ term: 'Building with you', text: 'Testing prototypes and seeing their own comment built in.' },
					{ term: 'Curated recognition', text: 'Being named for something specific they did.' }
				]
			}
		],
		check: [
			'If we remove the prize tomorrow, is any reason left?',
			'Does the system say “this is what you did” or “this is what you earned”?',
			'Is what accumulates useful inside the activity?',
			'Could someone win without doing what matters?',
			'Are we paying for something people already did because they liked it?'
		],
		faq: [
			{
				q: 'Is BEM against prizes?',
				a: 'No. A short, bounded prize works for repetitive tasks. The problem is using it as the only engine, indefinitely, or on actions that call for judgement, creativity or generosity.'
			},
			{
				q: 'Why eight weeks?',
				a: 'It is a practical reference, not a law. Systems that rely only on prizes tend to sustain a behaviour for about three months at most. That is why it pays to plan how the prize ends before you launch it.'
			}
		]
	},

	failure: {
		nav: 'Safe failure',
		title: 'How do you design an error that teaches?',
		desc: 'The five pillars of smart failure: what someone should take away from each failed attempt, and why difficulty and punishment should move in opposite directions.',
		answer:
			'By making every failed attempt leave something behind: a clue, a nearby return point or a new tool. Failing without information is noise, and failing at an irreversible cost is punishment. If someone quits in frustration, BEM does not read it as a lack of will: it reads it as a design fault.',
		lab: {
			title: 'Open three locks, twice',
			intro: 'The challenge is the same in both rounds. Only what happens when you get it wrong changes.'
		},
		sections: [
			{
				q: 'What are the five pillars of smart failure?',
				body: 'They are five decisions that turn losing into progress. They apply to challenges. If a mistake has a real, irreversible consequence, the first question is why it is still an obligation.',
				points: [
					{ term: 'It reduces uncertainty', text: 'After failing, you understand better how the system works.' },
					{ term: 'It says what to try', text: 'The message points to the cause and the next direction, without giving the answer.' },
					{ term: 'It calibrates the loss', text: 'You lose enough for it to matter and not so much that you leave.' },
					{ term: 'It brings something new', text: 'The next attempt changes somehow: data, context or angle.' },
					{ term: 'It hands over power', text: 'Losing also opens a help, a tool or a piece of the story.' }
				]
			},
			{
				q: 'The harder the challenge, the bigger the penalty?',
				body: 'The other way round. In good games, the toughest boss sends you back to the door of its room, not to the start of the game. If people lose their progress on top of their effort, they stop trying exactly where persistence was worth the most.'
			},
			{
				q: 'Should you start with easy wins or with a failure?',
				body: 'It depends on what is being taught and who is arriving. It is not a matter of the designer’s taste.',
				table: {
					head: ['Situation', 'Strategy', 'What it looks like'],
					rows: [
						['Ordered content, step by step', 'Early victories', 'Small goals that build confidence'],
						['Uncertain ground, no single answer', 'Fail fast', 'Cheap hypotheses with an immediate signal'],
						['People who think they know the subject', 'Dissonance', 'A contradiction that sparks the question']
					]
				}
			},
			{
				q: 'What is learned helplessness?',
				body: 'It is giving up because experience has taught you that nothing changes the outcome. In a system it comes from leaderboards with impossible gaps, penalties with no way out, results that ignore what the person decided and challenges without preparation. You fix it by giving control back: small goals, clear explanations and comparison among peers.'
			}
		],
		check: [
			'What does the person know after failing that they did not know before?',
			'Where do they start again from?',
			'Does the cost of the error stay inside the system?',
			'Is the second attempt different from the first?',
			'Can someone fail three times in a row and still have a way out?'
		],
		faq: [
			{
				q: 'Does failure always teach?',
				a: 'No. Failure without support or information teaches nothing, it only wears people out. It teaches when the person can see the cause, try something different and return soon.'
			},
			{
				q: 'Can it be used in graded courses?',
				a: 'Yes, by separating practice from grading. People fail often and cheaply in practice, hand in drafts they can correct, and the grade measures the last thing they manage to do, not the average of their stumbles.'
			}
		]
	},

	onboarding: {
		nav: 'Onboarding',
		title: 'How do you teach a new system without boring people?',
		desc: 'Onboarding is not the same as a tutorial. How to choose the way in according to complexity, who is arriving and what a mistake costs.',
		answer:
			'By separating two questions that usually get mixed up. The first is why anyone would want to come in and stay. The second is how they learn the basics without help. Onboarding ends at a moment you can check: the person completes the cycle alone and chooses their next goal.',
		lab: {
			title: 'Design the way into your system',
			intro: 'Answer four questions and get a proposed way in, with a video game that uses it. It is a starting point to test.'
		},
		sections: [
			{
				q: 'What decisions sit behind a good way in?',
				body: 'Three, and they combine. They come from an analysis of 72 video games across seven families; translating them to other contexts is a hypothesis each project has to test.',
				points: [
					{ term: 'The route', text: 'How the space opens up: a tunnel that leads into the world, features that appear one at a time, short attempts that repeat.' },
					{ term: 'The frame', text: 'What gets planted in the first minutes: an identity, a taste of what is coming, a contradiction.' },
					{ term: 'The channel', text: 'Who teaches: the environment itself, a mentor, other people or help that appears when needed.' }
				]
			},
			{
				q: 'How much help should you give?',
				body: 'The minimum, with an end date. Support is scaffolding when it adjusts to what the person knows, is withdrawn little by little and ends up leaving control in their hands. If it is never withdrawn, it is a crutch. A good rule: let help appear once most people have already solved it. That way only those who need it see it.'
			},
			{
				q: 'Is a tutorial worth making?',
				body: 'Only if the system is complex. A study with over 45,000 people across three games found that tutorials increased play time by up to 29% in the most complex one, with no clear improvement in the two simpler ones. It measured play time, not learning.'
			},
			{
				q: 'Can you start with a defeat?',
				body: 'Yes, and done well it is memorable: a case that fails on day one and that the group solves on the last. It has conditions: it must not touch grades, pay or reputation, it should show a real error of the trade, the way to recover must be visible, and it should happen once, not every time.'
			}
		],
		check: [
			'Is it clear why someone who does not have to come in would want to?',
			'Do people learn by doing from the first minute?',
			'Is one new rule introduced at a time?',
			'Can those who already know skip the explanation?',
			'Do we know the exact moment they stopped needing help?'
		],
		faq: [
			{
				q: 'Are onboarding and scaffolding the same?',
				a: 'No. Onboarding takes someone from being outside to taking part on their own. Scaffolding is temporary support for something they cannot do alone yet, and it comes back every time something new enters. They overlap at the start.'
			},
			{
				q: 'Does it work for employee induction?',
				a: 'Yes, with care, because participation is not voluntary there. One new responsibility per week, a practice environment with fictional cases and peer support all work.'
			}
		]
	},

	learning: {
		nav: 'Learning',
		title: 'How do you design a class where people learn by doing?',
		desc: 'The six-stage cycle of the BEM learning model, challenge objectives and the five phases of a session.',
		answer:
			'By thinking of it as a conversation rather than a broadcast. In the BEM learning model the smallest unit is a short cycle: a goal, an invitation to decide, what the person thinks, what they do, how the system responds and what changes. A class is a succession of those cycles.',
		lab: {
			title: 'A complete cycle, step by step',
			intro: 'Example: someone in sales practises how to respond to an objection. Touch each stage to see who acts and what gets designed there.'
		},
		sections: [
			{
				q: 'What is the difference between a learning objective and a challenge objective?',
				body: 'The first guides whoever teaches; the second, whoever learns. “Will understand structures” tells nobody what to do. “Build a bridge that holds three kilos” can be attempted, measured and repeated without waiting for anyone to grade it.',
				points: [
					{ term: 'Concrete', text: 'There is no doubt about whether it was achieved.' },
					{ term: 'Measurable by anyone', text: 'People check their own result without waiting.' },
					{ term: 'Tolerates error', text: 'Mistakes give information and it can be repeated.' },
					{ term: 'Inviting', text: 'It promises something worth living through.' }
				]
			},
			{
				q: 'How do you organise a session?',
				body: 'In five phases. Several complete cycles should happen inside the third. If each person acted once and got one response in the whole session, there was no practice: there was an assignment with an introduction.',
				points: [
					{ term: 'Hook', text: 'Where we are and what is at stake.' },
					{ term: 'Tension', text: 'A question they cannot answer yet.' },
					{ term: 'Discovery', text: 'They try, fail and get signals. This is the core.' },
					{ term: 'Integration', text: 'They connect it with a case of their own.' },
					{ term: 'Close', text: 'What changed and what comes next is said out loud.' }
				]
			},
			{
				q: 'Is gamifying a course the same as using video games in class?',
				body: 'No. BEM sits between two familiar roads: adding points to the usual assignments, which is cheap and fades quickly, and building or adopting a video game, which is expensive and slow. The third way is to redesign the class itself as a system of rules people interact with.'
			},
			{
				q: 'What if all I have is my institution’s platform?',
				body: 'Start by auditing it, because it decides which cycles are possible. Six questions are enough: can it respond differently to different choices? Does it remember what each person did? Does it open content by progress and not only by date? Can people state how sure they are? Can they retry? Can they see each other’s work?'
			}
		],
		check: [
			'How many times does each person decide something in an hour?',
			'Can the achievement be checked without waiting for the teacher?',
			'Is it clear what is mandatory and what is optional?',
			'Does progress open something useful, or does it only add up?',
			'Would the activity still be worth doing without a grade?'
		],
		faq: [
			{
				q: 'What does the system see, and what doesn’t it see?',
				a: 'It sees what the person does, not what they think. So if their reasoning matters, you have to design an action that shows it: choosing, ordering, betting how sure they are, explaining why.'
			},
			{
				q: 'Is it wrong to offer an early finish for doing the work?',
				a: 'It teaches that learning is the punishment. Instead of an unrelated prize, the achievement can open something that improves the next attempt: a formula, a guide, a more interesting case.'
			}
		]
	},

	competition: {
		nav: 'Competition',
		title: 'When does it help to make people compete?',
		desc: 'Three kinds of competition: friendly, high-performance and destructive. How to tell when one is turning into another.',
		answer:
			'When nobody loses anything outside the game. BEM separates three kinds. Friendly competition builds bonds and has no real consequences. High-performance competition pushes limits, and only those who want to join do. Destructive competition makes one person’s success depend on another’s failure: that one is not adjusted, it is dismantled.',
		lab: {
			title: 'The same effort on two boards',
			intro: 'You are Nico and you joined a month ago. Put in three weeks of effort and see what each board tells you.'
		},
		sections: [
			{
				q: 'What sets the three kinds apart?',
				body: 'The risk, the choice to join and who each person is compared with.',
				table: {
					head: ['', 'Friendly', 'High performance', 'Destructive'],
					rows: [
						['What for', 'Building bonds', 'Taking skill to the limit', 'No legitimate purpose'],
						['Who joins', 'Anyone, with little at stake', 'Only those who choose to', 'Everyone, without being asked'],
						['Against whom', 'Similar peers', 'Rivals of a similar level, in leagues', 'Everyone against everyone'],
						['If you lose', 'Nothing happens', 'You drop a league and come back', 'You are exposed or lose something real']
					]
				}
			},
			{
				q: 'How do you know it stopped being friendly?',
				body: 'When it leaves the game. One department hides information from another, someone refuses to collaborate or two colleagues stop speaking. At that point it does not matter how much participation it generates: the mechanic is redesigned or removed.',
				points: [
					{ term: 'Public, permanent ranking', text: 'Everyone can see who is last, all the time.' },
					{ term: 'Zero sum', text: 'One person’s prize is taken from another.' },
					{ term: 'No choice', text: 'People compete because they must, with real consequences.' }
				]
			},
			{
				q: 'Collaborate or compete inside a company?',
				body: 'Both, in different places. Within a department, a shared goal works best. Between departments there can be friendly competition if size and context are comparable: a team of five should not be on the same board as a team of fifty.'
			},
			{
				q: 'How do you keep a competition close?',
				body: 'With leagues that change according to recent performance, points that yield less once you are far ahead, and seasons with a beginning and an end. None of that takes merit away from the winner. It stops the result being settled by week two.'
			}
		],
		check: [
			'Who would lose something real by finishing last?',
			'Did everyone competing choose to?',
			'Are comparable people or teams facing each other?',
			'Do those behind have an achievable goal this week?',
			'Will we know if the rivalry is leaving the game?'
		],
		faq: [
			{
				q: 'Are leaderboards banned?',
				a: 'No. What we avoid is the single, public board with no way out. With small groups of a similar level and a reset each season, comparing can be fun.'
			},
			{
				q: 'What if my team wants to compete seriously?',
				a: 'Then use the sports model: voluntary entry, rivals of a similar level and leagues. The three conditions go together. If one is missing, it moves closer to destructive competition.'
			},
			{
				q: 'Does it help to show each person the group average?',
				a: 'With care. In a field experiment on household energy use, people who used more than their neighbours cut back, but those who used less drifted up towards the average. A message of approval next to the figure prevented that effect. People who are already doing well need to know it.'
			}
		]
	},

	metrics: {
		nav: 'Measurement',
		title: 'How do you know if gamification is working?',
		desc: 'Energy, persistence and direction: what to measure besides clicks, why averages mislead and how to stop the metric from replacing the objective.',
		answer:
			'By looking at three things besides clicks: how much energy people put in, how long the behaviour lasts before it fades and where it is heading, because people can also take part to sabotage. Add one specific metric for each driver the design wants to activate. A single score explains nothing.',
		lab: {
			title: 'Have they learned yet? Ask two charts',
			intro: 'Thirty days of attempts by the same person. Move the day and compare what the all-time average says with what the last five days say. Illustrative data.'
		},
		sections: [
			{
				q: 'What do you measure in any system?',
				body: 'Three signs of motivation. Clicks and visits can sit beside them, but they only say that someone was there.',
				points: [
					{ term: 'Energy', text: 'How much effort and care goes into what people deliver, not just whether they delivered.' },
					{ term: 'Persistence', text: 'How long the behaviour takes to fade. Systems sustained only by prizes tend to last three months at most.' },
					{ term: 'Direction', text: 'Whether people seek the goal, avoid it or ignore it. Those are three different problems.' }
				]
			},
			{
				q: 'What happens when the metric becomes the goal?',
				body: 'People improve the number and not what the number stood for. That is Goodhart’s law, and it is not cheating: it is what anyone does with a visible rule. A good metric cannot go up without producing what really matters.',
				table: {
					head: ['If you count…', 'You get…', 'Try…'],
					rows: [
						['Work delivered on time', 'Empty work, on time', 'Work someone else could use'],
						['Tasks closed', 'Tasks cut into pieces', 'Problems that did not reopen'],
						['Courses completed', 'Videos playing to nobody', 'Different decisions on the job']
					]
				}
			},
			{
				q: 'How do you measure what gives no number?',
				body: 'With two sources that you compare. The direct one is asking; the indirect one, reading patterns of use. Asking is noisy, because people say what sounds good or request things that would spoil the fun. If effort rises every time the bar is about to fill, that speaks too.',
				points: [
					{ term: 'Pleasure', text: 'How pleasant the experience feels, beyond finishing it.' },
					{ term: 'Purpose', text: 'Whether the person feels this resembles what they care about.' }
				]
			},
			{
				q: 'Where do you look when something isn’t working?',
				body: 'At each point of contact, through three lenses at once. A well-designed incentive can fail because it arrived at a bad time or in a tone that shames.',
				points: [
					{ term: 'Motivation', text: 'Why would someone act here?' },
					{ term: 'Attention', text: 'What do they see first, and when does it reach them?' },
					{ term: 'Emotion', text: 'How does it feel to receive it?' }
				]
			}
		],
		check: [
			'Does each metric say which driver it answers to?',
			'Can the number go up without producing value?',
			'Do we measure windows of time and not only totals?',
			'Do we know how many people ignore the invitation?',
			'Did we agree before launch which result would make us stop?'
		],
		faq: [
			{
				q: 'How long should a pilot last?',
				a: 'As long as it takes to see what you want to check. A short goal can be validated in a few weeks. If the question is whether the behaviour holds without prizes, the pilot has to outlast the initial enthusiasm. In both cases, review it every week.'
			},
			{
				q: 'Is a single engagement index useful?',
				a: 'Only if you can open it up. An index that goes up or down without showing its parts does not tell you what to change.'
			}
		]
	},

	'ai-adoption': {
		nav: 'AI adoption',
		title: 'Why won’t a team adopt AI even when it works?',
		desc: 'Resistance is rarely technical. What a new tool threatens, what symbolic adoption is and how to design a change that respects each person’s role.',
		answer:
			'Because usefulness is not the only thing being judged. A tool can save hours and at the same time take away the part of the job that makes someone feel competent. When that happens, people say yes and carry on as before. Change moves forward when AI expands the person’s role instead of shrinking it.',
		lab: {
			title: 'Introduce the tool to your team',
			intro: 'Your analysis team is about to get an AI assistant. Choose how to announce it and see what people hear. Illustrative situation.'
		},
		sections: [
			{
				q: 'What does a tool that does my job threaten?',
				body: 'The role, more than the job. Das Narayandas and Shunyuan Zhang, of Harvard Business School, use the term self-disruptive for technologies that improve the organisation while reducing the authority, judgement or control of the person who has to approve them. They propose that vendors bring rules and roles that let people say yes without losing their professional identity.'
			},
			{
				q: 'What is symbolic adoption?',
				body: 'It is when everyone approves the change in public and nothing changes in private. You see it in active licences with no real use, pilots that never end and usage reports filled in to comply. A board that celebrates the amount of use makes it worse, because now there is a reason to pretend.'
			},
			{
				q: 'What can gamification contribute?',
				body: 'Turning the change into a meaningful challenge rather than surveillance. These are design hypotheses to test in a pilot, not guarantees.',
				points: [
					{ term: 'Show the problem before the solution', text: 'If people believe everything is fine, no benefit will convince them.' },
					{ term: 'Give the person the strategist’s role', text: 'The tool proposes; they decide, correct and answer for the result.' },
					{ term: 'Let the group set the rules', text: 'The team tries things, shares what works and agrees what use is acceptable.' },
					{ term: 'A place to get it wrong', text: 'Practise on cases with no consequences before using it for real.' }
				]
			},
			{
				q: 'Should you measure who uses AI the most?',
				body: 'Measure it to understand, yes. Give prizes for it, no. Counting use invites people to produce use. Look at which problem was solved better, which decision changed and what stopped being done. Our public case files cover a company that built leaderboards of AI consumption.'
			}
		],
		check: [
			'Does the team recognise the problem this solves?',
			'Which part of their craft does each person feel they are losing?',
			'Who has the last word when the tool gets it wrong?',
			'Is there somewhere to practise without it counting?',
			'Are we measuring results or clicks?'
		],
		faq: [
			{
				q: 'Should it be mandatory?',
				a: 'If the change is already mandatory, the game should not add pressure or surveillance. Its job there is to help each person find value of their own. The more mandatory the system, the more visible the participation of its leaders has to be.'
			},
			{
				q: 'Is it a training problem?',
				a: 'Sometimes. But a workshop about buttons does not answer someone wondering what will be left of their job. Clarify the role first, then teach the tool.'
			}
		]
	}
};
