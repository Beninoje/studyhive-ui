"use client"
import * as React from "react"
import { ChevronsUpDown, Plus } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { Hive } from "@prisma/client"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "../ui/button"
import CreateHiveDialog from "../dashboard/create-hive-dialog"
import { useHiveStore } from "@/lib/stores/useHiveStore"

type Props = {
  hives:Hive[]
}

export function HiveSwitcher({hives}: {hives: Hive[]}) {
  // const [hive, setActiveHive] = React.useState(hives[0])
  const { activeHive, setActiveHive } = useHiveStore()
  const { isMobile } = useSidebar()
  const pathname = usePathname();
  const router = useRouter();

  
  if (!hives || hives.length === 0) {
    return null
  }

  // const segements = pathname.split("/");
  //   const activeHiveId = segements[3];
  // const activeHive = hives.find((hive) => hive.id === activeHiveId) || hives[0];

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        {hives ? (
          <DropdownMenu>
          <DropdownMenuTrigger asChild className="focus:outline-none">
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent 
              data-[state=open]:text-sidebar-accent-foreground
              focus:outline-none focus-visible:ring-0 focus-visible:ring-transparent"
            >
              <div className="flex aspect-square size-8 items-center justify-center  rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                {/* <activeTeam.logo className="size-4" /> */}
                {activeHive?.name
                  .split(" ")   
                  .slice(0, 2)  
                  .map(word=> word[0])  
                  .join("")}
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">
                  {activeHive?.name}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-xs text-muted-foreground">
              My Hives
            </DropdownMenuLabel>
            {hives.map((hive, index) => (
              <DropdownMenuItem
                key={hive.id} 
                onClick={() => setActiveHive(hive)}
                asChild 
                className="gap-2 p-2"
              >
                <Link href={`/app/hives/${hive.id}`} className="cursor-pointer">
                  <div className="flex size-7 items-center justify-center rounded-sm border text-xs p-2">
                    {/* <team.logo className="size-4 shrink-0" /> */}
                    {hive.name
                    .split(" ")   
                    .slice(0, 2)  
                    .map(word=> word[0])  
                    .join("")}
                  </div>
                  {hive.name}
                  {/* <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut> */}
                </Link>
                
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              className="gap-2 p-2 cursor-pointer" 
              asChild
            >
              
              <CreateHiveDialog/>
            </DropdownMenuItem>
          </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="w-full px-2 py-2">
            <Button className="bg-orange-400 hover:bg-orange-500 flex justify-center w-full  text-center  px-2 py-2 rounded-xl">Create Hive</Button>
          </div>
        )}
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
