/* Domain pages, English. Same content and sources as es.ts. */
import type { DomainPage, DomainSlug } from './types';

export const domainEn: Record<DomainSlug, DomainPage> = {
	'producto-saas': {
		title: 'How do you gamify an app or a SaaS without making it a chore?',
		desc: 'How we gamify digital products with BEM: how often people need you, which actions are worth pointing out and why a daily streak isn’t for everyone.',
		answer:
			'The first thing we ask is how often people need your product. Duolingo can ask you to come in every day because that is how you learn a language, but if a tax app did the same you would delete it. Once we are clear on that rhythm, we look for the actions that already help the person and design the progress around them.',
		choice: {
			title: 'How often do people need you?',
			intro: 'Pick the one closest to your product, because what we recommend changes quite a bit from one to the next.',
			options: [
				{
					label: 'While they do their job',
					head: 'Follow the rhythm of the work',
					text: 'This is what happens with a CRM or a code editor. People come in because they have a sale to close or a bug to fix, so progress should be counted in sales and bugs, which is how they already count their day.',
					do: ['Celebrate the finished task and forget about days connected', 'When they close a task, show them the feature that would have saved them some steps', 'Leave daily streaks out, people do have weekends'],
					topic: 'loops'
				},
				{
					label: 'A while every day',
					head: 'Make it worth coming back',
					text: 'This is the case with languages or exercise, where consistency does do the work. A streak makes sense here, as long as each visit leaves something behind and missing one day doesn’t feel like losing everything.',
					do: ['Design short sessions that end at some point', 'Tell them if they came back in time to review, which says more than telling them they came back', 'If they miss a day, let them carry on from where they were'],
					topic: 'feedback'
				},
				{
					label: 'Now and then, to sort something out',
					head: 'Let them finish quickly',
					text: 'Nobody wants to spend the afternoon booking a hotel. The best visit is the shortest one, and game design helps people know how much is left and decide without going round in circles.',
					do: ['Show how much is left within the same visit', 'Offer only options that can be compared with each other', 'Resist the temptation to ask them to come back tomorrow'],
					topic: 'goals'
				},
				{
					label: 'Now and then, to create',
					head: 'Give them somewhere to pick up',
					text: 'If you haven’t opened your Civilization save in months, the hardest part is remembering what you were up to. The same goes for a video editor or a collaborative whiteboard, and it helps a lot when the system gets you your bearings and shows you something you haven’t tried yet.',
					do: ['Offer a starting point based on the last thing they did', 'Show one new possibility in each session', 'Let them see what other people made with the same tools'],
					topic: 'onboarding'
				}
			]
		},
		phasesTitle: 'This is how we work on a digital product',
		phases: [
			{ name: 'We look at how it is used today', text: 'Before proposing a single mechanic we go through the data to find out how often people come in and what for. Sometimes the team believes it has a daily product and the data tells another story.' },
			{ name: 'We look for what is worth pointing out', text: 'Points for repetition work with things people would do anyway. We avoid them for help between users, because a favour paid with five points starts to feel like paperwork.' },
			{ name: 'We choose the unit', text: 'It can be the session, the day or the finished task. If we choose badly, the system ends up celebrating something that is no use to anyone.' },
			{ name: 'We give each point a meaning', text: 'People should be able to say why they earned it. In a learning app, for example, reviewing just before you forget is worth more than piling up minutes.' },
			{ name: 'We put the whole loop together', text: 'We put less information on each screen and more things to do. And when the product interrupts someone with a notification, it should be to tell them something they wanted to know.' }
		],
		avoid: [
			{ term: 'The streak for everyone', text: 'It works in a daily product. In one you need twice a month, it tells off precisely the person who is using it well.' },
			{ term: 'The “we miss you” message', text: 'People open the app because the phone buzzed and find nothing new. By the third time they mute the notifications, including the ones they did care about.' },
			{ term: 'Points that lead nowhere', text: 'A number goes up and nobody knows what for. There has to be a goal they bring you closer to, or something you can do with them.' }
		],
		faq: [
			{ q: 'Should I give people something for coming in every day?', a: 'Only if coming in every day is good for them. In a language app it usually is. In an invoicing app you will get more visits and the same number of invoices, and the team will think the product got better.' },
			{ q: 'Can I give points to users who help others?', a: 'We recommend you don’t. People who answer questions in a community do it because they like feeling useful or because they care about that group, and putting a price on it can damage exactly that. We would rather tell them who their answer helped.' },
			{ q: 'My product is already on the market, where do I start?', a: 'By looking at the moment people leave. They may get lost on the way in, leave after achieving something or simply not need you any more. The first two can be worked on with design, and the third is a conversation about the product.' }
		]
	},
	rrhh: {
		title: 'How do you gamify company culture without people feeling watched?',
		desc: 'How we work with human resources: what part leaders play, what we leave voluntary, when we compare areas and how to stop a dashboard from scaring people.',
		answer:
			'We start with the leaders and with what people get to decide. A dashboard showing who is behind, in an office where nobody can change the way they work, feels like a camera. That is why we suggest that taking part is voluntary, that each area recognises the goals as its own and that everything starts with a short trial where we have already agreed what we are going to look at.',
		choice: {
			title: 'What are the leaders going to do?',
			intro: 'In a World of Warcraft guild, whoever leads the raid fights alongside everyone else. In companies that isn’t always so, and it is what changes the design the most.',
			options: [
				{
					label: 'They run the game',
					head: 'Prepare them and give them room',
					text: 'This is the best scenario, and it needs managers who know their team’s work up close. They do something similar to a game master: they set challenges, watch how people react and adjust as they go.',
					do: ['Teach them to run the game before the launch', 'Let them change a challenge without asking anyone’s permission', 'Keep this well away from the annual review'],
					topic: 'ai-adoption'
				},
				{
					label: 'They play with their area',
					head: 'Show their goals first',
					text: 'When the team sees that the boss has a goal too, and that it isn’t easy for them either, the programme stops feeling like something done to the people at the bottom.',
					do: ['Publish the leaders’ goals before anyone else’s', 'Choose things that depend on them, like removing an obstacle', 'Say so when they don’t meet them, too'],
					topic: 'goals'
				},
				{
					label: 'They support from outside',
					head: 'Start with something small',
					text: 'They appear in the launch photo and come back for the awards. People notice, and put about the same effort into the programme. You can still do something short and light that works well.',
					do: ['Reduce the scope of the first trial', 'Ask them for one decision people can notice, like freeing up two hours a week', 'Adjust what you expect to that level of commitment'],
					topic: 'metrics'
				},
				{
					label: 'They don’t take part',
					head: 'Make it individual and optional',
					text: 'If the programme is compulsory and the leaders are nowhere to be seen, the message is that everyone else is the problem. A personal challenge that people take on if they want to can live without them.',
					do: ['Make it truly voluntary', 'Forget about rankings between areas', 'Show progress only to each person'],
					topic: 'competition'
				}
			]
		},
		phasesTitle: 'This is how we work with human resources',
		phases: [
			{ name: 'We talk to whoever leads', text: 'We want to know how much they are going to take part and what they will do differently. If nobody can answer that, it is still too early to draw any mechanics.' },
			{ name: 'We tidy up goals and dashboards', text: 'A good dashboard clears up doubts, and for many teams that is already a huge improvement. That said, it doesn’t motivate anyone by itself, and it has to avoid treating adults like primary school children.' },
			{ name: 'We offer options worth having', text: 'What people earn can be exchanged for autonomy: choosing a shift, a project or a training topic. We try to make it stretch to many people so that first place doesn’t take it all.' },
			{ name: 'We decide whether there is competition', text: 'Within an area we prefer people to collaborate, a bit like in Pandemic, where everybody wins or nobody does. Areas can compete if they are similar, because a team of five against one of fifty is no fun at all.' },
			{ name: 'We try it with a small group', text: 'Before starting we write down what we are going to look at and who decides whether the trial continues, changes or closes.' }
		],
		avoid: [
			{ term: 'The electronic whip', text: 'It is the screen that shows the slowest people in public. Speed may go up, but people start working in fear.' },
			{ term: 'Counting clicks', text: 'If you measure logins and queries, you will get more logins and more queries. The work will stay more or less where it was.' },
			{ term: 'The prize for three', text: 'By the second week everyone knows who is going to win, and the rest get on with their lives.' }
		],
		faq: [
			{ q: 'Should taking part be compulsory?', a: 'In general, no. The exception is a tool everyone has to use for their work, like a new system. There the game helps people learn it, and you have to make sure it isn’t used to watch them or to punish whoever is slower.' },
			{ q: 'Is a ranking between areas any use?', a: 'It can be, if the areas are similar in size and type of work, and if you compare this week rather than the running total for the year. When the same one always wins, it is time to replace it with a shared goal.' },
			{ q: 'How long should a pilot last?', a: 'It depends on how long it takes for what you want to see to show up. A change in the way people greet each other is noticeable in days, and one in the way they give feedback can take months. What we do define beforehand is what we are going to look at and who decides afterwards.' }
		]
	},
	formacion: {
		title: 'How do you gamify a course so that people actually learn?',
		desc: 'How we design gamified courses with BEM: what to check in your platform, what to leave optional, how much failure to allow and why the game shouldn’t touch the grade.',
		answer:
			'To gamify a course with BEM we start from what your student should be able to do by the end, and from what they would have to practise (and fail at) to get there. The missions, the challenges and the story of the course come out of that. Points and badges, which are usually the first thing we get asked for, we leave for last, if they turn out to be needed at all.',
		choice: {
			title: 'Let’s start with your platform',
			intro: 'Moodle, Canvas or whatever your institution uses decides a good part of what you will be able to design. Do any of these sound familiar?',
			options: [
				{
					label: 'There is only one attempt',
					head: 'Open a space for getting it wrong',
					text: 'In Celeste you die hundreds of times and you are back on the same screen in a second, which is why you dare to jump. If every attempt in your course counts towards the grade, your students will always pick the safe path.',
					do: ['Add an ungraded rehearsal before each submission', 'When someone fails, give them a hint and let them back in', 'Grade the last version instead of averaging the attempts'],
					topic: 'failure'
				},
				{
					label: 'Everyone sees the same',
					head: 'Put the decisions inside the activity',
					text: 'When the platform doesn’t allow different paths, the course ends up looking like a very long slide deck with a quiz at the end. But the decision can live in the case you give them or in the role each person gets, and a PDF is enough for that.',
					do: ['Set cases with two ways out that can both be defended', 'Ask them to choose before you explain the theory', 'If you need a simulator, build it outside and link to it'],
					topic: 'learning'
				},
				{
					label: 'Every week starts from zero',
					head: 'Have them build something that grows',
					text: 'One of the joys of a role-playing game is opening your character sheet and seeing how much has changed since the first session. A project that gets something new every week does the same job, even if the platform doesn’t remember a thing.',
					do: ['Choose a product that starts in week one and is handed in on the last', 'Make each unit add a piece to it', 'At the end, ask them to look at their first version again'],
					topic: 'loops'
				},
				{
					label: 'Nobody sees others’ work',
					head: 'Open a workshop',
					text: 'A lot of what you learn designing games comes from seeing how someone else solved the same problem. Check your platform, because it probably has a workshop or peer review tool sitting there unused.',
					do: ['Show the solutions once they have had a go', 'Ask for one useful comment on someone else’s work', 'Collect the most common mistakes and bring them to class without saying whose they are'],
					topic: 'feedback'
				}
			]
		},
		phasesTitle: 'This is how we design a course',
		phases: [
			{ name: 'We check the platform', text: 'Before promising anything we find out what it can take: whether it allows different paths, remembers what each person did, lets you retry, opens content based on what you have already done, can ask how sure you are of an answer and lets you see other people’s work.' },
			{ name: 'We turn the syllabus into missions', text: 'The goals of the course become the main missions, the ones you need in order to pass. The side missions are truly optional and, as in any RPG, the screen tells you which is which.' },
			{ name: 'We build a world around the content', text: 'Concepts become places, characters or forces that want different things. In an ethics course, for instance, each school of thought could be a faction trying to win you over.' },
			{ name: 'We raise the difficulty bit by bit', text: 'Portal teaches you with very simple rooms and, before you notice, you are solving things that would have looked impossible at the start. We look for that same curve, with short exercises first, chained decisions later and less and less help.' },
			{ name: 'We design each session', text: 'We open with a problem that hooks people and let the tension build. Theory comes in when the group already needs it, and the close is there to tie together what happened.' },
			{ name: 'We define how it is assessed', text: 'The grade comes from the rubric you already have. Separately, each student gets information that helps them see what to improve before the next submission.' },
			{ name: 'We play it in different shoes', text: 'We go through the course as someone who is winning, as someone who has just failed and as someone who vanished for two weeks. Each of them needs to hear something different.' }
		],
		avoid: [
			{ term: 'Adding points to the same old class', text: 'The student is still sitting there listening, just as before, and now has to keep score as well.' },
			{ term: 'The optional part that wasn’t optional', text: 'You say the activity is voluntary, but nobody gets top marks without it. They find out very quickly, and it takes a long time for them to believe you again.' },
			{ term: 'Designing without looking at the platform', text: 'You promise a course with paths, decisions and consequences, and two weeks later someone discovers that the institution’s system allows none of it.' }
		],
		faq: [
			{ q: 'Do I need to change platform?', a: 'Hardly ever. Many institutional platforms already let you unlock content by conditions, allow retries and show work between classmates, so first we get the most out of what is there. We build something outside when the practice asks for it, for example a simulator with live calculations.' },
			{ q: 'How is it different from a webinar?', a: 'In a webinar you have an hour for someone to discover something and want to know more. In a course you have weeks for them to learn to do something they couldn’t do before, and that has to be practised several times, a little harder each time. That is why the mechanics of one rarely work for the other.' },
			{ q: 'Can optional missions give extra marks?', a: 'We don’t do it. As soon as a mission adds to the grade, anyone worried about their average feels they have to do it. It works better for us when it opens something: a harder case, a conversation with the teacher or material the others haven’t seen.' },
			{ q: 'What if my institution requires a rubric and a grade?', a: 'We use them as they are, with their criteria and their weights. What changes is that each criterion is shown to the student as a separate score, so that besides the final number they can see what is going well and what they need to practise.' },
			{ q: 'How many mistakes are normal in a course?', a: 'It depends on what you are teaching and on the group. Someone learning to work out drug doses has to finish almost without failing, while someone learning to diagnose will always get it wrong now and then. We run an ungraded diagnostic and use the result to tell the group how much failure we expect at each stage.' }
		]
	},
	eventos: {
		title: 'How do you gamify an event without fighting the agenda?',
		desc: 'How we design games for conferences, trade fairs, launches and team building: which structure suits each event, how to run it live and what is left a week later.',
		answer:
			'We design the game on top of the agenda you already have. We look at what people should be doing at each moment (meeting each other, asking questions, resting) and choose a structure according to the type of event. The rules have to be clear within a minute, because nobody is going to read a manual with a coffee in their hand, and there is always someone from the team in the room to help.',
		choice: {
			title: 'What kind of event is it?',
			intro: 'To choose the structure we look mostly at how long it lasts and how people move around.',
			options: [
				{
					label: 'Several days',
					head: 'A mystery in the hallways',
					text: 'The intrigue lives in the breaks, the queues and the hallways. Those who want to can follow it, and those who only came for the talks don’t miss a thing.',
					do: ['Leave clues that take two people who don’t know each other to solve', 'Plan one discovery a day and an ending for everyone', 'Make sure no talk depends on having played'],
					topic: 'goals'
				},
				{
					label: 'A closed group',
					head: 'An adventure in chapters',
					text: 'It works for team building and internal days, and it feels a lot like a game of Dungeons & Dragons: everyone lives the same story, and in each chapter the team practises something it was missing.',
					do: ['Three or four chapters are enough, if something changes in each one', 'Hand out roles that need each other', 'Save time at the end for the group to talk about what happened'],
					topic: 'learning'
				},
				{
					label: 'Sales or launch',
					head: 'A short tournament',
					text: 'There is energy, little time and a lot of people who love to win. Think of Mario Kart, where whoever is last on the final straight still believes something could happen.',
					do: ['Run short rounds with evenly matched teams', 'Let the last round still change the result', 'Add a recognition that doesn’t depend on the score'],
					topic: 'competition'
				},
				{
					label: 'Fair or exhibition',
					head: 'An open world',
					text: 'People come in, go out and get distracted, like in Zelda when you were heading for the castle and ended up cooking. The game can help them choose what to see and stumble upon something they weren’t looking for.',
					do: ['Give them a passport they can always see, on paper or on the phone', 'Set challenges that can be started at any point', 'At the stations, ask for a conversation instead of a scan'],
					topic: 'points'
				}
			]
		},
		phasesTitle: 'This is how we design an event',
		phases: [
			{ name: 'We read the agenda', text: 'We ask for the agenda, the floor plan and the list of who is coming. With that we mark what should happen in each slot, queues and lunches included.' },
			{ name: 'We write the story and the roles', text: 'We define who the person is within the event and what they live through, from getting the invitation until a week after they are back home.' },
			{ name: 'We design what people see', text: 'The passport, the signs and the screens have to explain themselves. If there is a queue to ask how to play, the mistake was ours.' },
			{ name: 'We tune the difficulty', text: 'We want people to put their effort into the challenges. The code that won’t open and the dead wifi are another kind of difficulty, and that one we remove.' },
			{ name: 'We prepare the team', text: 'We get the challenges, the timings and the people who will run the game in the room ready. Also a plan to keep playing when the internet goes down, because it will.' }
		],
		avoid: [
			{ term: 'The game that competes with the talks', text: 'People only have one head. If the challenge happens during the talk, someone is going to end up speaking to themselves.' },
			{ term: 'The QR code hunt', text: 'Everyone runs from stand to stand scanning and hardly anyone talks. It looks amazing in the report.' },
			{ term: 'Ending with the awards', text: 'Applause, photo, and a week later nobody remembers. What people take home has to be designed from the start.' }
		],
		faq: [
			{ q: 'Do I need an app?', a: 'Often you don’t. A well-made paper passport doesn’t run out of battery, sits on the table where people see it and gets someone to ask what it is. An app makes sense when something has to be calculated live or when you want to show what the whole audience is doing.' },
			{ q: 'What about people who don’t want to play?', a: 'They should be able to enjoy the whole event without feeling they missed something. If you need to have played to get into a talk or a lunch, you have made it compulsory.' },
			{ q: 'How many people do I need to run it?', a: 'It depends on the space and on how many challenges are going on at once. At the very least you need someone who explains, answers questions and can change the pace, because no event goes exactly as planned.' }
		]
	},
	marketing: {
		title: 'How do you gamify a campaign so that people want to play it?',
		desc: 'How we work on campaigns with BEM: which game fits each channel, what each person is after in the same campaign and why we don’t pay for shares.',
		answer:
			'We first look at which channel your audience is on and what they are doing there, because nobody opens their email in the same frame of mind as TikTok. Then we choose a game that fits that moment and also teaches something about your product. If there is a prize, we tie it to something of value, like a real purchase. Sharing we leave free, so that whoever shares does it because they liked it.',
		choice: {
			title: 'Where is your audience?',
			intro: 'A game that works really well on one channel can be unbearable on another. Where are you going to find your people?',
			options: [
				{
					label: 'Instagram or TikTok',
					head: 'A five-second mystery',
					text: 'People are swiping and you are the next video. They have to get the question at a glance and want to know the answer.',
					do: ['Ask a question that can be solved by looking', 'Put something to a vote that really changes the next piece', 'Forget about points, nobody is going to count them here'],
					topic: 'feedback'
				},
				{
					label: 'YouTube',
					head: 'A case to solve',
					text: 'Someone looking for a twenty-minute video wants to learn how to do something. Put the problem in front of them and let them choose before you show your answer.',
					do: ['Set out the case and ask them to pause the video', 'Show two solutions and what changes between them', 'Leave the next level for the next video'],
					topic: 'learning'
				},
				{
					label: 'LinkedIn',
					head: 'A difficult decision',
					text: 'People here want to do their job better and, let’s be honest, they also want it to show. A short case where you have to choose the lesser of two evils gives them both.',
					do: ['Use a real decision from their role, one that costs something either way', 'Give them a result they can discuss with their team', 'Ask for their details after giving them something useful'],
					topic: 'goals'
				},
				{
					label: 'Email',
					head: 'An answer in one click',
					text: 'You open your inbox to get out of it as fast as you can. A game that respects that fits in one question, and the fun is in seeing what it answers.',
					do: ['Ask a single question with an immediate answer', 'Use what they chose to decide what you send next', 'Tell them from the start how many emails there are'],
					topic: 'loops'
				},
				{
					label: 'Forums and reviews',
					head: 'Give them something to talk about',
					text: 'People who write good reviews put their reputation in that community on the line every time they post. A piece of information nobody else has is worth far more to them than any gift from you.',
					do: ['Share tests or data that aren’t on the product page', 'Answer criticism in detail', 'Never pay for an opinion'],
					topic: 'incentives'
				}
			]
		},
		phasesTitle: 'This is how we work on a campaign',
		phases: [
			{ name: 'We choose where it is going to live', text: 'It can be on social media, in a community, in a conversation with an AI or on your own platform. We check who is going to run it and whether the product’s margin can pay for that.' },
			{ name: 'We read the channel', text: 'We look at what people do there when nobody is selling them anything, and at what annoys them. Many mechanics are ruled out at this point.' },
			{ name: 'We separate attracting from convincing', text: 'Something simple and surprising is enough to make someone stop. For them to trust you, you have to let them try, compare and draw their own conclusions.' },
			{ name: 'We define the journey', text: 'An impulse purchase is decided in minutes. A purchase between companies goes through several people over several weeks, and the game has to last all the way.' },
			{ name: 'We write the story', text: 'The audience has a say and can see it. If they vote on Monday, Thursday’s piece has to have changed.' },
			{ name: 'We think about each player', text: 'The person who buys, the one who recommends and the one who posts are playing different things within the same campaign.' },
			{ name: 'We do the sums', text: 'If the prize costs money we use a draw, and whoever contributes the most gets recognition. Referrals count when there is a confirmed purchase.' }
		],
		avoid: [
			{ term: 'Paying for shares', text: 'You get flooded with posts from people who want the draw. And whoever was already recommending you for free starts to wonder why they haven’t been paid.' },
			{ term: 'The game that isn’t about the product', text: 'Everyone has fun and nobody remembers whose it was. After playing, people should know a bit more about what you sell.' },
			{ term: 'The discount wheel', text: 'It is very easy to set up, and by the second visit people have worked out that they only need to wait for the next spin to avoid paying full price.' }
		],
		faq: [
			{ q: 'How do I know whether a campaign game is worth it?', a: 'Ask yourself one question: would someone who has no intention of buying from you play it? If the answer is yes, you already have something. Then you need to see whether those who played understand the product better and buy more than those who didn’t.' },
			{ q: 'Do referral programmes work?', a: 'They do when the benefit arrives because the other person bought and stayed. If you pay per contact, you will get contacts (and little else). You also need to look after the person recommending you, who wants to look good to a friend without sounding like a salesperson.' },
			{ q: 'Can an AI be used as a game channel?', a: 'Yes. The brand shares a prompt and the person plays a story inside their own assistant. It asks for quite a bit more effort than watching a video, so we would use it with audiences who already enjoy tinkering with these tools.' }
		]
	},
	lealtad: {
		title: 'How do you design a loyalty programme that doesn’t depend on discounts?',
		desc: 'How we design loyalty programmes with BEM: points you spend, levels you don’t lose, benefits that aren’t money and seasons that wipe nothing out.',
		answer:
			'We separate two things that usually come mixed together: points, which you spend, and your level, which stays with you because it tells your story with the brand. Then we put together a short catalogue with something more than discounts in it, give people reasons to come back between one purchase and the next, and organise seasons with new things where nobody loses what they already had.',
		choice: {
			title: 'What do your customers tell you?',
			intro: 'Pick the complaint you hear the most and we will tell you where we would start.',
			options: [
				{
					label: '“I never get to anything”',
					head: 'Bring the first goal closer',
					text: 'In a good video game you level up within minutes, and that is why you give it a chance. In many programmes you have to buy for months before you see the first benefit, and by then nobody remembers the card.',
					do: ['Set a first redemption people can reach in a few purchases', 'Show bits of what is coming as they get closer', 'Tell them how far they are in purchases, points don’t mean anything to them'],
					topic: 'goals'
				},
				{
					label: '“There’s nothing I want”',
					head: 'Offer something that isn’t money',
					text: 'Getting in before everyone else, voting on a decision, getting a quick answer or making something with the brand. Many of these cost less than a discount, and competitors find them harder to copy.',
					do: ['Choose two or three your team can always deliver', 'Ask your customers before you produce them', 'If you put something to a vote, act on the result'],
					topic: 'incentives'
				},
				{
					label: '“There are too many options”',
					head: 'Offer fewer and sort them better',
					text: 'Comparing a blender with a cinema voucher and a set of suitcases is tiring. With a hundred items in the catalogue, many people close the page and leave their points where they are.',
					do: ['Keep just a few options in each points range', 'Group them by what they are for', 'Always have something useful for people with only a few points'],
					topic: 'points'
				},
				{
					label: '“They only buy on discount”',
					head: 'Give them another reason to return',
					text: 'If discounts are all the programme has to offer, people learn to wait for them (I would do the same). A level can give priority, access and recognition, which are things no discount gives.',
					do: ['Keep the money for a few special moments', 'Give levels benefits that can’t be bought', 'Measure how many come back when there is no promotion'],
					topic: 'metrics'
				}
			]
		},
		phasesTitle: 'This is how we design a loyalty programme',
		phases: [
			{ name: 'We look for where it gets stuck', text: 'We check three things: whether there are too many options, whether nothing in there is tempting and whether the first redemption is an eternity away.' },
			{ name: 'We put the catalogue together', text: 'We use the seven drivers to check that there is something for people who are after different things. They are good for sorting the catalogue, and we don’t stick labels on customers.' },
			{ name: 'We separate currency and level', text: 'Currency gets spent and the level stays. We try not to go over three currencies, because from there on you need a diagram to explain the system.' },
			{ name: 'We fill the wait', text: 'Weeks can go by between one purchase and the next. Showing what is coming bit by bit keeps the conversation alive.' },
			{ name: 'We organise seasons', text: 'They work like in Fortnite: each one brings new things, has its own score and comes to an end. The points people already had are still there.' },
			{ name: 'We use chance with care', text: 'We show the odds, don’t let anyone spend without limit and guarantee a result after a certain number of tries (video games with random draws call it pity).' }
		],
		avoid: [
			{ term: 'Moving people down a level', text: 'Imagine going back to your favourite game after a holiday and finding that your character has lost ten levels. You close it, and you were actually looking forward to playing.' },
			{ term: 'Points that expire without warning', text: 'You get one rushed purchase and one angry customer. If something is going to end, say so in good time.' },
			{ term: 'The draw without clear rules', text: 'It is exciting the first time. By the fifth, not knowing what their odds were, people start to suspect that nobody ever wins.' }
		],
		faq: [
			{ q: 'How many levels should my programme have?', a: 'As many as your customers can remember without looking at the page. What we care about most is that each one changes something people notice in how you treat them, because if the only difference is the colour of the card, nobody is going to be in a hurry to move up.' },
			{ q: 'Should points expire?', a: 'We would rather they didn’t. If you need people to get interested again, use seasons with a separate score. That way there is an exciting ending every so often and nobody has what they earned wiped out.' },
			{ q: 'Do random prizes work?', a: 'They can add excitement if the odds are in plain sight, nobody can spend without limit and there is something guaranteed after several tries. Before launching them, check the law in your country, because it changes a lot from one place to another.' }
		]
	},
	webinars: {
		title: 'How do you run a webinar people don’t quietly slip out of?',
		desc: 'How we design webinars and live classes with BEM: a question that surprises, short episodes chosen by the audience and an ending that always gets its time.',
		answer:
			'We design the webinar so that people discover something and are left wanting more, because an hour isn’t enough to learn it all. We open with a question whose answer hardly anyone expects. Then the audience chooses what to see from several episodes of around twelve minutes, a bit like in the “choose your own adventure” books, and in each one they make a decision and see what happens. The time for the ending is set aside from the start.',
		choice: {
			title: 'What do people get for staying until the end?',
			intro: 'The tool you will use and the way you close both depend on this. What would be most useful for your audience?',
			options: [
				{
					label: 'Their own diagnosis',
					head: 'Build it from their answers',
					text: 'Every decision they make during the session adds to a profile, and at the end they get something about their own case. It is hard to leave halfway through when your result is still missing.',
					do: ['Ask few questions, and make all of them change the result', 'Tell them from the start what they are going to get', 'Explain which data you keep and what for'],
					topic: 'feedback'
				},
				{
					label: 'A tool',
					head: 'Let them use it before taking it home',
					text: 'We all have a folder full of templates we never open. If people have already tried it with an example during the session, they are much more likely to use it again.',
					do: ['Use it live with a simple case', 'Hand it over ready for each person to add their own', 'Suggest a first step that takes less than ten minutes'],
					topic: 'learning'
				},
				{
					label: 'Something for everyone',
					head: 'Let the group unlock it',
					text: 'When there are three hundred people connected, you feel that your answer makes no difference. A shared goal, like reaching a certain number of votes, makes every answer count.',
					do: ['Set a goal that can be reached with the people who will turn up', 'Show the progress on screen', 'Think about what happens if you don’t get there'],
					topic: 'goals'
				}
			]
		},
		phasesTitle: 'This is how we design a webinar',
		phases: [
			{ name: 'We look for the surprise', text: 'It has to be something your audience takes for granted and can check, right there, isn’t quite so.' },
			{ name: 'We define what they take away', text: 'It can be a diagnosis, a tool or a benefit for the whole group. We announce it at the start and we deliver it.' },
			{ name: 'We share out the time', text: 'An hour has room for three episodes of around twelve minutes, sometimes four. The last eight or ten minutes are for the ending and we don’t touch them, even if we are running late.' },
			{ name: 'We choose the tool', text: 'Polls, chat, a whiteboard or your own platform. Each one lets you do different things, so we choose it before making up the activity.' },
			{ name: 'We design each episode', text: 'We set out a dilemma, people decide, everyone sees the result and we explain it briefly. With that, they choose the next one.' }
		],
		avoid: [
			{ term: 'One single activity for the whole hour', text: 'If it doesn’t catch on in the first few minutes, you have fifty-five left with a room that is already checking its email.' },
			{ term: 'The script in a straight line', text: 'You start ten minutes late and what gets lost is the ending, which was the best part. With episodes you drop one and the ending stays whole.' },
			{ term: 'Trying to teach it all', text: 'An hour is enough to make someone want to learn something. For them to master it you need a course.' }
		],
		faq: [
			{ q: 'How often should I ask the audience for something?', a: 'In every episode of around twelve minutes we include at least one decision with a result everyone sees. What you have to look after is that the answer changes something of what comes next, because clicking for the sake of clicking is as tiring as a long presentation.' },
			{ q: 'What if nobody chooses the most important episode?', a: 'It happens, which is why we put the idea nobody can miss in two different episodes. It comes up even if the audience goes the other way, and whoever sees both will understand it better.' },
			{ q: 'Does it work with a small group?', a: 'Yes, and there is a lot more conversation. With ten people a vote says little, so it is better to ask them why they chose what they chose. With a hundred, watching the chart move is already part of the show.' }
		]
	}
};
