/* Domain pages, English. Same content and sources as es.ts. */
import type { DomainPage, DomainSlug } from './types';

export const domainEn: Record<DomainSlug, DomainPage> = {
	'producto-saas': {
		title: 'How do you gamify a digital product?',
		desc: 'The BEM method for apps and SaaS: rhythms of use, points that signal real actions, and loops that end where the person’s work ends.',
		answer:
			'First look at how often people need the product. One used at work, one used daily and one opened twice a month call for different designs. The system accompanies actions that already exist, makes progress visible and doesn’t invent visits nobody needs.',
		choice: {
			title: 'How often do people need your product?',
			intro: 'Pick the closest case. The recommendation changes quite a bit from one to another.',
			options: [
				{
					label: 'While doing their job',
					head: 'Follow the work cycle',
					text: 'This is a CRM or a code editor. People open it when there is a sale, a bug or a delivery, and progress should be measured in those units.',
					do: ['Measure by finished task, not by day logged in', 'Show which feature would have saved steps in the task they just closed', 'Leave daily streaks out: weekends exist too'],
					topic: 'loops'
				},
				{
					label: 'A little every day',
					head: 'Look after the return',
					text: 'This is languages or exercise. Consistency does produce the result, so it makes sense to signal it, as long as every visit teaches or solves something.',
					do: ['Short sessions with a clear ending', 'Signal that someone came back in time to review, as well as that they came back', 'Forgive an absence without erasing what was built'],
					topic: 'feedback'
				},
				{
					label: 'Now and then, to get something done',
					head: 'Solve it all in one session',
					text: 'This is a booking or some paperwork. The best visit is a short one. Here play helps people decide and see how much is left, rather than return tomorrow.',
					do: ['Show progress within the same visit', 'Cut the options down to those people can compare', 'Don’t ask for a habit that serves nobody'],
					topic: 'goals'
				},
				{
					label: 'Now and then, to create',
					head: 'Invite discovery',
					text: 'This is a shared whiteboard or a video editor. Between one use and the next people forget what they knew. The system can give them that ground back and open something new.',
					do: ['Offer a starting point based on the last thing they did', 'Show one new possibility per session', 'Let them see what others built with the same tools'],
					topic: 'onboarding'
				}
			]
		},
		phasesTitle: 'What steps does the design follow?',
		phases: [
			{ name: 'Classify the use', text: 'The product’s real rhythm is defined with usage data, before proposing any mechanic.' },
			{ name: 'Check what can be signalled', text: 'Points for repetition only work for actions that already exist and that someone would do anyway. Never for helping another person.' },
			{ name: 'Choose the unit', text: 'Session, day or task. If the unit doesn’t match the rhythm of use, the system pays for something the product doesn’t need.' },
			{ name: 'Tie points to the journey', text: 'Each point marks progress the person understands. In learning, reviewing on time is worth more than piling up minutes.' },
			{ name: 'Design the usage loop', text: 'Less information per screen and more meaningful interactions. Every alert brings something the person wanted to know.' }
		],
		avoid: [
			{ term: 'The compulsory streak', text: 'It suits a daily product. In an occasional one it punishes the people who use it well.' },
			{ term: 'The empty notification', text: 'It brings people back with nothing to show them. Each one spends a little trust.' },
			{ term: 'Points on their own', text: 'They signal repetition but don’t explain what for. They need a goal and something to do with what was earned.' }
		],
		faq: [
			{ q: 'Should people get a prize for logging in every day?', a: 'Only if logging in daily produces the result they are after. In a language product it usually does. In an invoicing product, the daily visit helps nobody and the number ends up misleading the team.' },
			{ q: 'Can you give points for helping other users?', a: 'BEM advises against it. People who help do it to feel useful or to belong. A small payment can turn that gesture into a chore. It is better to show who the help was useful to.' },
			{ q: 'Where do you start if the product is already on the market?', a: 'With the usage data. It shows whether people get lost on arrival, after achieving something or when they stop needing it. Those are three different problems, and design only fixes the first two.' }
		]
	},
	rrhh: {
		title: 'How do you gamify company culture without surveillance?',
		desc: 'The BEM method for HR: who leads, what is voluntary, when to compare areas and how to keep a dashboard from becoming a whip.',
		answer:
			'Start with who leads and what people get to decide. A board that shows performance without offering choices is felt as surveillance. BEM proposes voluntary participation by default, goals each area recognises as its own, comparisons between similar teams, and short pilots with measures agreed before they begin.',
		choice: {
			title: 'What role will leaders play?',
			intro: 'This is the decision that weighs most. The more compulsory the programme, the more visible the leaders’ participation has to be.',
			options: [
				{
					label: 'They run the game',
					head: 'Leaders facilitate and adjust',
					text: 'It works when managers know the work up close. They propose challenges, read what is happening and correct the system with their team.',
					do: ['Teach leaders to run it before the launch', 'Give them room to change challenges without asking permission', 'Keep their game role apart from the annual review'],
					topic: 'ai-adoption'
				},
				{
					label: 'They play with their area',
					head: 'Leaders take on goals of their own',
					text: 'The team sees that the rule is for everyone. The leader’s goal is a different one, and it is in plain sight.',
					do: ['Publish the leaders’ goals first', 'Choose goals that depend on them, such as removing an obstacle', 'Show it when they miss them too'],
					topic: 'goals'
				},
				{
					label: 'They support from outside',
					head: 'Expect lower adoption',
					text: 'They appear at the launch and at the awards. People notice and adjust their effort. It can work for something short and light.',
					do: ['Reduce the scope of the first pilot', 'Ask for at least one visible decision, such as freeing up time', 'Don’t measure as if the commitment were complete'],
					topic: 'metrics'
				},
				{
					label: 'They don’t take part',
					head: 'Only if it is individual and optional',
					text: 'A compulsory programme without leaders says the problem belongs to everyone else. A personal, voluntary challenge can live without them.',
					do: ['Keep it entirely voluntary', 'Avoid boards between areas', 'Show progress only to each person'],
					topic: 'competition'
				}
			]
		},
		phasesTitle: 'What steps does the design follow?',
		phases: [
			{ name: 'Agree on sponsorship', text: 'Who leads, how much they take part and what they will do differently. Without that answer no mechanic gets drawn.' },
			{ name: 'Tidy goals and dashboards', text: 'A clear board is a minimum condition: it informs and prevents doubt. It doesn’t motivate on its own, and it shouldn’t treat adults like children.' },
			{ name: 'Give choices worth having', text: 'People exchange what they earn for autonomy: choosing a shift, a project or a training topic. There is enough for many, and not just for first place.' },
			{ name: 'Decide how people are compared', text: 'Collaboration within the area and friendly competition between comparable areas. A team of five doesn’t compete with one of fifty.' },
			{ name: 'Test in short cycles', text: 'Measures are agreed before starting. So is who decides whether the pilot continues, changes or closes.' }
		],
		avoid: [
			{ term: 'The electronic whip', text: 'A screen that points out the slowest in public. It can raise speed, and fear along with it.' },
			{ term: 'Prizes for activity', text: 'Counting logins, clicks or queries. People produce more clicks and the work stays the same.' },
			{ term: 'The prize for three', text: 'By the second week everyone knows who will win. The rest stop playing.' }
		],
		faq: [
			{ q: 'Should participation be compulsory?', a: 'By default, no. The exception is a tool everyone has to use to do their job. In that case the system supports the learning, doesn’t punish those who go slower and isn’t used for surveillance.' },
			{ q: 'Is a leaderboard between areas useful?', a: 'It is when the areas are similar in size and type of work, and when what is compared is this week’s achievement. If one always wins, the board stops informing and is better replaced by shared goals.' },
			{ q: 'How long should a pilot last?', a: 'There is no standard length. It depends on how long the behaviour you care about takes to show. What does get fixed beforehand is what will be looked at, by which criteria and who decides the next step.' }
		]
	},
	formacion: {
		title: 'How do you gamify a course so that people learn to do things?',
		desc: 'The BEM method for courses and training: check the platform first, separate compulsory from voluntary and design sessions where people practise.',
		answer:
			'A BEM course is organised around what the person should be able to do by the end. First you check what the platform allows. Then you separate compulsory from voluntary, build sessions where people try, fail and correct, and assess with signals that explain their progress.',
		status: 'This methodology is under construction. It grew out of a course for teachers that has already run with real participants. That shows it can be put into practice, not that it works better than another, and its newest steps haven’t been tested together yet.',
		choice: {
			title: 'What does your platform allow?',
			intro: 'The platform decides which practices are possible. Pick the limitation that weighs most on you.',
			options: [
				{
					label: 'No second attempts',
					head: 'Create a place where mistakes are free',
					text: 'If every attempt counts towards the grade, nobody tries anything risky. Practice needs a space apart from assessment.',
					do: ['Open an ungraded rehearsal before each submission', 'Give a hint after the mistake and let people return', 'Grade the final version, not the average of the attempts'],
					topic: 'failure'
				},
				{
					label: 'Everyone sees the same',
					head: 'Put the decision in the activity',
					text: 'Without different paths, content is read in a line. The decision can live in a case, a role or separate material.',
					do: ['Present cases with two defensible ways out', 'Ask people to choose before you explain', 'Build outside the platform only what the practice demands'],
					topic: 'learning'
				},
				{
					label: 'It forgets what I did',
					head: 'Make the journey visible',
					text: 'If every week starts from zero, there is no sense of progress. A product that grows throughout the course can hold that memory.',
					do: ['Define something the person builds from start to finish', 'Each unit adds a piece to it', 'Go back to the first version at the end'],
					topic: 'loops'
				},
				{
					label: 'Nobody sees others’ work',
					head: 'Open a workshop space',
					text: 'Seeing how someone else solved the same thing teaches and keeps people company. Many platforms already include a tool for this, and hardly anyone uses it.',
					do: ['Publish solutions after people try, not before', 'Ask for one useful remark on someone else’s solution', 'Gather common mistakes without naming anyone'],
					topic: 'feedback'
				}
			]
		},
		phasesTitle: 'What steps does the design propose?',
		phases: [
			{ name: 'Check the platform', text: 'Six questions: whether it branches, remembers, unlocks by time and action, records how confident people are, allows retries and shows other people’s work.' },
			{ name: 'Turn the syllabus into goals', text: 'A story that ties the course together, compulsory main goals and secondary goals that are always voluntary. The difference shows on screen.' },
			{ name: 'Build the world', text: 'The course’s concepts become places, characters or forces with a conflict of their own.' },
			{ name: 'Raise the difficulty', text: 'People come in with short, low-risk exercises. Decisions that depend on one another come later, and help is withdrawn little by little.' },
			{ name: 'Design the session', text: 'Hook, tension, discovery, integration and close. The explanation arrives when the person already needs it.' },
			{ name: 'Assess with signals', text: 'The grade comes from the usual rubric and the game doesn’t touch it. Beside it go measures the person can use to improve.' },
			{ name: 'Check the emotion', text: 'You check what someone feels when they get it right, when they fail and when they return. One message doesn’t serve all three.' }
		],
		avoid: [
			{ term: 'The varnish', text: 'The same class with points on top. People still listen, and now they count as well.' },
			{ term: 'The false optional', text: 'A “voluntary” activity that ends up deciding the grade. People find out once and trust doesn’t return.' },
			{ term: 'Mechanics before the platform', text: 'You promise an experience the institution’s system can’t sustain.' }
		],
		faq: [
			{ q: 'Do we need to change platform?', a: 'Hardly ever. Many institutional platforms already allow different paths, retries and visible work. Check that first and build outside only what the practice needs, such as a simulator with live calculations.' },
			{ q: 'How is it different from a webinar?', a: 'In the goal and the time. A webinar wants someone to discover something in one session. A course wants them to be able to do something they couldn’t before, and that takes repeated practice over weeks.' },
			{ q: 'Should voluntary activities give extra marks?', a: 'No: in a BEM course the game never gives or takes away marks. It is better if they open something, such as a harder case, a conversation or some material. If they carry marks, they stop being voluntary for anyone worried about their average.' },
			{ q: 'What if the institution requires a rubric and a number?', a: 'Both stay as they are. Each criterion in the rubric becomes a marker with its own name, without touching its weight, and the grade is handed over with the profile by criterion. That way two people with the same number know what each of them needs to practise.' },
			{ q: 'How many mistakes are normal in a course?', a: 'No percentage works for everyone. It depends on the type of competence and on the group: you run an ungraded diagnostic, declare how much failure you expect at each stage and tell the students.' }
		]
	},
	eventos: {
		title: 'How do you gamify an event without getting in the way of the agenda?',
		desc: 'The BEM method for conferences, fairs, launches and team building: four game structures, five moments and a team that runs it live.',
		answer:
			'The game is built on the agenda, not beside it. You define which behaviour matters at each moment, choose a structure for the type of event and design from the invitation to what happens a week later. The rules make sense within a minute, and someone holds them up in the room.',
		choice: {
			title: 'What kind of event is it?',
			intro: 'The structure of the game depends on how long it lasts and how people move.',
			options: [
				{
					label: 'Several days',
					head: 'A mystery running in parallel',
					text: 'The intrigue lives in breaks and corridors. Those who want to can follow it; those who don’t attend the whole event without missing anything.',
					do: ['Leave clues that take two people to solve', 'One finding per day, with a shared ending', 'Nothing in the mystery is required for a talk'],
					topic: 'goals'
				},
				{
					label: 'A closed group',
					head: 'An adventure in chapters',
					text: 'It works for team building and internal days. Everyone moves through the same story, and each chapter tests something the team wants to practise.',
					do: ['Three or four chapters with a clear change between them', 'Roles that need each other', 'A close where the group tells what happened'],
					topic: 'learning'
				},
				{
					label: 'Sales or a launch',
					head: 'A short tournament',
					text: 'There is energy, little time and people who like to measure themselves. Teams should have a chance to win until the end.',
					do: ['Short rounds with evenly matched teams', 'A last round that can still change the result', 'Some recognition that doesn’t depend on the score'],
					topic: 'competition'
				},
				{
					label: 'A fair or exhibition',
					head: 'An open world',
					text: 'People come and go as they like. The game helps them choose what to see and find what they weren’t looking for.',
					do: ['A passport always in sight, on paper or on the phone', 'Challenges you can start at any point', 'Stations that ask for a conversation, not a scan'],
					topic: 'points'
				}
			]
		},
		phasesTitle: 'What steps does the design follow?',
		phases: [
			{ name: 'Read the agenda', text: 'Agenda, floor plan, audience and constraints. From there comes which behaviour matters in each slot.' },
			{ name: 'Write the story and the roles', text: 'Who the person is within the event and how they live five moments: expectation, emotion, interaction, close and extension.' },
			{ name: 'Design what people see', text: 'Passport, signs and menus that need no explanation. If people have to queue to ask how to play, something failed.' },
			{ name: 'Tune goals and loops', text: 'The difficulty is in the challenges. Never in the connection, the code that won’t open or the confusing rule.' },
			{ name: 'Prepare the operation', text: 'A catalogue of challenges, the timings and the people who run the game in the room. Also a plan to carry on without internet.' }
		],
		avoid: [
			{ term: 'The parallel game', text: 'It competes with the talks for the same attention. One of the two loses.' },
			{ term: 'Collecting codes', text: 'People run from stand to stand scanning without talking to anyone. Visits go up and conversations go down.' },
			{ term: 'Ending with the awards', text: 'A week later little remains. The extension is designed beforehand: what each person takes away and what they can do with it.' }
		],
		faq: [
			{ q: 'Do we need an app?', a: 'Not always. A well-designed paper passport works without a battery and is visible on the table. An app is justified when the game needs to calculate something live or show what the whole audience is doing.' },
			{ q: 'What about people who don’t want to play?', a: 'They should be able to live the whole event without feeling left out. The game adds a layer. If a talk or a lunch depends on taking part, that layer has stopped being voluntary.' },
			{ q: 'How many people does it take to run?', a: 'It depends on the space and on the number of simultaneous challenges. What can’t be missing is someone to explain, answer questions and adjust the pace, because no event happens as planned.' }
		]
	},
	marketing: {
		title: 'How do you gamify a campaign without buying clicks?',
		desc: 'The BEM method for marketing: which game fits each channel, who plays besides the buyer and which actions should never be paid for.',
		answer:
			'Every channel already moves people in a certain way, and it pays to work with it. BEM defines which emotion and which action the campaign is after, chooses a game that fits the channel and ties any prize to something valuable, such as a real purchase. Sharing and saving are inspired, not paid for.',
		choice: {
			title: 'Where is your audience?',
			intro: 'The same game doesn’t work everywhere. Each channel has a rhythm and a reason to stay.',
			options: [
				{
					label: 'Instagram or TikTok',
					head: 'A five-second mystery',
					text: 'People arrive wanting to discover something or have a good time. The idea is clear at once and pays off soon.',
					do: ['A visual question you solve by looking', 'A vote that really changes the next piece', 'No points system: the channel can’t sustain it'],
					topic: 'feedback'
				},
				{
					label: 'YouTube',
					head: 'A test of judgement',
					text: 'Someone looking for a long video wants to learn to do something. Let them judge before you show the answer.',
					do: ['Set out a case and ask people to pause', 'Show two solutions and what changes between them', 'Leave the next level for the next video'],
					topic: 'learning'
				},
				{
					label: 'LinkedIn',
					head: 'A decision simulator',
					text: 'People want to do their job better and to have it noticed. A short case with a hard decision gives them both.',
					do: ['A real decision from their role, with a cost either way', 'A result they can discuss with the team', 'Ask for details after giving something useful'],
					topic: 'goals'
				},
				{
					label: 'Email',
					head: 'An answer in one click',
					text: 'Nobody opens their email to play. They open it to be done with it. The design respects that hurry.',
					do: ['A single question with an immediate answer', 'What people choose defines what they get next', 'A clear end to the series'],
					topic: 'loops'
				},
				{
					label: 'Forums and reviews',
					head: 'Give them something to shine with',
					text: 'Someone who writes a good review is playing for their reputation in that community. Your job is to give them information worth telling.',
					do: ['Share data or tests that aren’t in the spec sheet', 'Answer criticism in detail', 'Never pay for an opinion'],
					topic: 'incentives'
				}
			]
		},
		phasesTitle: 'What steps does the design follow?',
		phases: [
			{ name: 'Choose the type of interface', text: 'Social media, a community, a conversation with an AI or your own platform. The effort of running it has to fit within the product’s margin.' },
			{ name: 'Read the channel', text: 'What people look for there and what annoys them. The mechanic comes from that reading.' },
			{ name: 'Separate discovery from trust', text: 'Something simple and surprising attracts. For people to trust you, they need to test, compare and judge.' },
			{ name: 'Define the route', text: 'An impulse buy fits into minutes. A purchase between companies goes through several people and several weeks.' },
			{ name: 'Write the story', text: 'The audience has influence, and it shows. If they vote on Monday, Thursday’s piece changes.' },
			{ name: 'Design for several players', text: 'Those who buy, those who recommend and those who publish want different things from the same campaign.' },
			{ name: 'Look after the economy', text: 'A draw if the prize costs money, recognition for those who contribute most and nothing in return for sharing. Referrals are tied to a validated purchase.' }
		],
		avoid: [
			{ term: 'Paying for shares', text: 'You get posts without conviction and people interested in the draw. Those who already shared for pleasure start to wonder what it is worth.' },
			{ term: 'The game that isn’t about the product', text: 'It is fun and nobody remembers who made it. Playing should teach something about what you sell.' },
			{ term: 'The discount wheel', text: 'It teaches people to wait for the next spin. The full price starts to look like a mistake.' }
		],
		faq: [
			{ q: 'How do you know if a campaign game is worth it?', a: 'There is a useful question: if someone who isn’t going to buy sees this, do they feel like playing? Then check whether those who played understand the product better and move towards buying more than those who didn’t.' },
			{ q: 'Do referral programmes work?', a: 'They work when the benefit depends on the other person buying and staying. If you pay for each contact, contacts are what you get. It also helps if the person recommending looks good to their friend, and not like a salesperson.' },
			{ q: 'Can an AI be a channel for play?', a: 'Yes. The brand shares a prompt and the person plays a story inside their assistant. It asks for more effort than watching a video, so it works better with audiences who already enjoy exploring.' }
		]
	},
	lealtad: {
		title: 'How do you design a loyalty programme without relying on discounts?',
		desc: 'The BEM method for loyalty: separate points from status, offer benefits that aren’t money and run seasons without erasing anything.',
		answer:
			'You separate two things that usually come mixed. Points are spent and status is kept, because it tells the person’s history with the brand. Then come a short catalogue with benefits that aren’t only money, signals during the wait, and seasons that bring something new without taking away what was earned.',
		choice: {
			title: 'What is happening to your programme?',
			intro: 'Pick the complaint you hear most. Each one points to a different piece.',
			options: [
				{
					label: '“I never reach anything”',
					head: 'Shorten the first goal',
					text: 'People add up points for months without seeing anything. An early benefit and signals along the way sustain the wait.',
					do: ['A first redemption within reach in a few purchases', 'Show pieces of what is coming as they get closer', 'Say how much is left in purchases, not in points'],
					topic: 'goals'
				},
				{
					label: '“There’s nothing I want”',
					head: 'Add benefits that aren’t money',
					text: 'Early access, exclusive content, a real vote on a decision, direct attention or making something with the brand. They usually cost less than a discount and are harder to copy.',
					do: ['Choose two or three your team can always deliver', 'Ask your customers before producing them', 'Keep the promise: a vote that changes nothing does harm'],
					topic: 'incentives'
				},
				{
					label: '“There are too many options”',
					head: 'Offer less, better organised',
					text: 'A catalogue of a hundred items forces people to compare things that aren’t alike. Many close the page and keep their points.',
					do: ['Few options per points range', 'Group them by what each one is for', 'Always leave something useful for those with little'],
					topic: 'points'
				},
				{
					label: '“They only buy on discount”',
					head: 'Stop making it about price',
					text: 'If all the programme gives is money off, people learn to wait for it. Status can give things no discount does: priority, access and recognition.',
					do: ['Save money for a few chosen moments', 'Give status benefits of its own that can’t be bought', 'Measure whether people return without a promotion'],
					topic: 'metrics'
				}
			]
		},
		phasesTitle: 'What steps does the design follow?',
		phases: [
			{ name: 'Diagnose', text: 'You look for three signs: too many options, nothing of interest and a very long road to the first redemption.' },
			{ name: 'Build the catalogue', text: 'It is organised by what moves people. Drivers organise the catalogue and are never used to label customers.' },
			{ name: 'Separate currency and status', text: 'Currency is spent. Status is neither spent nor lost. With more than three currencies, hardly anyone understands the system.' },
			{ name: 'Build bridges', text: 'There are weeks between one purchase and the next. Showing what is coming piece by piece keeps the conversation going.' },
			{ name: 'Organise seasons', text: 'Each season has its own score and comes to an end. Accumulated points aren’t erased.' },
			{ name: 'Use chance with care', text: 'Odds in plain sight, no unlimited direct spending, and a guaranteed result after a certain number of attempts.' }
		],
		avoid: [
			{ term: 'Dropping people a level', text: 'They feel something of theirs was taken. It is a reason to leave just as they were starting to return.' },
			{ term: 'Points that expire by surprise', text: 'They produce a rushed purchase and an annoyed customer. If something ends, announce it in good time.' },
			{ term: 'A draw without rules', text: 'When nobody knows their odds, the excitement is short and the distrust is long.' }
		],
		faq: [
			{ q: 'How many levels should a programme have?', a: 'As many as people can remember. It matters more that each one changes something visible in how the person is treated. A level that only changes colour gives no reason to move forward.' },
			{ q: 'Should points expire?', a: 'BEM advises against resetting the currency. If interest needs renewing, use seasons with a separate score. That way there is an ending and nobody loses what they already earned.' },
			{ q: 'Do random prizes work?', a: 'They can add excitement if the odds are visible and nobody spends without limit to repeat. Guaranteeing a result after several attempts also helps. Check each country’s law before launching them.' }
		]
	},
	webinars: {
		title: 'How do you hold attention in a webinar?',
		desc: 'The BEM method for webinars and live classes: twelve-minute episodes the audience chooses, an early finding and a protected close.',
		answer:
			'You design it to discover something, not to teach everything. A question with an unexpected answer opens the session. Then the audience chooses among episodes of about twelve minutes, each with a decision and its result. The close is reserved from the start and shows what each person can do with what they discovered.',
		choice: {
			title: 'What does someone who stays to the end take away?',
			intro: 'The incentive defines the tool and the close. Pick the one that best suits your audience.',
			options: [
				{
					label: 'Their own diagnosis',
					head: 'The answers build the result',
					text: 'Each decision in the session feeds a profile. At the end the person receives something about their own case.',
					do: ['Ask few questions, and make them all change the result', 'Say from the start what they will receive', 'Explain what data you keep and why'],
					topic: 'feedback'
				},
				{
					label: 'A tool',
					head: 'They use it before taking it home',
					text: 'A template or a calculator is worth more once the person has tried it with an example during the session.',
					do: ['Use it live with a simple case', 'Hand it over ready for their own case', 'Show a first step that takes under ten minutes'],
					topic: 'learning'
				},
				{
					label: 'Something for everyone',
					head: 'The group unlocks it',
					text: 'A shared goal, such as reaching a number of answers, gives taking part a point even when you are one among hundreds.',
					do: ['A goal the real audience can reach', 'Show the progress on screen', 'Have a plan for what happens if you don’t get there'],
					topic: 'goals'
				}
			]
		},
		phasesTitle: 'What steps does the design follow?',
		phases: [
			{ name: 'Find the surprise', text: 'Something the audience takes for granted and isn’t so. They should be able to check it during the session.' },
			{ name: 'Define the incentive', text: 'A diagnosis, a tool or a benefit for the group. It is announced at the start and delivered.' },
			{ name: 'Share out the time', text: 'An hour fits three episodes of about twelve minutes, sometimes four. The last eight to ten minutes belong to the close and are not negotiable.' },
			{ name: 'Choose the tool', text: 'Poll, chat, whiteboard or your own platform. What the tool allows defines the dynamic.' },
			{ name: 'Design the loops', text: 'A dilemma, a decision, a result everyone sees and a short explanation. Then the next episode is chosen.' }
		],
		avoid: [
			{ term: 'One long activity', text: 'If it doesn’t land in the first minutes, there is nothing left to win the room back with.' },
			{ term: 'The script in a line', text: 'A delay at the start eats the ending. With episodes you drop one and the close stays intact.' },
			{ term: 'Training too soon', text: 'An hour is enough for someone to want to learn something. Mastering it takes a course.' }
		],
		faq: [
			{ q: 'How often should you ask for participation?', a: 'Each episode of about twelve minutes carries at least one decision with a visible result. Asking for clicks for their own sake is as tiring as a long presentation. The audience’s answer has to change something about what follows.' },
			{ q: 'What if the audience doesn’t choose the most important episode?', a: 'The idea nobody can miss goes into two different episodes. That way it appears even if the audience takes another route, and those who see both understand it from another angle.' },
			{ q: 'Does it work with few people?', a: 'Yes, and it leaves more room to talk. With ten people the votes say little and it is better to ask for a reason. With a hundred, the chart of answers becomes part of the show.' }
		]
	}
};
