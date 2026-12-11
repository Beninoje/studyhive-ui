import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css"
import { ThemeProvider } from "@/components/themes/theme-provider";
import { UserProvider } from '@/contexts/UserContext';

import { aeonik, inter } from "@/utils/constants/fonts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "StudyHive",
  description: "A study notebook that answers from your own lectures, slides, and notes.",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
          className={cn(
              "min-h-screen bg-background text-foreground antialiased !font-default overflow-x-hidden",
              aeonik.variable,
              inter.variable,
          )}
      >
        <UserProvider>
          <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem
              disableTransitionOnChange
            >
                  {children}
            </ThemeProvider>
        </UserProvider>
      </body>
    </html>
  );
}
