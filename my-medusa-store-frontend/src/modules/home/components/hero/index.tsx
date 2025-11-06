"use client"

import { Button, Heading } from "@medusajs/ui"
import { useTranslation } from "@lib/hooks/use-translation"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  const { t } = useTranslation()
  return (
    <div className="h-[85vh] w-full relative overflow-hidden">
      {/* Animated background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-honey-100 to-amber-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(251,191,36,0.3),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(245,158,11,0.2),transparent_50%),radial-gradient(circle_at_40%_20%,rgba(251,211,141,0.15),transparent_50%)]"></div>
      </div>
      
      {/* Animated decorative honeycomb patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-28 bg-amber-300/30 rounded-lg transform rotate-12 animate-pulse" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-honey-400/30 rounded-lg transform -rotate-12 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-32 left-1/4 w-28 h-28 bg-amber-400/30 rounded-lg transform rotate-45 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 right-1/3 w-36 h-32 bg-honey-300/30 rounded-lg transform -rotate-12 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>
      
      {/* Flowing gradient orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0s' }}></div>
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-honey-300/25 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-amber-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      {/* Main content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center px-6 small:px-32 gap-8">
        <div className="glass-card px-8 py-12 small:px-16 small:py-20 rounded-3xl max-w-4xl w-full transform transition-all duration-500 hover:scale-[1.02]">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100/80 backdrop-blur-sm border border-amber-200/50 mb-6">
            <span className="text-xs small:text-sm font-semibold text-amber-900">
              🍯 {t("hero.badge")}
            </span>
          </div>
          
          <Heading
            level="h1"
            className="text-4xl small:text-6xl xlarge:text-7xl leading-tight text-amber-900 font-bold mb-6 tracking-tight"
          >
            {t("hero.title")}
          </Heading>
          
          <Heading
            level="h2"
            className="text-lg small:text-2xl xlarge:text-3xl leading-relaxed text-amber-800/90 font-normal mb-10 max-w-2xl mx-auto"
          >
            {t("hero.subtitle")}
          </Heading>
          
          <div className="flex flex-col small:flex-row items-center justify-center gap-4">
            <LocalizedClientLink href="/store" className="group">
              <Button 
                size="xlarge"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 px-8 py-6 text-base small:text-lg font-semibold rounded-full"
              >
                {t("hero.shopNow")}
                <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span>
              </Button>
            </LocalizedClientLink>
            <LocalizedClientLink href="/collections" className="group">
              <Button 
                variant="secondary"
                className="bg-white/80 hover:bg-white text-amber-900 border-2 border-amber-200 hover:border-amber-300 shadow-md hover:shadow-lg transition-all duration-300 px-8 py-6 text-base small:text-lg font-semibold rounded-full"
              >
                {t("hero.exploreCollections")}
              </Button>
            </LocalizedClientLink>
          </div>
          
          {/* Feature highlights */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-amber-200/30">
            <div className="flex flex-col items-center gap-2">
              <div className="text-2xl">🚚</div>
              <span className="text-xs small:text-sm text-amber-700 font-medium">{t("hero.freeShipping")}</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-2xl">🌿</div>
              <span className="text-xs small:text-sm text-amber-700 font-medium">{t("hero.organic")}</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-2xl">⭐</div>
              <span className="text-xs small:text-sm text-amber-700 font-medium">{t("hero.premiumQuality")}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-amber-400/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-amber-500 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}

export default Hero
