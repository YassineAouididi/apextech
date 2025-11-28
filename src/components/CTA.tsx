import { Link } from "react-router-dom"
import { ArrowRight, Sparkles } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useScrollAnimation } from "../hooks/useScrollAnimation"

export default function CTA() {
  const { t } = useTranslation()
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.2 })

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 relative overflow-hidden"
    >
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-white/5 rounded-full animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-white/5 rounded-full animate-float delay-300"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center text-white relative z-10">
        <div className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 ${isVisible ? "animate-bounce-in" : "opacity-0"}`}>
          <Sparkles className="w-5 h-5 text-yellow-300" />
          <span className="text-sm font-medium">{t("cta.badge") || "Let's Build Something Great"}</span>
        </div>

        <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isVisible ? "animate-slide-up delay-100" : "opacity-0"}`}>
          {t("cta.title")}
        </h2>

        <p className={`text-xl mb-8 text-blue-100 max-w-2xl mx-auto ${isVisible ? "animate-slide-up delay-200" : "opacity-0"}`}>
          {t("cta.description")}
        </p>

        <Link
          to="/contact"
          className={`bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold inline-flex items-center gap-2
            hover:bg-blue-50 hover-lift hover:shadow-xl transition-all group
            ${isVisible ? "animate-scale-in delay-300" : "opacity-0"}`}
        >
          <span>{t("cta.button")}</span>
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  )
}
