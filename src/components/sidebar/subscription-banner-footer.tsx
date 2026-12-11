"use client"
import Link from 'next/link'
import React from 'react'
import { Gem, Package, Sparkles } from 'lucide-react'
import { useSidebar } from '../ui/sidebar'

type Props = {}

const SubscriptionBannerFooter = (props: Props) => {
  const { isMobile, open } = useSidebar()

  return (
    <div className={`${open ? 'mt-4  p-4 text-sm ' : 'w-full h-full'} rounded-md bg-orange-100 text-orange-900 dark:bg-orange-900/20 dark:text-orange-100`}>
      {open ? (
        <div className="flex flex-col items-start">
            <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-orange-600 dark:text-orange-300" />
                <h2 className='font-semibold'>Unlock Busy Bee 🐝</h2>
            </div>
            <p className='mt-2 text-[11px]'>
                Upgrade to access advanced study tools like Exam Mode, Smart Scheduler & more!
            </p>
            <Link 
                href="/"
                className="mt-2 inline-block w-full rounded-md bg-orange-500 px-3 py-1.5 text-center text-xs font-semibold text-white transition hover:!bg-orange-500 dark:bg-orange-400 dark:text-black"
            >
                Upgrade Plan
            </Link>
        </div>
      ): (
            <Link 
                href="/"
                className="w-full h-full flex justify-center items-center py-1.5"
            >
                <Gem className="h-4 w-4 text-orange-500" />
            </Link>
        // Desktop layout
        
      )}
    </div>
  )
}

export default SubscriptionBannerFooter
