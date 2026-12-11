"use client"
import React, { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Button } from '../ui/button'
import { Plus } from 'lucide-react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'


type Props = {}

const CreateHiveDialog = (props: Props) => {

    const [hiveName, setHiveName] = useState("")

    const [openDialog, setOpenDialog] = useState(false)
    const [loading, setIsLoading] = useState(false)
    const router = useRouter()

    


    const handleCreateHive = async () => {
        try {
            setIsLoading(true)
            const res = await fetch("/api/hives", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name:hiveName
                }),
            })
    
            if (!res.ok) {
                throw new Error("Failed to create hive")
            }
    
            const data = await res.json()
            toast.success("Hive successfully made!")
            
            setHiveName("")
            setOpenDialog(false)
            router.push(`/app/hives/${data.id}`)
        } catch (err:any) {
            console.error("Error:", err)
            toast.error("Error creating a hive")
        } finally {
            setIsLoading(false)
        }
    }
  return (
    <Dialog open={openDialog} onOpenChange={setOpenDialog}>  
            <DialogTrigger asChild >
                <div className="flex justify-start w-full items-center gap-2 rounded-sm p-2 cursor-pointer transition-colors hover:bg-accent hover:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50">
                    <div className="flex size-6 items-center justify-center rounded-md border bg-background">
                        <Plus className="size-4" />
                    </div>
                    <div className="font-medium text-xs ">Add Hive</div>
                </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create your Hive</DialogTitle>
                    <DialogDescription>
                        Choose an emoji and name your course.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4 relative">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Name
                        </Label>
                        <Input
                            id="name"
                            value={hiveName}
                            onChange={(e) => setHiveName(e.target.value)}
                            className="col-span-3"
                            placeholder="e.g. My Study Hive"
                        />
                    </div>
                </div>
                <DialogFooter>
                    <Button
                        type="submit"
                        onClick={handleCreateHive}
                        disabled={loading || hiveName.trim() === ""}
                        className='bg-orange-400 hover:bg-orange-500'
                    >
                        {loading ? "Creating..." : "Create Hive"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
  )
}

export default CreateHiveDialog