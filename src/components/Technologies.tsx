import { useTranslation } from "react-i18next"
import { useScrollAnimation, getStaggerDelay } from "../hooks/useScrollAnimation"

export default function Technologies() {
  const { t } = useTranslation()
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 })

  const techs = [
    { name: "React", color: "bg-blue-100 text-blue-800 hover:bg-blue-200", borderColor: "border-blue-300" },
    { name: "Node.js", color: "bg-green-100 text-green-800 hover:bg-green-200", borderColor: "border-green-300" },
    { name: "Python", color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200", borderColor: "border-yellow-300" },
    { name: "AWS", color: "bg-orange-100 text-orange-800 hover:bg-orange-200", borderColor: "border-orange-300" },
    { name: "Azure", color: "bg-sky-100 text-sky-800 hover:bg-sky-200", borderColor: "border-sky-300" },
    { name: "Docker", color: "bg-cyan-100 text-cyan-800 hover:bg-cyan-200", borderColor: "border-cyan-300" },
    { name: "Kubernetes", color: "bg-purple-100 text-purple-800 hover:bg-purple-200", borderColor: "border-purple-300" },
    { name: "PostgreSQL", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200", borderColor: "border-indigo-300" },
    { name: "TypeScript", color: "bg-blue-100 text-blue-800 hover:bg-blue-200", borderColor: "border-blue-300" },
    { name: "MongoDB", color: "bg-emerald-100 text-emerald-800 hover:bg-emerald-200", borderColor: "border-emerald-300" },
  ]

  return (
    <section ref={sectionRef} className="section-padding bg-white dark:bg-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t("technologies.title")}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">{t("technologies.subtitle")}</p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          {techs.map((tech, index) => (
            <span
              key={index}
              className={`px-6 py-3 rounded-full font-semibold text-lg border-2 ${tech.color} ${tech.borderColor} dark:opacity-90
                cursor-pointer transition-all duration-300 hover:scale-110 hover:shadow-md
                ${isVisible ? `animate-bounce-in ${getStaggerDelay(index, 75)}` : "opacity-0"}
              `}
            >
              {tech.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
