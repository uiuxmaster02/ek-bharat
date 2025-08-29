"use client"

import { useLocale } from "next-intl"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

interface LayoutWrapperProps {
  children: React.ReactNode
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const locale = useLocale()

  return (
    <div className="flex min-h-screen flex-col">
      <Header key={`header-${locale}`} />
      <main className="flex-1">{children}</main>
      <Footer key={`footer-${locale}`} />
    </div>
  )
}
