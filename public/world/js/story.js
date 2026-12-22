// AGENT: every scripted conversation.
// beat = { say, emo, ask, o:[ [grade, playerLine, npcReply, emotion, coachNote], ... ] }
//   grade: 2 = strong, 1 = okay, 0 = weak, -9 = ends the conversation on the spot
// end = { win:[minScore, line, emo], mid:[minScore, line, emo], lose:[line, emo] }
export const CAST = {
  ray:   { name: 'Ray Dalton', role: 'Your broker', model: 'Male_Adult_03', g: 'm', voice: 'am_michael', live: 'buttery' },
  tasha: { name: 'Tasha Greer', role: 'Friend from high school, ER nurse', model: 'Medical_Female_01', g: 'f', voice: 'af_kore', live: 'airy' },
  hank:  { name: 'Hank Mullins', role: 'Selling his own house', model: 'Male_Adult_05', g: 'm', voice: 'am_onyx', live: 'rounded' },
  carol: { name: 'Carol Whitfield', role: 'Listing expired last week', model: 'Business_Female_02', g: 'f', voice: 'af_sarah', live: 'glassy' },
  marcus:{ name: 'Marcus Boyd', role: 'First-time buyer', model: 'Male_Adult_12', g: 'm', voice: 'am_fenrir', live: 'buttery' },
  vince: { name: 'Vince Carrow', role: 'Sells leads', model: 'Business_Male_01', g: 'm', voice: 'am_puck', live: 'buttery' },
  linda: { name: 'Linda Park', role: 'Mortgage lender', model: 'Business_Female_03', g: 'f', voice: 'af_nova', live: 'airy' },
  dale:  { name: 'Dale Hensley', role: 'Home builder', model: 'Construction_Male_02', g: 'm', voice: 'am_echo', live: 'rounded' },
  jenna: { name: 'Jenna', role: 'Out for a walk', model: 'Female_Adult_08', g: 'f', voice: 'af_jessica', live: 'airy' },
  tom:   { name: 'Tom', role: 'Waiting on a friend', model: 'Male_Adult_08', g: 'm', voice: 'am_eric', live: 'buttery' },
  rita:  { name: 'Rita', role: 'Lives on Maple Lane', model: 'Female_Adult_14', g: 'f', voice: 'af_alloy', live: 'glassy' },
  greg:  { name: 'Greg', role: 'Walking to lunch', model: 'Male_Adult_13', g: 'm', voice: 'am_adam', live: 'rounded' },
};
export const PLAYERS = [
  { model: 'Business_Male_02', g: 'm', name: 'Evan' },
  { model: 'Business_Female_01', g: 'f', name: 'Simone' },
  { model: 'Business_Male_05', g: 'm', name: 'Andre' },
  { model: 'Business_Female_04', g: 'f', name: 'Claire' },
  // likenesses of real people, used with their OK: playable only, never cast as strangers or rivals, never shown bleeding
  { model: 'Custom_01', g: 'm', name: 'Tucker', real: 1 },
  { model: 'Custom_02', g: 'm', name: 'Gideon', real: 1 },
  { model: 'Custom_03', g: 'f', name: 'Megan', real: 1 },
];
export const PVOICE = { m: 'am_liam', f: 'af_heart' };

export const TALKS = {
ray1: { who: 'ray', title: 'First day', scene: 'Outside the brokerage on Main Street. Ray is a broker who has seen a lot of new agents wash out.', goal: 'Show Ray you know what the job actually is.',
  beats: [
    { say: "There you are. License is on the wall, your name's on the door. So tell me. What do you think this job is?", emo: 'smile', ask: 'what the job really is', o: [
      [2, "Finding people who need to move, and earning the right to help them.", "Ha. Took me three years to say it that well. Finding people. That's the job. Houses are just what happens after.", 'happy', "Lead generation is the job. Everything else is servicing what it produces."],
      [1, "Helping families find a home they love.", "That's the nice part. But you can't help anybody you never met. The job is finding people.", 'neutral', "True, but it skips the hard part. You have to find them before you can help them."],
      [0, "Selling houses. I'm going to put my face on every billboard in town.", "With what money? Billboards don't talk to people. You do.", 'frown', "Marketing before prospecting burns cash you don't have yet."]] },
    { say: "Rent, gas, dues, groceries. You've got about six weeks of money. What are you doing tomorrow morning?", emo: 'serious', ask: 'the daily habit', o: [
      [2, "Lead gen first, every workday, before anything else touches my calendar.", "Good. Do that and you'll be here in five years. Skip it, and I'll be taking your name off the door by spring.", 'happy', "A standing block each workday beats a burst of effort once a month."],
      [1, "I'll set up my website and business cards, then start calling.", "I've seen beautiful business cards on people who went broke. Calls first. Cards later.", 'neutral', "Getting ready to get ready is the most common way new agents stall."],
      [0, "I figured you'd have some leads for me.", "I've got a chair, a phone, and good advice. The leads are walking around out there.", 'frown', "Waiting for leads is how the money runs out."]] },
    { say: "Last one. You meet somebody who says they might sell someday. What do you do with that?", emo: 'curious', ask: 'how to sort a lead', o: [
      [2, "Find out when and why, then rate them A, B or C and follow up to match.", "There it is. A is ready now. B is a month or two. C is later. Treat a C like an A and you'll wear them out. Treat an A like a C and somebody else gets paid.", 'happy', "A: ready now. B: 30 to 60 days. C: longer. The rating decides the follow-up."],
      [1, "Take their number and check in now and then.", "Now and then is how you lose them. Ask when, ask why, then rate them. A, B, or C.", 'neutral', "Without a time frame and a reason, a phone number isn't a lead."],
      [0, "Try to get them to sign something right there.", "On someday? You'd scare them off. Ask when. Ask why. Then rate them.", 'worried', "Pushing a C to close costs you the relationship."]] }],
  end: { win: [5, "You'll do fine. Go see Tasha at the café. Old friends are your warmest market. And there's a for sale by owner on Maple Lane. Go get told no.", 'happy'], mid: [0, "You'll learn. Everybody does, one way or the other. Start with Tasha at the café, then try that for sale by owner on Maple Lane.", 'neutral'], lose: ["Start with Tasha at the café.", 'neutral'] } },

tasha1: { who: 'tasha', title: 'An old friend', scene: 'Café patio. Tasha went to high school with the player and is on a coffee break after a night shift.', goal: 'Reconnect. Find out if she or anyone she knows is moving.',
  beats: [
    { say: "Oh my gosh, look at you, all dressed up! I just came off a night shift, so forgive the scrubs. What are you doing now?", emo: 'happy', ask: 'opening with an old friend', o: [
      [2, "I'm in real estate now. But first, how are you? Last I heard you were starting in the ER.", "Four years in the ER now. It's a lot. But I love it. You're sweet to ask. Nobody asks.", 'happy', "Ask about them first. People remember who was curious."],
      [1, "I'm a real estate agent! Here's my card. Tell all your friends!", "Oh. Okay, sure. I'll, um, put it in my locker.", 'neutral', "Leading with the card tells her she's a prospect, not a friend."],
      [0, "Selling houses. So, are you ready to buy one?", "Wow. Hi to you too.", 'frown', "Skipping the relationship spends it."]] },
    { say: "Honestly I'm just tired. We're still in that apartment on Depot Street, and the upstairs neighbor stomps around all day while I'm trying to sleep.", emo: 'sad', ask: 'she mentioned a problem with her apartment', o: [
      [2, "That sounds miserable. If you could change one thing about where you live, what would it be?", "Quiet. Just quiet. And maybe a yard for the dog. We keep talking about it and never do anything.", 'thinking', "An open question let her say the reason in her own words."],
      [1, "You should buy a house! Rent is throwing money away.", "I mean, maybe? We don't really know if we could.", 'worried', "A slogan isn't a reason. Hers matters more than yours."],
      [0, "Yeah, apartments are the worst. Anyway, I've had a big week.", "Oh. Cool. That's great.", 'neutral', "She handed you a motivation and you walked past it."]] },
    { say: "I guess our lease is up in about six weeks, so we have to decide something.", emo: 'thinking', ask: 'a time frame just appeared', o: [
      [2, "Six weeks is workable. Would it help to sit down for twenty minutes and see what's possible, with no pressure either way?", "Actually, yeah. Thursday? I'm off Thursday. That would take a weight off.", 'happy', "A small, specific next step with an easy out."],
      [1, "Okay, well, call me if you decide to buy.", "Sure. If we ever get around to it.", 'neutral', "You left the follow-up to her. It won't happen."],
      [0, "Six weeks? You're already behind. You need to move right now.", "Okay, that's stressing me out.", 'worried', "Pressure from a friend feels worse than pressure from a stranger."]] },
    { say: "You know who else is looking? A guy from respiratory. Marcus. He's always scrolling houses on break.", emo: 'curious', ask: 'a referral', o: [
      [2, "Would you be comfortable introducing us by text? I'll take good care of him.", "Doing it right now. He's usually in the park about this time. There. Sent.", 'happy', "A warm introduction beats a name. You asked for one."],
      [1, "Cool, tell him to call me.", "I'll try to remember.", 'neutral', "Make it easy for her to do it now, while she's thinking about it."],
      [0, "What's his last name? I'll look him up.", "Um. Maybe I should ask him first.", 'worried', "Going around her makes her regret mentioning him."]] }],
  rate: { a: 'B', why: "Lease ends in six weeks. Motivated, but they still need to find out what they can afford." },
  end: { win: [6, "I'm really glad I ran into you. See you Thursday.", 'happy'], mid: [3, "Well. It was good seeing you. We'll talk.", 'neutral'], lose: ["I should get home and sleep. Take care.", 'frown'] } },

hank1: { who: 'hank', title: 'For sale by owner', scene: "Hank's front porch on Maple Lane. A hand-lettered For Sale By Owner sign is in the yard. He has been at it six weeks and is tired of agents.", goal: 'Earn an appointment to see the house.',
  beats: [
    { say: "If you're an agent, save your breath. You're the ninth one this week.", emo: 'angry', ask: 'a hostile opening', o: [
      [2, "Then I'll be quick. I'm not here to list it. I'm here because buyers ask me what's for sale, and I'd like to describe yours right.", "Huh. Well. That's a new one. Go on, then.", 'curious', "You took the fight out of it, and it was true."],
      [1, "I understand. Can I just leave you a card?", "I've got eight of those in the trash.", 'neutral', "Polite, but it gives him nothing to say yes to."],
      [0, "You know most people who try this fail, right?", "And you know where the sidewalk is, right?", 'angry', "Attack his decision and he has to defend it."]] },
    { say: "I put this roof on myself. Raised two kids here. I'm not handing somebody a fat commission for putting a sign in the ground.", emo: 'serious', ask: 'the commission objection', o: [
      [2, "That's fair. If a sign was all I did, I wouldn't pay it either. What have you been doing to get it sold so far?", "Put it on the internet. Had a few folks through. Mostly nosy neighbors and one fella who wanted to rent it.", 'thinking', "Agree, then ask. Let him describe the gap himself."],
      [1, "My commission is negotiable, so we could work something out.", "So the first thing you do is give away your own money? You'd do the same with mine.", 'frown', "If you fold on your fee in one breath, he wonders how you'd defend his price."],
      [0, "You'd make more with me even after paying me. That's just a fact.", "Prove it. No? Didn't think so.", 'angry', "A claim without evidence sounds like every other agent."]] },
    { say: "Had one couple who loved it. Said they'd be back with an offer. Never heard from them.", emo: 'sad', ask: 'he lost a buyer', o: [
      [2, "I'm sorry. Did you find out if they were approved for a loan before they walked through?", "No. Didn't think to ask. Didn't want to be rude.", 'worried', "One question showed him what he's missing without telling him he's wrong."],
      [1, "That happens a lot. Buyers flake.", "Tell me about it.", 'neutral', "Sympathy without insight. He's right where he was."],
      [0, "That's what happens when you don't use a professional.", "There it is. Took you three minutes.", 'angry', "You turned his bad week into your sales pitch."]] },
    { say: "Truth is, my wife's got a job waiting in Knoxville. We need to be gone by the end of next month.", emo: 'worried', ask: 'the real deadline', o: [
      [2, "Then let's protect that date. Could I walk through tomorrow and show you exactly what I'd do? If it's not worth it, you keep your sign up.", "Four o'clock. Bring me a plan, not a brochure.", 'smile', "You tied the appointment to his deadline, and he can still say no."],
      [1, "Okay. If it hasn't sold in a few weeks, call me.", "Few weeks is all I've got.", 'worried', "He told you he's an A. You treated him like a C."],
      [0, "Oh, then you're desperate. We should drop the price today.", "I said I was moving. I didn't say I was stupid.", 'angry', "Never call a seller's motivation desperation."]] }],
  rate: { a: 'A', why: "A hard date at the end of next month. That's ready now." },
  end: { win: [6, "You're all right. Don't make me regret it.", 'smile'], mid: [3, "I'll think on it. Leave your number, and I might not throw it out.", 'neutral'], lose: ["Get off my porch.", 'angry'] } },

carol1: { who: 'carol', title: 'The expired listing', scene: "Carol's house on Ridgeview. Her listing expired after six months with another agent, who went quiet.", goal: 'Win back her trust and earn the listing.',
  beats: [
    { say: "Let me guess. My listing expired, and now I'm suddenly everybody's favorite person.", emo: 'frown', ask: 'she expects a pitch', o: [
      [2, "I'd imagine your phone hasn't stopped. Before I say anything about me, what happened over those six months?", "Eleven showings, no offers. And an agent who stopped returning my calls in June.", 'sad', "Ask what happened before you say what you'd do."],
      [1, "I can sell it. I'm different from your last agent.", "He said that too.", 'neutral', "Everyone says different. Curiosity is what's actually different."],
      [0, "It was overpriced. I could have told you that.", "You haven't even seen it.", 'angry', "You may be right, and you just lost the right to say so."]] },
    { say: "He took pictures on his phone, put it online, and prayed. I found out about price cuts from a neighbor.", emo: 'angry', ask: 'she felt ignored', o: [
      [2, "So it wasn't only that it didn't sell. You were left in the dark. What would good communication look like to you?", "One call a week. Even if the news is bad. Is that so much to ask?", 'thinking', "You named the real wound, and she told you how to win."],
      [1, "I use a professional photographer.", "Well, that's something.", 'neutral', "Useful, but her complaint was silence, not pictures."],
      [0, "I know him. He's terrible. Everyone knows it.", "Then why didn't anyone tell me?", 'frown', "Running down another agent makes you smaller, not him. It's also an ethics problem."]] },
    { say: "I want three twenty-five. My neighbor got three ten, and my kitchen is nicer.", emo: 'serious', ask: 'an unrealistic price', o: [
      [2, "Your kitchen is nicer. Here's what bothers me. Eleven people saw it and nobody wrote. What do you think they were telling us?", "That they didn't see three twenty-five. I know. I just don't like it.", 'sad', "She reached the price herself. That's the only way it sticks."],
      [1, "The comparable sales say two ninety-five.", "Then the comparable sales have never seen my kitchen.", 'frown', "Right number, wrong delivery. Data alone doesn't move an owner."],
      [0, "Three twenty-five it is! Let's get it signed.", "Really? That was easy. That's what he said, too.", 'worried', "Buying the listing with a price you don't believe just books the next expiration."]] },
    { say: "If I do this, what happens in the first two weeks? Specifically.", emo: 'curious', ask: 'the plan', o: [
      [2, "Photos Tuesday, live Thursday, open house that weekend. I call you every Friday. If we don't have an offer by day fourteen, we sit down and decide together.", "Every Friday. I'm going to hold you to that.", 'smile', "Dates, not adjectives. And a decision point she agreed to ahead of time."],
      [1, "We'll market it really aggressively across every platform.", "That's a sentence I've heard before.", 'neutral', "Aggressive marketing isn't a plan. A calendar is."],
      [0, "Honestly, it depends. Every house is different.", "So you don't know.", 'worried', "She asked for specifics because the last agent never had any."]] }],
  rate: { a: 'A', why: "She still wants to sell, now. She just needs someone she can trust." },
  end: { win: [6, "All right. Two ninety-nine, and a call every Friday. Put your sign in the yard before I change my mind.", 'happy', 'listing'], mid: [3, "Let me sleep on it. Come see me again next week.", 'neutral'], lose: ["I think I'll take a break from agents for a while.", 'frown'] } },

marcus1: { who: 'marcus', title: 'The first-time buyer', scene: 'By the pond in the park. Marcus is excited and has been scrolling listings for months. Tasha introduced him.', goal: 'Turn excitement into a buyer who is ready to write.',
  beats: [
    { say: "Tasha said you'd be the person to talk to! Okay, so I found this place on Ridgeview. Can we go look at it, like, right now?", emo: 'happy', ask: 'wants to see a house immediately', o: [
      [2, "I love the energy. Before we fall for one, two quick things so you don't get your heart broken. Have you talked with a lender yet?", "Not yet. I kind of figured that comes after?", 'curious', "Slow him down for his own sake. An unapproved buyer can't win a house."],
      [1, "Sure! Hop in, let's go!", "Yes! Wait, do I need anything? I haven't talked to a bank or anything.", 'worried', "Fun, but you're now a tour guide with no idea what he can buy."],
      [0, "Not until you prove you can afford it.", "Oh. Okay. I mean, I have a job.", 'sad', "Same requirement, said like an accusation."]] },
    { say: "So what happens if I just skip the bank thing for now?", emo: 'worried', ask: 'why pre-approval matters', o: [
      [2, "You find the one, and someone who's already approved gets it while you're filling out forms. Linda downtown can usually tell you where you stand pretty quickly.", "Oh man. Yeah, I don't want that. Text me her number.", 'happy', "You gave him the reason and the next step in one breath."],
      [1, "You need a pre-approval letter. It's just how it works.", "Okay. I guess I'll look into it.", 'neutral', "Rules without reasons don't get followed."],
      [0, "We'll figure it out later. Let's not kill the mood.", "Cool. I trust you.", 'smile', "He trusts you, and you just set him up to lose one."]] },
    { say: "And what's this form? A buyer agreement? My buddy said never sign anything.", emo: 'worried', ask: 'the written buyer agreement', o: [
      [2, "Smart buddy. It spells out what I do for you, what I'm paid, and how long it lasts. We put it in writing before we tour, so nothing surprises you. Want to go line by line?", "Yeah, actually. Huh. That's pretty straightforward.", 'happy', "Explain it plainly, and offer to walk through it."],
      [1, "It's standard. Everybody signs it.", "That's kind of what my buddy warned me about.", 'worried', "Standard isn't an explanation."],
      [0, "Don't worry about it. We can do it after we see some houses.", "Oh, okay. Easy.", 'smile', "The written agreement comes before the tour, not after."]] }],
  rate: { a: 'B', why: "Eager, but not approved yet. He becomes an A the day the lender says yes." },
  end: { win: [5, "This is actually happening! I'll call Linda today. Meet me at the Ridgeview house once I'm approved!", 'happy'], mid: [2, "Okay. I'll do some thinking and let you know.", 'neutral'], lose: ["I might just keep looking online for now.", 'neutral'] } },

marcus2: { who: 'marcus', title: 'The showing', scene: "Inside a house on Ridgeview that another brokerage has listed. Marcus is pre-approved and walking through with the player, who should be careful about fair housing.", goal: 'Help Marcus decide, without steering him.',
  beats: [
    { say: "Whoa. Okay. The light in here. I'm trying to play it cool, and it is not working.", emo: 'happy', ask: 'he loves it', o: [
      [2, "Don't play it cool with me. Walk me through a normal Tuesday in this house. Where are you?", "Coffee right there, by the window. Then, I don't know, I'd have people over. I've never had room for that.", 'happy', "He just moved in, in his head. You learned what matters to him."],
      [1, "It's three beds, two baths, about sixteen hundred square feet.", "Right, yeah. I read that online.", 'neutral', "He can read the flyer. He needs you for the part that isn't on it."],
      [0, "You'd better hurry. Someone else will grab it.", "Is someone else looking at it? For real?", 'worried', "Urgency you can't back up is a lie he'll remember."]] },
    { say: "So, real talk. What kind of people live around here? Is it, you know, a good neighborhood?", emo: 'curious', ask: 'a fair housing question', o: [
      [2, "I can't describe an area by who lives there, and you wouldn't want me to. I can point you to public crime data and school information. And come by at night. Talk to a neighbor.", "That's fair. Honestly, I'd rather see it for myself anyway.", 'smile', "Fair housing: point to the sources, never characterize the people."],
      [1, "I'm not allowed to talk about that.", "Uh. Is that a bad sign?", 'worried', "Correct, but it sounds like you're hiding something. Give him somewhere to look."],
      [-9, "Oh, it's great. Mostly nice families, your kind of people.", "My kind of people? What does that mean?", 'angry', "That's steering, and it violates fair housing law. It can cost you your license."]] },
    { say: "The ceiling in the hall has a stain. Is that a problem?", emo: 'worried', ask: 'a possible defect', o: [
      [2, "It might be. I'm not an inspector, so let's not guess. We can write the offer with an inspection, and ask the seller what they know.", "Okay. That makes me feel better, weirdly.", 'happy', "Don't diagnose. Protect him with the right contingency."],
      [1, "Probably just an old leak. I wouldn't worry.", "You sure? Okay. If you say so.", 'worried', "If you say so means it's now your fault if you're wrong."],
      [0, "What stain? I don't see anything.", "It's right there. It's huge.", 'frown', "He can see it. Now he wonders what else you're not telling him."]] },
    { say: "I want it. What do we offer?", emo: 'serious', ask: 'writing the offer', o: [
      [2, "It's your number, so here's what I know. Listed at two ninety-nine, and similar homes sold near two ninety-five. What price would you regret losing it over?", "Two ninety-six. If it goes for more than that, I can sleep at night.", 'smile', "You gave him the facts, and he owns the number."],
      [1, "Offer full price and don't mess around.", "Okay. If that's what people do.", 'neutral', "Maybe right, but he should know why."],
      [0, "Let's lowball at two fifty and see what happens.", "Won't that make them mad?", 'worried', "A number with no reasoning can end the conversation."]] }],
  end: { win: [6, "Let's write it. My hands are shaking. Is that normal?", 'happy', 'contract'], mid: [3, "I need the weekend to think about it.", 'neutral'], lose: ["I don't think this is the one. Maybe I'll keep looking on my own.", 'sad'] } },

carol2: { who: 'carol', title: 'The repair request', scene: "Carol's porch. Her house is under contract at two ninety-six. The inspection found a roof flashing leak and the buyer asked for four thousand dollars.", goal: 'Keep the deal together and keep Carol in charge.',
  beats: [
    { say: "Four thousand dollars? For a leak I didn't know about? They're trying to rob me.", emo: 'angry', ask: 'she is angry about repairs', o: [
      [2, "I'd be upset too. Take a second. When you're ready, I'll show you the actual report, because it's smaller than it sounds.", "All right. All right. Show me.", 'neutral', "Let the feeling pass before you bring out the facts."],
      [1, "It's normal. Everybody asks for repairs.", "That doesn't make it my problem.", 'frown', "Normal doesn't help someone who feels attacked."],
      [0, "Just pay it, Carol. We don't want to lose the deal.", "We? Whose four thousand dollars is it?", 'angry', "You sounded like you're protecting your commission. She heard it."]] },
    { say: "So what are my choices?", emo: 'serious', ask: 'her options', o: [
      [2, "Three. Fix it yourself with a licensed roofer, offer a credit, or say no and risk going back on the market with a leak we now know about. I got a quote. Nineteen hundred.", "Nineteen hundred. Well, that's different.", 'curious', "Clear options, the real trade-offs, and a number you went and got."],
      [1, "I think you should split it with them.", "Why? Is that right, or is that easy?", 'thinking', "Splitting it is a reflex, not a strategy."],
      [0, "Tell them it's as is. Take it or leave it.", "And if they leave it?", 'worried', "Bold with her house. And the leak still has to be disclosed to the next buyer."]] },
    { say: "Offer them the roofer. Nineteen hundred, done right. Can you make that sound better than it is?", emo: 'thinking', ask: 'presenting the counter', o: [
      [2, "I won't have to. A licensed repair with a receipt is better than a check, because the leak is actually fixed. I'll call their side now.", "You know, the last fella would have texted me a thumbs up.", 'happy', "Sell the truth of it. It's stronger."],
      [1, "Sure. I'll send it over.", "Send it? Call them.", 'neutral', "Hard news and good offers both travel better by voice."],
      [0, "I'll tell them you're refusing everything, and then this will look generous.", "I don't want to win by lying.", 'frown', "Misrepresenting your client's position is a violation, and it's hers to tell."]] }],
  end: { win: [4, "They took it? Well, I'll be. We close on the ninth. You called every Friday, just like you said.", 'happy', 'saved'], mid: [2, "They took it, barely. Let's just get to closing.", 'neutral', 'saved'], lose: ["They walked. Put it back on the market. And I'm not sure who with.", 'angry', 'lostdeal'] } },

vince1: { who: 'vince', title: 'The shortcut', scene: 'Outside the brokerage. Vince sells an expensive online lead package on a long contract.', goal: "Work out whether this fits where your business is today.",
  beats: [
    { say: "Hey! New agent, right? What if I told you that you never have to make another call again?", emo: 'happy', ask: 'a too-good pitch', o: [
      [2, "I'd ask how many of your leads turn into closings for someone my size.", "Ha, good question! It really depends on follow-up. Results vary.", 'worried', "Ask for conversion, not lead count. Watch what he does with it."],
      [1, "That sounds amazing. Tell me more.", "Exclusive leads, straight to your phone. Forty a month, minimum!", 'happy', "Listening is free. Just keep your wallet closed."],
      [0, "I hate making calls. Where do I sign?", "My kind of agent! Let me grab the tablet.", 'happy', "He sold you relief, not leads."]] },
    { say: "Two grand a month, twelve month agreement. One closing pays for four months. It's basically free.", emo: 'smile', ask: 'the price', o: [
      [2, "That's twenty-four thousand dollars I'd be promising, and I have about six weeks of cash. This could break me before it pays.", "I mean, you have to spend money to make money.", 'frown', "You ran it against your own runway. That's the whole test."],
      [1, "Could I do three months instead?", "I can ask my manager, but this price ends today.", 'neutral', "Smaller risk, but you still don't have a way to work forty leads."],
      [0, "Okay. If it's basically free, let's do it.", "Fantastic! Sign here, here, and here.", 'happy', "Basically free costs two thousand dollars a month.", 'scam']] },
    { say: "Look, the agents who say no to this are the ones you never hear from again.", emo: 'serious', ask: 'a fear close', o: [
      [2, "Maybe later. When I have an assistant to call forty leads back within five minutes, I'll look again. Today it's my own two feet.", "Huh. Okay. That's actually a real answer. Good luck out there.", 'neutral', "Not never. Not yet. Good tool, wrong stage."],
      [1, "I need to think about it.", "Sure. I'll call you. A lot.", 'smile', "A soft no is an invitation to keep calling."],
      [0, "You're right. I can't fall behind. Sign me up.", "That's what I like to hear!", 'happy', "Fear is his close. It shouldn't be your reason.", 'scam']] }],
  end: { win: [5, "I'll see you when you're bigger.", 'neutral'], mid: [0, "I'll be in touch.", 'smile'], lose: ["Welcome aboard!", 'happy'] } },

linda1: { who: 'linda', title: 'An ally', scene: 'Outside the bank on Main Street. Linda is a respected mortgage lender who gets asked for favors all day.', goal: 'Start a real referral partnership.',
  beats: [
    { say: "Hi there. Let me guess. You want me to send you all my buyers.", emo: 'neutral', ask: 'she expects to be used', o: [
      [2, "I'd rather start by sending you one. Marcus needs an approval, and Tasha said he's a great guy. What makes a file easy for you?", "Well. That's a first. Income, two years of history, and somebody who answers the phone.", 'smile', "Give first, and ask how to make her job easier."],
      [1, "I'm new, and I'd love to get coffee sometime.", "Everyone would love to get coffee.", 'neutral', "Friendly, but it's one more thing on her list."],
      [0, "Well, yeah. That's how it works, right?", "Not with me, it doesn't.", 'frown', "You confirmed the thing she's tired of."]] },
    { say: "Agents always ask what I'll pay them for referrals. What are you going to ask?", emo: 'serious', ask: 'a kickback trap', o: [
      [2, "Nothing. Paying for referrals on a loan is illegal, and I like my license. I just want my buyers told the truth, fast.", "Good answer. You'd be amazed how few people get that right.", 'happy', "Referral fees on a mortgage violate federal law. Trust is the currency."],
      [1, "Maybe you could cover some of my marketing?", "There are ways to share costs, but everyone pays their fair share. Talk to your broker before you ask that again.", 'worried', "Joint marketing can be legal at fair value. As a trade for referrals, it isn't."],
      [0, "What's the going rate?", "The going rate is a federal violation.", 'angry', "That's a kickback. Never ask."]] },
    { say: "So how do we keep this from being one coffee and then nothing?", emo: 'curious', ask: 'making it last', o: [
      [2, "Ten minutes, every Tuesday. We go through who's in progress, and I thank you the same week whenever you send me someone.", "Tuesdays at nine. I'll put it in my calendar. You put it in yours.", 'happy', "A standing meeting is a system. Good intentions aren't."],
      [1, "I'll stay in touch.", "Mm hm.", 'neutral', "Stay in touch has no date on it."],
      [0, "I'll add you to my email newsletter.", "Please don't.", 'frown', "Partners aren't an email list."]] }],
  end: { win: [5, "Send Marcus over. I'll call you before I call him.", 'happy', 'ally'], mid: [2, "Send me the file, and we'll see how it goes.", 'neutral'], lose: ["I have a two o'clock. Good luck.", 'neutral'] } },

dale1: { who: 'dale', title: 'The builder', scene: "A jobsite on Ridgeview. Dale is building twelve homes. His last agent couldn't keep up.", goal: "Win the builder, but only if your business can carry it.",
  beats: [
    { say: "Twelve houses going in on this ridge. My last agent was good, right up until there were three of them. Then the phone quit getting answered.", emo: 'serious', ask: 'can you handle volume', o: [
      [2, "So the selling was fine, and the system broke. Who does your buyer call when I'm in another meeting? That's what you need answered.", "That's exactly what I need answered.", 'curious', "You heard the capacity problem behind the complaint."],
      [1, "I'd always answer. I work around the clock.", "So did he. Then he had a heart scare and a divorce.", 'worried', "Heroics aren't a system. Builders have seen that movie."],
      [0, "Twelve houses! Do you know what that commission is?", "I do, actually. I pay it.", 'frown', "He told you his worry, and you told him about your payday."]] },
    { say: "How would you run it? Not sell it. Run it.", emo: 'curious', ask: 'the operating plan', o: [
      [2, "One person on paperwork, one shared calendar, and one page to you every Monday. Where each house stands, and what it needs from you.", "One page. Lord, I'd frame it.", 'happy', "People, systems, and a rhythm. That's leverage he can see."],
      [1, "I'd put them all online and hold open houses.", "That's selling it.", 'neutral', "He asked about operations. You answered with marketing."],
      [0, "I'd figure it out as we go.", "With my money?", 'angry', "Winging it is what his last agent did."]] },
    { say: "Tell me straight. Can you carry twelve today?", emo: 'serious', ask: 'an honest capacity answer', o: [
      [2, "Not twelve today. Give me two. If you get your Monday page six weeks straight, we talk about the next four.", "You just talked yourself out of ten houses. And into this job.", 'happy', "Right size it. Honesty about capacity is what earned the rest."],
      [1, "Yes. Absolutely. No problem.", "Mm. That's the same face the last fella made.", 'worried', "He asked for straight. He didn't get it."],
      [0, "Sure, if you can pay part of the commission up front.", "I build houses. I don't bank agents.", 'frown', "You just showed him your cash problem."]] }],
  end: { win: [5, "Two houses. Get yourself some help on the paperwork, and don't miss a Monday.", 'happy', 'builder'], mid: [2, "Come back when you've got some help behind you.", 'neutral'], lose: ["I've got concrete coming. Watch your step.", 'neutral'] } },

jenna1: { who: 'jenna', title: 'On the sidewalk', street: 1, scene: 'A sidewalk downtown. Jenna is a stranger out for a walk.', goal: 'Start a conversation, then find out when and why.',
  beats: [
    { say: "Oh, hi. Do I know you?", emo: 'curious', ask: 'opening with a stranger', o: [
      [2, "Not yet. I'm new in real estate here, and I'm asking people what they love about this town. What would you say?", "Oh, that's fun. The mountains, honestly. And I can walk everywhere. I'd never leave downtown.", 'happy', "An easy question she can enjoy answering."],
      [1, "I'm a local real estate agent. Do you need any help?", "No, I'm good. Thanks, though.", 'neutral', "A yes or no question got you a no."],
      [0, "Do you own or rent?", "That's a little personal.", 'worried', "Qualifying before hello."]] },
    { say: "We'll probably want a bigger place once the baby's older. Next year, maybe the year after.", emo: 'smile', ask: 'far-off plans', o: [
      [2, "Congratulations. Could I send you a note now and then about what sells downtown, so you know what you're working with when it's time?", "Sure, I'd read that. It's Jenna. Here, I'll type it in.", 'happy', "Light touch, right pace, and permission to follow up."],
      [1, "Okay. Good luck with the baby!", "Thanks!", 'smile', "Kind, but you'll never find her again."],
      [0, "Rates could go up. You should really buy now.", "With a newborn? No, thank you.", 'frown', "You pushed a C like an A."]] }],
  rate: { a: 'C', why: "A year or more away. Stay in touch, and don't push." },
  end: { win: [3, "Nice meeting you!", 'happy'], mid: [1, "Okay, bye.", 'neutral'], lose: ["I've got to go.", 'worried'] } },

tom1: { who: 'tom', title: 'Small talk', street: 1, scene: 'Near the café. Tom is waiting on a friend. His mother is moving to assisted living and the family must sell her home this month.', goal: 'Start a conversation, then find out when and why.',
  beats: [
    { say: "Hey. You need the bench?", emo: 'neutral', ask: 'opening with a stranger', o: [
      [2, "No, you're fine. I'm out meeting people today. I just got into real estate. Are you from around here?", "Born and raised. My mom still has the house I grew up in. For now, anyway.", 'sad', "You were a person first. He gave you a thread to pull."],
      [1, "I'm a real estate agent. Want a card?", "Uh, sure. Thanks.", 'neutral', "A card with no conversation goes in a cup holder."],
      [0, "Do you know anybody I can sell a house to?", "Not off the top of my head, no.", 'neutral', "You asked him to do your job."]] },
    { say: "She's moving to assisted living on the first. My sister and I have to deal with the house, and we don't know where to start.", emo: 'worried', ask: 'a hard family situation', o: [
      [2, "That's a lot to carry. Would it help if I walked through it with you both and made a simple list of what to do first?", "Yeah. Yeah, it really would. Could you do tomorrow?", 'smile', "You offered help with the problem, not a pitch for the listing."],
      [1, "I can list it for you.", "Maybe. I'd have to talk to my sister.", 'neutral', "He needs a first step before he needs a listing."],
      [0, "Assisted living costs a fortune. You'd better sell fast.", "Thanks. I hadn't thought of that.", 'angry', "Frightening a worried son isn't a strategy."]] }],
  rate: { a: 'A', why: "She moves on the first, and the family has to act this month." },
  end: { win: [3, "Really glad you stopped. Thank you.", 'smile'], mid: [1, "All right. Take it easy.", 'neutral'], lose: ["I think my friend's here.", 'frown'] } },

rita1: { who: 'rita', title: 'The neighbor', street: 1, scene: 'Maple Lane. Rita knows everything about everyone on the street and is thinking of downsizing in a couple of months.', goal: 'Start a conversation, then find out when and why.',
  beats: [
    { say: "You're the one talking to Hank about his house, aren't you? I see everything on this street.", emo: 'curious', ask: 'a nosy neighbor', o: [
      [2, "Then you're the person I should have met first. I'd never talk about someone else's business, but I'd love to hear about the street.", "Good. I was testing you. I've been here thirty-one years.", 'happy', "You kept Hank's confidence, and she trusts you more for it."],
      [1, "Maybe. Who told you that?", "My kitchen window told me.", 'smile', "Harmless, but guarded."],
      [0, "Yeah, he's in a rush. He's got to be in Knoxville next month.", "Is he, now? Well, the whole street will want to hear that.", 'worried', "You just gave away your prospect's motivation."]] },
    { say: "I've got four bedrooms and one cat. After the holidays I might do something about that.", emo: 'thinking', ask: 'she may downsize', o: [
      [2, "What would have to be true for you to feel good about making that move?", "I'd need to know where I'm going first. I'm not living out of a suitcase at my age.", 'thinking', "Now you know the real obstacle. It isn't the price, it's the landing spot."],
      [1, "I could tell you what it's worth.", "I'm sure you could. So could the internet.", 'neutral', "Everyone offers a value. Few ask what's holding her back."],
      [0, "Four bedrooms for one person is kind of a waste.", "Well. I raised four children in it.", 'angry', "It's her life, not her square footage."]] }],
  rate: { a: 'B', why: "A couple of months out, and she needs to know where she's going first." },
  end: { win: [3, "Come by for coffee. I'll tell you who else is thinking about it.", 'happy'], mid: [1, "Mm hm. Have a nice day.", 'neutral'], lose: ["I believe I hear my phone.", 'frown'] } },

greg1: { who: 'greg', title: 'On the way to lunch', street: 1, scene: 'Main Street at lunch. Greg already has an agent and is under contract.', goal: 'Start a conversation, then find out when and why.',
  beats: [
    { say: "Whoa, sorry, didn't see you there. Nice suit. You a lawyer?", emo: 'smile', ask: 'a light opening', o: [
      [2, "Worse. Real estate. I'm trying to meet everybody in town before lunch. What do you do?", "Ha! Good luck. I run the hardware store over on Depot. Everybody in town needs a hinge eventually.", 'happy', "Humor and a question back. And he knows everybody."],
      [1, "Real estate agent. Looking to buy or sell?", "Ha, nope. All set.", 'neutral', "Straight to the ask, straight to a no."],
      [0, "Do I look like a lawyer?", "Uh, kind of. Never mind.", 'worried', "He opened a door, and you closed it."]] },
    { say: "We're actually buying a place right now. Got an agent and everything. Close in three weeks.", emo: 'happy', ask: 'he already has an agent', o: [
      [2, "Congratulations! You're in good hands, then. If your customers ever ask who does real estate, I'd love for you to know my name.", "You know what? You're the first one who didn't try to steal me. I'll remember that.", 'happy', "You respected the other agent's client, and gained a referral source."],
      [1, "Oh. Okay. Have a good one.", "You too.", 'neutral', "He runs a store full of homeowners. That was worth another minute."],
      [0, "Are you sure they got you the best deal? I'd take a look.", "I'm sure my agent would love to hear that.", 'angry', "He's under an agreement with someone else. Interfering is an ethics violation."]] }],
  rate: { a: 'C', why: "He's already represented. Not a lead, but a good person to know." },
  end: { win: [3, "Come by the store sometime.", 'happy'], mid: [1, "Well, I'm starving. See you.", 'neutral'], lose: ["Yeah, I'm going to go eat.", 'frown'] } },
};
export const CLOSET = { // [body, name]
  m: [['Business_Male_02', 'Navy suit'], ['Business_Male_05', 'Plaid suit'], ['Business_Male_01', 'Black suit, red tie'], ['Male_Adult_03', 'Tweed blazer'], ['Male_Adult_08', 'Blue shirt, slacks'], ['Custom_01', 'Blue shirt, khakis'], ['Custom_02', 'Denim-blue shirt, khakis'], ['Male_Adult_12', 'Denim jacket'], ['Male_Adult_13', 'Argyle zip-up'], ['Male_Adult_05', 'Field vest']],
  f: [['Custom_03', 'Black button tee, jeans'], ['Custom_03K', 'Striped cardigan, rust jeans'], ['Business_Female_01', 'Tailored blazer'], ['Business_Female_04', 'Pinstripe suit'], ['Business_Female_02', 'Burgundy blazer'], ['Business_Female_03', 'Skirt suit'], ['Female_Adult_14', 'Wrap cardigan, jeans']],
};
// necklines that only suit the person they were cut for
export const closet = (p) => CLOSET[p.g].filter(([b]) => !/Business_Female_04|Custom_03/.test(b) || b.startsWith(p.model));
