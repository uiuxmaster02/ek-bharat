"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { LayoutWrapper } from "@/components/layout-wrapper"

export default function SolutionPage() {
  const t = useTranslations('solution')

  return (
    <LayoutWrapper>
      <section className="section-padding">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto space-content"
          >
            <h1 className="heading-xl">
              {t('title')}
            </h1>
            <p className="text-lead">
              {t('description')}
            </p>
          </motion.div>
        </div>
      </section>
    </LayoutWrapper>
  )
}