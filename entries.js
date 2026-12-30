/* ==========================================================================
   CONTENT — the only part you edit routinely.
   Each entry is one piece of media that may demonstrate several concepts.
     media          one of:
                      {kind:"youtube", videoId:"", start:0}
                      {kind:"image",   src:"", alt:"", credit:""}
                      {kind:"audio",   src:"", credit:""}
                    empty means it is still in the queue; src must be on ALLOWED
     surface        what a viewer sees; must not name any concept
     prompt         the question to put to a class before revealing
     concepts[]     one or more: name / area / verdict / explanation
     verdict        "accurate" | "overstated" | "myth"
     note           content advisory, shown above the player
   ========================================================================== */
window.ENTRIES = [

/* ---------- clips sourced and verified ---------- */
{
  source:{title:"Selective attention test", kind:"Web video, Daniel Simons", detail:"The original awareness test, 1999"},
  media:{kind:"youtube", videoId:"vJG698U2Mvo", start:0}, module:"Attention", watchFirst:true,
  surface:"You are asked to count how many times the players in white pass the ball. Count them properly. The number is the task.",
  prompt:"Did everyone get the same number?",
  concepts:[
    {name:"Inattentional blindness", area:"attention", verdict:"accurate",
     explanation:"Roughly half of viewers do not see the gorilla walk into frame, beat its chest and leave. Not blurred, not dim — absent. Committing attention to the counting task leaves it unprocessed at the level awareness requires."},
    {name:"The illusion of attention", area:"meta", verdict:"accurate",
     explanation:"The second finding is the reaction. People who missed it are often certain nothing was there, and some ask whether the video was swapped. We badly overestimate how much of a scene we take in, and there is no inward signal marking what went unprocessed, so missing something feels exactly like nothing having been there."}
  ],
  tags:["classic","funny","attention"]
},
{
  source:{title:"Try the McGurk effect", kind:"Television documentary, BBC Two", detail:"Horizon: Is Seeing Believing?"},
  media:{videoId:"G-lN8vWm3m0", start:0}, module:"Sensation & perception",
  surface:"A man repeats one syllable over and over. Watch his mouth and you clearly hear one sound. Close your eyes and you clearly hear a different one. Open them and it changes straight back.",
  prompt:"Try it with your eyes shut, then open. Which sense is lying, and how would you tell?",
  concepts:[
    {name:"Audiovisual integration in speech", area:"perception", verdict:"accurate",
     explanation:"Audiovisual integration is the combining of what you hear with what you see into a single experience. Here a voice says one syllable while the mouth appears to say another, a demonstration known as the McGurk effect. The audio never changes; the mouth does, and what you hear is the merged result. Not everyone gets it: some people hear the blend almost every time, others rarely or never. For those who do, hearing is plainly not a separate channel that happens to sit near your eyes."},
    {name:"Cognitive impenetrability", area:"perception", verdict:"accurate",
     explanation:"Cognitive impenetrability is the idea that some perceptual processes are sealed off from what you know and believe. Knowing exactly how this trick works does not switch it off, which is just what the idea predicts, and it is a much stronger claim than 'illusions are fun'. Researchers still argue over how much of perception is sealed off in this way."}
  ],
  tags:["classic","unbreakable","speech"]
},
{
  source:{title:"The Colour Changing Card Trick", kind:"Web video, Richard Wiseman", detail:"Quirkology, filmed in a single take"},
  media:{kind:"youtube", videoId:"v3iPrBrGSJM", start:0}, module:"Attention", watchFirst:true,
  surface:"A magician asks you to pick a card and keep your eyes on it, then explains how the trick was done.",
  prompt:"Could you perform that trick now, knowing the method?",
  concepts:[
    {name:"Change blindness", area:"attention", verdict:"accurate",
     explanation:"The tablecloth, the backdrop and both performers' clothing change colour mid-shot, in one continuous take, and almost nobody notices. Without attention pointed at an object, a change to it usually reaches no level you can report, even when your eyes have been on it the whole time."},
    {name:"Misdirection as applied attention research", area:"attention", verdict:"accurate",
     explanation:"Stage magic worked this out centuries before psychology did. The instruction to watch the card is the entire method: attention is a budget, and a magician's job is to get you to spend it somewhere convenient."}
  ],
  tags:["classic","funny","magic"]
},

/* ---------- described, awaiting a verified clip ---------- */
{
  source:{title:"The Dress", kind:"Viral photograph, 2015", detail:"BBC News on the week nobody could agree"},
  media:{kind:"youtube", videoId:"kc1GjIAFdMA", start:0}, module:"Sensation & perception",
  surface:"A photo of a dress splits the internet in half. One group sees blue and black, the other white and gold, and neither can believe the other is being serious.",
  prompt:"Take a show of hands. Then ask the two camps to convince each other.",
  concepts:[
    {name:"Colour constancy", area:"perception", verdict:"accurate",
     explanation:"Your visual system never reports raw wavelength. It silently guesses the light source and subtracts it. Assume shadow and you subtract blue, leaving white and gold; assume warm indoor light and you subtract yellow, leaving blue and black. Same photo, different unconscious assumption."},
    {name:"Naive realism", area:"social", verdict:"accurate",
     explanation:"The argument was more interesting than the illusion. Each side assumed the other was lying, because we treat our own perception as a neutral window rather than one construction among several. That assumption does a lot of work in disagreements far less trivial than this."}
  ],
  tags:["viral","classic","illumination"]
},
{
  source:{title:"Yanny or Laurel", kind:"Viral audio clip, 2018", detail:"The recording as the Guardian carried it"},
  media:{kind:"youtube", videoId:"7X_WvGAhMlQ", start:0}, module:"Sensation & perception",
  surface:"One short recording. Half the room hears one name, half hears a completely different one, and reading the other word on screen can make yours switch mid-listen.",
  prompt:"Which did you hear first? Now look at the other word and listen again.",
  concepts:[
    {name:"Perceptual ambiguity", area:"perception", verdict:"accurate",
     explanation:"The recording came from a dictionary site, where it was a reading of the word laurel, so there is a fact about what was said. What there is no fact about is what you hear. The acoustic energy genuinely supports both readings, and which one reaches you depends on how much high-frequency information your ears and your speakers pass along."},
    {name:"Top-down processing", area:"perception", verdict:"accurate",
     explanation:"Top-down processing is when what you already know or expect shapes what you perceive; bottom-up processing is the part driven by the signal itself. Show someone the written word and their hearing often flips to match. The sound has not changed, only the expectation, so what you expect becomes part of what you sense rather than what you conclude afterwards."}
  ],
  tags:["viral","audio","expectation"]
},
{
  source:{title:"Transport for London awareness advert", kind:"Public safety advert", detail:"Count the passes; watch for the bear"},
  media:{kind:"youtube", videoId:"e5zGeHAv9VA", start:0}, module:"Attention", watchFirst:true,
  surface:"A road safety advert opens with an instruction: count the passes made by the team in white.",
  prompt:"The advert has a point to make about drivers and cyclists. Does what you just watched earn it?",
  concepts:[
    {name:"Inattentional blindness in the wild", area:"attention", verdict:"accurate",
     explanation:"The same effect as the gorilla, repurposed as road safety messaging: a driver scanning for cars can genuinely fail to see a cyclist, because looking and seeing come apart. Whether a laboratory result should be pushed quite this far into road safety policy is a fair question, and the advert is worth arguing with."}
  ],
  tags:["road safety","funny","applied"]
},
{
  source:{title:"Key & Peele", kind:"Television sketch comedy", detail:"How Not to Remember Where You Parked Your Car"},
  media:{kind:"youtube", videoId:"m0FMk2zUHA0", start:0}, module:"Memory",
  surface:"Two friends park in a garage and invent a phrase so they can find the car again. The phrase works. Then they keep walking, and every turn adds another piece, until the thing they have to remember is far longer and far stranger than a parking space.",
  prompt:"At exactly which point did this stop being worth doing?",
  concepts:[
    {name:"Elaborative encoding", area:"memory", verdict:"accurate",
     explanation:"Elaborative encoding is linking something new to things you already know, so that it means something to you. The opening move is real and it works. An arbitrary label like H5 is nearly impossible to hold, so binding it to something meaningful and vivid — a high five — gives you a retrieval path that a bare code does not have. It is the same machinery behind the memory palace, and it works on anything arbitrary: a locker combination, a shopping list, a new language."},
    {name:"Retrieval cues", area:"memory", verdict:"accurate",
     explanation:"A retrieval cue is anything that helps bring a stored memory back to mind: a word, a place, a ridiculous phrase. The best ones are distinctive, pointing to one memory rather than many. And here is where the sketch turns into an argument, because a cue also has to cost less than what it retrieves. Every addition makes the cue more distinctive and also more expensive, until you are carrying an elaborate performance in order to retrieve one short fact. A mnemonic is a trade, and past a certain point you have simply exchanged one memory problem for a bigger one."}
  ],
  tags:["funny","sketch","study skills"]
},
{
  source:{title:"Sherlock", kind:"Television drama, BBC", detail:"The Hounds of Baskerville, working out what HOUND stands for"},
  media:{kind:"youtube", videoId:"0FSKTndbwVo", start:0}, module:"Memory",
  surface:"Sherlock goes still in the middle of a conversation, shuts the room out, and words begin appearing around him. He sorts through them at speed and comes back with the answer.",
  prompt:"Is this a real technique, an invented one, or a real one filmed dishonestly?",
  concepts:[
    {name:"Method of loci", area:"memory", verdict:"overstated",
     explanation:"The technique the show is gesturing at is real and ancient: bind each item to a place along a familiar route, then walk the route to recall them. Competitive memory athletes genuinely use it. What appears on screen is a loose version of it, closer to free association than to a route through a building. What the show exaggerates is speed and reliability. Building one that holds up takes sustained practice, and competitors train for a long time before it looks anything like effortless."},
    {name:"Elaborative encoding", area:"memory", verdict:"accurate",
     explanation:"Why it works is the interesting part. Spatial memory is unusually durable, so turning a flat list into a route through a place you already know gives each item several ways back instead of one. Anyone can learn it. It simply takes longer to build than the show lets on."}
  ],
  tags:["technique","study skills","television"]
},
{
  source:{title:"The Empire Strikes Back", kind:"Film, 1980", detail:"The Cloud City duel, and the line everybody misquotes"},
  media:{kind:"youtube", videoId:"GLheiLGZ1k8", start:0}, module:"Memory",
  surface:"A duel on a walkway, a revelation, and one of the most quoted lines in film. Watch what Vader actually says. Most people are certain it begins with the word Luke. It does not.",
  prompt:"Write down the line as you remember it before you press play.",
  concepts:[
    {name:"Memory as a recording", area:"memory", verdict:"myth",
     explanation:"Nothing is stored and replayed. Each recollection is rebuilt from the gist plus what you would expect, which is why the rebuilt version can be wrong in ways that feel seamless. Adding Luke makes the line make sense on its own, so it gets inserted on the way out."},
    {name:"Schemas and reconstructive memory", area:"memory", verdict:"accurate",
     explanation:"A schema is your general knowledge of how a kind of thing usually goes, and memory uses it to fill gaps. The same thing seems to happen to images. Many people remember the Monopoly man with a monocle he does not wear, and the usual explanation is that one fits the top-hat-and-cane pattern so neatly. Schemas do not account for every shared false memory of this kind, but where they do the filling is silent, and it feels identical to remembering."},
    {name:"Confidence and accuracy come apart", area:"meta", verdict:"accurate",
     explanation:"People who misremember the line are usually just as sure as people who have it right. Feeling certain is not nothing — under good conditions confidence does track accuracy — but it is a much weaker guide than it feels like from the inside, and rehearsing a memory raises the confidence without touching whether it is correct."}
  ],
  tags:["funny","viral","false memory"]
},
{
  source:{title:"Memento", kind:"Film, 2000", detail:"Leonard's tattoos and Polaroids"},
  media:{kind:"youtube", videoId:"XSSwl1ousyM", start:0}, module:"Memory",
  surface:"A man cannot form new memories. He keeps his life in tattoos, photographs and notes, and the film's reversed structure puts you in his position.",
  prompt:"List everything the film gets right before listing what it gets wrong.",
  concepts:[
    {name:"Anterograde amnesia", area:"memory", verdict:"accurate",
     explanation:"Unusually faithful. Memories from before the injury survive, new facts and events do not stick, and the deficit is specific rather than a general loss of intelligence."},
    {name:"Procedural and declarative memory dissociate", area:"memory", verdict:"accurate",
     explanation:"He still improves at things through repetition while being unable to remember practising. Two separate systems, and damage to one can leave the other untouched, which is why memory is better thought of as several things than as one."}
  ],
  tags:["film","accurate","serious"]
},
{
  source:{title:"Finding Nemo", kind:"Film, 2003", detail:"Dory introduces herself and explains her condition"},
  media:{kind:"youtube", videoId:"mRUuIRWwOIY", start:0}, module:"Memory",
  surface:"A fish cheerfully explains that she suffers from short-term memory loss. It runs in her family. She loses the thread of the conversation while she is still having it.",
  prompt:"She names her own condition. Is the name right?",
  concepts:[
    {name:"'Short term memory loss', as films use the phrase", area:"memory", verdict:"myth",
     explanation:"Short-term memory holds a handful of items for a few seconds. That is not what has failed here, and on screen the phrase almost always means something else. The 2004 film 50 First Dates makes the same mistake on a grander scale, with a memory that wipes clean every midnight; real amnesia does not run to a schedule."},
    {name:"Failure of consolidation", area:"memory", verdict:"accurate",
     explanation:"Her actual problem is close to the opposite of what she calls it: nothing new reaches long-term storage. The short-term system is working fine, which is why she can follow a sentence at all."}
  ],
  tags:["funny","film","common error"]
},
{
  source:{title:"Seinfeld", kind:"Television comedy, 1995", detail:"The Soup Nazi, series 7: Elaine orders soup"},
  media:{kind:"youtube", videoId:"ryNxl-lpOME", start:0}, module:"Knowledge",
  surface:"A soup stand has a strict way of ordering, and the regulars follow it to the letter. Elaine strolls up, leans on the counter, chats to the owner and takes her time choosing. She leaves with no soup and a ban for a year.",
  prompt:"Write down every step of buying lunch at a counter, in order. Who taught you them?",
  concepts:[
    {name:"Scripts", area:"knowledge", verdict:"accurate",
     explanation:"A script is your stored knowledge of how a familiar kind of event usually goes: who is there, what happens and in what order. The textbook example is a restaurant: go in, order, eat, pay, leave. Because the script does the work you rarely notice you are following one until it fails. Elaine brings the ordinary version, in which a bit of small talk and a moment's dithering are harmless. This counter runs on a much stricter one. She has been warned about that, and goes with the usual one anyway."},
    {name:"Memory for scripted events", area:"memory", verdict:"accurate",
     explanation:"Memory for scripted events is shaped by the script as well as by what happened. People who read about a routine activity often think they were told about ordinary steps that were never mentioned, because the script supplies them. Departures from the script that affect what someone is trying to do tend to be remembered better than the routine steps. Describe this scene tomorrow and the ban will be there. Whether anybody was seen paying is a better question."}
  ],
  tags:["funny","sitcom","food"]
},
{
  source:{title:"The Late Show with Stephen Colbert", kind:"Television talk show, 2018", detail:"The workout with Ruth Bader Ginsburg, and her ruling on hot dogs"},
  media:{kind:"youtube", videoId:"0oBodJHX1Vg", start:158}, module:"Knowledge",
  surface:"A talk show host joins a Supreme Court justice in her eighties for her gym session, and struggles. Along the way he asks her to settle whether a hot dog is a sandwich. She makes him say what a sandwich is first, and then rules on his answer.",
  prompt:"Define a sandwich so that everything you would call one is in and everything else is out.",
  concepts:[
    {name:"Fuzzy category boundaries", area:"knowledge", verdict:"accurate",
     explanation:"A category has a fuzzy boundary when there is no sharp line between what belongs in it and what does not. The older, classical view said a category works like a definition: a set of features that every member has and nothing else does. That is the approach taken in the gym. Colbert's rule is roughly two pieces of bread with a filling, but a sub roll is not split all the way through and still counts, and once that is allowed the hot dog follows. Many everyday categories resist being pinned down like this. Asked about borderline cases twice, weeks apart, people do not always give the same answer."},
    {name:"Prototypes", area:"knowledge", verdict:"accurate",
     explanation:"A prototype is your idea of the most typical member of a category, and prototype theory says you judge other things by how closely they resemble it. People rate a robin as a better example of a bird than a penguin, though both are birds. The hot dog may be the penguin of sandwiches: enough of the right features to argue its way in, not enough to be the first one you think of. Prototypes are not the only account. Exemplar theories say you compare things with particular examples you remember, rather than with one typical case."}
  ],
  tags:["funny","talk show","food"]
},
{
  source:{title:"The Two Ronnies", kind:"Television sketch comedy, BBC", detail:"The hardware shop sketch, usually known as Four Candles"},
  media:{kind:"youtube", videoId:"CNTM9iM1eVw", start:0}, module:"Language",
  surface:"A man walks into a hardware shop with a list and asks for four candles. The shopkeeper puts four candles on the counter. That is not what he asked for. Nearly every item after that goes the same way, and the shopkeeper's patience goes with it.",
  prompt:"Neither man says anything wrong. So whose mistake is it?",
  concepts:[
    {name:"Speech segmentation", area:"language", verdict:"accurate",
     explanation:"Speech segmentation is how a listener splits a continuous run of sound into separate words. The gaps you hear between words are mostly not there in the sound; you put them in, using what you know about the language and the situation. Drop the h from fork handles and it comes out almost exactly like four candles, so the same sounds can be cut in two places. In a shop that sells candles, the shopkeeper's cut is perfectly sensible."},
    {name:"Lexical ambiguity", area:"language", verdict:"accurate",
     explanation:"Lexical ambiguity is when one word, or one spoken sound, has more than one meaning. Ask for plugs and you might want the bath kind or the electrical kind; ask for hose and you might be heard asking for hoes. This happens constantly in ordinary talk, and context usually settles it so quickly that you never notice there was a choice. The sketch works by taking away just enough context for the choice to show."}
  ],
  tags:["funny","sketch","wordplay"]
},
{
  source:{title:"Taskmaster", kind:"Television comedy game show", detail:"Series 2, episode 1: three exercise balls, a yoga mat and a hill"},
  media:{kind:"youtube", videoId:"gznDGyNiDlg", start:0}, module:"Problem solving & reasoning", watchFirst:true,
  surface:"Five contestants are each handed the same written task: place three large exercise balls on the yoga mat on top of that hill. The fastest wins. The balls are round and the hill is steep.",
  prompt:"Before you press play, decide how you would do it. Then read the task again, slowly.",
  concepts:[
    {name:"Problem representation", area:"problem", verdict:"accurate",
     explanation:"A problem representation is the picture you build in your head of what the goal is, what you have to work with and what the rules are. Joe Wilkinson and Jon Richardson pictured a problem about getting balls up a hill, and then worked very hard on it. Richard Osman fetched the mat down and put the balls on it at the bottom. Changing the picture like this is called restructuring, and it is central to accounts of insight, though researchers still argue over whether insight is a special kind of thinking or ordinary thinking that ends abruptly."},
    {name:"Syntactic ambiguity", area:"language", verdict:"accurate",
     explanation:"Syntactic ambiguity is when the same words can be put together into more than one sentence structure, each with its own meaning. 'On top of that hill' might say where the balls have to end up, or it might only say which mat is meant. Readers tend to settle on one structure without noticing the other, which is how a single phrase can send people up a hill."}
  ],
  tags:["funny","game show","competition"]
},
{
  source:{title:"Monty Python and the Holy Grail", kind:"Film, 1975", detail:"The village witch trial"},
  media:{kind:"youtube", videoId:"rf71YotfykQ", start:0}, module:"Judgment & decision making",
  surface:"A village has decided a woman is a witch and would like her burned. A knight offers to settle the matter properly, and leads them through a chain of questions about wood, ducks and weight. The crowd follows every step with enthusiasm and arrives, delighted, at the conclusion it wanted before he started.",
  prompt:"The crowd cheers every step. Point at the exact step where it goes wrong.",
  concepts:[
    {name:"Motivated reasoning", area:"jdm", verdict:"accurate",
     explanation:"The verdict was fixed before the argument began, and everything between is decoration. The villagers are not reasoning badly by accident; they are working backwards from a conclusion they already hold. Notice how eagerly they accept each premise that moves them toward the fire, and imagine how fast one that didn't would be rejected."},
    {name:"Belief bias", area:"problem", verdict:"accurate",
     explanation:"Belief bias is judging an argument by whether you already believe its conclusion, rather than by whether the conclusion follows. The crowd believes she is a witch, so an argument that ends there must be a good one. Every step has the shape of logic — a question, an answer, a deduction — and the shape does all the persuading. Wood floats, ducks float, so anything weighing the same as a duck is wood, and wood burns. Written flatly it is obvious nonsense. Delivered in sequence by a confident man, to people who already agree with where it is going, it is close to irresistible."}
  ],
  tags:["funny","film","logic"]
},
{
  source:{title:"Pawn Stars", kind:"Reality television", detail:"Haggling 101, the shop's own cut of its negotiations"},
  media:{kind:"youtube", videoId:"EHtaek38Erg", start:0}, module:"Judgment & decision making",
  surface:"Someone names a number first. Every offer that follows orbits it, including offers from people who say out loud that the first number was nonsense.",
  prompt:"Track the numbers. Where did each one actually come from?",
  concepts:[
    {name:"Anchoring and adjustment", area:"jdm", verdict:"accurate",
     explanation:"A number in play becomes the starting point for estimation, and adjustment away from it is chronically too small. These shows are anchoring laboratories that happen to have camera crews in them."},
    {name:"Expertise does not confer immunity", area:"jdm", verdict:"accurate",
     explanation:"The dealer knows the market, knows the tactic, and still lands closer to the opening number than to his own independent valuation. Estate agents do the same thing with a list price, even when they are told to ignore it."}
  ],
  tags:["negotiation","reality tv","classic"]
},
{
  source:{title:"Super Bowl XLIX", kind:"Live sport and its aftermath", detail:"Seattle's second-and-goal pass from the one yard line, February 2015"},
  media:{kind:"youtube", videoId:"RJnsU6wqTNM", start:0}, module:"Judgment & decision making",
  surface:"With twenty-six seconds left and the ball on the one yard line, Seattle throws instead of running. It is intercepted. Within minutes it is being called the worst decision in the history of the sport.",
  prompt:"Before the snap, would you have called it indefensible?",
  concepts:[
    {name:"Hindsight bias", area:"jdm", verdict:"accurate",
     explanation:"Learning an outcome quietly rewrites your memory of how uncertain you were beforehand. The alternatives become hard to reach, so the result feels like it was always the likely one."},
    {name:"Outcome bias", area:"jdm", verdict:"accurate",
     explanation:"A separate error stacked on the first: judging the quality of a decision by how it turned out rather than by what was known when it was made. The distinction matters wherever decisions get audited, from medicine to hiring."}
  ],
  tags:["funny","sport"]
},
{
  source:{title:"21", kind:"Film, 2008", detail:"The classroom scene"},
  media:{kind:"youtube", videoId:"8mSGNRfHSWQ", start:0}, module:"Judgment & decision making",
  surface:"A professor poses the three-door game show puzzle to a lecture hall. Switching doors doubles your chances, and almost nobody believes it the first time.",
  prompt:"Argue for staying. Then identify exactly which step of that argument fails.",
  concepts:[
    {name:"Conditional probability", area:"jdm", verdict:"accurate",
     explanation:"The host knows where the prize is and will never open that door, so his choice carries information. Your original door keeps its one-in-three; the remaining door inherits everything else. The scene's maths is right."},
    {name:"Resistance to correct answers", area:"meta", verdict:"accurate",
     explanation:"The more interesting half is the audience. Professional mathematicians publicly refused this result for years. An intuition that feels like understanding is very hard to dislodge with a proof, even for people who work with proofs all day."}
  ],
  tags:["film","probability","classic"]
},
{
  source:{title:"The Office (US)", kind:"Television comedy", detail:"Michael follows the satnav into a lake"},
  media:{kind:"youtube", videoId:"_ca6KTkgViA", start:0}, module:"Judgment & decision making",
  surface:"The navigation system says turn right. Dwight is shouting that there is a lake there. Michael turns right into the lake.",
  prompt:"Written in 2007. What is the 2026 version of this?",
  concepts:[
    {name:"Automation bias", area:"jdm", verdict:"accurate",
     explanation:"When a system is usually right, people stop treating its output as evidence to be weighed and start treating it as an instruction. Direct visual contradiction loses. The joke has aged strangely well: the same deference turns up wherever a confident system gives an answer."}
  ],
  tags:["funny","the office","technology"]
},
{
  source:{title:"The Office (US)", kind:"Television comedy", detail:"'I declare bankruptcy!'"},
  media:{kind:"youtube", videoId:"EuZeff2y32M", start:0}, module:"Metacognition & myths",
  surface:"Michael walks into the room and shouts that he declares bankruptcy. Oscar explains that you cannot simply say the word, there is a process. Michael did not say it. He declared it.",
  prompt:"Pick something you are confident you understand. Now explain the mechanism out loud.",
  concepts:[
    {name:"Illusion of explanatory depth", area:"meta", verdict:"accurate",
     explanation:"Knowing a label produces a strong feeling of understanding the thing it names. Ask people to explain how a zip, a flush toilet or a tariff actually works and their confidence collapses mid-sentence. Michael is the comic version of an effect that shows up in surveys on policies people hold firm views about."}
  ],
  tags:["funny","the office","overconfidence"]
},
{
  source:{title:"The Tonight Show Starring Jimmy Fallon", kind:"Television talk show", detail:"Charades with Kate McKinnon and Rosé"},
  media:{kind:"youtube", videoId:"p8-uEJ11GAM", start:0}, module:"Metacognition & myths",
  surface:"One player mimes something they clearly think is unmistakable. Their partner stares at them with no idea. The gestures get bigger and more urgent, and no clearer.",
  prompt:"Watch the person miming. What are they convinced is obvious?",
  concepts:[
    {name:"Curse of knowledge", area:"meta", verdict:"accurate",
     explanation:"Once you know something you cannot properly simulate not knowing it. Your own knowledge leaks into your model of the other person, so you systematically overestimate how clear you are being."},
    {name:"Illusion of transparency", area:"social", verdict:"accurate",
     explanation:"You also overestimate how far your intentions show. The gesture that feels unmistakable from inside your own head is genuinely ambiguous from across the room. It is the same gap that makes written instructions, directions and apologies land differently than intended."}
  ],
  tags:["funny","game","communication"]
},
{
  source:{title:"Candid Camera", kind:"Hidden camera television, 1962", detail:"The episode called Face the Rear"},
  media:{kind:"youtube", videoId:"", start:0}, module:"Social cognition",
  surface:"A man steps into an elevator. Everyone already inside is facing the back wall. Within seconds he turns to face the back too. When they remove their hats, he removes his.",
  prompt:"He will never see these people again. So why did he turn?",
  concepts:[
    {name:"Informational conformity", area:"social", verdict:"accurate",
     explanation:"Group behaviour is read as evidence about what the situation requires. If four people face the back, the reasonable inference is that there is a reason and you have missed it."},
    {name:"Normative conformity", area:"social", verdict:"accurate",
     explanation:"Separately, the cost of visible deviation feels high even among strangers. Both point the same way here, which is why the segment lands harder than Asch's line-judgement task does. One correction worth making: the clip is constantly credited to Asch himself. It was made by the programme, years after his studies, and the resemblance is exactly why the misattribution keeps spreading."}
  ],
  tags:["funny","classic","hidden camera"]
},
{
  source:{title:"The Price Is Right", kind:"Game show", detail:"A Contestants' Row round won by bidding one dollar over"},
  media:{kind:"youtube", videoId:"", start:0}, module:"Judgment & decision making",
  surface:"Four contestants guess the price of a sofa. The first says nine hundred. The next two land within fifty dollars of that. The fourth says nine hundred and one, and wins constantly.",
  prompt:"The fourth contestant is not better at pricing sofas. What is the fourth position actually worth?",
  concepts:[
    {name:"Anchoring in a live setting", area:"jdm", verdict:"accurate",
     explanation:"The first number spoken drags the rest of the row toward it, and the pull survives contestants knowing perfectly well that the opening guess was arbitrary. Adjustment away from an anchor is reliably too small, even with money on the line and an audience shouting corrections."},
    {name:"A structural advantage, slowly adopted", area:"jdm", verdict:"accurate",
     explanation:"Bidding a dollar over the highest standing guess is close to optimal from the last position, and economists who studied the show found players leaving that advantage on the table for years before it became common. Knowing the better move and being willing to look rude making it are separate problems."}
  ],
  tags:["funny","game show","negotiation"]
},
{
  source:{title:"The Dunning-Kruger chart", kind:"Internet explainer", detail:"The curve with a peak labelled Mount Stupid, and the clips captioned with it"},
  media:{kind:"youtube", videoId:"", start:0}, module:"Metacognition & myths",
  surface:"A curve appears, rising to an early peak labelled Mount Stupid before collapsing into a valley and climbing slowly back. It is shared with clips of confident people being wrong, and it has been reposted several million times.",
  prompt:"The chart names a real study. Does it match one?",
  concepts:[
    {name:"The Dunning-Kruger effect, as popularly retold", area:"meta", verdict:"overstated",
     explanation:"The popular version — the least able believe they are the best — overstates the original. The finding was milder and two-sided: weaker performers overestimate somewhat, while the strongest tend to underestimate. The tidy version captioned on the clips is not what the study reported."},
    {name:"Absence of feedback", area:"meta", verdict:"accurate",
     explanation:"There is a kinder and probably better explanation available. Judging your own singing needs either honest feedback or the very skill being judged, and friends and family reliably withhold the first. The gap is often about the environment someone is in rather than something wrong with them."}
  ],
  tags:["funny","misconception","reality tv"]
},
{
  source:{title:"Derren Brown: Trick of the Mind", kind:"Television series, series 3", detail:"The astrology experiment, where everyone is handed the same reading"},
  media:{kind:"youtube", videoId:"haP7Ys9ocTk", start:0}, module:"Metacognition & myths",
  surface:"Everyone in the room is handed a personality profile. Each person finds theirs uncannily accurate. Every profile is identical.",
  prompt:"Read one line aloud. How many people think it came from theirs?",
  concepts:[
    {name:"Barnum effect", area:"meta", verdict:"accurate",
     explanation:"The Barnum effect is the tendency to accept a vague description, one that would fit almost anybody, as a strikingly accurate account of yourself. It depends on believing the description was written for you. You then supply the specifics yourself, from memory."},
    {name:"Confirmation bias", area:"meta", verdict:"accurate",
     explanation:"Confirmation bias is looking for evidence, or interpreting it, in ways that favour what you already believe. Expect a reading to be about you and the lines that fit stand out while the rest slide past. Add a reader who watches your reactions and adjusts, a technique called cold reading, and hits get remembered while misses get written off as the reader getting warm. From the inside that is very hard to tell from real insight, which is the whole point."}
  ],
  tags:["funny","magic","gullibility"]
},
{
  source:{title:"Lie to Me", kind:"Television drama", detail:"The pilot, Lightman lecturing a room on reading faces"},
  media:{kind:"youtube", videoId:"bWyhsqh_e9s", start:0}, module:"Metacognition & myths",
  surface:"A consultant stops a recording on a single frame of someone's face, points to a movement lasting a fraction of a second, and tells the room what the person is hiding. Across the series he is almost never wrong.",
  prompt:"How would you design a study to test whether this works?",
  concepts:[
    {name:"Behavioural lie detection", area:"meta", verdict:"myth",
     explanation:"Across a large body of studies, people asked to detect deception from behaviour perform close to chance, and professional training barely moves the number. There is no reliable physical tell."},
    {name:"The feedback that never arrives", area:"meta", verdict:"accurate",
     explanation:"Why the belief survives: you notice the times a hunch was right and rarely learn about the times it was wrong, because liars you believed never correct you. The feedback needed to disconfirm the belief is structurally missing."}
  ],
  tags:["myth","television","deception"]
},
{
  source:{title:"Lucy", kind:"Film, 2014", detail:"Professor Norman's lecture, stating the premise"},
  media:{kind:"youtube", videoId:"567KlA26EwY", start:0}, module:"Metacognition & myths",
  surface:"A professor lectures a full hall on the idea that humans use only a small fraction of their brain, and wonders aloud what unlocking the rest would allow. The film takes him entirely seriously. Limitless runs on the same premise.",
  prompt:"What observation would you have to make for this to be true?",
  concepts:[
    {name:"The ten percent myth", area:"meta", verdict:"myth",
     explanation:"Wrong on every count. Imaging shows activity throughout the brain, damage to almost any region produces deficits, and no organ that metabolically expensive would be maintained unused."},
    {name:"Why appealing myths persist", area:"meta", verdict:"accurate",
     explanation:"The claim survives because it sells untapped potential, a more attractive story than a well-used brain with real limits. Tracking what a myth offers people is usually more informative than debunking it."}
  ],
  tags:["myth","film","neuroscience"]
}
];
