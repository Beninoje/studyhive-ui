"use client"

import { useParams } from "next/navigation"
import { Workspace } from "@/components/hive/workspace"

export default function HivePage() {
  const params = useParams<{ notebookId: string }>()
  const notebookId = Array.isArray(params.notebookId) ? params.notebookId[0] : params.notebookId
  return <Workspace notebookId={notebookId} />
}
