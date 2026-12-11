"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUp, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { answerQuestion, type Citation, type Notebook } from "@/lib/demo/notebooks"
import { useNotebookStore } from "@/lib/stores/notebook-store"
import { cn } from "@/utils"

export function ChatPanel({
  notebook,
  onCite,
}: {
  notebook: Notebook
  onCite: (sourceId: string) => void
}) {
  const pushMessage = useNotebookStore((state) => state.pushMessage)
  const [draft, setDraft] = useState("")
  const [pending, setPending] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [notebook.messages.length, pending])

  const send = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || pending) return
    setDraft("")
    pushMessage(notebook.id, {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
    })
    setPending(true)
    await new Promise((resolve) => setTimeout(resolve, 700))
    if (!mounted.current) return
    const selected = notebook.sources.filter((source) => source.selected)
    const reply = answerQuestion(notebook, trimmed, selected)
    pushMessage(notebook.id, {
      id: crypto.randomUUID(),
      role: "assistant",
      content: reply.content,
      citations: reply.citations,
    })
    setPending(false)
  }

  const empty = notebook.messages.length === 0 && !pending

  return (
    <section className="flex h-full min-h-0 min-w-0 flex-1 flex-col">
      <ScrollArea className="min-h-0 flex-1">
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8">
          {empty && (
            <div className="flex flex-col items-start pt-8 sm:pt-16">
              <span className="mb-4 grid size-10 place-items-center rounded-2xl bg-amber-400/15 text-amber-300">
                <Sparkles className="size-5" />
              </span>
              <h2 className="font-heading text-2xl font-medium tracking-tight sm:text-3xl">
                Ask {notebook.title}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                Answers stay inside the sources you selected. Citations point back at the page they came from.
              </p>
              <div className="mt-6 flex flex-col gap-2">
                {notebook.prompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => send(prompt)}
                    className="rounded-full border border-border px-3 py-1.5 text-left text-sm text-muted-foreground transition-colors hover:border-amber-400/40 hover:bg-amber-400/10 hover:text-foreground"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {notebook.messages.map((message) =>
            message.role === "user" ? (
              <div key={message.id} className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-md bg-secondary px-3.5 py-2 text-sm leading-relaxed">
                  {message.content}
                </p>
              </div>
            ) : (
              <div key={message.id} className="max-w-[95%] text-sm leading-relaxed">
                <RichText content={message.content} citations={message.citations ?? []} onCite={onCite} />
                {message.citations && message.citations.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {message.citations.map((citation) => {
                      const source = notebook.sources.find((item) => item.id === citation.sourceId)
                      if (!source) return null
                      return (
                        <button
                          key={citation.sourceId}
                          type="button"
                          onClick={() => onCite(citation.sourceId)}
                          className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-xs text-amber-100 hover:bg-amber-400/20"
                        >
                          {citation.label} · {source.title}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            ),
          )}

          {pending && (
            <p className="text-sm text-muted-foreground">Reading the selected sources…</p>
          )}
          <div ref={endRef} />
        </div>
      </ScrollArea>

      <form
        className="mx-auto w-full max-w-2xl px-4 pb-4"
        onSubmit={(event) => {
          event.preventDefault()
          send(draft)
        }}
      >
        <div className="flex items-end gap-2 rounded-2xl border border-border bg-card/60 p-2 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault()
                send(draft)
              }
            }}
            rows={1}
            placeholder={
              notebook.sources.some((source) => source.selected)
                ? "Ask about the selected sources"
                : "Select a source, then ask"
            }
            className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!draft.trim() || pending}
            className={cn("shrink-0 rounded-xl bg-amber-400 text-black hover:bg-amber-300")}
            aria-label="Send"
          >
            <ArrowUp className="size-4" />
          </Button>
        </div>
        <p className="px-2 pt-2 text-center text-[11px] text-muted-foreground">
          Grounded in this hive only. A demo — answers are written from the sources you see.
        </p>
      </form>
    </section>
  )
}

function RichText({
  content,
  citations,
  onCite,
}: {
  content: string
  citations: Citation[]
  onCite: (sourceId: string) => void
}) {
  const parts = content.split(/(\[\d+\])/g)
  return (
    <p>
      {parts.map((part, index) => {
        const match = part.match(/^\[(\d+)\]$/)
        if (!match) return <span key={index}>{part}</span>
        const citation = citations.find((item) => item.label === match[1])
        if (!citation) return <span key={index}>{part}</span>
        return (
          <button
            key={index}
            type="button"
            onClick={() => onCite(citation.sourceId)}
            className="mx-0.5 inline-flex translate-y-[-1px] items-center rounded-full bg-amber-400/15 px-1.5 text-[11px] font-medium text-amber-200 hover:bg-amber-400/25"
          >
            {match[1]}
          </button>
        )
      })}
    </p>
  )
}
