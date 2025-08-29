"use client"

import { useLocale } from 'next-intl'
import { useRouter } from 'next/navigation'
import { usePathname } from 'next/navigation'

interface NavigationLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export function NavigationLink({ href, children, className, onClick }: NavigationLinkProps) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    
    // Build the localized URL
    const localizedHref = `/${locale}${href === '/' ? '' : href}`
    
    // Navigate to the localized URL
    router.push(localizedHref)
    
    // Call the optional onClick handler
    if (onClick) {
      onClick()
    }
  }

  return (
    <a
      href={`/${locale}${href === '/' ? '' : href}`}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  )
}
