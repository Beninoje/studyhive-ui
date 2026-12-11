"use client"
import React, { useState } from 'react'
import { Button } from '../ui/button'
import { Cloud, File, Loader2, Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Dropzone from 'react-dropzone'
import { Progress } from '../ui/progress'
import { toast } from "sonner";

import { trpc } from '@/app/_trpc/client'
import { LectureNote } from '@prisma/client'
import { useUploadThing } from '@/utils/uploadthing'
import { Label } from '../ui/label'
import { Input } from '../ui/input'

const UploadDropzone = ({}:{}) => {
    const router = useRouter()
    const maxSize = 4 * 1024 * 1024;
    const [isUploading, setIsUploading] = useState<boolean>(false)
    const [uploadProgress, setUploadProgress] = useState<number>(0)
    const [validFile,setVaildFile] = useState<File | null>(null)


    const { startUpload } = useUploadThing("pdfUploader")
  
    const startSimulatedProgress = () => {
      setIsUploading(true)
      setUploadProgress(0)
  
      const interval = setInterval(() => {
        setUploadProgress((prevProgress) => {
          if (prevProgress >= 95) {
            clearInterval(interval)
            return prevProgress
          }
          return prevProgress + 5
        })
      }, 500)
  
      return interval
    }
  
    return (
      <Dropzone
        multiple={false}
        onDrop={async (acceptedFile) => {
            const file = acceptedFile[0]
            setVaildFile(null)
            if (!file|| file.type !== 'application/pdf') {
                toast.error("Only PDF files are allowed.");
                return;
            }
            if(file.size > maxSize)
            {
                toast.error("File size exceeds 4MB limit.");
                return;
            }
        setVaildFile(file)
              
          setIsUploading(true)

          const progressInterval = startSimulatedProgress()

          // handle file uploading
          const res = await startUpload([file])

          if (!res) {
            return toast.error('Error uploading file')
          }

          const [fileResponse] = res

          const key = fileResponse?.key

          if (!key) {
            return toast.error("Error uploading file")
          }

          clearInterval(progressInterval)
          setUploadProgress(100)
          setTimeout(() => {
            router.refresh() 
          }, 1000)
        }}>
        {({ getRootProps, getInputProps, acceptedFiles }) => (
          <div
            {...getRootProps()}
            className={`flex justify-center border-4 border-dashed border-amber-600 w-full ${isUploading ? 'cursor-not-allowed' : 'cursor-pointer'} rounded-3xl p-24 bg-zinc-100 dark:bg-zinc-900 mt-8`}>
            <div className='flex items-center justify-center h-full w-full'>
              <div className={`flex flex-col items-center justify-center w-full h-full rounded-lg ${isUploading ? 'cursor-not-allowed' : 'cursor-pointer'}  cursor-pointer dark:bg-zinc-900 bg-gray-50 hover:bg-gray-100`}>
                <div className="flex flex-col justify-center items-center gap-3">
                    <div className="w-20 h-20 rounded-full bg-zinc-200 dark:bg-zinc-700 flex justify-center items-center">
                    <Cloud className='text-orange-400 w-8 h-8' />
                    </div>
                    <div className="my-2">
                        <h2 className='font-semibold text-2xl'>Drag & drop a PDF file to upload</h2>
                    </div>
                    <div className="my-2">
                    {/* Custom file upload button */}
                        <button
                            type="button"
                            disabled={isUploading}
                            className={`bg-gradient-to-r duration-200 ${isUploading ? 'cursor-not-allowed' : 'cursor-pointer'}  transition-all ease-in-out from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white px-5 py-2 rounded-lg text-md font-medium  flex items-center gap-2 shadow-md`}
                            onClick={(e) => {
                                e.stopPropagation(); // prevent Dropzone's root click
                                document.getElementById('dropzone-file')?.click();
                            }}
                            >
                                <Sparkles className='w-4' />
                            Select File
                        </button>
                    </div>
                    <div className="">
                        <p className='text-xs text-muted-foreground'>PDF up to 4MB</p>
                    </div>
                </div>
  
                {validFile ? (
                  <div className='max-w-xs bg-white dark:bg-zinc-700 flex items-center rounded-md overflow-hidden outline outline-[1px] dark:outline-zinc-500 outline-zinc-200 divide-x dark:divide-zinc-500 divide-zinc-200 mt-4'>
                    <div className='px-3 py-2 h-full grid place-items-center'>
                      <File className='h-4 w-4 text-orange-500' />
                    </div>
                    <div className='px-3 py-2 h-full text-sm truncate dark:text-zinc-300'>
                      {validFile.name} ({(validFile.size / (1024 * 1024)).toFixed(2)} MB)
                    </div>
                  </div>
                ) : null}  
  
                {isUploading ? (
                  <div className='w-full mt-4 max-w-xs mx-auto'>
                    <Progress
                      indicatorColor={
                        uploadProgress === 100
                          ? 'bg-green-500'
                          : ''
                      }
                      value={uploadProgress}
                      className='h-1 w-full bg-zinc-200 dark:bg-zinc-700'
                    />
                    {uploadProgress === 100 ? (
                      <div className='flex gap-1 items-center justify-center text-sm text-zinc-700 dark:text-zinc-50 text-center pt-2'>
                        <Loader2 className='h-3 w-3 animate-spin' />
                        Redirecting...
                      </div>
                    ) : null}
                  </div>
                ) : null} 
  
                <input
                  {...getInputProps()}
                  type='file'
                  disabled={isUploading}
                  id='dropzone-file'
                  className='hidden cursor-not-allowed'
                />
              </div>
            </div>
          </div>
        )}
      </Dropzone>
    )
  }


export default UploadDropzone