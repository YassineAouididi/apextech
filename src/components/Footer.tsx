import { Link } from "react-router-dom"
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Heart } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useScrollAnimation } from "../hooks/useScrollAnimation"

export default function Footer() {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()
  const { ref: footerRef, isVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 })

  return (
    <footer ref={footerRef} className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className={isVisible ? "animate-slide-up" : "opacity-0"}>
            <div className="flex items-center gap-2 mb-4 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center
                group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                <span className="text-white font-bold">IT</span>
              </div>
              <span className="text-xl font-bold text-white">ApexTech</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">{t("footer.tagline")}</p>
          </div>

          {/* Quick Links */}
          <div className={isVisible ? "animate-slide-up delay-100" : "opacity-0"}>
            <h3 className="text-lg font-semibold text-white mb-4">{t("footer.quickLinks")}</h3>
            <ul className="space-y-2">
              {[
                { to: "/", label: t("nav.home") },
                { to: "/about", label: t("footer.aboutUs") },
                { to: "/services", label: t("nav.services") },
                { to: "/contact", label: t("nav.contact") },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.to}
                    className="hover:text-blue-400 transition-all duration-300 inline-flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 transition-all duration-300"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className={isVisible ? "animate-slide-up delay-200" : "opacity-0"}>
            <h3 className="text-lg font-semibold text-white mb-4">{t("footer.servicesTitle")}</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-gray-200 transition-colors cursor-default">{t("footer.storageLogistics")}</li>
              <li className="hover:text-gray-200 transition-colors cursor-default">{t("footer.hardwareBreakfix")}</li>
              <li className="hover:text-gray-200 transition-colors cursor-default">{t("footer.networkSupport")}</li>
              <li className="hover:text-gray-200 transition-colors cursor-default">{t("footer.dataCenterSupport")}</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className={isVisible ? "animate-slide-up delay-300" : "opacity-0"}>
            <h3 className="text-lg font-semibold text-white mb-4">{t("footer.contactTitle")}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center group-hover:bg-blue-600/30 transition-colors">
                  <Mail size={14} className="text-blue-400" />
                </div>
                <span className="group-hover:text-white transition-colors">info@ApexTech.com</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center group-hover:bg-blue-600/30 transition-colors">
                  <Phone size={14} className="text-blue-400" />
                </div>
                <span className="group-hover:text-white transition-colors">+216 55 555 555</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center group-hover:bg-blue-600/30 transition-colors">
                  <MapPin size={14} className="text-blue-400" />
                </div>
                <span className="group-hover:text-white transition-colors">Tunis, Tunisia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className={`border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center ${isVisible ? "animate-fade-in delay-400" : "opacity-0"}`}>
          <p className="text-sm text-gray-400 mb-4 sm:mb-0 flex items-center gap-1">
            {t("footer.copyright", { year: currentYear })}
            <Heart size={14} className="text-red-500 animate-pulse mx-1" />
          </p>
          <div className="flex gap-3">
            {[
              { icon: Linkedin, href: "#", label: "LinkedIn" },
              { icon: Twitter, href: "#", label: "Twitter" },
              { icon: Github, href: "#", label: "GitHub" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center
                  text-gray-400 hover:text-white hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
