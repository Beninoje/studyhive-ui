"use client"
import {
  Folder,
  Forward,
  MoreHorizontal,
  Plus,
  Settings,
  Trash2,
  User,
  type LucideIcon,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { Button } from "../ui/button"
import Link from "next/link"
type Props = {
  hiveId:string
}
export function NavPlatform({hiveId}: Props) {
  const { isMobile } = useSidebar()
  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>
        Platform
      </SidebarGroupLabel>
      <SidebarMenu>

          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href={`/app/hives/${hiveId}/settings`}>
                <Settings/>
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href={`/app/profile`}>
                <User/>
                <span>Profile</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

      </SidebarMenu>
    </SidebarGroup>
  )
}