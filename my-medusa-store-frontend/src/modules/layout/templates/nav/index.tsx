import { Suspense } from "react"

import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"
import LanguageSwitcher from "@modules/layout/components/language-switcher"
import NavLinks from "./nav-links"

export default async function Nav() {
  const regions = await listRegions().then((regions: StoreRegion[]) => regions)

  return (
    <div className="sticky top-0 inset-x-0 z-50 group">
      <header className="relative h-20 mx-auto border-b duration-300 glass-strong border-amber-200/40 backdrop-blur-xl bg-white/90">
        <nav className="content-container txt-xsmall-plus text-amber-900/80 flex items-center justify-between w-full h-full text-small-regular">
          <div className="flex-1 basis-0 h-full flex items-center">
            <div className="h-full flex items-center">
              <SideMenu regions={regions} />
              <div className="hidden small:flex items-center gap-8 ml-8 h-full">
                <NavLinks />
              </div>
            </div>
          </div>

          <div className="flex items-center h-full">
            <LocalizedClientLink
              href="/"
              className="txt-compact-xlarge-plus hover:text-amber-700 font-bold transition-all duration-300 flex items-center gap-2 group"
              data-testid="nav-store-link"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-300">🍯</span>
              <span className="bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">
                Honey & Harvest
              </span>
            </LocalizedClientLink>
          </div>

          <div className="flex items-center gap-x-8 h-full flex-1 basis-0 justify-end">
            <LanguageSwitcher />
            <div className="hidden small:flex items-center gap-x-6 h-full">
              <NavLinks showAccount />
            </div>
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="hover:text-amber-700 transition-colors duration-200 flex items-center gap-2 font-medium"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  <span className="text-lg" aria-hidden="true">🛒</span>
                  <span>Cart (0)</span>
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}
