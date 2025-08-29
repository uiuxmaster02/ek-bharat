"use client"

import { useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { usePathname, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Globe, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
]

export function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false)
  const locale = useLocale()
  const t = useTranslations('common')
  const router = useRouter()
  const pathname = usePathname()

  const currentLanguage = languages.find(lang => lang.code === locale) || languages[0]

  const handleLanguageChange = (newLocale: string) => {
    // Get the current path without locale prefix
    // usePathname() in next-intl should return path without locale
    let pathWithoutLocale = pathname

    // Remove any existing locale prefix that might be present (defensive approach)
    const localePattern = /^\/(en|ta|hi)(?=\/|$)/
    pathWithoutLocale = pathWithoutLocale.replace(localePattern, '')

    // Ensure the path starts with / for proper concatenation, unless it's empty
    if (pathWithoutLocale && !pathWithoutLocale.startsWith('/')) {
      pathWithoutLocale = '/' + pathWithoutLocale
    }

    // Build the new URL with just the new locale + path
    const newUrl = `/${newLocale}${pathWithoutLocale}`

    // Navigate to the new locale
    router.push(newUrl)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center space-x-2 px-3 py-2 rounded-xl transition-all duration-200",
          "hover:bg-muted/50 focus:bg-muted/50",
          isOpen && "bg-muted/50"
        )}
      >
        <Globe className="h-4 w-4" />
        <span className="text-sm font-medium">{currentLanguage.nativeName}</span>
        <ChevronDown className={cn(
          "h-3 w-3 transition-transform duration-200",
          isOpen && "rotate-180"
        )} />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="absolute right-0 top-full mt-2 z-50 w-48 rounded-xl border border-border bg-background shadow-lg"
            >
              <div className="p-2">
                <div className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider border-b border-border/50 mb-2">
                  {t('language')}
                </div>
                {languages.map((language) => (
                  <motion.button
                    key={language.code}
                    whileHover={{ x: 4 }}
                    onClick={() => handleLanguageChange(language.code)}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-all duration-200",
                      "hover:bg-muted/50 focus:bg-muted/50",
                      locale === language.code && "bg-primary/10 text-primary font-medium"
                    )}
                  >
                    <div className="flex flex-col items-start">
                      <span>{language.nativeName}</span>
                      <span className="text-xs text-muted-foreground">{language.name}</span>
                    </div>
                    {locale === language.code && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-2 h-2 rounded-full bg-primary"
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
