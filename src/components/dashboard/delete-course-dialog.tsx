"use client"

import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import { useState } from "react"
import { toast } from "sonner"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog"
import { Course } from "@/types"

export function DeleteCourseDialog({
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
  const [loading, setLoading] = useState(false)
  // const { mutate: deleteCourse } = trpc.deleteCourse.useMutation()

  const handleDelete = () => {
    setLoading(true)
    // deleteCourse(
    //   { courseId: course.id },
    //   {
    //     onSuccess: () => {
    //       refetch()
    //       toast.success("Course deleted!")
    //       setLoading(false)
    //       onOpenChange(false)
    //     },
    //     onError: () => {
    //         toast.error("Error deleting course")
    //         setLoading(false)
    //     },
    //   }
    // )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Course</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete "{course.name}"? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
            <Button onClick={() => onOpenChange(false)}>
                Cancel
            </Button>
          <Button onClick={handleDelete} disabled={loading} className="bg-orange-400 hover:bg-orange-500">
            {loading ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}