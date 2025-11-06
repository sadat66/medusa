"use client"

import { useTranslation } from "@lib/hooks/use-translation"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function FooterLinks() {
  const { t } = useTranslation()

  return (
    <>
      <div className="flex flex-col gap-y-4">
        <span className="txt-small-plus text-amber-900 font-bold flex items-center gap-2">
          <span className="text-lg">📦</span>
          {t("footer.categories")}
        </span>
      </div>
      <div className="flex flex-col gap-y-4">
        <span className="txt-small-plus text-amber-900 font-bold flex items-center gap-2">
          <span className="text-lg">🌟</span>
          {t("footer.collections")}
        </span>
      </div>
      <div className="flex flex-col gap-y-4">
        <span className="txt-small-plus text-amber-900 font-bold flex items-center gap-2">
          <span className="text-lg">ℹ️</span>
          {t("footer.about")}
        </span>
        <ul className="grid grid-cols-1 gap-y-3 text-amber-800/80 txt-small">
          <li>
            <a
              href="/about"
              className="hover:text-amber-700 transition-colors duration-200 flex items-center gap-2 group"
            >
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
              {t("footer.ourStory")}
            </a>
          </li>
          <li>
            <a
              href="/contact"
              className="hover:text-amber-700 transition-colors duration-200 flex items-center gap-2 group"
            >
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
              {t("footer.contactUs")}
            </a>
          </li>
          <li>
            <a
              href="/shipping"
              className="hover:text-amber-700 transition-colors duration-200 flex items-center gap-2 group"
            >
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
              {t("footer.shippingInfo")}
            </a>
          </li>
          <li>
            <a
              href="/faq"
              className="hover:text-amber-700 transition-colors duration-200 flex items-center gap-2 group"
            >
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
              {t("common.faq")}
            </a>
          </li>
        </ul>
      </div>
    </>
  )
}
