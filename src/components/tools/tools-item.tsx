import { LucideIcon } from 'lucide-react'
import Link from 'next/link'
import React, { ReactNode } from 'react'

type Props = {
    name:string
    url:string
    icon:LucideIcon
    description:string
}

const ToolsItem = ({name, url, icon:Icon, description}: Props) => {
  return (
    <Link
      href={url}
      className="relative cursor-pointer flex flex-col p-4 border dark:border-zinc-700 border-zinc-100 bg-zinc-50 rounded-xl dark:bg-zinc-800 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition duration-200 ease-in-out transform hover:scale-[1.02]"
    >
      <div className='flex justify-start gap-3 items-center w-full '>
          <div className="dark:bg-orange-200 bg-orange-200 w-12 h-12 text-xl rounded-full flex justify-center items-center border dark:border-zinc-600 border-zinc-200">
            <Icon className="w-6 h-6 text-orange-500" />
          </div> 
      </div>
      <div className="pt-2">
        <div className="">
          <h2 className=' truncate'>{name}</h2>     
        </div>
        <div className="">
          <p className='truncate text-xs text-muted-foreground'>
            {description}
          </p>  
        </div>
      </div>
    </Link>
  )
}

export default ToolsItem