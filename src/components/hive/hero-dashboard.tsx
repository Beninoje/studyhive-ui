"use client"

import { useState } from "react"
import { ChatPanel } from "@/components/hive/chat-panel"
import { SourcesPanel } from "@/components/hive/sources-panel"
import { StudioPanel } from "@/components/hive/studio-panel"
import { useNotebookStore } from "@/lib/stores/notebook-store"

export function HeroDashboard() {
  const notebook = useNotebookStore((state) =>
    state.notebooks.find((item) => item.id === "memory"),
  )
  const [activeSourceId, setActiveSourceId] = useState<string | null>("memory-lecture")

  if (!notebook) return null

  return (
    <div className="flex h-[34rem] flex-col bg-background text-left sm:h-[38rem]">
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border/80 px-4">
        <span className="font-heading text-sm font-semibold">StudyHive</span>
        <span className="text-muted-foreground">/</span>
        <span className="truncate text-sm">
          {notebook.emoji} {notebook.title}
        </span>
        <span className="ml-auto hidden text-xs text-muted-foreground sm:inline">
          {notebook.course}
        </span>
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="hidden min-h-0 w-[250px] shrink-0 md:flex md:flex-col">
          <SourcesPanel
            notebook={notebook}
            activeSourceId={activeSourceId}
            onFocusSource={setActiveSourceId}
          />
        </div>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <ChatPanel notebook={notebook} onCite={setActiveSourceId} />
        </div>
        <div className="hidden min-h-0 w-[250px] shrink-0 lg:flex lg:flex-col">
          <StudioPanel notebook={notebook} />
        </div>
      </div>
    </div>
  )
}
