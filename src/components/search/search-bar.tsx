import React from 'react'
import { Button } from '../ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Search, X } from 'lucide-react'
import { Input } from '../ui/input'

type Props = {}

const SearchBar = (props: Props) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
      <div className='flex items-center w-[400px] justify-between cursor-pointer dark:bg-zinc-800 text-muted-foreground rounded-lg border dark:border-zinc-700 border-zinc-200 py-1 px-2'>
            <span className="text-[13px]">
                Search for anything...
            </span>
            <kbd className="dark:bg-zinc-700 pointer-events-none  h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                ⌘ K
            </kbd>
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[825px] pt-0 pb-4 px-0">
            <DialogHeader className="border-b py-2 px-6">
                <div className="flex items-center gap-2 w-full">
                    <Search className="text-muted-foreground w-5 h-5" />
                    <Input
                        className="flex-1 border-none outline-none shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                        placeholder="Search here..."
                    />
                    <DialogClose asChild>
                    <Button variant="ghost" size="icon" className="ml-auto">
                        <X className="h-4 w-4" />
                    </Button>
                    </DialogClose>
                </div>
            </DialogHeader>
        </DialogContent>
    </Dialog>

  )
}

export default SearchBar