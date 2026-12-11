"use strict";exports.id=278,exports.ids=[278],exports.modules={215:(e,t,a)=>{a.d(t,{G:()=>s});var i=a(26787),o=a(42323);let n={pdf:"A reading you dropped in. Ask about a claim in it and the answer will cite this file.",slides:"Slides from class. Definitions and diagrams in here are fair game for the chat.",notes:"Your own notes. StudyHive treats them as a source, same as a lecture.",audio:"A recording. The overview can fold this in with the written sources.",web:"A page you saved. Passages from it can be cited like any other source."},s=(0,i.v)(e=>({notebooks:o.XD,addNotebook:t=>{let a=(0,o.Ap)(t);return e(e=>({notebooks:[a,...e.notebooks]})),a.id},addSource:(t,a)=>{e(e=>({notebooks:e.notebooks.map(e=>e.id!==t?e:{...e,updatedLabel:"Updated just now",sources:[{id:crypto.randomUUID(),title:a.title.trim(),kind:a.kind,detail:"Added just now",excerpt:n[a.kind],selected:!0},...e.sources]})}))},toggleSource:(t,a)=>{e(e=>({notebooks:e.notebooks.map(e=>e.id!==t?e:{...e,sources:e.sources.map(e=>e.id===a?{...e,selected:!e.selected}:e)})}))},setAllSources:(t,a)=>{e(e=>({notebooks:e.notebooks.map(e=>e.id!==t?e:{...e,sources:e.sources.map(e=>({...e,selected:a}))})}))},pushMessage:(t,a)=>{e(e=>({notebooks:e.notebooks.map(e=>e.id===t?{...e,messages:[...e.messages,a]}:e)}))}}))},42323:(e,t,a)=>{a.d(t,{Ap:()=>n,W0:()=>i,XD:()=>s,pt:()=>o});let i={name:"Maya Chen",initials:"MC",program:"Cognitive Science"};function o(e,t,a){if(0===a.length)return{content:"Select at least one source. StudyHive only answers from the material in this hive, so nothing is invented from outside it.",citations:[]};let i=t.toLowerCase(),o=e.replies.find(e=>e.match.some(e=>i.includes(e)));if(o){let e=o.citations.filter(e=>a.some(t=>t.id===e.sourceId));return 0===e.length?{content:"That passage sits in a source you turned off. Switch it back on in the sources panel, or ask again using only what is still selected.",citations:[]}:{content:o.content,citations:e}}let n=a.slice(0,2);return{content:`From ${n.map(e=>e.title).join(" and ")}: ${n.map(e=>e.excerpt).join(" ")} Ask a narrower question if you want a single definition, a comparison, or a list you can study from.`,citations:n.map((e,t)=>({sourceId:e.id,label:String(t+1)}))}}function n(e){return{id:`hive-${crypto.randomUUID()}`,title:e.title.trim(),course:e.course.trim()||"Untitled course",emoji:"\uD83C\uDF6F",updatedLabel:"Just now",summary:"A new hive. Add sources, then ask something only those sources can answer.",sources:[],prompts:["What are the key terms so far?","What should I review first?","Summarize the sources I add"],replies:[],messages:[],studio:function(e){let t=`Add a lecture, a slide deck, or your own notes to “${e}”. StudyHive drafts this from those sources only.`;return[{kind:"audio",title:"Audio overview",blurb:"A short listen-through of the hive",duration:"8:00",body:t},{kind:"guide",title:"Study guide",blurb:"Terms, contrasts, and what to memorize",body:t},{kind:"briefing",title:"Briefing",blurb:"One page before lecture or lab",body:t},{kind:"faq",title:"FAQ",blurb:"The questions this material keeps raising",body:t},{kind:"quiz",title:"Quiz",blurb:"Check yourself against the sources",body:t},{kind:"timeline",title:"Timeline",blurb:"The order the ideas show up in",body:t}]}(e.title.trim())}}let s=[{id:"memory",title:"Memory & Attention",course:"PSY 240 \xb7 Cognitive Psychology",emoji:"\uD83D\uDC1D",updatedLabel:"Updated today",summary:"Midterm hive. Encoding, working memory, attention, and why review beats rereading.",sources:[{id:"memory-lecture",title:"Lecture 04 — Encoding & retrieval",kind:"pdf",detail:"18 pages",excerpt:"Maintenance rehearsal keeps an item in the phonological loop by repetition. Elaborative rehearsal ties it to meaning you already know, and that is what improves later recall.",selected:!0},{id:"memory-notes",title:"Working memory model notes",kind:"notes",detail:"Your notes",excerpt:"Baddeley’s model splits working memory into a phonological loop, a visuospatial sketchpad, and a central executive. Dual-task interference shows up when two tasks share one of those systems.",selected:!0},{id:"memory-slides",title:"Week 4 slides — Attention",kind:"slides",detail:"24 slides",excerpt:"Selective attention filters early, but unattended information is not fully blocked. Cocktail-party effects and late-selection findings both show up on the slides.",selected:!0},{id:"memory-audio",title:"The forgetting curve",kind:"audio",detail:"14 min",excerpt:"Ebbinghaus mapped how quickly unrehearsed material drops off. Spaced retrieval flattens that curve more than another pass of rereading.",selected:!1}],prompts:["What is the difference between maintenance and elaborative rehearsal?","How does working memory explain dual-task interference?","What did we learn about the forgetting curve?","How does selective attention actually work?"],replies:[{match:["rehearsal","elaborative","maintenance"],content:"Maintenance rehearsal repeats an item so it stays available, usually in the phonological loop. It does little for long-term recall. Elaborative rehearsal connects the item to meaning you already have, and that link is what makes retrieval easier later. [1]",citations:[{sourceId:"memory-lecture",label:"1"}]},{match:["working memory","dual-task","baddeley","interference"],content:"Two tasks interfere when they draw on the same subsystem. Saying words while remembering a phone number both load the phonological loop, so performance drops. A verbal task paired with a spatial one interferes less, because the sketchpad is a separate system. The central executive is what assigns the work. [1]",citations:[{sourceId:"memory-notes",label:"1"}]},{match:["forgetting","ebbinghaus","curve","spaced"],content:"Unrehearsed material falls off quickly, then more slowly — that is the curve Ebbinghaus plotted. A second reading barely changes it. Spaced retrieval does, because each successful recall is a new encoding event. [1]",citations:[{sourceId:"memory-audio",label:"1"}]},{match:["attention","cocktail","selective","filter"],content:"Early-filter accounts say unattended input is dropped before meaning is analyzed. The slides also cover the counterevidence: you can hear your name in an unattended channel, which means some meaning gets through. Treat it as a continuum, not a single gate. [1]",citations:[{sourceId:"memory-slides",label:"1"}]}],messages:[],studio:[{kind:"audio",title:"Audio overview",blurb:"Two voices walk the midterm",duration:"12:40",body:`Host: The trap in this unit is treating rehearsal as one thing.
Guest: Right. Repeating a list feels like studying. The lecture is clear that maintenance only parks the item. Elaborative rehearsal is the one that changes whether you can get it back on Friday.
Host: And the notes split the system that is doing the parking.
Guest: Phonological loop for sound, sketchpad for space, executive for control. If two tasks share a box, they collide. That is the whole dual-task story.
Host: Attention is the other half of the exam.
Guest: Don’t memorize “there is a filter.” The slides want the tension: some information is dropped early, and some meaning still leaks through.
Host: Then the curve.
Guest: Rereading flatters you. Spaced retrieval is what flattens forgetting. If you only remember one study habit from this hive, remember that.`},{kind:"guide",title:"Study guide",blurb:"What the midterm is actually testing",body:`Know cold
• Maintenance vs elaborative rehearsal, and which one predicts recall.
• The three parts of Baddeley’s working memory, plus one dual-task example.
• Why a cocktail-party finding challenges a strict early filter.
• What the forgetting curve claims, and why a second reading is a weak fix.

Contrasts worth a sentence each
• Loop vs sketchpad: same executive, different content, different interference.
• Early vs late selection: where meaning is allowed to matter.
• Rereading vs spaced retrieval: familiarity vs a new encoding event.

Likely short answer
“Why can I recite a list in the library and blank on it in the exam?” Because the list was maintained, not elaborated, and it was never retrieved after a delay.`},{kind:"briefing",title:"Briefing",blurb:"Read this on the way into section",body:`This hive is about the gap between “I just had it” and “I can get it back.”

Encoding only sticks when new material attaches to meaning. Working memory is where that work happens, and it is capacity-limited in specific ways, not as one bucket. Attention decides what even enters that work. Time decides what survives it.

If a classmate says they studied by rereading the slides twice, you already know the objection: familiarity is not retrieval.`},{kind:"faq",title:"FAQ",blurb:"Questions the sources keep inviting",body:`Is rehearsal always good?
Only the elaborative kind helps later recall. Repeating a string mostly keeps it alive for a few seconds.

Do two hard tasks always interfere?
No. Interference shows up when they share a subsystem. A verbal load and a spatial load can coexist better than two verbal loads.

Is unattended speech ignored?
Not completely. Your name, and other significant items, can break through. That is why a single filter story is too clean.

What should I do instead of rereading?
Close the notes and retrieve. Space those attempts. The curve is the argument.`},{kind:"quiz",title:"Quiz",blurb:"Five checks against the sources",body:`1. Elaborative rehearsal is best described as
A. Repeating an item to keep it in the loop
B. Linking an item to meaning you already know
C. Filtering unattended speech before meaning
Answer: B — Lecture 04

2. Two verbal tasks interfere more than a verbal task and a spatial task because they
A. Both require the central executive only
B. Share the phonological loop
C. Exceed the forgetting curve
Answer: B — Working memory notes

3. A cocktail-party effect is awkward for which claim?
A. Unattended input is fully dropped before meaning
B. Working memory has subsystems
C. Spacing helps retention
Answer: A — Week 4 slides

4. Ebbinghaus’s curve falls fastest when material is
A. Elaborated and retrieved later
B. Left unrehearsed
C. Stored in the sketchpad
Answer: B — The forgetting curve

5. Rereading a chapter twice mainly increases
A. Familiarity
B. A new retrieval route
C. Central executive capacity
Answer: A — The forgetting curve`},{kind:"timeline",title:"Timeline",blurb:"The order this unit builds",body:`1. Attention selects what gets in. Early and late selection are both in the slides.
2. Working memory holds and works on what got in. Subsystems explain interference.
3. Rehearsal decides whether the hold becomes a memory. Elaboration beats repetition.
4. Forgetting describes the loss if you never retrieve it. Spacing is the intervention.`}]},{id:"carbonyls",title:"Carbonyl Reactions",course:"CHEM 231 \xb7 Organic Chemistry",emoji:"\uD83E\uDDEA",updatedLabel:"Updated yesterday",summary:"Nucleophiles, reductions, and the aldol. Built from the problem set and lab notes.",sources:[{id:"chem-chapter",title:"Chapter 19 — Aldehydes & ketones",kind:"pdf",detail:"32 pages",excerpt:"The carbonyl carbon is electrophilic. A Grignard reagent adds as a carbon nucleophile and, after workup, turns an aldehyde or ketone into an alcohol.",selected:!0},{id:"chem-lab",title:"Lab 6 notes — NaBH4 reduction",kind:"notes",detail:"Lab notes",excerpt:"Sodium borohydride reduces aldehydes and ketones to alcohols and leaves esters alone under these conditions. Lithium aluminum hydride is the reagent that will also take esters.",selected:!0},{id:"chem-slides",title:"Aldol condensation slides",kind:"slides",detail:"16 slides",excerpt:"Base pulls an alpha proton, the enolate attacks another carbonyl, and heat pushes the addition product toward the conjugated condensation product.",selected:!0}],prompts:["What does a Grignard reagent do to a ketone?","When do I use NaBH4 instead of LiAlH4?","Walk me through an aldol condensation"],replies:[{match:["grignard","ketone","nucleophile"],content:"A Grignard reagent is a carbon nucleophile. It adds to the carbonyl carbon of a ketone. Acidic workup then gives a tertiary alcohol. The same addition to an aldehyde gives a secondary alcohol. [1]",citations:[{sourceId:"chem-chapter",label:"1"}]},{match:["nabh4","lialh4","borohydride","reduction","ester"],content:"Use NaBH4 when the target is an aldehyde or a ketone and you need to leave esters untouched. Reach for LiAlH4 when the ester itself has to be reduced. The lab notes are explicit that NaBH4 will not do that second job under these conditions. [1]",citations:[{sourceId:"chem-lab",label:"1"}]},{match:["aldol","enolate","condensation"],content:"Base removes an alpha proton to make an enolate. That enolate attacks a second carbonyl, giving the aldol addition product. Heat eliminates water and leaves the conjugated aldol condensation product. [1]",citations:[{sourceId:"chem-slides",label:"1"}]}],messages:[],studio:[{kind:"audio",title:"Audio overview",blurb:"Reagents, said out loud",duration:"9:15",body:`Host: Start with the carbon that is hungry.
Guest: The carbonyl carbon. Nucleophiles add there. A Grignard is just a carbon nucleophile with a magnesium attached, and workup is what makes it an alcohol.
Host: Then the reductions, because people mix them up.
Guest: Borohydride is the gentler one. Aldehydes and ketones, yes. Esters, no. Aluminum hydride does not have that courtesy.
Host: And the aldol?
Guest: Make an enolate, have it attack another carbonyl, then decide whether you stop at the addition or heat it into the condensation. Conjugation is the reason the second step is favored.`},{kind:"guide",title:"Study guide",blurb:"Reagent choice in one pass",body:`Additions
• Grignard + ketone → tertiary alcohol after workup.
• Grignard + aldehyde → secondary alcohol after workup.

Reductions
• NaBH4: aldehydes and ketones. Esters survive.
• LiAlH4: aldehydes, ketones, and esters.

Aldol
• Enolate forms at the alpha carbon.
• Addition product first, condensation product after heat.
• The condensation product is conjugated. That is why it wins.

Exam habit
Name the nucleophile, name what it hits, then name the workup. Most lost points skip the third.`},{kind:"briefing",title:"Briefing",blurb:"Before the problem set",body:`Every reaction in this hive is the carbonyl carbon being attacked.

The questions change the nucleophile. Carbon from a Grignard. Hydride from a borohydride or from LiAlH4. An enolate, which is just another carbon nucleophile made from a carbonyl.

If a problem mentions an ester and a mild hydride, the ester is a spectator. If it mentions heat and two carbonyls, they want the condensation product, not the aldol alcohol.`},{kind:"faq",title:"FAQ",blurb:"The mix-ups from lab",body:`Why didn’t my ester reduce?
You used NaBH4. The lab notes say it leaves esters alone.

Do I need acid after a Grignard?
Yes. The addition gives an alkoxide. Workup is what protonates it to the alcohol.

Where does the new carbon–carbon bond come from in an aldol?
The alpha carbon of the enolate, attacking the carbonyl carbon of the second molecule.

Addition or condensation?
Room temperature, stop at addition if the problem says so. Heat, draw the unsaturated product.`},{kind:"quiz",title:"Quiz",blurb:"Reagent decisions",body:`1. A Grignard added to a ketone, then H3O+, gives
A. A secondary alcohol
B. A tertiary alcohol
C. An ester
Answer: B — Chapter 19

2. Which hydride reduces an ester?
A. NaBH4
B. LiAlH4
C. Neither
Answer: B — Lab 6 notes

3. The nucleophile in an aldol is
A. The carbonyl oxygen
B. An enolate carbon
C. A hydride
Answer: B — Aldol slides

4. Heat in an aldol sequence favors
A. The addition product
B. The conjugated condensation product
C. The Grignard
Answer: B — Aldol slides`},{kind:"timeline",title:"Timeline",blurb:"How a problem unfolds",body:`1. Find the carbonyl. That carbon is the electrophile.
2. Identify the nucleophile: Grignard carbon, hydride, or enolate.
3. Draw the addition.
4. Apply workup or heat. That step picks alcohol, ester cleavage, or condensation product.`}]},{id:"eighteen",title:"Europe in 1848",course:"HIST 210 \xb7 Modern Europe",emoji:"\uD83D\uDCDC",updatedLabel:"Updated Monday",summary:"Why the revolutions spread, what they demanded, and why so many of them failed.",sources:[{id:"hist-reader",title:"Reader — The springtime of peoples",kind:"pdf",detail:"22 pages",excerpt:"1848 was not one revolution. Harvest failure, a credit crisis, and a shared liberal vocabulary let uprisings travel from Paris across Central Europe within weeks.",selected:!0},{id:"hist-lecture",title:"Lecture — Frankfurt and the national question",kind:"notes",detail:"From class",excerpt:"The Frankfurt Parliament could debate a Germany. It could not command an army. When it offered the crown to the Prussian king, he refused a crown that came from a parliament rather than from the princes.",selected:!0},{id:"hist-essay",title:"Seminar essay — Why they failed",kind:"web",detail:"Draft",excerpt:"Liberals wanted constitutions. Radicals wanted social change. Nationalists wanted borders. Those demands pulled apart as soon as the regimes began to give a little.",selected:!0}],prompts:["Why did 1848 spread so quickly?","What happened at the Frankfurt Parliament?","Why did so many of the revolutions fail?"],replies:[{match:["spread","quickly","paris","1848","why did"],content:"Paris provided the spark, but the reader’s point is that the ground was already shared: bad harvests, tight credit, and a liberal language of constitutions that traveled faster than any army. That is why cities rose within weeks of each other rather than years. [1]",citations:[{sourceId:"hist-reader",label:"1"}]},{match:["frankfurt","parliament","crown","prussia"],content:"Frankfurt could write a constitution and argue about who belonged in Germany. It had no army of its own. The offer of a crown to the Prussian king failed because he would not accept sovereignty that came from an elected assembly. [1]",citations:[{sourceId:"hist-lecture",label:"1"}]},{match:["fail","failed","liberal","radical","nationalist"],content:"The coalitions were temporary. Liberals would take a constitution and stop. Radicals wanted social reform that liberals feared. Nationalists cared about the map more than either program. Once rulers offered a partial concession, the alliance split and the armies returned. [1]",citations:[{sourceId:"hist-essay",label:"1"}]}],messages:[],studio:[{kind:"audio",title:"Audio overview",blurb:"A briefing you can walk with",duration:"11:05",body:`Host: Don’t call it the revolution of 1848.
Guest: Call it a season. Paris, then Vienna, Berlin, Milan, the German states. Same months, different demands.
Host: Why together?
Guest: Hunger and credit made people desperate. A shared liberal script made the demands recognizable from one city to the next.
Host: Frankfurt is the case study in having the argument and not the power.
Guest: A parliament without an army, offering a crown the king would not take from their hands.
Host: And the ending.
Guest: The people who started together wanted different finishes. Constitutions, social change, or a nation. That split is the failure, more than any single battle.`},{kind:"guide",title:"Study guide",blurb:"Causes, Frankfurt, collapse",body:`Causes worth separating
• Material: harvest failure and a credit crisis.
• Political: a circulating demand for constitutions.
• Contagion: Paris showed it was possible, quickly.

Frankfurt
• Debated the shape of Germany.
• Could not enforce a decision.
• The Prussian king refused a crown from a parliament.

Why it came apart
• Liberals, radicals, and nationalists were allies only against the old regimes.
• A small concession was enough to peel the liberals away.
• Armies that had hesitated in the spring were reliable again by autumn.

Line to keep
1848 spread because the crisis was shared. It failed because the goals were not.`},{kind:"briefing",title:"Briefing",blurb:"Before seminar",body:`The reading refuses a single 1848. Treat each city as a local fight that borrowed a common language.

Frankfurt is not a footnote. It is the clearest place to see liberal nationalism without the means to make a state.

If you are asked “why did they fail,” do not stop at “the armies won.” Say who left the coalition, and why a constitution was enough for some of them.`},{kind:"faq",title:"FAQ",blurb:"Distinctions the essay hinges on",body:`Was 1848 one event?
No. The reader calls it a springtime: many uprisings, one season.

Did Frankfurt fail only because the king said no?
The refusal mattered. So did the fact that the parliament had no force behind the offer.

Who wanted what?
Liberals: constitutions and property. Radicals: social change. Nationalists: a people and a border. They shared enemies, not programs.

What should a conclusion argue?
Shared crisis explains the spread. Divided aims explain the collapse.`},{kind:"quiz",title:"Quiz",blurb:"Check the argument, not the dates only",body:`1. The reader explains the speed of 1848 mainly through
A. One coordinated army
B. A shared material crisis and a shared political language
C. The Frankfurt Parliament’s army
Answer: B — Reader

2. The Prussian king refused the Frankfurt crown because
A. It came from a parliament rather than the princes
B. Germany had already unified
C. He supported the radicals
Answer: A — Lecture notes

3. The seminar draft says the revolutions failed when
A. Every faction wanted the same constitution
B. Liberals, radicals, and nationalists pulled apart
C. The harvest recovered in January
Answer: B — Seminar essay`},{kind:"timeline",title:"Timeline",blurb:"The season, compressed",body:`Winter 1847–48 — Harvest failure and tight credit.
February 1848 — Paris falls, and the news travels.
March — Vienna, Berlin, the Italian states, the German states.
Spring–summer — Frankfurt debates a Germany it cannot enforce.
Autumn — Coalitions split. Armies restore the regimes that had bent in March.`}]}]},63503:(e,t,a)=>{a.d(t,{Cf:()=>h,Es:()=>u,L3:()=>m,c7:()=>c,lG:()=>r,rr:()=>p});var i=a(60687),o=a(43210),n=a(26134),s=a(79384);let r=n.bL;n.l9;let d=n.ZL;n.bm;let l=o.forwardRef(({className:e,...t},a)=>(0,i.jsx)(n.hJ,{ref:a,className:(0,s.cn)("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",e),...t}));l.displayName=n.hJ.displayName;let h=o.forwardRef(({className:e,children:t,...a},o)=>(0,i.jsxs)(d,{children:[(0,i.jsx)(l,{}),(0,i.jsx)(n.UC,{ref:o,className:(0,s.cn)("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",e),...a,children:t})]}));h.displayName=n.UC.displayName;let c=({className:e,...t})=>(0,i.jsx)("div",{className:(0,s.cn)("flex flex-col space-y-1.5 text-center sm:text-left",e),...t});c.displayName="DialogHeader";let u=({className:e,...t})=>(0,i.jsx)("div",{className:(0,s.cn)("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",e),...t});u.displayName="DialogFooter";let m=o.forwardRef(({className:e,...t},a)=>(0,i.jsx)(n.hE,{ref:a,className:(0,s.cn)("text-lg font-semibold leading-none tracking-tight",e),...t}));m.displayName=n.hE.displayName;let p=o.forwardRef(({className:e,...t},a)=>(0,i.jsx)(n.VY,{ref:a,className:(0,s.cn)("text-sm text-muted-foreground",e),...t}));p.displayName=n.VY.displayName}};