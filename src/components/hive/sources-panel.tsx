"use client"

import { useState } from "react"
import { FileText, Globe, Headphones, Plus, Presentation, StickyNote } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Notebook, Source, SourceKind } from "@/lib/demo/notebooks"
import { useNotebookStore } from "@/lib/stores/notebook-store"
import { cn } from "@/utils"

const KIND_META: Record<SourceKind, { label: string; icon: typeof FileText }> = {
  pdf: { label: "PDF", icon: FileText },
  slides: { label: "Slides", icon: Presentation },
  notes: { label: "Notes", icon: StickyNote },
  audio: { label: "Audio", icon: Headphones },
  web: { label: "Link", icon: Globe },
}

const KINDS = Object.keys(KIND_META) as SourceKind[]

export function SourcesPanel({
  notebook,
  activeSourceId,
  onFocusSource,
}: {
  notebook: Notebook
  activeSourceId: string | null
  onFocusSource: (id: string) => void
}) {
  const toggleSource = useNotebookStore((state) => state.toggleSource)
  const setAllSources = useNotebookStore((state) => state.setAllSources)
  const addSource = useNotebookStore((state) => state.addSource)
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [kind, setKind] = useState<SourceKind>("pdf")

  const selectedCount = notebook.sources.filter((source) => source.selected).length

  const save = () => {
    if (!title.trim()) return
    addSource(notebook.id, { title, kind })
    setTitle("")
    setKind("pdf")
    setOpen(false)
    toast.success("Source added to this hive")
  }

  return (
    <section className="flex h-full min-h-0 w-full flex-col border-r border-border/80 bg-card/20">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <div>
          <p className="text-sm font-medium">Sources</p>
          <p className="text-xs text-muted-foreground">
            {notebook.sources.length === 0
              ? "Nothing in this hive yet"
              : `${selectedCount} of ${notebook.sources.length} in the chat`}
          </p>
        </div>
        <Button size="sm" variant="outline" className="gap-1.5" onClick={() => setOpen(true)}>
          <Plus className="size-3.5" />
          Add
        </Button>
      </div>

      {notebook.sources.length > 0 && (
        <div className="flex gap-3 px-4 pb-2 text-xs">
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground"
            onClick={() => setAllSources(notebook.id, true)}
          >
            Select all
          </button>
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground"
            onClick={() => setAllSources(notebook.id, false)}
          >
            Clear
          </button>
        </div>
      )}

      <ScrollArea className="min-h-0 flex-1">
        <div className="space-y-2 px-3 pb-4">
          {notebook.sources.length === 0 && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex w-full flex-col items-start gap-1 rounded-xl border border-dashed border-border px-3 py-6 text-left hover:border-amber-400/40 hover:bg-amber-400/5"
            >
              <span className="text-sm font-medium">Drop in the first source</span>
              <span className="text-xs leading-relaxed text-muted-foreground">
                A lecture, slides, or your notes. The chat will only answer from what you add.
              </span>
            </button>
          )}
          {notebook.sources.map((source) => (
            <SourceRow
              key={source.id}
              source={source}
              active={source.id === activeSourceId}
              onToggle={() => toggleSource(notebook.id, source.id)}
              onFocus={() => onFocusSource(source.id)}
            />
          ))}
        </div>
      </ScrollArea>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add a source</DialogTitle>
            <DialogDescription>
              This stays in the browser. Nothing is uploaded.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <Input
              autoFocus
              placeholder="Lecture 07 — Long-term memory"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") save()
              }}
            />
            <div className="flex flex-wrap gap-1.5">
              {KINDS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setKind(item)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs",
                    kind === item
                      ? "border-amber-400/50 bg-amber-400/15 text-amber-200"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  {KIND_META[item].label}
                </button>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={save} disabled={!title.trim()}>
              Add source
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}

function SourceRow({
  source,
  active,
  onToggle,
  onFocus,
}: {
  source: Source
  active: boolean
  onToggle: () => void
  onFocus: () => void
}) {
  const meta = KIND_META[source.kind]
  const Icon = meta.icon

  return (
    <div
      className={cn(
        "rounded-xl border px-3 py-2.5 transition-colors",
        active ? "border-amber-400/40 bg-amber-400/10" : "border-transparent bg-white/[0.03] hover:bg-white/[0.05]",
        !source.selected && "opacity-60",
      )}
    >
      <div className="flex items-start gap-2.5">
        <Checkbox
          checked={source.selected}
          onCheckedChange={onToggle}
          className="mt-0.5 data-[state=checked]:border-amber-400 data-[state=checked]:bg-amber-400 data-[state=checked]:text-black"
          aria-label={`Use ${source.title} in chat`}
        />
        <button type="button" onClick={onFocus} className="min-w-0 flex-1 text-left">
          <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-muted-foreground">
            <Icon className="size-3" />
            {meta.label}
            <span className="normal-case tracking-normal">· {source.detail}</span>
          </span>
          <span className="mt-1 block text-sm font-medium leading-snug">{source.title}</span>
          {active && (
            <span className="mt-1.5 block text-xs leading-relaxed text-muted-foreground">
              {source.excerpt}
            </span>
          )}
        </button>
      </div>
    </div>
  )
}
