'use client'

import { getUsersFiles } from '@/actions/files'
import { LectureNote } from '@prisma/client'
import { useState } from 'react'

const useLectureNotes = (userId: string) => {
  const [files, setFiles] = useState<LectureNote[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const fetchUserFiles = async () => {
    try {
      setIsLoading(true)
      const userFiles = await getUsersFiles(userId)
      console.log("Files",userFiles)

      return userFiles
    } catch (err: any) {
      console.error("Failed to fetch user files:", err)
      setError(err)
    } finally {
      setIsLoading(false)
    }
  }

  return {
    files,
    isLoading,
    error,
    fetchUserFiles,
  }
}

export default useLectureNotes
