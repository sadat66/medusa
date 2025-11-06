"use client"

import { Button } from "@medusajs/ui"
import { useMemo } from "react"

import Thumbnail from "@modules/products/components/thumbnail"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "@lib/hooks/use-translation"

type OrderCardProps = {
  order: HttpTypes.StoreOrder
}

const OrderCard = ({ order }: OrderCardProps) => {
  const { t } = useTranslation()
  
  const numberOfLines = useMemo(() => {
    return (
      order.items?.reduce((acc, item) => {
        return acc + item.quantity
      }, 0) ?? 0
    )
  }, [order])

  const numberOfProducts = useMemo(() => {
    return order.items?.length ?? 0
  }, [order])

  return (
    <div className="glass-card rounded-2xl flex flex-col p-6 hover:shadow-lg transition-shadow duration-200" data-testid="order-card">
      <div className="uppercase text-large-semi mb-2 text-amber-900 font-bold flex items-center gap-2">
        <span className="text-xl">📦</span>
        #<span data-testid="order-display-id">{order.display_id}</span>
      </div>
      <div className="flex items-center divide-x divide-amber-200 text-small-regular text-amber-700 mb-4">
        <span className="pr-3 font-medium" data-testid="order-created-at">
          {new Date(order.created_at).toDateString()}
        </span>
        <span className="px-3 font-semibold text-amber-900" data-testid="order-amount">
          {convertToLocale({
            amount: order.total,
            currency_code: order.currency_code,
          })}
        </span>
        <span className="pl-3">{`${numberOfLines} ${
          numberOfLines > 1 ? t("order.items") : t("order.item")
        }`}</span>
      </div>
      <div className="grid grid-cols-2 small:grid-cols-4 gap-4 my-4">
        {order.items?.slice(0, 3).map((i) => {
          return (
            <div
              key={i.id}
              className="flex flex-col gap-y-2"
              data-testid="order-item"
            >
              <Thumbnail thumbnail={i.thumbnail} images={[]} size="full" />
              <div className="flex items-center text-small-regular text-ui-fg-base">
                <span
                  className="text-ui-fg-base font-semibold"
                  data-testid="item-title"
                >
                  {i.title}
                </span>
                <span className="ml-2">x</span>
                <span data-testid="item-quantity">{i.quantity}</span>
              </div>
            </div>
          )
        })}
        {numberOfProducts > 4 && (
          <div className="w-full h-full flex flex-col items-center justify-center">
            <span className="text-small-regular text-ui-fg-base">
              + {numberOfLines - 4}
            </span>
            <span className="text-small-regular text-ui-fg-base">{t("common.more")}</span>
          </div>
        )}
      </div>
      <div className="flex justify-end mt-4">
        <LocalizedClientLink href={`/account/orders/details/${order.id}`}>
          <Button 
            data-testid="order-details-link" 
            className="bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-200 hover:border-amber-300 transition-all duration-200"
          >
            {t("account.seeDetails")}
          </Button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default OrderCard
