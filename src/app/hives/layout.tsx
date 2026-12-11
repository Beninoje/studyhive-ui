import { Toaster } from "sonner"

export default function HivesLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Toaster richColors theme="dark" position="bottom-right" />
      {children}
    </div>
  )
}
