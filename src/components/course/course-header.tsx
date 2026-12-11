'use client'
import { trpc } from '@/app/_trpc/client';
import { usePathname } from 'next/navigation';
import React from 'react'
import { Button } from '../ui/button';
import { CloudUpload } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import UploadDropzone from '../tools/upload-zone';
import { Course } from '@prisma/client';

type Props = {
    course:Course
}

const CourseHeader = ({course}: Props) => {
    // const pathname = usePathname();
    //     const segements = pathname.split("/");
    //     const hiveId = segements[3];
    //     const courseId = segements[5];
    //     const { data:course, isLoading, error } = trpc.getCourse.useQuery({
    //         hiveId:hiveId,
    //         courseId:courseId
    //     })
  return (
    <header className='w-full flex justify-between items-center'>
        <div className="flex items-center gap-2">
            <span className='flex justify-center items-center text-2xl bg-zinc-800 rounded-xl w-10 h-10'>{course?.emoji}</span>
            <h1 className='text-xl font-semibold'>{course!.name}</h1>
        </div>
        <div className="">
            <Dialog>
                <DialogTrigger asChild>
                <Button className='gap-2 rounded-xl bg-orange-400 hover:bg-orange-500'>
                    <CloudUpload className='w-4 h-4'/>
                    Upload
                </Button>
                </DialogTrigger>
                <DialogContent>
                    <UploadDropzone />
                </DialogContent>
            </Dialog>
        </div>
    </header>
  )
}

export default CourseHeader