"use client"

import React from "react"

import UnderlineLink from "@modules/common/components/interactive-link"

import AccountNav from "../components/account-nav"
import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "@lib/hooks/use-translation"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout: React.FC<AccountLayoutProps> = ({
  customer,
  children,
}) => {
  const { t } = useTranslation()
  
  return (
    <div className="flex-1 small:py-12" data-testid="account-page">
      <div className="flex-1 content-container h-full max-w-5xl mx-auto glass-card rounded-2xl flex flex-col p-8">
        <div className="grid grid-cols-1 small:grid-cols-[240px_1fr] py-6 gap-8">
          <div>{customer && <AccountNav customer={customer} />}</div>
          <div className="flex-1">{children}</div>
        </div>
        <div className="flex flex-col small:flex-row items-end justify-between small:border-t border-amber-200/30 py-8 gap-8">
          <div>
            <h3 className="text-xl-semi mb-4 text-amber-900 font-bold">{t("account.gotQuestions")}</h3>
            <span className="txt-medium text-amber-700/80">
              {t("account.customerServiceText")}
            </span>
          </div>
          <div>
            <UnderlineLink href="/customer-service" className="text-amber-700 hover:text-amber-900">
              {t("account.customerService")}
            </UnderlineLink>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountLayout
