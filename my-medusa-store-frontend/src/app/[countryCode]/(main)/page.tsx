import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Honey & Harvest - Premium Natural Food Products",
  description:
    "Discover premium honey, nuts, oils, pickles and more natural food products. Quality ingredients for your healthy lifestyle.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  return (
    <>
      <Hero />
      <div className="py-16 content-container">
        <ul className="flex flex-col gap-y-12">
          <FeaturedProducts collections={collections} region={region} countryCode={countryCode} />
        </ul>
      </div>
    </>
  )
}
