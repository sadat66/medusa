import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { Heading, Table } from "@medusajs/ui"

import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsTemplateProps = {
  cart?: HttpTypes.StoreCart
}

const ItemsTemplate = ({ cart }: ItemsTemplateProps) => {
  const items = cart?.items
  return (
    <div>
      <div className="pb-6 flex items-center gap-3">
        <span className="text-3xl">🛒</span>
        <Heading className="text-[2rem] leading-[2.75rem] text-amber-900 font-bold">Cart</Heading>
      </div>
      <Table>
        <Table.Header className="border-t border-amber-200/30">
          <Table.Row className="text-amber-700 txt-medium-plus bg-amber-50/50">
            <Table.HeaderCell className="!pl-0 font-semibold">Item</Table.HeaderCell>
            <Table.HeaderCell></Table.HeaderCell>
            <Table.HeaderCell className="font-semibold">Quantity</Table.HeaderCell>
            <Table.HeaderCell className="hidden small:table-cell font-semibold">
              Price
            </Table.HeaderCell>
            <Table.HeaderCell className="!pr-0 text-right font-semibold">
              Total
            </Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body className="bg-white">
          {items
            ? items
                .sort((a, b) => {
                  return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
                })
                .map((item) => {
                  return (
                    <Item
                      key={item.id}
                      item={item}
                      currencyCode={cart?.currency_code}
                    />
                  )
                })
            : repeat(5).map((i) => {
                return <SkeletonLineItem key={i} />
              })}
        </Table.Body>
      </Table>
    </div>
  )
}

export default ItemsTemplate
