'use client'

import { useState } from "react"
import dynamic from "next/dynamic"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import * as Popover from "@radix-ui/react-popover"
import { toast } from "sonner"
import { trpc } from "@/app/_trpc/client"

// Dynamically import the emoji picker
const EmojiPicker = dynamic(() => import("emoji-picker-react"), { ssr: false })

type Props = {
    activeHiveId: String
    refetchCourses: ()=> void
}

export function AddCourseDialog({ activeHiveId,refetchCourses }: Props) {
    const [emoji, setEmoji] = useState("📘")
    const [courseName, setCourseName] = useState("")
    const [open, setOpen] = useState(false)
    const [openDialog, setOpenDialog] = useState(false)
    const [loading, setIsLoading] = useState(false)
    const isValid = () => {
        return courseName.trim() !== "" && emoji.trim() !== ""

    }

    const handleCreateCourse = async () => {
        try {
            if(!isValid())
            {
                toast.error("Please fill out all required fields before proceeding");
                return;
            }
            setIsLoading(true)
            const res = await fetch("/api/courses", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    emoji: emoji,
                    name: courseName,
                    hiveId: activeHiveId,
                }),
            })
    
            if (!res.ok) {
                throw new Error("Failed to create course")
            }
    
            const data = await res.json()
            toast.success("Course successfully made!")
            refetchCourses()
            setCourseName("")
            setEmoji("📘")
            setOpen(false)
            setOpenDialog(false)
        } catch (err:any) {
            console.error("Error:", err)
            toast.error("Error creating a course")
        } finally {
            setIsLoading(false)
        }
    }
    
  
    return (
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>  
            <DialogTrigger asChild>
                <Button className="!bg-transparent p-1 h-auto">
                    <Plus className="w-3 h-3 text-muted-foreground" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add a Course</DialogTitle>
                    <DialogDescription>
                        Choose an emoji and name your course.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4 relative">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label className="text-right">Emoji</Label>
                        <div className="col-span-3">
                            <Popover.Root open={open} onOpenChange={setOpen}>
                                <Popover.Trigger asChild>
                                    <Button variant="outline" size="sm">
                                        <span className="text-xl">{emoji}</span>
                                    </Button>
                                </Popover.Trigger>
                                <Popover.Portal>
                                    <Popover.Content className="z-50 bg-white rounded-md shadow-md">
                                        <EmojiPicker
                                            onEmojiClick={(emojiData) => {
                                                setEmoji(emojiData.emoji)
                                                setOpen(false)
                                            }}
                                            height={350}
                                            width={300}
                                        />
                                    </Popover.Content>
                                </Popover.Portal>
                            </Popover.Root>
                        </div>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Name
                        </Label>
                        <Input
                            id="name"
                            value={courseName}
                            onChange={(e) => setCourseName(e.target.value)}
                            className="col-span-3"
                            placeholder="e.g. Biology 101"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button
                        type="submit"
                        onClick={handleCreateCourse}
                        className="bg-orange-400 hover:bg-orange-500"
                        disabled={loading || !isValid()}
                    >
                        {loading ? "Saving..." : "Save Course"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
