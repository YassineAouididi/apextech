import { Package, Wrench, Monitor, Network, Globe, Server, ShoppingCart, HardDrive } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useScrollAnimation, getStaggerDelay } from "../hooks/useScrollAnimation"

export default function Services() {
  const { t } = useTranslation()
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 })

  const services = [
    {
      icon: Package,
      titleKey: "services.storageLogistics.title",
      descriptionKey: "services.storageLogistics.description",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Wrench,
      titleKey: "services.hardwareBreakfix.title",
      descriptionKey: "services.hardwareBreakfix.description",
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: Monitor,
      titleKey: "services.eucSupport.title",
      descriptionKey: "services.eucSupport.description",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Network,
      titleKey: "services.networkSupport.title",
      descriptionKey: "services.networkSupport.description",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Globe,
      titleKey: "services.globalIctSupport.title",
      descriptionKey: "services.globalIctSupport.description",
      color: "from-cyan-500 to-cyan-600",
    },
    {
      icon: Server,
      titleKey: "services.dataCenterSupport.title",
      descriptionKey: "services.dataCenterSupport.description",
      color: "from-red-500 to-red-600",
    },
    {
      icon: ShoppingCart,
      titleKey: "services.itProcurement.title",
      descriptionKey: "services.itProcurement.description",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      icon: HardDrive,
      titleKey: "services.itEquipment.title",
      descriptionKey: "services.itEquipment.description",
      color: "from-indigo-500 to-indigo-600",
    },
  ]

  return (
    <section ref={sectionRef} className="section-padding bg-white dark:bg-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t("services.title")}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">{t("services.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className={`p-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover-lift group cursor-pointer
                  ${isVisible ? `animate-scale-in ${getStaggerDelay(index, 100)}` : "opacity-0"}
                `}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5
                  group-hover:scale-110 transition-transform duration-300 group-hover:shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {t(service.titleKey)}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{t(service.descriptionKey)}</p>
                <div className="mt-4 flex items-center text-blue-600 dark:text-blue-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm">{t("services.learnMore") || "Learn more"}</span>
                  <svg className="w-4 h-4 ms-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
