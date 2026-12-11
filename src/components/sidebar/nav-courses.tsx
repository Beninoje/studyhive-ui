"use client"
import {
  Folder,
  Forward,
  Loader2,
  MoreHorizontal,
  Pen,
  Plus,
  Trash2,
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
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog"
import { Label } from "../ui/label"
import { Input } from "../ui/input"
import { useState } from "react"
import EmojiPicker from "emoji-picker-react"
import { AddCourseDialog } from "../dashboard/create-course-dialong"

import Link from "next/link"

import * as Popover from "@radix-ui/react-popover"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../ui/alert-dialog"
import { RenameCourseDialog } from "../dashboard/rename-course-dialog"
import { DeleteCourseDialog } from "../dashboard/delete-course-dialog"
import { usePathname } from "next/navigation"
import { Course } from "@/types"



type Props = {
    hiveId:string


}
export function NavCourses({hiveId}: Props) {
    const [selectedCourse, setSelectedCourse] = useState<{
        course: Course | null
        action: "rename" | "delete" | null
      }>({ course: null, action: null })
    // const { data: courses = [], isLoading, error, refetch } = trpc.getUserCourses.useQuery(
    //     { hiveId},
    //     { enabled: !!hiveId } 
    // );
    const pathname = usePathname();
    const splitPathname = pathname.split('/')
    const activeCourseId = splitPathname[5]

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel className="justify-between">
        Courses
        <AddCourseDialog activeHiveId={hiveId} refetchCourses={refetch}/>
    </SidebarGroupLabel>
    <SidebarMenu>
    {isLoading ? (
        <div className="w-full flex justify-center pt-4">
            <Loader2 className="animate-spin w-5" />
        </div>
    ) : courses.length === 0 ? (
        <div className="w-full text-xs text-muted-foreground text-center py-4">
            You don't have any courses yet.
        </div>
    ) : (
        <>
            {courses.map((item) => (
                <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton asChild className={`${activeCourseId === item.id ? 'bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-300' : ''}`}>
                    <Link href={`/app/hives/${hiveId}/course/${item.id}`}>
                        {item.emoji}
                        <span>{item.name}</span>
                    </Link>
                    </SidebarMenuButton>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <SidebarMenuAction showOnHover>
                            <MoreHorizontal />
                            <span className="sr-only">More</span>
                            </SidebarMenuAction>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem 
                                className="gap-2 cursor-pointer"
                                onClick={() => setSelectedCourse({ 
                                    course: item, 
                                    action: "rename" 
                                })}
                            >
                            <Pen className="w-4" />
                            <span>Rename Course</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                className="gap-2 cursor-pointer"
                                onClick={() => setSelectedCourse({ 
                                    course: item, 
                                    action: "delete" 
                                })}
                            >
                            <Trash2 className="w-4" />
                            <span>Delete Course</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                        </DropdownMenu>
                </SidebarMenuItem>
            ))}
        </>
    )}
      </SidebarMenu>
      {selectedCourse.course && selectedCourse.action === "rename" && (
        <RenameCourseDialog
          course={selectedCourse.course}
          open={!!selectedCourse.course}
          onOpenChange={(open:boolean) => !open && setSelectedCourse({ course: null, action: null })}
          refetch={refetch}
        />
      )}

      {selectedCourse.course && selectedCourse.action === "delete" && (
        <DeleteCourseDialog
          course={selectedCourse.course}
          open={!!selectedCourse.course}
          onOpenChange={(open:boolean) => !open && setSelectedCourse({ course: null, action: null })}
          refetch={refetch}
        />
      )}
    </SidebarGroup>
  )
}