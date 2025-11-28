import { CheckCircle, Award, Clock, Headphones, Users } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useScrollAnimation, getStaggerDelay } from "../hooks/useScrollAnimation"

export default function WhyChooseUs() {
  const { t } = useTranslation()
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 })

  const reasons = [
    {
      icon: Users,
      titleKey: "whyChooseUs.expertTeam.title",
      descriptionKey: "whyChooseUs.expertTeam.description",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Award,
      titleKey: "whyChooseUs.trackRecord.title",
      descriptionKey: "whyChooseUs.trackRecord.description",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: Clock,
      titleKey: "whyChooseUs.agile.title",
      descriptionKey: "whyChooseUs.agile.description",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: Headphones,
      titleKey: "whyChooseUs.support.title",
      descriptionKey: "whyChooseUs.support.description",
      color: "bg-orange-100 text-orange-600",
    },
  ]

  return (
    <section ref={sectionRef} className="section-padding bg-gray-50 dark:bg-gray-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t("whyChooseUs.title")}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">{t("whyChooseUs.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <div
                key={index}
                className={`text-center group ${isVisible ? `animate-bounce-in ${getStaggerDelay(index, 150)}` : "opacity-0"}`}
              >
                <div className={`w-20 h-20 ${reason.color} dark:opacity-90 rounded-2xl mx-auto mb-5 flex items-center justify-center
                  group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 group-hover:shadow-lg`}>
                  <Icon className="w-10 h-10" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {t(reason.titleKey)}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{t(reason.descriptionKey)}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
