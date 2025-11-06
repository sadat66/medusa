import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"
import MedusaCTA from "@modules/layout/components/medusa-cta"

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="w-full bg-gradient-to-b from-cream-50 via-honey-50 to-amber-50 relative small:min-h-screen">
      <div className="h-20 bg-white/90 backdrop-blur-xl border-b border-amber-200/40">
        <nav className="flex h-full items-center content-container justify-between">
          <LocalizedClientLink
            href="/cart"
            className="text-small-semi text-amber-900 flex items-center gap-x-2 uppercase flex-1 basis-0 hover:text-amber-700 transition-colors duration-200 font-medium"
            data-testid="back-to-cart-link"
          >
            <ChevronDown className="rotate-90" size={16} />
            <span className="mt-px hidden small:block txt-compact-plus text-amber-700 hover:text-amber-900">
              Back to shopping cart
            </span>
            <span className="mt-px block small:hidden txt-compact-plus text-amber-700 hover:text-amber-900">
              Back
            </span>
          </LocalizedClientLink>
          <LocalizedClientLink
            href="/"
            className="txt-compact-xlarge-plus hover:text-amber-700 font-bold transition-all duration-300 flex items-center gap-2 group uppercase"
            data-testid="store-link"
          >
            <span className="text-2xl group-hover:scale-110 transition-transform duration-300">🍯</span>
            <span className="bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">
              Honey & Harvest
            </span>
          </LocalizedClientLink>
          <div className="flex-1 basis-0" />
        </nav>
      </div>
      <div className="relative" data-testid="checkout-container">{children}</div>
      <div className="py-4 w-full flex items-center justify-center">
        <MedusaCTA />
      </div>
    </div>
  )
}
