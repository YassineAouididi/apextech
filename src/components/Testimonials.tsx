import { Star, Quote } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useScrollAnimation, getStaggerDelay } from "../hooks/useScrollAnimation"

export default function Testimonials() {
  const { t } = useTranslation()
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 })

  // Testimonials stay in English as they are quotes from specific people
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc",
      content:
        "ApexTech transformed our entire digital infrastructure. Their team is professional, responsive, and delivers exceptional results.",
      rating: 5,
      avatar: "👩‍💼",
    },
    {
      name: "Michael Chen",
      role: "CTO, Global Solutions",
      content:
        "Working with ApexTech was a game-changer for our organization. They understood our needs and delivered beyond expectations.",
      rating: 5,
      avatar: "👨‍💼",
    },
    {
      name: "Emily Rodriguez",
      role: "Founder, Innovation Labs",
      content:
        "From strategy to execution, ApexTech demonstrated expertise and commitment. Highly recommended for any IT initiative.",
      rating: 5,
      avatar: "👩‍💻",
    },
  ]

  return (
    <section ref={sectionRef} className="section-padding bg-gray-50 dark:bg-gray-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t("testimonials.title")}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">{t("testimonials.subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white dark:bg-gray-900 p-8 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 hover-lift group relative
                ${isVisible ? `animate-slide-up ${getStaggerDelay(index, 150)}` : "opacity-0"}
              `}
            >
              {/* Quote icon */}
              <Quote className="absolute top-4 end-4 w-8 h-8 text-blue-100 dark:text-blue-900 group-hover:text-blue-200 dark:group-hover:text-blue-800 transition-colors" />

              {/* Stars with animation */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={`fill-yellow-400 text-yellow-400 ${isVisible ? "animate-scale-in" : ""}`}
                    style={{ animationDelay: `${(index * 150) + (i * 50)}ms` }}
                  />
                ))}
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-6 italic leading-relaxed">"{testimonial.content}"</p>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
