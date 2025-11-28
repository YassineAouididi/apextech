import { Package, Wrench, Monitor, Network, Globe, Server, ShoppingCart, HardDrive, Layers, CheckCircle } from "lucide-react"
import SEOHead from "../components/SEOHead"
import { useTranslation } from "react-i18next"
import { useScrollAnimation, getStaggerDelay } from "../hooks/useScrollAnimation"

export default function ServicesPage() {
  const { t } = useTranslation()
  const { ref: servicesRef, isVisible: servicesVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.05 })

  const services = [
    {
      icon: Package,
      titleKey: "servicesPage.storageLogistics.title",
      descriptionKey: "servicesPage.storageLogistics.description",
      featuresKey: "servicesPage.storageLogistics.features",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      icon: Wrench,
      titleKey: "servicesPage.hardwareBreakfix.title",
      descriptionKey: "servicesPage.hardwareBreakfix.description",
      featuresKey: "servicesPage.hardwareBreakfix.features",
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      icon: Monitor,
      titleKey: "servicesPage.eucSupport.title",
      descriptionKey: "servicesPage.eucSupport.description",
      featuresKey: "servicesPage.eucSupport.features",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-100",
    },
    {
      icon: Network,
      titleKey: "servicesPage.networkSupport.title",
      descriptionKey: "servicesPage.networkSupport.description",
      featuresKey: "servicesPage.networkSupport.features",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      icon: Globe,
      titleKey: "servicesPage.globalIctSupport.title",
      descriptionKey: "servicesPage.globalIctSupport.description",
      featuresKey: "servicesPage.globalIctSupport.features",
      color: "from-cyan-500 to-cyan-600",
      bgColor: "bg-cyan-100",
    },
    {
      icon: Server,
      titleKey: "servicesPage.dataCenterSupport.title",
      descriptionKey: "servicesPage.dataCenterSupport.description",
      featuresKey: "servicesPage.dataCenterSupport.features",
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-100",
    },
    {
      icon: ShoppingCart,
      titleKey: "servicesPage.itProcurement.title",
      descriptionKey: "servicesPage.itProcurement.description",
      featuresKey: "servicesPage.itProcurement.features",
      color: "from-yellow-500 to-yellow-600",
      bgColor: "bg-yellow-100",
    },
    {
      icon: HardDrive,
      titleKey: "servicesPage.itEquipment.title",
      descriptionKey: "servicesPage.itEquipment.description",
      featuresKey: "servicesPage.itEquipment.features",
      color: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-100",
    },
  ]

  return (
    <main className="min-h-screen bg-white">
      <SEOHead
        title={t("nav.services")}
        description="Comprehensive IT services including web development, mobile apps, cloud solutions, cybersecurity, and IT consulting."
        url="https://ApexTech.com/services"
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-20 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-float"></div>
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-float delay-300"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6 animate-bounce-in">
            <Layers className="w-4 h-4" />
            <span className="text-sm font-medium">{t("servicesPage.badge") || "What We Offer"}</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6 animate-slide-up">{t("servicesPage.title")}</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-slide-up delay-150">
            {t("servicesPage.subtitle")}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={servicesRef} className="section-padding overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              const features = t(service.featuresKey, { returnObjects: true }) as string[]
              return (
                <div
                  key={index}
                  className={`bg-white border border-gray-200 rounded-xl p-8 hover-lift group
                    ${servicesVisible ? `animate-scale-in ${getStaggerDelay(index, 75)}` : "opacity-0"}`}
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5
                    group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {t(service.titleKey)}
                  </h3>
                  <p className="text-gray-600 mb-6">{t(service.descriptionKey)}</p>
                  <ul className="space-y-3">
                    {features.map((feature, i) => (
                      <li key={i} className="flex items-start text-gray-700 group/item">
                        <CheckCircle className="w-5 h-5 text-green-500 me-3 mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                        <span className="group-hover/item:text-gray-900 transition-colors">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
