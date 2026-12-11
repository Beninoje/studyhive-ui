import React from 'react'
import { motion, AnimatePresence } from 'framer-motion';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { MoreHorizontal, Pen, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Course } from '@prisma/client';
import Link from 'next/link';
type Props = {
    name: string,
    emoji: string,
    createdAt: string,
    id: string,
    course: Course,
    setSelectedCourse: ({
      course,
      action,
    }: {
      course: Course,
      action: "rename" | "delete",
    }) => void;
    hiveId:string;

  };

const CourseItem = ({name, emoji, createdAt, id, setSelectedCourse, course,hiveId}: Props) => {
    const courseItem = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 },
    };
  return (
    <motion.li
        variants={courseItem}
        className="relative cursor-pointer flex flex-col p-3 border dark:border-zinc-700 border-zinc-100 bg-zinc-50 rounded-lg dark:bg-zinc-800 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition duration-200 ease-in-out transform hover:scale-[1.02]"
    >
                <Link href={`/app/hives/${hiveId}/course/${id}`} className='flex justify-start gap-3 items-center w-full '>
                        <div className="dark:bg-zinc-700 bg-zinc-200 w-12 h-12 text-xl rounded-full flex justify-center items-center border dark:border-zinc-600 border-zinc-200">
                            {emoji}
                        </div>
                        <div className="truncate">
                            {name}
                        </div>
                </Link>
            
            <div className="flex w-full justify-between items-center pt-3">
                <span className="text-sm text-muted-foreground">
                    Created: {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
                </span>
                <DropdownMenu>
        <DropdownMenuTrigger asChild className='z-10 cursor-pointer hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg w-6 h-6 p-1'>
                <MoreHorizontal className='w-4'/>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuItem 
                className="gap-2 cursor-pointer"
                onClick={() => setSelectedCourse({ 
                    course, 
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
                    course, 
                    action: "delete" 
                })}
            >
            <Trash2 className="w-4 text-red-500 dark:text-red-300" />
            <span className='text-red-500 dark:text-red-300'>Delete Course</span>
            </DropdownMenuItem>
        </DropdownMenuContent>
        </DropdownMenu>
            </div>

            
        </motion.li>
  )
}

export default CourseItem