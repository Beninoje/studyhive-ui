"use client"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import EmojiPicker from "emoji-picker-react"
import * as Popover from "@radix-ui/react-popover"

import { toast } from "sonner"
import { Course } from "@/types"

export function RenameCourseDialog({
  course,
  open,
  onOpenChange,
  refetch,
}: {
  course: Course
  open: boolean
  onOpenChange: (open: boolean) => void
  refetch: () => void
}) {
  const [emoji, setEmoji] = useState(course.emoji)
  const [name, setName] = useState(course.name)
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  // const { mutate: updateCourse } = trpc.updateCourse.useMutation()

  const handleRename = () => {
    setLoading(true)
    // updateCourse(
    //   { courseId:course.id, name, emoji },
    //   {
    //     onSuccess: () => {
    //       refetch()
    //       toast.success("Course successfully renamed!")
    //       setLoading(false)
    //       onOpenChange(false)
    //     },
    //     onError: () => {
    //       toast.error("Error renaming course")
    //       setLoading(false)
    //     },
    //   }
    // )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Rename Course</DialogTitle>
          <DialogDescription>
            Update the emoji and name for your course.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Emoji</Label>
            <div className="col-span-3">
              <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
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
                        setIsOpen(false)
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
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="col-span-3"
              placeholder="Course name"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            type="submit"
            onClick={handleRename}
            disabled={loading || !name.trim()}
          >
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}