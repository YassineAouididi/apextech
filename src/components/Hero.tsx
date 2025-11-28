import { Link } from "react-router-dom"
import { ArrowRight, Code, Cloud, Shield, Smartphone } from "lucide-react"
import { useTranslation } from "react-i18next"

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50
      dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 dark:bg-blue-900/50 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-float"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 dark:bg-purple-900/50 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-float delay-200"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-pink-200 dark:bg-pink-900/50 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-float delay-400"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-slide-in">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              <span className="inline-block animate-slide-up">{t("hero.title")}</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 animate-slide-up delay-150">
              {t("hero.description")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up delay-300">
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 hover-lift font-semibold flex items-center justify-center gap-2 hover-glow"
              >
                <span>{t("hero.contactUs")}</span>
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/services"
                className="bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 px-8 py-4 rounded-lg border-2 border-blue-600 dark:border-blue-500 hover:bg-blue-50 dark:hover:bg-gray-700 transition font-semibold hover-lift"
              >
                {t("hero.exploreServices")}
              </Link>
            </div>
          </div>

          {/* Right Content - Animated Illustration */}
          <div className="hidden md:flex justify-center animate-slide-in-right delay-200">
            <div className="relative w-full h-96">
              {/* Main card */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-2xl animate-float hover-tilt">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-2xl"></div>
                <div className="relative h-full flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="text-7xl mb-4 animate-bounce-in delay-500">💻</div>
                    <p className="text-xl font-semibold">{t("hero.digitalInnovation")}</p>
                  </div>
                </div>
              </div>

              {/* Floating icons */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center animate-float delay-100">
                <Code className="w-8 h-8 text-blue-600" />
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center animate-float delay-300">
                <Cloud className="w-8 h-8 text-purple-600" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center animate-float delay-500">
                <Smartphone className="w-8 h-8 text-green-600" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center animate-float delay-700">
                <Shield className="w-8 h-8 text-red-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
