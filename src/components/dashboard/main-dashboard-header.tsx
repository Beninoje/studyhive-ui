import { User } from '@prisma/client'
import React from 'react'
import { ModeToggle } from '../themes/model-toggle';
import { UserNav } from '../navigation/user-nav';

type Props = {
    user:User;
}

const MainDashboardHeader = ({user}: Props) => {
  return (
    <header className="sticky top-0 z-10 w-full bg-background/95 shadow backdrop-blur supports-[backdrop-filter]:bg-background/60 dark:shadow-secondary">
      <div className="mx-4 sm:mx-8 flex h-14 items-center">
        <div className="flex items-center space-x-4 lg:space-x-0">
          <h1 className="font-bold">Application</h1>
        </div>
        <div className="flex flex-1 items-center justify-end">
          <ModeToggle />
          <UserNav user={user}/>
        </div>
      </div>
    </header>
  )
}

export default MainDashboardHeader