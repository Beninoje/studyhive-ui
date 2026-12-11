"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, Search } from "lucide-react"
import { HiveHeader } from "@/components/hive/hive-header"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { DEMO_USER } from "@/lib/demo/notebooks"
import { useNotebookStore } from "@/lib/stores/notebook-store"

function greeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

export function Library() {
  const router = useRouter()
  const notebooks = useNotebookStore((state) => state.notebooks)
  const addNotebook = useNotebookStore((state) => state.addNotebook)
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [course, setCourse] = useState("")

  const [hello, setHello] = useState("Welcome back")

  useEffect(() => {
    setHello(greeting())
  }, [])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return notebooks
    return notebooks.filter((notebook) => {
      const haystack = [notebook.title, notebook.course, ...notebook.sources.map((source) => source.title)]
        .join(" ")
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [notebooks, query])

  const create = () => {
    if (!title.trim()) return
    const id = addNotebook({ title, course })
    setOpen(false)
    setTitle("")
    setCourse("")
    router.push(`/hives/${id}`)
  }

  return (
    <div className="min-h-dvh">
      <HiveHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <p className="text-sm text-amber-300/90">
          {hello}, {DEMO_USER.name.split(" ")[0]}
        </p>
        <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-heading text-3xl font-medium tracking-tight sm:text-4xl">
              What are you studying?
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              A hive holds the lectures, slides, and notes for one course. Ask it something, and the answer comes back with the source it used.
            </p>
          </div>
          <Button onClick={() => setOpen(true)} className="shrink-0 gap-1.5 bg-amber-400 text-black hover:bg-amber-300">
            <Plus className="size-4" />
            New hive
          </Button>
        </div>

        <div className="relative mt-8 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search hives or sources"
            className="pl-9"
          />
        </div>

        {visible.length === 0 ? (
          <p className="mt-10 text-sm text-muted-foreground">No hive matches that.</p>
        ) : (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((notebook) => (
              <li key={notebook.id}>
                <button
                  type="button"
                  onClick={() => router.push(`/hives/${notebook.id}`)}
                  className="flex h-full w-full flex-col items-start rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition-colors hover:border-amber-400/40 hover:bg-amber-400/[0.06]"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-amber-400/10 text-lg">
                    {notebook.emoji}
                  </span>
                  <span className="mt-4 font-heading text-lg font-medium leading-tight">{notebook.title}</span>
                  <span className="mt-1 text-xs text-muted-foreground">{notebook.course}</span>
                  <span className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {notebook.summary}
                  </span>
                  <span className="mt-4 text-xs text-muted-foreground">
                    {notebook.sources.length} {notebook.sources.length === 1 ? "source" : "sources"}
                    <span className="px-1.5">·</span>
                    {notebook.updatedLabel}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>New hive</DialogTitle>
            <DialogDescription>
              One course, one place for the material you will actually be asked about.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <Input
              autoFocus
              placeholder="Hive name"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
            <Input
              placeholder="Course, optional"
              value={course}
              onChange={(event) => setCourse(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") create()
              }}
            />
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={create} disabled={!title.trim()} className="bg-amber-400 text-black hover:bg-amber-300">
              Create hive
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
