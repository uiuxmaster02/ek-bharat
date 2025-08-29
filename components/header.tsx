"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageSwitcher } from "@/components/language-switcher"
import { NavigationLink } from "@/components/navigation"
import { cn } from "@/lib/utils"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const locale = useLocale()
  const t = useTranslations('navigation')
  const tCommon = useTranslations('common')

  const navigation = [
    { name: t('home'), href: "/" },
    { name: t('solution'), href: "/solution" },
    { name: t('about'), href: "/about" },
    { name: t('contact'), href: "/contact" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full glass-effect border-b border-border/50">
      <div className="container flex h-20 items-center">
        {/* Logo - Left */}
        <div className="flex items-center flex-shrink-0">
          <NavigationLink href="/" className="flex items-center space-x-3">
            <motion.div
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg"
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <span className="text-xl font-bold">E</span>
            </motion.div>
            <span className="text-2xl font-bold tracking-tight">EK Bharat</span>
          </NavigationLink>
        </div>

        {/* Desktop Navigation - Center */}
        <nav className="hidden lg:flex items-center justify-center flex-1">
          <div className="flex items-center space-x-2">
            {navigation.map((item) => (
              <motion.div key={item.name} whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                <NavigationLink
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-foreground hover:bg-muted/50 rounded-xl"
                >
                  {item.name}
                </NavigationLink>
              </motion.div>
            ))}
          </div>
        </nav>

        {/* Desktop Actions - Right */}
        <div className="hidden lg:flex items-center space-x-3 flex-shrink-0">
          <LanguageSwitcher />
          <ThemeToggle />
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button size="sm" className="rounded-xl shadow-lg hover:shadow-xl transition-all duration-300" asChild>
              <NavigationLink href="/contact">{tCommon('getStarted')}</NavigationLink>
            </Button>
          </motion.div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center space-x-2 ml-auto">
          <LanguageSwitcher />
          <ThemeToggle />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-9 px-0"
          >
            {mobileMenuOpen ? (
              <X className="h-[1.2rem] w-[1.2rem]" />
            ) : (
              <Menu className="h-[1.2rem] w-[1.2rem]" />
            )}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-border bg-background lg:hidden"
          >
            <div className="container py-4">
              <nav className="flex flex-col space-y-4">
                {navigation.map((item) => (
                  <NavigationLink
                    key={item.name}
                    href={item.href}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </NavigationLink>
                ))}
                <div className="pt-4 border-t border-border">
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <NavigationLink href="/contact" onClick={() => setMobileMenuOpen(false)}>
                      {tCommon('getStarted')}
                    </NavigationLink>
                  </Button>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
