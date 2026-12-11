'use client'
import { trpc } from '@/app/_trpc/client';
import { useHiveStore } from '@/lib/stores/useHiveStore';
import { Course, Hive } from '@prisma/client';
import { Loader2, MoreHorizontal, Pen, Trash2 } from 'lucide-react';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { RenameCourseDialog } from '../dashboard/rename-course-dialog';
import { DeleteCourseDialog } from '../dashboard/delete-course-dialog';
import { Button } from '../ui/button';
import CourseItem from './course-item';

type Props = {
    hives: Hive[]
}

const CourseList = ({ hives }: Props) => {
    const pathname = usePathname();
    const segements = pathname.split("/");
    const activeHiveId = segements[3];

    const activeHive = hives.find((hive) => hive.id === activeHiveId) || hives[0];
    const { data: courses = [], isLoading,refetch } = trpc.getUserCourses.useQuery(
        { hiveId: activeHive!.id },
        { enabled: !!activeHive!.id }
    );

        const [selectedCourse, setSelectedCourse] = useState<{
            course: Course | null
            action: "rename" | "delete" | null
          }>({ course: null, action: null })

    const container = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    


    return (
        <div className='py-4'>
            {isLoading ? (
                <div className="w-full flex justify-center pt-4">
                    <Loader2 className="animate-spin w-5" />
                </div>
            ) : courses.length === 0 ? (
                <div className="">
                    You do not have any courses!
                </div>
            ) : (
                <motion.ul
                    className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4'
                    variants={container}
                    initial="hidden"
                    animate="show"
                >
                    {courses.map((item) => (
                        <CourseItem 
                            key={item.id}
                            id={item.id} 
                            name={item.name} 
                            emoji={item.emoji} 
                            createdAt={item.createdAt} 
                            setSelectedCourse={setSelectedCourse}
                            course={item}
                            hiveId={activeHive.id}
                            animationState={{ initial: 'hidden', animate: 'show' }}
                        />
                    ))}
                </motion.ul>
            )}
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
        </div>
    )
}

export default CourseList;
