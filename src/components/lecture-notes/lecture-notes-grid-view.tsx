'use client'
import { format } from 'date-fns'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect } from 'react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { Button } from '../ui/button'
import { Ellipsis, Files, Pencil, Trash } from 'lucide-react'
import { toast } from 'sonner'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { LectureNote } from '@prisma/client'
import { trpc } from '@/app/_trpc/client'
import useLectureNotes from '@/hooks/lecture-notes/use-lecture-notes'

type Props = {
    files:LectureNote[]
}

const LectureNotesGridView = ({files}: Props) => {
    // const handleCopy = () => {
    //     navigator.clipboard.writeText(file.id).then(() => {
    //       toast.success("Document ID Copied");
    //     });
    //   };


  return (
    <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-start items-center flex-wrap gap-6 divide-zinc-200 ">
      {files!.map((file) => (
            <li key={file.id} className="w-full flex flex-col rounded-lg bg-zinc-200 dark:bg-zinc-800 shadow transition hover:shadow-lg dark:hover:shadow-zinc-900">
            <Link href={``}>
                <div className="bg-zinc-100 dark:bg-zinc-700 h-[114px] flex justify-center items-center rounded-t-lg">
                <Image
                    src="/icons/pdf.svg" 
                    alt="PDF Icon"
                    width={10}
                    height={10}
                    className="w-16 h-16"
                    priority
                    />
                </div>
                <div className="px-4 pb-4 flex bg-zinc-100 dark:bg-zinc-700 flex-col gap-2 rounded-b-lg justify-center  items-start">
                <span className='text-sm truncate w-full'>{file.name}</span>
                <span className='text-xs text-zinc-400 '>{file.fileSize}</span>
                </div>
            </Link>
            <div className="px-4 flex items-center justify-between h-[45px]">
              <span className='text-xs'>{format(new Date(file.createdAt), 'MMM dd, yyyy')}</span>
              
              <div className="">
              <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <Ellipsis className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem className="flex items-center">
              <Files className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
              <span className='text-sm text-zinc-600 dark:text-zinc-400'>Copy ID</span>
            </DropdownMenuItem>
            <DropdownMenuItem >
                  <div className="w-full flex items-center gap-2 ">
                      <Pencil className='w-4 h-4 text-zinc-600 dark:text-zinc-400'/>
                      <span className='text-sm text-zinc-600 dark:text-zinc-400'>Rename Document</span>
                  </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="hover:cursor-pointer" asChild>
                <Dialog>
                    <DialogTrigger className='w-full flex items-center gap-2 px-2 py-1 duration-200 transition-all ease-in-out hover:bg-red-300/30 dark:hover:bg-red-300/10 rounded-sm'>
                        <Trash className='w-4 h-4 text-red-500'/>
                        <span className='text-red-500 text-sm'>Delete Document</span>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                        <DialogTitle>Are you absolutely sure?</DialogTitle>
                        <DialogDescription>
                            This action cannot be undone. This will permanently delete the file and remove any past
                            chats.
                        </DialogDescription>
                        </DialogHeader>
                        <DialogFooter className="mt-4 flex">
                        <DialogClose asChild>
                            <div className="w-full">
                            <Button size="sm" className="w-full dark:bg-zinc-50 bg-zinc-900">
                                Close
                            </Button>
                            </div>
                        </DialogClose>
                        {/* <DeleteFileButton
                            fileId={file.id}
                            currentDeleting={currentDeleting}
                            onDelete={handleDeleteFile}
                        /> */}
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
                    </DropdownMenuItem>
          </DropdownMenuContent>
          {/* {isDialogOpen && (
            <AnimatePresence>
                <motion.div
                key="dialog-overlay"
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={closeDialog}
                >
                <motion.div
                    key="dialog-content"
                    className="bg-white dark:bg-zinc-800 rounded-lg shadow-lg p-6 w-96"
                    initial={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    exit={{ opacity: 0, translateY: 20 }}
                    transition={{ duration: 0.3 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div>
                    <h2 className="font-semibold text-lg">Rename Document</h2>
                    <p>Create a Custom name for your Documents</p>
                    </div>
                    <div className="w-full border-t dark:border-zinc-600 border-zinc-200 my-4"></div>
                    <RenameDocumentForm file={selectedFile} closeDialog={closeDialog} />
                </motion.div>
                </motion.div>
            </AnimatePresence>
            )} */}
        </DropdownMenu>
              </div>
            </div>
          </li>
      ))}
        
    </ul>
  )
}

export default LectureNotesGridView