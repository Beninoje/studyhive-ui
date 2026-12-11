"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { ChatPanel } from "@/components/hive/chat-panel"
import { HiveHeader } from "@/components/hive/hive-header"
import { SourcesPanel } from "@/components/hive/sources-panel"
import { StudioPanel } from "@/components/hive/studio-panel"
import { useNotebookStore } from "@/lib/stores/notebook-store"
import { cn } from "@/utils"

type Pane = "sources" | "chat" | "studio"

export function Workspace({ notebookId }: { notebookId: string }) {
  const router = useRouter()
  const notebook = useNotebookStore((state) =>
    state.notebooks.find((item) => item.id === notebookId),
  )
  const [pane, setPane] = useState<Pane>("chat")
  const [activeSourceId, setActiveSourceId] = useState<string | null>(null)

  if (!notebook) {
    return (
      <div className="flex h-dvh flex-col">
        <HiveHeader />
        <div className="flex flex-1 flex-col items-start justify-center px-6">
          <p className="text-lg font-medium">This hive isn’t here</p>
          <button
            type="button"
            onClick={() => router.push("/hives")}
            className="mt-3 text-sm text-amber-300 hover:text-amber-200"
          >
            Back to your hives
          </button>
        </div>
      </div>
    )
  }

  const focusSource = (id: string) => {
    setActiveSourceId(id)
    setPane("sources")
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <HiveHeader>
        <Link
          href="/hives"
          className="ml-1 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-4" />
          Hives
        </Link>
        <span className="hidden h-4 w-px bg-border sm:block" />
        <div className="hidden min-w-0 sm:block">
          <p className="truncate text-sm font-medium">
            <span className="mr-1.5">{notebook.emoji}</span>
            {notebook.title}
          </p>
        </div>
      </HiveHeader>

      <div className="flex border-b border-border/80 lg:hidden">
        {(["sources", "chat", "studio"] as Pane[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setPane(item)}
            className={cn(
              "flex-1 py-2.5 text-sm capitalize",
              pane === item ? "text-amber-300" : "text-muted-foreground",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="flex min-h-0 flex-1">
        <div
          className={cn(
            "min-h-0 w-full flex-col lg:flex lg:w-[300px] lg:shrink-0",
            pane === "sources" ? "flex" : "hidden",
          )}
        >
          <SourcesPanel
            notebook={notebook}
            activeSourceId={activeSourceId}
            onFocusSource={focusSource}
          />
        </div>
        <div
          className={cn(
            "min-h-0 min-w-0 flex-1 flex-col lg:flex",
            pane === "chat" ? "flex" : "hidden",
          )}
        >
          <ChatPanel notebook={notebook} onCite={focusSource} />
        </div>
        <div
          className={cn(
            "min-h-0 w-full flex-col lg:flex lg:w-[320px] lg:shrink-0",
            pane === "studio" ? "flex" : "hidden",
          )}
        >
          <StudioPanel notebook={notebook} />
        </div>
      </div>
    </div>
  )
}
