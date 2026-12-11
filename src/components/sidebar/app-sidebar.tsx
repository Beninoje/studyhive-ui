"use client"
import * as React from "react"
import {
  AudioWaveform,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  Bot,
  CalendarClock,
  Command,
  EyeOff,
  FileSignature,
  FileText,
  FlaskConical,
  Frame,
  GalleryVerticalEnd,
  Map,
  Mic,
  PenLine,
  PieChart,
  Settings,
  Settings2,
  Share2,
  ShieldCheck,
  SquareTerminal,
  Users2,
} from "lucide-react"


import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { NavMain } from "./nav-main"
import { HiveSwitcher } from "./team-switcher"
import { NavProducts } from "./nav-projects"
import { NavUser } from "./nav-user"


import { usePathname } from "next/navigation"
import SubscriptionBannerFooter from "./subscription-banner-footer"
import { NavCourses } from "./nav-courses"
import { NavPlatform } from "./nav-platform"
import { useHiveStore } from "@/lib/stores/useHiveStore"
import { User } from "@/types"
// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Settings",
      url: "#",
      icon: Settings,
      items: [
        {
          title: "Hives",
          url: "#",
        },
        {
          title: "Courses",
          url: "#",
        },
        {
          title: "Plans",
          url: "#",
        },
      ],
    },
    {
      title: "Settings",
      url: "",
      icon: Settings,
      items: [
        {
          title: "Hives",
          url: "#",
        },
        {
          title: "Courses",
          url: "#",
        },
        {
          title: "Plans",
          url: "#",
        },
      ],
    },
  ],
  platform : [
    {
      name: "Settings",
      url: ``,
      icon: Settings
    }
  ],
  tools: [
    {
      name: "Quiz Generator",
      url: "/app/tools/quiz-generator",
      icon: BookOpenCheck, // represents tests/quizzes
      pathname:"quiz-generator"
    },
    {
      name: "Smart Summarizer",
      url: "/app/tools/summarizer",
      icon: FileText, // represents summarizing long docs
      pathname:"summarizer"
    },
    {
      name: "Concept Mapper",
      url: "/app/tools/concept-mapper",
      icon: Share2, // represents visual connection/mapping
      pathname:"concept-mapper"
      // Use React node for this: https://www.youtube.com/watch?v=GNI4ZKyXbpA&list=PLkeoo2ahcgveGnQ9TLsDkxwOda_v4J0_v
    },
    {
      name: "BeeBuddy AI",
      url: "#",
      icon: Bot, // represents an AI assistant
    },
    {
      name: "Study Scheduler",
      url: "#",
      icon: CalendarClock, // scheduling/time management
    },
    {
      name: "Podcast Generator",
      url: "/app/tools/podcast-generator",
      icon: Mic, // writing/editing tool
      pathname:"podcast-generator"
    },
    // {
    //   name: "Note Refiner",
    //   url: "#",
    //   icon: FileSignature, // enhancing/refining notes
    // },
    // {
    //   name: "Exam Mode",
    //   url: "#",
    //   icon: ShieldCheck, // focus/protection from distractions
    // },
    // {
    //   name: "Group Hive",
    //   url: "#",
    //   icon: Users2, // collaborative study space
    // },
    // {
    //   name: "Focus Mode",
    //   url: "#",
    //   icon: EyeOff, // distraction-free study environment
    // },
  ]
  
}
interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  user: User; 

}
export function AppSidebar({user,...props }: AppSidebarProps) {
    const { activeHive, setActiveHive } = useHiveStore()

    // React.useEffect(() => {
    //   if (!activeHive && hives.length > 0) {
    //     setActiveHive(hives[0]); 
    //   }
    // }, [activeHive, setActiveHive]);

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <HiveSwitcher hives={user.hive} />
      </SidebarHeader>
      <SidebarContent>
        {/* <NavMain items={data.navMain} /> */}
        <NavPlatform hiveId={activeHive?.id} />
        <NavCourses hiveId={activeHive?.id} />
        <NavProducts products={data.tools} />
      </SidebarContent>
      <SidebarFooter>
        <SubscriptionBannerFooter/>
        <NavUser user={user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}