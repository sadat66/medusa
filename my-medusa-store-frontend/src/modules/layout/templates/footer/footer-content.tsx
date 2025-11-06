"use client"

import { useTranslation } from "@lib/hooks/use-translation"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function FooterContent() {
  const { t } = useTranslation()

  return (
    <>
      <div className="flex flex-col gap-4">
        <LocalizedClientLink
          href="/"
          className="txt-compact-xlarge-plus text-amber-900 hover:text-amber-700 font-bold transition-all duration-300 flex items-center gap-2 group"
        >
          <span className="text-3xl group-hover:scale-110 transition-transform duration-300">🍯</span>
          <span className="bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">
            Honey & Harvest
          </span>
        </LocalizedClientLink>
        <p className="text-small-regular text-amber-700/80 max-w-xs">
          {t("footer.description")}
        </p>
        <div className="flex gap-4 mt-2">
          <a href="#" className="w-10 h-10 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center transition-colors duration-200 group">
            <span className="text-amber-700 group-hover:scale-110 transition-transform">📘</span>
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center transition-colors duration-200 group">
            <span className="text-amber-700 group-hover:scale-110 transition-transform">📷</span>
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center transition-colors duration-200 group">
            <span className="text-amber-700 group-hover:scale-110 transition-transform">🐦</span>
          </a>
        </div>
      </div>
    </>
  )
}
