"use client"

import Link from "next/link"
import { DEMO_USER } from "@/lib/demo/notebooks"

export function HiveHeader({ children }: { children?: React.ReactNode }) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border/80 px-4">
      <Link href="/" className="font-heading text-[15px] font-semibold tracking-tight">
        StudyHive
      </Link>
      {children}
      <div className="ml-auto flex items-center gap-2.5">
        <span className="hidden text-sm text-muted-foreground sm:inline">{DEMO_USER.name}</span>
        <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-[11px] font-semibold text-black">
          {DEMO_USER.initials}
        </span>
      </div>
    </header>
  )
}
