'use client'
import { COURSE_NAV_LINKS } from '@/utils/constants/nav-links'
import { Course } from '@prisma/client'
import React, { useState } from 'react'
import CourseNavLink from './course-nav-link'
import { usePathname } from 'next/navigation'
import { Button } from '../ui/button'
import { ArrowLeftFromLine, ArrowRightFromLine, Bookmark, Settings } from 'lucide-react'
import { NavMain } from '../nav-main'

type Props = {
  course: Course
}



const CourseSidebar = ({ course }: Props) => {
  const pathname = usePathname();
  const segements = pathname.split("/");
  const hiveId = segements[3];

  const [isCollapsed, setIsCollapsed] = useState(false);

  const data = {

    navMain: [
      {
        title: "Favourites",
        url: "#",
        icon: Bookmark,
        items: [
          {
            title: "Hives",
            url: "#",
          },
          {
            title: "Courses",
            url: "#",
          },
          {
            title: "Plans",
            url: "#",
          },
        ],
        isActive:isCollapsed
      },
    ],
  
    
    
  }

  return (
    <div
      className={`sticky top-0 h-screen shrink-0 transition-all duration-300 ease-in-out bg-sidebar border-r dark:border-zinc-800 p-4 ${
        isCollapsed ? 'w-[70px]' : 'w-[250px] justify-center'
      }`}
    >

      {!isCollapsed ? (
        <div className="pt-1">
          <h1 className="text-xl font-semibold">Your Content</h1>
        </div>
      ): (
        <div className="w-full flex justify-center">
          <Button
            onClick={() => setIsCollapsed(!isCollapsed)} 
            className="flex justify-center items-center text-xl bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 rounded-full w-10 h-10 ">
            {course.emoji}
          </Button>
        </div>
        
      )}

      <ul className={`pt-5 space-y-2`}>
        {COURSE_NAV_LINKS.map((item) => (
          <CourseNavLink
            key={item.title}
            href={`/app/hives/${hiveId}/course/${course.id}${item.href}`}
            title={item.title}
            icon={item.icon}
            collapsed={isCollapsed}
          />
        ))}
      </ul>

      <div className="dark:bg-zinc-800 bg-zinc-200 h-[1px] my-3" />

      <div className={`${isCollapsed ? 'hidden' : 'block'} absolute top-4 right-[-15px] z-10`}>
        <Button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex justify-center items-center  rounded-full w-8 h-8 !p-0 bg-orange-400 hover:bg-orange-500 dark:bg-zinc-700 border dark:border-zinc-600 dark:hover:bg-zinc-600 shadow-md"
        >
          {isCollapsed ? (
            <ArrowRightFromLine className="w-4 dark:text-zinc-200" />
          ) : (
            <ArrowLeftFromLine className="w-4 dark:text-zinc-200" />
          )}
        </Button>
      </div>
      <NavMain items={data.navMain} />

      <div className="dark:bg-zinc-800 bg-zinc-200 h-[1px] my-3" />
      
    </div>
  );
};

export default CourseSidebar;
