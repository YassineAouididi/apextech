import { Users, Target, Award, Sparkles } from "lucide-react"
import SEOHead from "../components/SEOHead"
import { useTranslation } from "react-i18next"
import { useScrollAnimation, getStaggerDelay } from "../hooks/useScrollAnimation"

export default function AboutPage() {
  const { t } = useTranslation()
  const { ref: missionRef, isVisible: missionVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 })
  const { ref: teamRef, isVisible: teamVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 })
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.2 })

  const team = [
    { nameKey: "about.team.johnSmith", roleKey: "about.team.ceoFounder", image: "👨‍💼", color: "from-blue-400 to-blue-600" },
    { nameKey: "about.team.lisaWang", roleKey: "about.team.cto", image: "👩‍💼", color: "from-purple-400 to-purple-600" },
    { nameKey: "about.team.davidBrown", roleKey: "about.team.leadDev", image: "👨‍💻", color: "from-green-400 to-green-600" },
    { nameKey: "about.team.mariaGarcia", roleKey: "about.team.projectManager", image: "👩‍💼", color: "from-pink-400 to-pink-600" },
  ]

  const values = [
    { icon: Target, titleKey: "about.mission.title", descKey: "about.mission.description", color: "bg-blue-100 text-blue-600" },
    { icon: Award, titleKey: "about.vision.title", descKey: "about.vision.description", color: "bg-purple-100 text-purple-600" },
    { icon: Users, titleKey: "about.values.title", descKey: "about.values.description", color: "bg-green-100 text-green-600" },
  ]

  const stats = [
    { value: "500+", labelKey: "about.stats.projects" },
    { value: "200+", labelKey: "about.stats.clients" },
    { value: "50+", labelKey: "about.stats.team" },
    { value: "9+", labelKey: "about.stats.experience" },
  ]

  return (
    <main className="min-h-screen bg-white">
      <SEOHead
        title={t("nav.about")}
        description="Learn about ApexTech's mission, vision, and our expert team dedicated to delivering innovative IT solutions."
        url="https://ApexTech.com/about"
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-20 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-float"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-float delay-300"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6 animate-bounce-in">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">{t("about.badge") || "Our Story"}</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6 animate-slide-up">{t("about.title")}</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-slide-up delay-150">
            {t("about.heroDescription")}
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section ref={missionRef} className="section-padding overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            {values.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  className={`text-center group ${missionVisible ? `animate-slide-up ${getStaggerDelay(index, 150)}` : "opacity-0"}`}
                >
                  <div className={`w-20 h-20 ${item.color} rounded-2xl mx-auto mb-5 flex items-center justify-center
                    group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <Icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                    {t(item.titleKey)}
                  </h3>
                  <p className="text-gray-600">{t(item.descKey)}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="section-padding bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 ${teamVisible ? "animate-slide-up" : "opacity-0"}`}>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t("about.teamTitle")}</h2>
            <p className="text-xl text-gray-600">{t("about.teamSubtitle")}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-8 text-center shadow-md hover-lift group
                  ${teamVisible ? `animate-scale-in ${getStaggerDelay(index, 100)}` : "opacity-0"}`}
              >
                <div className={`w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${member.color}
                  flex items-center justify-center text-5xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                  {member.image}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {t(member.nameKey)}
                </h3>
                <p className="text-blue-600 font-semibold">{t(member.roleKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section ref={statsRef} className="section-padding bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 text-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`group ${statsVisible ? `animate-bounce-in ${getStaggerDelay(index, 150)}` : "opacity-0"}`}
              >
                <p className="text-5xl md:text-6xl font-bold mb-2 group-hover:scale-110 transition-transform">
                  {stat.value}
                </p>
                <p className="text-blue-100 text-lg">{t(stat.labelKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
