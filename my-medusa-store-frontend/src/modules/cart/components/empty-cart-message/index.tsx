"use client"

import { Heading, Text } from "@medusajs/ui"

import InteractiveLink from "@modules/common/components/interactive-link"
import { useTranslation } from "@lib/hooks/use-translation"

const EmptyCartMessage = () => {
  const { t } = useTranslation()
  
  return (
    <div className="py-48 px-2 flex flex-col justify-center items-center text-center" data-testid="empty-cart-message">
      <div className="text-8xl mb-6">🛒</div>
      <Heading
        level="h1"
        className="flex flex-row text-3xl-regular gap-x-2 items-baseline text-amber-900 font-bold mb-4"
      >
        {t("cart.empty")}
      </Heading>
      <Text className="text-base-regular mt-4 mb-8 max-w-[32rem] text-amber-700/80">
        {t("cart.emptyDescription")}
      </Text>
      <div>
        <InteractiveLink href="/store" className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
          {t("cart.exploreProducts")}
        </InteractiveLink>
      </div>
    </div>
  )
}

export default EmptyCartMessage
