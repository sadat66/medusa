"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { ArrowRightMini, XMark } from "@medusajs/icons"
import { Text, clx, useToggleState } from "@medusajs/ui"
import { Fragment } from "react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CountrySelect from "../country-select"
import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "@lib/hooks/use-translation"

const SideMenuItems = [
  { key: "home", path: "/", translationKey: "common.home", icon: "🏠" },
  { key: "store", path: "/store", translationKey: "common.store", icon: "🛍️" },
  { key: "collections", path: "/collections", translationKey: "common.collections", icon: "🌟" },
  { key: "account", path: "/account", translationKey: "common.account", icon: "👤" },
  { key: "cart", path: "/cart", translationKey: "common.cart", icon: "🛒" },
]

const SideMenu = ({ regions }: { regions: HttpTypes.StoreRegion[] | null }) => {
  const toggleState = useToggleState()
  const { t } = useTranslation()

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative h-full flex items-center gap-2 px-3 py-2 rounded-lg transition-all ease-out duration-200 focus:outline-none hover:bg-amber-50 hover:text-amber-700 text-amber-900 font-medium"
                >
                  <span className="text-xl">☰</span>
                  <span className="hidden xsmall:inline">{t("common.menu")}</span>
                </Popover.Button>
              </div>

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-300"
                enterFrom="opacity-0 -translate-x-4"
                enterTo="opacity-100 translate-x-0"
                leave="transition ease-in duration-200"
                leaveFrom="opacity-100 translate-x-0"
                leaveTo="opacity-0 -translate-x-4"
              >
                <PopoverPanel className="flex flex-col absolute w-full pr-4 sm:pr-0 sm:w-1/3 2xl:w-1/4 sm:min-w-min h-[calc(100vh-1rem)] z-30 inset-x-0 text-sm m-2">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex flex-col h-full glass-strong rounded-2xl justify-between p-8 border border-amber-200/50 shadow-2xl"
                  >
                    <div className="flex items-center justify-between mb-8" id="xmark">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🍯</span>
                        <span className="txt-compact-large-plus font-bold text-amber-900">{t("common.menu")}</span>
                      </div>
                      <button 
                        data-testid="close-menu-button" 
                        onClick={close}
                        className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center transition-colors duration-200 text-amber-700"
                      >
                        <XMark className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <ul className="flex flex-col gap-4 items-start justify-start flex-1">
                      {SideMenuItems.map((item) => {
                        return (
                          <li key={item.key} className="w-full">
                            <LocalizedClientLink
                              href={item.path}
                              className="text-xl small:text-2xl leading-10 text-amber-900 hover:text-amber-700 transition-all duration-200 flex items-center gap-3 group w-full py-2 px-3 rounded-lg hover:bg-amber-50"
                              onClick={close}
                              data-testid={`${item.key}-link`}
                            >
                              <span className="text-lg opacity-60 group-hover:opacity-100 transition-opacity">
                                {item.icon}
                              </span>
                              <span className="font-medium">{t(item.translationKey)}</span>
                              <span className="ml-auto group-hover:translate-x-1 transition-transform opacity-0 group-hover:opacity-100">→</span>
                            </LocalizedClientLink>
                          </li>
                        )
                      })}
                    </ul>
                    
                    <div className="flex flex-col gap-y-6 pt-8 border-t border-amber-200/30">
                      <div
                        className="flex justify-between items-center p-3 rounded-lg hover:bg-amber-50 transition-colors duration-200 cursor-pointer"
                        onMouseEnter={toggleState.open}
                        onMouseLeave={toggleState.close}
                      >
                        {regions && (
                          <CountrySelect
                            toggleState={toggleState}
                            regions={regions}
                          />
                        )}
                        <ArrowRightMini
                          className={clx(
                            "transition-transform duration-200 text-amber-700",
                            toggleState.state ? "-rotate-90" : "rotate-0"
                          )}
                        />
                      </div>
                      <Text className="txt-compact-small text-amber-700/70 text-center">
                        © {new Date().getFullYear()} Honey & Harvest. All rights reserved.
                      </Text>
                    </div>
                  </div>
                </PopoverPanel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu
