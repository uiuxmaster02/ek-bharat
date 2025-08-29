"use client"

import Link from "next/link"
import { Github, Twitter, Linkedin, Mail } from "lucide-react"
import { useTranslations } from "next-intl"
import { NavigationLink } from "@/components/navigation"
const social = [
  {
    name: "GitHub",
    href: "#",
    icon: Github,
  },
  {
    name: "Twitter",
    href: "#",
    icon: Twitter,
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: Linkedin,
  },
  {
    name: "Email",
    href: "mailto:hello@ekbharat.com",
    icon: Mail,
  },
]

export function Footer() {
  const t = useTranslations('navigation')
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="container section-padding-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2 space-content">
            <Link href="/" className="flex items-center space-x-3 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg">
                <span className="text-xl font-bold">E</span>
              </div>
              <span className="text-2xl font-bold tracking-tight">EK Bharat</span>
            </Link>
            <p className="text-body max-w-md">
              Empowering businesses with cutting-edge technology solutions.
              Building the future of digital India, one innovation at a time.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-content">
            <h3 className="heading-md mb-6">Navigation</h3>
            <ul className="space-y-4">
              <li>
                <NavigationLink
                  href="/"
                  className="text-body hover:text-foreground transition-colors duration-200 hover:translate-x-1 inline-block"
                >
                  {t('home')}
                </NavigationLink>
              </li>
              <li>
                <NavigationLink
                  href="/solution"
                  className="text-body hover:text-foreground transition-colors duration-200 hover:translate-x-1 inline-block"
                >
                  {t('solution')}
                </NavigationLink>
              </li>
              <li>
                <NavigationLink
                  href="/about"
                  className="text-body hover:text-foreground transition-colors duration-200 hover:translate-x-1 inline-block"
                >
                  {t('about')}
                </NavigationLink>
              </li>
              <li>
                <NavigationLink
                  href="/contact"
                  className="text-body hover:text-foreground transition-colors duration-200 hover:translate-x-1 inline-block"
                >
                  {t('contact')}
                </NavigationLink>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-content">
            <h3 className="heading-md mb-6">Connect</h3>
            <ul className="space-y-4">
              {social.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="flex items-center space-x-3 text-body hover:text-foreground transition-all duration-200 hover:translate-x-1 group"
                  >
                    <item.icon className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center">
          <p className="text-body">
            © {new Date().getFullYear()} EK Bharat. All rights reserved.
          </p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <Link
              href="#"
              className="text-body hover:text-foreground transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-body hover:text-foreground transition-colors duration-200"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
