export const PLANS = [
    {
        name: "Explorer",
        info: "For most individuals",
        price: {
            monthly: 0,
            yearly: 0,
        },
        features: [
            { text: "3 hives" },
            { text: "Sources you select", limit: "20 sources" },
            { text: "Chat grounded in those sources" },
            { text: "Study guide", tooltip: "Drafted from the hive" },
            { text: "Citations on every answer" },
            { text: "Community examples", tooltip: "See how other students structure a hive" },
        ],
        btn: {
            text: "Open a hive",
            href: "/hives",
            variant: "default",
        }
    },
    {
        name: "Worker Bee",
        info: "For students in school",
        price: {
            monthly: 9,
            yearly: Math.round(9 * 12 * (1 - 0.12)),
        },
        features: [
            { text: "Unlimited hives" },
            { text: "Audio overview" },
            { text: "Quizzes and briefings" },
            { text: "Slide and note sources", tooltip: "PDFs, slides, notes, and recordings" },
            { text: "Source on and off", tooltip: "Answers follow only what you select" },
            { text: "Priority support", tooltip: "A person, before the exam" },
            { text: "Studio drafts", tooltip: "Guide, FAQ, timeline, quiz" },
        ],
        btn: {
            text: "Explore the hive",
            href: "/hives",
            variant: "purple",
        }
    },
    {
        name: "Busy Bee",
        info: "For large organizations",
        price: {
            monthly: 49,
            yearly: Math.round(49 * 12 * (1 - 0.12)),
        },
        features: [
            { text: "Shared class hives" },
            { text: "Unlimited sources" },
            { text: "Audio overviews for a cohort" },
            { text: "Staff briefing", tooltip: "One page before section" },
            { text: "Citation checks", tooltip: "Every claim points at an assigned source" },
            { text: "Dedicated manager", tooltip: "Help setting up a course hive" },
            { text: "Studio for the whole class", tooltip: "Guides and quizzes from the syllabus" },
        ],
        btn: {
            text: "See the product",
            href: "/hives",
            variant: "default",
        }
    }
];

export const PRICING_FEATURES = [
    {
        text: "Shorten links",
        tooltip: "Create shortened links",
    },
    {
        text: "Track clicks",
        tooltip: "Track clicks on your links",
    },
    {
        text: "See top countries",
        tooltip: "See top countries where your links are clicked",
    },
    {
        text: "Upto 10 tags",
        tooltip: "Add upto 10 tags to your links",
    },
    {
        text: "Community support",
        tooltip: "Community support is available for free users",
    },
    {
        text: "Priority support",
        tooltip: "Get priority support from our team",
    },
    {
        text: "AI powered suggestions",
        tooltip: "Get AI powered suggestions for your links",
    },
];

export const WORKSPACE_LIMIT = 2;