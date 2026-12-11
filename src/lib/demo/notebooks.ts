export type SourceKind = "pdf" | "slides" | "notes" | "audio" | "web"

export interface Source {
  id: string
  title: string
  kind: SourceKind
  detail: string
  excerpt: string
  selected: boolean
}

export interface Citation {
  sourceId: string
  label: string
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  citations?: Citation[]
}

export type StudioKind = "audio" | "guide" | "briefing" | "faq" | "quiz" | "timeline"

export interface StudioPiece {
  kind: StudioKind
  title: string
  blurb: string
  duration?: string
  body: string
}

export interface Reply {
  match: string[]
  content: string
  citations: Citation[]
}

export interface Notebook {
  id: string
  title: string
  course: string
  emoji: string
  updatedLabel: string
  summary: string
  sources: Source[]
  prompts: string[]
  replies: Reply[]
  messages: ChatMessage[]
  studio: StudioPiece[]
}

export const DEMO_USER = {
  name: "Maya Chen",
  initials: "MC",
  program: "Cognitive Science",
}

export function answerQuestion(
  notebook: Notebook,
  question: string,
  selected: Source[],
): { content: string; citations: Citation[] } {
  if (selected.length === 0) {
    return {
      content:
        "Select at least one source. StudyHive only answers from the material in this hive, so nothing is invented from outside it.",
      citations: [],
    }
  }

  const q = question.toLowerCase()
  const hit = notebook.replies.find((reply) =>
    reply.match.some((keyword) => q.includes(keyword)),
  )

  if (hit) {
    const citations = hit.citations.filter((citation) =>
      selected.some((source) => source.id === citation.sourceId),
    )
    if (citations.length === 0) {
      return {
        content:
          "That passage sits in a source you turned off. Switch it back on in the sources panel, or ask again using only what is still selected.",
        citations: [],
      }
    }
    return { content: hit.content, citations }
  }

  const cited = selected.slice(0, 2)
  return {
    content: `From ${cited.map((source) => source.title).join(" and ")}: ${cited
      .map((source) => source.excerpt)
      .join(" ")} Ask a narrower question if you want a single definition, a comparison, or a list you can study from.`,
    citations: cited.map((source, index) => ({
      sourceId: source.id,
      label: String(index + 1),
    })),
  }
}

function blankStudio(title: string): StudioPiece[] {
  const waiting = `Add a lecture, a slide deck, or your own notes to “${title}”. StudyHive drafts this from those sources only.`
  return [
    { kind: "audio", title: "Audio overview", blurb: "A short listen-through of the hive", duration: "8:00", body: waiting },
    { kind: "guide", title: "Study guide", blurb: "Terms, contrasts, and what to memorize", body: waiting },
    { kind: "briefing", title: "Briefing", blurb: "One page before lecture or lab", body: waiting },
    { kind: "faq", title: "FAQ", blurb: "The questions this material keeps raising", body: waiting },
    { kind: "quiz", title: "Quiz", blurb: "Check yourself against the sources", body: waiting },
    { kind: "timeline", title: "Timeline", blurb: "The order the ideas show up in", body: waiting },
  ]
}

export function blankNotebook(input: { title: string; course: string }): Notebook {
  return {
    id: `hive-${crypto.randomUUID()}`,
    title: input.title.trim(),
    course: input.course.trim() || "Untitled course",
    emoji: "🍯",
    updatedLabel: "Just now",
    summary: "A new hive. Add sources, then ask something only those sources can answer.",
    sources: [],
    prompts: [
      "What are the key terms so far?",
      "What should I review first?",
      "Summarize the sources I add",
    ],
    replies: [],
    messages: [],
    studio: blankStudio(input.title.trim()),
  }
}

export const SEED_NOTEBOOKS: Notebook[] = [
  {
    id: "memory",
    title: "Memory & Attention",
    course: "PSY 240 · Cognitive Psychology",
    emoji: "🐝",
    updatedLabel: "Updated today",
    summary: "Midterm hive. Encoding, working memory, attention, and why review beats rereading.",
    sources: [
      {
        id: "memory-lecture",
        title: "Lecture 04 — Encoding & retrieval",
        kind: "pdf",
        detail: "18 pages",
        excerpt:
          "Maintenance rehearsal keeps an item in the phonological loop by repetition. Elaborative rehearsal ties it to meaning you already know, and that is what improves later recall.",
        selected: true,
      },
      {
        id: "memory-notes",
        title: "Working memory model notes",
        kind: "notes",
        detail: "Your notes",
        excerpt:
          "Baddeley’s model splits working memory into a phonological loop, a visuospatial sketchpad, and a central executive. Dual-task interference shows up when two tasks share one of those systems.",
        selected: true,
      },
      {
        id: "memory-slides",
        title: "Week 4 slides — Attention",
        kind: "slides",
        detail: "24 slides",
        excerpt:
          "Selective attention filters early, but unattended information is not fully blocked. Cocktail-party effects and late-selection findings both show up on the slides.",
        selected: true,
      },
      {
        id: "memory-audio",
        title: "The forgetting curve",
        kind: "audio",
        detail: "14 min",
        excerpt:
          "Ebbinghaus mapped how quickly unrehearsed material drops off. Spaced retrieval flattens that curve more than another pass of rereading.",
        selected: false,
      },
    ],
    prompts: [
      "What is the difference between maintenance and elaborative rehearsal?",
      "How does working memory explain dual-task interference?",
      "What did we learn about the forgetting curve?",
      "How does selective attention actually work?",
    ],
    replies: [
      {
        match: ["rehearsal", "elaborative", "maintenance"],
        content:
          "Maintenance rehearsal repeats an item so it stays available, usually in the phonological loop. It does little for long-term recall. Elaborative rehearsal connects the item to meaning you already have, and that link is what makes retrieval easier later. [1]",
        citations: [{ sourceId: "memory-lecture", label: "1" }],
      },
      {
        match: ["working memory", "dual-task", "baddeley", "interference"],
        content:
          "Two tasks interfere when they draw on the same subsystem. Saying words while remembering a phone number both load the phonological loop, so performance drops. A verbal task paired with a spatial one interferes less, because the sketchpad is a separate system. The central executive is what assigns the work. [1]",
        citations: [{ sourceId: "memory-notes", label: "1" }],
      },
      {
        match: ["forgetting", "ebbinghaus", "curve", "spaced"],
        content:
          "Unrehearsed material falls off quickly, then more slowly — that is the curve Ebbinghaus plotted. A second reading barely changes it. Spaced retrieval does, because each successful recall is a new encoding event. [1]",
        citations: [{ sourceId: "memory-audio", label: "1" }],
      },
      {
        match: ["attention", "cocktail", "selective", "filter"],
        content:
          "Early-filter accounts say unattended input is dropped before meaning is analyzed. The slides also cover the counterevidence: you can hear your name in an unattended channel, which means some meaning gets through. Treat it as a continuum, not a single gate. [1]",
        citations: [{ sourceId: "memory-slides", label: "1" }],
      },
    ],
    messages: [],
    studio: [
      {
        kind: "audio",
        title: "Audio overview",
        blurb: "Two voices walk the midterm",
        duration: "12:40",
        body: `Host: The trap in this unit is treating rehearsal as one thing.\nGuest: Right. Repeating a list feels like studying. The lecture is clear that maintenance only parks the item. Elaborative rehearsal is the one that changes whether you can get it back on Friday.\nHost: And the notes split the system that is doing the parking.\nGuest: Phonological loop for sound, sketchpad for space, executive for control. If two tasks share a box, they collide. That is the whole dual-task story.\nHost: Attention is the other half of the exam.\nGuest: Don’t memorize “there is a filter.” The slides want the tension: some information is dropped early, and some meaning still leaks through.\nHost: Then the curve.\nGuest: Rereading flatters you. Spaced retrieval is what flattens forgetting. If you only remember one study habit from this hive, remember that.`,
      },
      {
        kind: "guide",
        title: "Study guide",
        blurb: "What the midterm is actually testing",
        body: `Know cold\n• Maintenance vs elaborative rehearsal, and which one predicts recall.\n• The three parts of Baddeley’s working memory, plus one dual-task example.\n• Why a cocktail-party finding challenges a strict early filter.\n• What the forgetting curve claims, and why a second reading is a weak fix.\n\nContrasts worth a sentence each\n• Loop vs sketchpad: same executive, different content, different interference.\n• Early vs late selection: where meaning is allowed to matter.\n• Rereading vs spaced retrieval: familiarity vs a new encoding event.\n\nLikely short answer\n“Why can I recite a list in the library and blank on it in the exam?” Because the list was maintained, not elaborated, and it was never retrieved after a delay.`,
      },
      {
        kind: "briefing",
        title: "Briefing",
        blurb: "Read this on the way into section",
        body: `This hive is about the gap between “I just had it” and “I can get it back.”\n\nEncoding only sticks when new material attaches to meaning. Working memory is where that work happens, and it is capacity-limited in specific ways, not as one bucket. Attention decides what even enters that work. Time decides what survives it.\n\nIf a classmate says they studied by rereading the slides twice, you already know the objection: familiarity is not retrieval.`,
      },
      {
        kind: "faq",
        title: "FAQ",
        blurb: "Questions the sources keep inviting",
        body: `Is rehearsal always good?\nOnly the elaborative kind helps later recall. Repeating a string mostly keeps it alive for a few seconds.\n\nDo two hard tasks always interfere?\nNo. Interference shows up when they share a subsystem. A verbal load and a spatial load can coexist better than two verbal loads.\n\nIs unattended speech ignored?\nNot completely. Your name, and other significant items, can break through. That is why a single filter story is too clean.\n\nWhat should I do instead of rereading?\nClose the notes and retrieve. Space those attempts. The curve is the argument.`,
      },
      {
        kind: "quiz",
        title: "Quiz",
        blurb: "Five checks against the sources",
        body: `1. Elaborative rehearsal is best described as\nA. Repeating an item to keep it in the loop\nB. Linking an item to meaning you already know\nC. Filtering unattended speech before meaning\nAnswer: B — Lecture 04\n\n2. Two verbal tasks interfere more than a verbal task and a spatial task because they\nA. Both require the central executive only\nB. Share the phonological loop\nC. Exceed the forgetting curve\nAnswer: B — Working memory notes\n\n3. A cocktail-party effect is awkward for which claim?\nA. Unattended input is fully dropped before meaning\nB. Working memory has subsystems\nC. Spacing helps retention\nAnswer: A — Week 4 slides\n\n4. Ebbinghaus’s curve falls fastest when material is\nA. Elaborated and retrieved later\nB. Left unrehearsed\nC. Stored in the sketchpad\nAnswer: B — The forgetting curve\n\n5. Rereading a chapter twice mainly increases\nA. Familiarity\nB. A new retrieval route\nC. Central executive capacity\nAnswer: A — The forgetting curve`,
      },
      {
        kind: "timeline",
        title: "Timeline",
        blurb: "The order this unit builds",
        body: `1. Attention selects what gets in. Early and late selection are both in the slides.\n2. Working memory holds and works on what got in. Subsystems explain interference.\n3. Rehearsal decides whether the hold becomes a memory. Elaboration beats repetition.\n4. Forgetting describes the loss if you never retrieve it. Spacing is the intervention.`,
      },
    ],
  },
  {
    id: "carbonyls",
    title: "Carbonyl Reactions",
    course: "CHEM 231 · Organic Chemistry",
    emoji: "🧪",
    updatedLabel: "Updated yesterday",
    summary: "Nucleophiles, reductions, and the aldol. Built from the problem set and lab notes.",
    sources: [
      {
        id: "chem-chapter",
        title: "Chapter 19 — Aldehydes & ketones",
        kind: "pdf",
        detail: "32 pages",
        excerpt:
          "The carbonyl carbon is electrophilic. A Grignard reagent adds as a carbon nucleophile and, after workup, turns an aldehyde or ketone into an alcohol.",
        selected: true,
      },
      {
        id: "chem-lab",
        title: "Lab 6 notes — NaBH4 reduction",
        kind: "notes",
        detail: "Lab notes",
        excerpt:
          "Sodium borohydride reduces aldehydes and ketones to alcohols and leaves esters alone under these conditions. Lithium aluminum hydride is the reagent that will also take esters.",
        selected: true,
      },
      {
        id: "chem-slides",
        title: "Aldol condensation slides",
        kind: "slides",
        detail: "16 slides",
        excerpt:
          "Base pulls an alpha proton, the enolate attacks another carbonyl, and heat pushes the addition product toward the conjugated condensation product.",
        selected: true,
      },
    ],
    prompts: [
      "What does a Grignard reagent do to a ketone?",
      "When do I use NaBH4 instead of LiAlH4?",
      "Walk me through an aldol condensation",
    ],
    replies: [
      {
        match: ["grignard", "ketone", "nucleophile"],
        content:
          "A Grignard reagent is a carbon nucleophile. It adds to the carbonyl carbon of a ketone. Acidic workup then gives a tertiary alcohol. The same addition to an aldehyde gives a secondary alcohol. [1]",
        citations: [{ sourceId: "chem-chapter", label: "1" }],
      },
      {
        match: ["nabh4", "lialh4", "borohydride", "reduction", "ester"],
        content:
          "Use NaBH4 when the target is an aldehyde or a ketone and you need to leave esters untouched. Reach for LiAlH4 when the ester itself has to be reduced. The lab notes are explicit that NaBH4 will not do that second job under these conditions. [1]",
        citations: [{ sourceId: "chem-lab", label: "1" }],
      },
      {
        match: ["aldol", "enolate", "condensation"],
        content:
          "Base removes an alpha proton to make an enolate. That enolate attacks a second carbonyl, giving the aldol addition product. Heat eliminates water and leaves the conjugated aldol condensation product. [1]",
        citations: [{ sourceId: "chem-slides", label: "1" }],
      },
    ],
    messages: [],
    studio: [
      {
        kind: "audio",
        title: "Audio overview",
        blurb: "Reagents, said out loud",
        duration: "9:15",
        body: `Host: Start with the carbon that is hungry.\nGuest: The carbonyl carbon. Nucleophiles add there. A Grignard is just a carbon nucleophile with a magnesium attached, and workup is what makes it an alcohol.\nHost: Then the reductions, because people mix them up.\nGuest: Borohydride is the gentler one. Aldehydes and ketones, yes. Esters, no. Aluminum hydride does not have that courtesy.\nHost: And the aldol?\nGuest: Make an enolate, have it attack another carbonyl, then decide whether you stop at the addition or heat it into the condensation. Conjugation is the reason the second step is favored.`,
      },
      {
        kind: "guide",
        title: "Study guide",
        blurb: "Reagent choice in one pass",
        body: `Additions\n• Grignard + ketone → tertiary alcohol after workup.\n• Grignard + aldehyde → secondary alcohol after workup.\n\nReductions\n• NaBH4: aldehydes and ketones. Esters survive.\n• LiAlH4: aldehydes, ketones, and esters.\n\nAldol\n• Enolate forms at the alpha carbon.\n• Addition product first, condensation product after heat.\n• The condensation product is conjugated. That is why it wins.\n\nExam habit\nName the nucleophile, name what it hits, then name the workup. Most lost points skip the third.`,
      },
      {
        kind: "briefing",
        title: "Briefing",
        blurb: "Before the problem set",
        body: `Every reaction in this hive is the carbonyl carbon being attacked.\n\nThe questions change the nucleophile. Carbon from a Grignard. Hydride from a borohydride or from LiAlH4. An enolate, which is just another carbon nucleophile made from a carbonyl.\n\nIf a problem mentions an ester and a mild hydride, the ester is a spectator. If it mentions heat and two carbonyls, they want the condensation product, not the aldol alcohol.`,
      },
      {
        kind: "faq",
        title: "FAQ",
        blurb: "The mix-ups from lab",
        body: `Why didn’t my ester reduce?\nYou used NaBH4. The lab notes say it leaves esters alone.\n\nDo I need acid after a Grignard?\nYes. The addition gives an alkoxide. Workup is what protonates it to the alcohol.\n\nWhere does the new carbon–carbon bond come from in an aldol?\nThe alpha carbon of the enolate, attacking the carbonyl carbon of the second molecule.\n\nAddition or condensation?\nRoom temperature, stop at addition if the problem says so. Heat, draw the unsaturated product.`,
      },
      {
        kind: "quiz",
        title: "Quiz",
        blurb: "Reagent decisions",
        body: `1. A Grignard added to a ketone, then H3O+, gives\nA. A secondary alcohol\nB. A tertiary alcohol\nC. An ester\nAnswer: B — Chapter 19\n\n2. Which hydride reduces an ester?\nA. NaBH4\nB. LiAlH4\nC. Neither\nAnswer: B — Lab 6 notes\n\n3. The nucleophile in an aldol is\nA. The carbonyl oxygen\nB. An enolate carbon\nC. A hydride\nAnswer: B — Aldol slides\n\n4. Heat in an aldol sequence favors\nA. The addition product\nB. The conjugated condensation product\nC. The Grignard\nAnswer: B — Aldol slides`,
      },
      {
        kind: "timeline",
        title: "Timeline",
        blurb: "How a problem unfolds",
        body: `1. Find the carbonyl. That carbon is the electrophile.\n2. Identify the nucleophile: Grignard carbon, hydride, or enolate.\n3. Draw the addition.\n4. Apply workup or heat. That step picks alcohol, ester cleavage, or condensation product.`,
      },
    ],
  },
  {
    id: "eighteen",
    title: "Europe in 1848",
    course: "HIST 210 · Modern Europe",
    emoji: "📜",
    updatedLabel: "Updated Monday",
    summary: "Why the revolutions spread, what they demanded, and why so many of them failed.",
    sources: [
      {
        id: "hist-reader",
        title: "Reader — The springtime of peoples",
        kind: "pdf",
        detail: "22 pages",
        excerpt:
          "1848 was not one revolution. Harvest failure, a credit crisis, and a shared liberal vocabulary let uprisings travel from Paris across Central Europe within weeks.",
        selected: true,
      },
      {
        id: "hist-lecture",
        title: "Lecture — Frankfurt and the national question",
        kind: "notes",
        detail: "From class",
        excerpt:
          "The Frankfurt Parliament could debate a Germany. It could not command an army. When it offered the crown to the Prussian king, he refused a crown that came from a parliament rather than from the princes.",
        selected: true,
      },
      {
        id: "hist-essay",
        title: "Seminar essay — Why they failed",
        kind: "web",
        detail: "Draft",
        excerpt:
          "Liberals wanted constitutions. Radicals wanted social change. Nationalists wanted borders. Those demands pulled apart as soon as the regimes began to give a little.",
        selected: true,
      },
    ],
    prompts: [
      "Why did 1848 spread so quickly?",
      "What happened at the Frankfurt Parliament?",
      "Why did so many of the revolutions fail?",
    ],
    replies: [
      {
        match: ["spread", "quickly", "paris", "1848", "why did"],
        content:
          "Paris provided the spark, but the reader’s point is that the ground was already shared: bad harvests, tight credit, and a liberal language of constitutions that traveled faster than any army. That is why cities rose within weeks of each other rather than years. [1]",
        citations: [{ sourceId: "hist-reader", label: "1" }],
      },
      {
        match: ["frankfurt", "parliament", "crown", "prussia"],
        content:
          "Frankfurt could write a constitution and argue about who belonged in Germany. It had no army of its own. The offer of a crown to the Prussian king failed because he would not accept sovereignty that came from an elected assembly. [1]",
        citations: [{ sourceId: "hist-lecture", label: "1" }],
      },
      {
        match: ["fail", "failed", "liberal", "radical", "nationalist"],
        content:
          "The coalitions were temporary. Liberals would take a constitution and stop. Radicals wanted social reform that liberals feared. Nationalists cared about the map more than either program. Once rulers offered a partial concession, the alliance split and the armies returned. [1]",
        citations: [{ sourceId: "hist-essay", label: "1" }],
      },
    ],
    messages: [],
    studio: [
      {
        kind: "audio",
        title: "Audio overview",
        blurb: "A briefing you can walk with",
        duration: "11:05",
        body: `Host: Don’t call it the revolution of 1848.\nGuest: Call it a season. Paris, then Vienna, Berlin, Milan, the German states. Same months, different demands.\nHost: Why together?\nGuest: Hunger and credit made people desperate. A shared liberal script made the demands recognizable from one city to the next.\nHost: Frankfurt is the case study in having the argument and not the power.\nGuest: A parliament without an army, offering a crown the king would not take from their hands.\nHost: And the ending.\nGuest: The people who started together wanted different finishes. Constitutions, social change, or a nation. That split is the failure, more than any single battle.`,
      },
      {
        kind: "guide",
        title: "Study guide",
        blurb: "Causes, Frankfurt, collapse",
        body: `Causes worth separating\n• Material: harvest failure and a credit crisis.\n• Political: a circulating demand for constitutions.\n• Contagion: Paris showed it was possible, quickly.\n\nFrankfurt\n• Debated the shape of Germany.\n• Could not enforce a decision.\n• The Prussian king refused a crown from a parliament.\n\nWhy it came apart\n• Liberals, radicals, and nationalists were allies only against the old regimes.\n• A small concession was enough to peel the liberals away.\n• Armies that had hesitated in the spring were reliable again by autumn.\n\nLine to keep\n1848 spread because the crisis was shared. It failed because the goals were not.`,
      },
      {
        kind: "briefing",
        title: "Briefing",
        blurb: "Before seminar",
        body: `The reading refuses a single 1848. Treat each city as a local fight that borrowed a common language.\n\nFrankfurt is not a footnote. It is the clearest place to see liberal nationalism without the means to make a state.\n\nIf you are asked “why did they fail,” do not stop at “the armies won.” Say who left the coalition, and why a constitution was enough for some of them.`,
      },
      {
        kind: "faq",
        title: "FAQ",
        blurb: "Distinctions the essay hinges on",
        body: `Was 1848 one event?\nNo. The reader calls it a springtime: many uprisings, one season.\n\nDid Frankfurt fail only because the king said no?\nThe refusal mattered. So did the fact that the parliament had no force behind the offer.\n\nWho wanted what?\nLiberals: constitutions and property. Radicals: social change. Nationalists: a people and a border. They shared enemies, not programs.\n\nWhat should a conclusion argue?\nShared crisis explains the spread. Divided aims explain the collapse.`,
      },
      {
        kind: "quiz",
        title: "Quiz",
        blurb: "Check the argument, not the dates only",
        body: `1. The reader explains the speed of 1848 mainly through\nA. One coordinated army\nB. A shared material crisis and a shared political language\nC. The Frankfurt Parliament’s army\nAnswer: B — Reader\n\n2. The Prussian king refused the Frankfurt crown because\nA. It came from a parliament rather than the princes\nB. Germany had already unified\nC. He supported the radicals\nAnswer: A — Lecture notes\n\n3. The seminar draft says the revolutions failed when\nA. Every faction wanted the same constitution\nB. Liberals, radicals, and nationalists pulled apart\nC. The harvest recovered in January\nAnswer: B — Seminar essay`,
      },
      {
        kind: "timeline",
        title: "Timeline",
        blurb: "The season, compressed",
        body: `Winter 1847–48 — Harvest failure and tight credit.\nFebruary 1848 — Paris falls, and the news travels.\nMarch — Vienna, Berlin, the Italian states, the German states.\nSpring–summer — Frankfurt debates a Germany it cannot enforce.\nAutumn — Coalitions split. Armies restore the regimes that had bent in March.`,
      },
    ],
  },
]
