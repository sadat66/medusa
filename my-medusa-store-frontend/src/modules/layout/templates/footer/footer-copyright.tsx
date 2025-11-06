"use client"

import { Text } from "@medusajs/ui"
import { useTranslation } from "@lib/hooks/use-translation"

export default function FooterCopyright() {
  const { t } = useTranslation()

  return (
    <Text className="txt-compact-small text-center small:text-left">
      © {new Date().getFullYear()} Honey & Harvest. All rights reserved. {t("footer.copyright")}
    </Text>
  )
}
