/* BEM design guide in English. Same structure and claims as ./es.ts. */
import type { GuideSlug, GuideText } from './types';

export const guideEn: Record<GuideSlug, GuideText> = {
	goals: {
		nav: 'Goals',
		title: 'How do you design a goal that moves people?',
		desc: 'The three questions we ask ourselves before starting something, the seven levers that answer them, and how asking for actions differs from asking for results.',
		answer:
			'Before starting anything we ask ourselves three things: whether we can do it, whether we care, and whether it is worth what it will cost us. A single “no” is enough to keep people still, even if the other two answers are wonderful. When we design, we move those answers with seven levers: desirability, visible progress, difficulty, deadline, measurement, agency and effort.',
		lab: {
			title: 'Fix this goal',
			intro: 'This is a typical office goal and nobody wants to start it. Switch on the levers one by one and watch the three answers change.'
		},
		sections: [
			{
				q: 'Should you ask for an action or a result?',
				body: 'Almost always, a result. “Make 50 calls” tells people how to work, and you can meet it by dialling at random. “Get 10 meetings with new clients” lets each person find their own way, and it is harder to cheat. We call the first one an action goal and the second one a state goal.',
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
				body: 'When three things happen at once: the action repeats without much thinking and has a clear ceiling, it helps to install a routine, and it is worth doing for its own sake. A daily language lesson meets all three. So does a safety protocol, because there the how matters enormously.'
			},
			{
				q: 'What moves a person towards a goal?',
				body: 'It depends on whether they want it and whether they already have it. Crossing those two questions gives four situations, each with its own emotion. The ones that play on loss tend to move more people in the short run, and the ones about getting something build a better relationship with the system over time.',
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
				body: 'It makes people comply, which is different from wanting to take part. We all know the scene: nothing happens for weeks and on the last day everything arrives at once, just good enough to hand in. Where a date does work very well is as the end of a story, because it marks a close and makes scarcity believable.',
				points: [
					{ term: 'Warning sign', text: 'The system reminds you of the date more often than it shows you your progress.' },
					{ term: 'The test', text: 'Imagine you remove the date. If nobody would have a reason to act today, design is missing.' }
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
				a: 'No. Main goals can be mandatory, because they give the system direction. Secondary goals are always voluntary. An obligation turns toxic because of its consequence: when it is real, can’t be corrected and causes anxiety.'
			},
			{
				q: 'Do you score the seven levers?',
				a: 'No. Each lever goes from one extreme to the other, and sometimes you have to go to the side you would normally avoid. An event with a fixed date, for instance, needs that date. You find out what people really perceive by asking those who will use the system.'
			}
		]
	},

	feedback: {
		nav: 'Feedback',
		title: 'When should feedback arrive?',
		desc: 'Immediate, deferred or scheduled: why it is sometimes worth making people wait, what to say to someone who failed and when to interrupt.',
		answer:
			'While the person can still use it. It can arrive straight away, a little later to build anticipation, or at a fixed time to build a routine, and all three work. Late feedback doesn’t help anybody any more: by the time it shows up there is nothing left to correct, or you have to rack your memory to understand it.',
		lab: {
			title: 'Roll the same die three times',
			intro: 'The odds are always the same and the only thing we change is when the result arrives. Notice what you do while you wait.'
		},
		sections: [
			{
				q: 'What makes feedback useful?',
				body: 'Being understood in just one way. If a red light can mean “you are running out of time” or “you got it wrong”, people spend their attention trying to guess. Give each state of the system its own signal, and don’t change what it means from one day to the next.',
				points: [{ term: 'The test', text: 'Show it to someone new. They should be able to tell you what it means without checking anything else.' }]
			},
			{
				q: 'What do you tell someone who failed?',
				body: 'Tell them what went wrong and why, and keep the answer to yourself. If you hand it over, you take away the moment of discovering it, which is the best part. With a hint you lower the uncertainty and leave them the last step. Explain more at the start, and once they know the subject start taking explanations away, because they begin to get in the way.',
				table: {
					head: ['What you say', 'What it causes'],
					rows: [
						['“Incorrect”', 'If they are just starting, they don’t know what to change'],
						['“The answer was 42”', 'They copy the number and miss the path'],
						['“You added before multiplying. Check the order”', 'They understand the error and try again']
					]
				}
			},
			{
				q: 'When is a notification worth the interruption?',
				body: 'When ignoring it is costly and dealing with it takes less than a minute. Every alert charges people some attention, so compare the effort you are asking for with what they would lose by not seeing it.',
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
				body: 'No, and not the other way round either. Emotional support helps people put up with the error, and explanation helps them correct it. A medal doesn’t fix a confusing message, and a flawless analysis comforts nobody. Design the two separately.'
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
				a: 'No. You need it for quick decisions and to confirm that something worked. But a result that makes you wait a little builds anticipation, and one that always arrives at the same time builds routine. Mind you, if the wait drags on, anticipation turns into anxiety.'
			},
			{
				q: 'What is the difference between feedback and assessment?',
				a: 'Assessment judges a result. Feedback tells you what changed with your action and gets you ready for the next one. A final grade with no explanation assesses you, and leaves you not knowing what to do next.'
			}
		]
	},

	loops: {
		nav: 'Loops',
		title: 'Why do people leave after they win?',
		desc: 'How a prize that closes the cycle differs from one that opens the next, which loops keep a system alive and how to tell which one you have.',
		answer:
			'Because the prize closed the story. After the diploma, the medal or the free coffee there is nothing new left to do. In a loop, what you get changes what you can do next, and that is why you come back. It is the key you find in a Zelda dungeon: it is worth the door it opens.',
		lab: {
			title: 'Solve cases in two systems',
			intro: 'The work is the same in both. On the left, each case gives you a medal. On the right it gives you something you can use on the next one.'
		},
		sections: [
			{
				q: 'What kinds of loop are there?',
				body: 'We tell them apart by what they give you back, and a healthy system combines short and long loops. The problem we run into the most is that everything rests on the work loop, because it is the easiest to build.',
				points: [
					{ term: 'Work loop', text: 'You repeat an action to pile up something you exchange later. It stretches the road, and it ends when you buy.' },
					{ term: 'Functional loop', text: 'What you get helps you do the same action better.' },
					{ term: 'Progress loop', text: 'What you earn opens challenges you couldn’t face before.' },
					{ term: 'Learning loop', text: 'The one who changes is you, because now you understand something you didn’t.' }
				]
			},
			{
				q: 'Can a loop run out of control?',
				body: 'Yes. In Risk, whoever has more territories gets more armies and pulls away from the rest: that is feedback that amplifies. In Mario Kart, whoever is last gets the best items: that is feedback that balances. The first speeds things up and is exciting, the second keeps the match alive, and you almost always need both.'
			},
			{
				q: 'How often should people come back?',
				body: 'At the rhythm the activity already has. A tool you use every day at work can take daily loops. If it is something you do twice a year, the game has to fit in a single session. When you put a daily streak on something occasional, what people learn is to ignore your alerts.',
				points: [
					{ term: 'The question that opens options', text: 'The rhythm can be changed. Could you split a long task into several short conversations, each one leaving something of value?' }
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
				a: 'They are good for closing. A course, a season or an event needs a clear ending. The trouble starts when we expect that ending to bring people back. For that you have to design what opens next.'
			},
			{
				q: 'Isn’t a loop the same as an addiction?',
				a: 'It shouldn’t be. Ask yourself who gains from the repetition. If each time round the person ends up more capable, or closer to something they care about, you are doing well. If the only thing going up is time on screen, you have a dark pattern.'
			}
		]
	},

	points: {
		nav: 'Points',
		title: 'When are points, badges and leaderboards useful?',
		desc: 'What each kind of point can say, why your currency shouldn’t also be your level, and what happens with small numbers.',
		answer:
			'When they tell people something they need to know. In BEM we treat them as a language for giving feedback, so we design them last. First we decide what the person has to know at each moment, and then we look for the signal that says it without confusion, which may be a point, a badge or neither.',
		lab: {
			title: 'A two-point difference',
			intro: 'Mateo is always two points ahead of Luna. Move the slider so that both pile up more, and see how the distance feels.'
		},
		sections: [
			{
				q: 'What is the difference between a point and a score?',
				body: 'A point does something inside the system: you spend it, it unlocks, it limits. A score only informs you. Loyalty programmes mix them up a lot, and if the same number is your currency and also your status, you don’t spend it so as not to lose your level (and you end up not using the programme).',
				table: {
					head: ['Kind', 'What it says', 'Rule'],
					rows: [
						['Experience', 'The road travelled', 'Never lost, never ranked'],
						['Performance', 'The quality of this attempt', 'Informs; does not punish'],
						['Currency', 'What you can spend', 'Limited to one use, with controlled supply'],
						['Persistence', 'How long you have kept at it', 'Counts every attempt in your favour'],
						['Bet', 'How sure you are of your answer', 'Shows the gap between believing and knowing'],
						['Exploration', 'How much of the map you know', 'Recognises how much you covered, without timing you']
					]
				}
			},
			{
				q: 'What should you call a point?',
				body: 'Name it after what it measures. “You earned 10 points” tells you nothing. With “10 critical analysis points” you understand what you did well and what the system values. You can put points on things too, like a bug with resistance 3 or a room with 8 for harmony.'
			},
			{
				q: 'Why do leaderboards discourage people?',
				body: 'Because almost everyone is losing. For the person in first place it is a trophy, and for number 200, a daily reminder that trying harder changes nothing. If you are going to compare, do it between people of a similar level and show them how far away the next place is.'
			},
			{
				q: 'Do more points and badges motivate more?',
				body: 'No. They are what we call hygiene factors: without them people get lost and frustrated, and with too many nobody commits any more than before. You stay because of decisions that have consequences, because of emotion, because of autonomy and because of a story you care about.'
			}
		],
		check: [
			'Does each score answer a question the person has?',
			'Does its name say what it measures?',
			'Is currency separate from level?',
			'Do badges recognise something difficult, or do you hand them out for the paperwork?',
			'Does the scale make distances feel the way you want?'
		],
		faq: [
			{
				q: 'Is BEM against points and badges?',
				a: 'No. Removing them would be like banning vocabulary because someone wrote a bad text with it. What we don’t like is seeing them stuck on top of a boring activity in the hope that it becomes interesting.'
			},
			{
				q: 'Does multiplying everything by ten fix the gap?',
				a: 'No. Between 10 and 20 you feel the same “double” as between 1 and 2. What you perceive is the size of the jump against what you have already piled up. It helps to start everyone with a base, or to wait until there are enough points before comparing.'
			}
		]
	},

	incentives: {
		nav: 'Incentives',
		title: 'When does it make sense to give a prize?',
		desc: 'Five questions to decide whether an action can carry a prize, which ones should never have one and how to design incentives that don’t depend on money.',
		answer:
			'When the task is repetitive, the period is short and there is no way to raise the number without doing what matters. In any other case the prize slowly replaces the original reason: people do the minimum that pays, and stop when it ends. As for what someone does to help others, never put a prize on it.',
		lab: {
			title: 'Can this action carry a prize?',
			intro: 'Pick an action and answer five questions. They are the same ones we use to review a design before adding prizes.'
		},
		sections: [
			{
				q: 'Why shouldn’t you pay people who help?',
				body: 'Because you change the meaning of what they do. Someone who reported an accident to look after others starts reporting to score, and the day the points get boring there is no other reason left. If you want them to go on, show them who they helped.'
			},
			{
				q: 'What do you decide when you design an incentive?',
				body: 'Much more than its cost. We review it along six axes, and there is almost always more to choose from in the other five than in money.',
				points: [
					{ term: 'Appeal', text: 'It can hook people quickly and wear off, or ask for more and leave something that lasts.' },
					{ term: 'Duration', text: 'It is used once, expires or stays with you.' },
					{ term: 'Link to the system', text: 'It is useful inside the activity, around it or outside.' },
					{ term: 'Who it reaches', text: 'Me, my team, the community or people I don’t know.' },
					{ term: 'Motive', text: 'Which driver it speaks to, and whether it matches the activity.' },
					{ term: 'What it changes', text: 'It changes the rules, the information you have, or nothing, and then it is an external goal.' }
				]
			},
			{
				q: 'What does a redesigned incentive look like?',
				body: 'Picture a walking programme that pays a bonus for reaching 10,000 steps. People hang their phones from a fan. In the redesigned version the team’s steps add up to plant trees, and while you walk you see the route the group is following. It is a made-up example, but it shows what moves: who it reaches, what it means and what you gain by cheating.'
			},
			{
				q: 'What can I offer without a budget?',
				body: 'Access, a voice, recognition and status. They cost little, and they don’t leave you with a debt that grows with every new user.',
				points: [
					{ term: 'Early access', text: 'Finding something out before everyone else.' },
					{ term: 'A vote that counts', text: 'Choosing a flavour, a feature or next month’s topic. Hand it out sparingly, so that nobody votes for the sake of it.' },
					{ term: 'Building with you', text: 'Testing prototypes and finding your comment in the next version.' },
					{ term: 'Curated recognition', text: 'Being named for something specific you did.' }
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
				a: 'No. A short prize with a limit works well for repetitive tasks. The trouble comes when it is the only engine, when it has no end date or when it is used to pay for judgement, creativity or generosity.'
			},
			{
				q: 'Why eight weeks?',
				a: 'It is a practical reference, so don’t take it as a law. Systems that live off prizes alone tend to keep a behaviour going for about three months at most. That is why it pays to plan how you will withdraw the prize before you launch it.'
			}
		]
	},

	failure: {
		nav: 'Safe failure',
		title: 'How do you design an error that teaches?',
		desc: 'The five pillars of smart failure: what someone should take away from each failed attempt, and why a hard challenge needs a small penalty.',
		answer:
			'Make sure every failed attempt leaves you something: a clue, a nearby return point or a new tool. In Celeste you fall hundreds of times and always come back to the start of the same screen, so you keep trying. When someone quits in frustration, in BEM we start by reviewing the design before talking about a lack of will.',
		lab: {
			title: 'Open three locks, twice',
			intro: 'The challenge is the same in both rounds. We change what happens when you get it wrong.'
		},
		sections: [
			{
				q: 'What are the five pillars of smart failure?',
				body: 'They are five decisions that let you move forward even when you lose. We use them in challenges. If a mistake has a real consequence that can’t be undone, ask yourself first why that activity is still an obligation.',
				points: [
					{ term: 'It reduces uncertainty', text: 'After failing, you understand better how the system works.' },
					{ term: 'It says what to try', text: 'The message shows you the cause and where to go next, without giving you the answer.' },
					{ term: 'It calibrates the loss', text: 'You lose enough for it to matter, and not so much that you leave.' },
					{ term: 'It brings something new', text: 'Something changes in the next attempt: the data, the context or the angle.' },
					{ term: 'It hands over power', text: 'When you lose, some help, a tool or a piece of the story opens up too.' }
				]
			},
			{
				q: 'The harder the challenge, the bigger the penalty?',
				body: 'It should be the other way round. In good games, the toughest boss sends you back to the door of its room and you keep everything else. If you lose your progress on top of your effort, you stop trying exactly where it was most worth insisting.'
			},
			{
				q: 'Should you start with easy wins or with a failure?',
				body: 'It depends on what you teach and who is arriving, so don’t decide it by taste. This table helps you choose.',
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
				body: 'It is giving up because you have learned that nothing you do changes the outcome. It is caused by leaderboards with impossible gaps, penalties with no way out, results that ignore what you decided and challenges nobody prepared you for. You correct it by giving people control back, with small goals, clear explanations and comparison among peers.'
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
				a: 'No. Failing without support and without information only wears you out. It teaches when you can see the cause, try something different and come back soon.'
			},
			{
				q: 'Can it be used in graded courses?',
				a: 'Yes, if you separate practice from grading. In practice people fail a lot and it is cheap, drafts can be corrected, and the grade measures the last thing they manage to do.'
			}
		]
	},

	onboarding: {
		nav: 'Onboarding',
		title: 'How do you teach a new system without boring people?',
		desc: 'Why onboarding goes beyond the tutorial, and how to choose the way in according to complexity, who is arriving and what a mistake costs.',
		answer:
			'Separate two questions we tend to mix up: why anyone would want to come in and stay, and how they are going to learn the basics without your help. Onboarding ends at a moment you can see, when the person completes the cycle alone and chooses their next goal. At that point your job is to get out of the way.',
		lab: {
			title: 'Design the way into your system',
			intro: 'Answer four questions and we suggest a way in, with a video game that uses it. Take it as a starting point to test.'
		},
		sections: [
			{
				q: 'What decisions sit behind a good way in?',
				body: 'Three, and they combine with each other. We drew them from an analysis of 72 video games across seven families. Taking them to other contexts is a hypothesis each project has to test.',
				points: [
					{ term: 'The route', text: 'How the space opens up for you: a tunnel that leads into the world, features that appear one at a time, short attempts that repeat.' },
					{ term: 'The frame', text: 'What you are given in the first minutes: an identity, a taste of what is coming, a contradiction.' },
					{ term: 'The channel', text: 'Who teaches you: the environment, a mentor, other people or help that appears when you need it.' }
				]
			},
			{
				q: 'How much help should you give?',
				body: 'The minimum, with an end date. Support is scaffolding when it adjusts to what the person already knows, is gradually withdrawn and ends up leaving them in control. If it is never withdrawn, it is a crutch. This rule helps us a lot: let help appear once most people have solved it, so that only those who need it see it.'
			},
			{
				q: 'Is a tutorial worth making?',
				body: 'Only if the system is complex. A study with over 45,000 people across three games found that tutorials increased play time by up to 29% in the most complex one, and that there was no clear improvement in the two simpler ones. Bear in mind that it measured play time and not learning.'
			},
			{
				q: 'Can you start with a defeat?',
				body: 'Yes, and if you do it well nobody forgets it. It can be a case the group loses on day one and solves on the last. Make sure it doesn’t touch grades, pay or reputation, that it shows a real error of the trade, that people can see how they will recover and that it happens only once.'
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
				a: 'No. Onboarding takes you from being outside to taking part on your own. Scaffolding is temporary help with something you can’t do alone yet, and it comes back every time something new appears. They overlap at the start, which is why we mix them up.'
			},
			{
				q: 'Does it work for employee induction?',
				a: 'Yes, with care, because people didn’t choose to take part there. One new responsibility per week, a place to practise with fictional cases and the company of peers all work well.'
			}
		]
	},

	learning: {
		nav: 'Learning',
		title: 'How do you design a class where people learn by doing?',
		desc: 'The six-stage cycle of the BEM learning model, challenge objectives and the five phases of a session.',
		answer:
			'Think of it as a conversation. In the BEM learning model we work with short cycles: a goal, an invitation to decide, what the person thinks, what they do, how the system responds and what changes. A class is a chain of those cycles, and the more often each person decides, the more they practise.',
		lab: {
			title: 'A complete cycle, step by step',
			intro: 'Someone in sales practises how to respond to an objection. Touch each stage to see who acts and what gets designed there.'
		},
		sections: [
			{
				q: 'What is the difference between a learning objective and a challenge objective?',
				body: 'The first is useful to whoever teaches, and the second to whoever learns. “Will understand structures” tells nobody what to do. “Build a bridge that holds three kilos” is something you can try, measure and repeat without waiting for anyone to grade you.',
				points: [
					{ term: 'Concrete', text: 'You know for sure whether you did it.' },
					{ term: 'Measurable by anyone', text: 'You check your own result without waiting for anyone.' },
					{ term: 'Tolerates error', text: 'You learn something when you get it wrong, and you can repeat it.' },
					{ term: 'Inviting', text: 'It promises something worth living through.' }
				]
			},
			{
				q: 'How do you organise a session?',
				body: 'In five phases, and several complete cycles have to fit inside the third. If in the whole session each person acted once and got one response, they had an assignment with an introduction and they missed out on practice.',
				points: [
					{ term: 'Hook', text: 'Where we are and what is at stake.' },
					{ term: 'Tension', text: 'A question they cannot answer yet.' },
					{ term: 'Discovery', text: 'They try, fail and get signals. Most of the time goes here.' },
					{ term: 'Integration', text: 'They connect it with a case of their own.' },
					{ term: 'Close', text: 'They say out loud what changed and what comes next.' }
				]
			},
			{
				q: 'Is gamifying a course the same as using video games in class?',
				body: 'No. There are two familiar roads: putting points on the usual assignments, which is cheap and fades quickly, and building or adopting a video game, which is expensive and slow. We prefer a third one, which is to redesign the class itself so that it works with rules, decisions and consequences.'
			},
			{
				q: 'What if all I have is my institution’s platform?',
				body: 'Start by reviewing it, because the cycles you can build depend on it. Six questions are enough: can it respond differently to different choices? Does it remember what each person did? Does it open content by progress, or only by date? Does it let you say how sure you are? Can you retry? Can you see other people’s work?'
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
				a: 'It sees what you do and misses what you think. If you care about how the person reasons, design an action that shows it: choosing, ordering, betting how sure they are or explaining why.'
			},
			{
				q: 'Is it wrong to offer an early finish for doing the work?',
				a: 'You are teaching them that learning is the punishment. Better if the achievement opens something useful for the next attempt, such as a formula, a guide or a more interesting case.'
			}
		]
	},

	competition: {
		nav: 'Competition',
		title: 'When does it help to make people compete?',
		desc: 'Three kinds of competition, friendly, high-performance and destructive, and how to notice that one is turning into another.',
		answer:
			'When nobody loses anything outside the game. In BEM we separate three kinds. Friendly competition builds bonds and has no real consequences, like a Mario Kart night. High-performance competition takes you to the limit, and only those who want to join do. In the destructive kind, for one person to do well another has to do badly, and that one we remove.',
		lab: {
			title: 'The same effort on two boards',
			intro: 'You are Nico and you joined a month ago. Try hard for three weeks and see what each board tells you.'
		},
		sections: [
			{
				q: 'What sets the three kinds apart?',
				body: 'Look at how much people risk, whether they joined because they wanted to and who they are compared with.',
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
				body: 'When it leaves the game: one department hides information from another, someone refuses to collaborate or two colleagues stop speaking. At that point it makes no difference how much participation you have, the mechanic has to be redesigned or removed. It tends to happen when one of these three things is there.',
				points: [
					{ term: 'Public, permanent ranking', text: 'Everyone can see who is last, all the time.' },
					{ term: 'Zero sum', text: 'One person’s prize is taken from another.' },
					{ term: 'No choice', text: 'People compete because they must, with real consequences.' }
				]
			},
			{
				q: 'Collaborate or compete inside a company?',
				body: 'Both, in different places. Within a department a shared goal works better. Between departments there can be friendly competition if they are similar in size and context, because a team of five shouldn’t be on the same board as a team of fifty.'
			},
			{
				q: 'How do you keep a competition close?',
				body: 'With leagues that change according to recent performance, points that yield less once you are far ahead, and seasons with a beginning and an end. The winner still deserves all the credit, and everyone else doesn’t feel that it was all settled in week two.'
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
				a: 'No. We avoid the single, public board with no way out. With small groups of a similar level that reset every season, comparing yourself can be great fun.'
			},
			{
				q: 'What if my team wants to compete seriously?',
				a: 'Then copy sports: voluntary entry, rivals of a similar level and leagues. The three conditions go together, and if one is missing you start moving towards destructive competition.'
			},
			{
				q: 'Does it help to show each person the group average?',
				a: 'With care. In a field experiment on household energy use, people who used more than their neighbours cut back, and those who used less drifted up towards the average. With a message of approval next to the figure that effect disappeared. People who are already doing well need to be told.'
			}
		]
	},

	metrics: {
		nav: 'Measurement',
		title: 'How do you know if gamification is working?',
		desc: 'Energy, persistence and direction: what to measure besides clicks, why the average can mislead you and how to stop the metric from replacing the objective.',
		answer:
			'Besides counting clicks, look at three things: how much energy people put in, how long the behaviour lasts before it fades and where it is heading, because people can also take part to sabotage. Then add a metric of its own for each driver you want to activate. A single score is going to tell you very little.',
		lab: {
			title: 'Have they learned yet? Ask two charts',
			intro: 'These are thirty days of attempts by the same person. Move the day and compare what the all-time average says with what the last five days say. The data is illustrative.'
		},
		sections: [
			{
				q: 'What do you measure in any system?',
				body: 'Three signs of motivation. Clicks and visits can go with them, but they only tell you that someone was there.',
				points: [
					{ term: 'Energy', text: 'How much effort and care goes into what people hand in.' },
					{ term: 'Persistence', text: 'How long the behaviour takes to fade. Systems that live off prizes alone tend to last three months at most.' },
					{ term: 'Direction', text: 'People can seek the goal, avoid it or ignore it, and those are three different problems.' }
				]
			},
			{
				q: 'What happens when the metric becomes the goal?',
				body: 'People improve the number and forget what the number stood for. It is Goodhart’s law, and we would all do it if someone put a rule in plain sight. Look for a metric that can’t go up without producing what you really care about.',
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
				body: 'With two sources, and by comparing them. You can ask, although people sometimes say what sounds good or request things that would spoil the fun. And you can look at how they use it: if effort rises every time the bar is about to fill, that tells you something too.',
				points: [
					{ term: 'Pleasure', text: 'How good it feels to do it, besides finishing it.' },
					{ term: 'Purpose', text: 'Whether people feel that this resembles what they care about.' }
				]
			},
			{
				q: 'Where do you look when something isn’t working?',
				body: 'At each point of contact, through three lenses at once. A very well-designed incentive can fail because it arrived at a bad time, or in a tone that shames.',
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
				a: 'As long as it takes to see what you want to check. You can validate a short goal in a few weeks. If you want to know whether people stay when the prizes run out, the pilot has to last longer than the initial enthusiasm. In both cases, review it every week.'
			},
			{
				q: 'Is a single engagement index useful?',
				a: 'Only if you can open it up. An index that goes up or down without showing you its parts doesn’t tell you what to change.'
			}
		]
	},

	'ai-adoption': {
		nav: 'AI adoption',
		title: 'Why won’t a team adopt AI even when it works?',
		desc: 'Why resistance is hardly ever technical, what a new tool threatens, what symbolic adoption is and how to design a change that looks after each person’s role.',
		answer:
			'Because people look at more than usefulness. A tool can save you hours and at the same time take away the part of the job you feel good at. When that happens, you say yes and carry on doing the same. Change moves forward when AI gives the person a bigger role than the one they had.',
		lab: {
			title: 'Introduce the tool to your team',
			intro: 'Your analysis team is about to get an AI assistant. Choose how to announce it and see what people hear. The situation is made up.'
		},
		sections: [
			{
				q: 'What does a tool that does my job threaten?',
				body: 'Above all, the role you have. Das Narayandas and Shunyuan Zhang, of Harvard Business School, use the term self-disruptive for technologies that improve the organisation while reducing the authority, judgement or control of the person who has to approve them. They propose that vendors bring rules and roles that let people say yes without losing their professional identity.'
			},
			{
				q: 'What is symbolic adoption?',
				body: 'It is when everyone approves the change in the meeting and then nobody changes anything. You notice it in active licences nobody uses, in pilots that never end and in usage reports filled in to comply. If on top of that you put up a board that celebrates the amount of use, you give them a reason to pretend.'
			},
			{
				q: 'What can gamification contribute?',
				body: 'It can turn the change into a meaningful challenge, and stop it from feeling like surveillance. These are design hypotheses to test in a pilot.',
				points: [
					{ term: 'Show the problem before the solution', text: 'If people believe everything is fine, no benefit is going to convince them.' },
					{ term: 'Give the person the strategist’s role', text: 'The tool proposes, and the person decides, corrects and answers for the result.' },
					{ term: 'Let the group set the rules', text: 'The team tries things, shares what helps and agrees on what use it finds acceptable.' },
					{ term: 'A place to get it wrong', text: 'Practise on cases without consequences before using it for real.' }
				]
			},
			{
				q: 'Should you measure who uses AI the most?',
				body: 'Measure it to understand, and don’t give prizes for it. If you count use, people will produce use for you. Look instead at which problem was solved better, which decision changed and what stopped being done. Among the public cases we analyse is a company that built leaderboards of AI consumption.'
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
				a: 'If the change is already mandatory, the game shouldn’t add pressure or surveillance. There it helps each person find some value of their own in the tool. And the more mandatory the system, the more its leaders have to be seen taking part.'
			},
			{
				q: 'Is it a training problem?',
				a: 'Sometimes. But a workshop about buttons doesn’t answer someone who is wondering what will be left of their job. Clear up each person’s role first, and then teach the tool.'
			}
		]
	}
};
