import { AudioLines, Library, MessageSquareText, Sparkles, Trash } from "lucide-react";

export const NAV_LINKS = [
    {
        title: "Product",
        href: "/hives",
        menu: [
            {
                title: "Sources",
                tagline: "Lectures, slides, and notes in one hive.",
                href: "/hives",
                icon: Library,
            },
            {
                title: "Grounded chat",
                tagline: "Answers that cite the source they came from.",
                href: "/hives",
                icon: MessageSquareText,
            },
            {
                title: "Studio",
                tagline: "Study guides, quizzes, and briefings.",
                href: "/hives",
                icon: Sparkles,
            },
            {
                title: "Audio overview",
                tagline: "Listen through a lecture instead of rereading it.",
                href: "/hives",
                icon: AudioLines,
            },
        ],
    },
    {
        title: "Pricing",
        href: "/#pricing",
    },
    {
        title: "Stories",
        href: "/#stories",
    },
];

import { FileUp, BookOpenCheck, Bot, Clock, LayoutDashboard } from 'lucide-react';

export const COURSE_NAV_LINKS = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Trash",
    href: "/trash",
    icon: Trash,
  },
  {
    title: "Study Tools",
    href: "/tools",
    icon: Bot,
  },
  {
    title: "My Files",
    href: "/files",
    icon: BookOpenCheck,
  },
  {
    title: "Recent Activity",
    href: "/recents",
    icon: Clock,
  },
];
