"use client"

import { useEffect, useState } from "react"
import {
  AudioLines,
  ChevronLeft,
  ClipboardList,
  HelpCircle,
  ListTree,
  Newspaper,
  Pause,
  Play,
  Sparkles,
} from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Notebook, StudioKind, StudioPiece } from "@/lib/demo/notebooks"
import { cn } from "@/utils"

const META: Record<StudioKind, { icon: typeof Sparkles; accent: string }> = {
  audio: { icon: AudioLines, accent: "text-amber-300" },
  guide: { icon: Sparkles, accent: "text-orange-300" },
  briefing: { icon: Newspaper, accent: "text-amber-200" },
  faq: { icon: HelpCircle, accent: "text-yellow-200" },
  quiz: { icon: ClipboardList, accent: "text-orange-200" },
  timeline: { icon: ListTree, accent: "text-amber-100" },
}

export function StudioPanel({ notebook }: { notebook: Notebook }) {
  const [active, setActive] = useState<StudioKind | null>(null)
  const [generating, setGenerating] = useState<StudioKind | null>(null)
  const piece = notebook.studio.find((item) => item.kind === active) ?? null

  const open = (kind: StudioKind) => {
    setGenerating(kind)
    window.setTimeout(() => {
      setGenerating(null)
      setActive(kind)
    }, 650)
  }

  return (
    <section className="flex h-full min-h-0 w-full flex-col border-l border-border/80 bg-card/20">
      <div className="px-4 py-3">
        <p className="text-sm font-medium">Studio</p>
        <p className="text-xs text-muted-foreground">Drafts made from this hive</p>
      </div>

      {piece ? (
        <PieceView piece={piece} onBack={() => setActive(null)} />
      ) : (
        <ScrollArea className="min-h-0 flex-1">
          <div className="grid grid-cols-2 gap-2 px-3 pb-4">
            {notebook.studio.map((item) => {
              const Icon = META[item.kind].icon
              const busy = generating === item.kind
              return (
                <button
                  key={item.kind}
                  type="button"
                  onClick={() => open(item.kind)}
                  disabled={generating !== null}
                  className="flex flex-col items-start gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-left transition-colors hover:border-amber-400/40 hover:bg-amber-400/5 disabled:opacity-70"
                >
                  <Icon className={cn("size-4", META[item.kind].accent)} />
                  <span>
                    <span className="block text-sm font-medium">{busy ? "Drafting…" : item.title}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{item.blurb}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </ScrollArea>
      )}
    </section>
  )
}

function PieceView({ piece, onBack }: { piece: StudioPiece; onBack: () => void }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <button
        type="button"
        onClick={onBack}
        className="mx-3 mb-2 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-3.5" />
        All drafts
      </button>
      <ScrollArea className="min-h-0 flex-1">
        <div className="px-4 pb-6">
          <h3 className="font-heading text-lg font-medium">{piece.title}</h3>
          {piece.kind === "audio" ? (
            <AudioOverview piece={piece} />
          ) : (
            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">{piece.body}</p>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}

function AudioOverview({ piece }: { piece: StudioPiece }) {
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 100) {
          setPlaying(false)
          return 100
        }
        return value + 0.7
      })
    }, 100)
    return () => window.clearInterval(id)
  }, [playing])

  const bars = [8, 14, 20, 12, 22, 16, 10, 18, 24, 14, 20, 11, 17, 22, 9, 15, 21, 13, 19, 8]

  return (
    <div className="mt-3">
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-amber-400/15 to-transparent p-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (progress >= 100) setProgress(0)
              setPlaying((value) => !value)
            }}
            className="grid size-10 place-items-center rounded-full bg-amber-400 text-black"
            aria-label={playing ? "Pause overview" : "Play overview"}
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">Listen through</p>
            <p className="text-xs text-muted-foreground">{piece.duration} · demo playback</p>
          </div>
        </div>
        <div className="mt-4 flex h-8 items-end gap-[3px]">
          {bars.map((height, index) => {
            const filled = (index / bars.length) * 100 <= progress
            return (
              <span
                key={index}
                className={cn("w-full rounded-full", filled ? "bg-amber-300" : "bg-white/15")}
                style={{ height }}
              />
            )
          })}
        </div>
      </div>
      <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">{piece.body}</p>
    </div>
  )
}
