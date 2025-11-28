"use client"

import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { useTranslation } from "react-i18next"
import LanguageSwitcher from "./LanguageSwitcher"
import DarkModeToggle from "./DarkModeToggle"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { t } = useTranslation()
  const location = useLocation()

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { path: "/", label: t("nav.home") },
    { path: "/about", label: t("nav.about") },
    { path: "/services", label: t("nav.services") },
    { path: "/contact", label: t("nav.contact") },
  ]

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled
        ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg"
        : "bg-white dark:bg-gray-900 shadow-md"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo with animation */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center
              group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-md group-hover:shadow-lg">
              <span className="text-white font-bold text-lg">IT</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent hidden sm:inline">
              ApexTech
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition duration-200 font-medium py-1 group
                  ${location.pathname === link.path ? "text-blue-600 dark:text-blue-400" : ""}`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 dark:bg-blue-400 transform origin-left transition-transform duration-300
                  ${location.pathname === link.path ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                ></span>
              </Link>
            ))}
          </div>

          {/* Right side: Dark Mode + Language Switcher + CTA */}
          <div className="flex items-center gap-3">
            <DarkModeToggle />
            <LanguageSwitcher />
            <Link
              to="/contact"
              className="hidden sm:inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg
                hover:from-blue-700 hover:to-blue-800 transition-all duration-300 font-medium hover:shadow-lg hover:-translate-y-0.5"
            >
              {t("nav.getStarted")}
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-700 dark:text-gray-300"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} className="animate-rotate-in" /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu with animation */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-64 pb-4" : "max-h-0"}`}>
          <div className="space-y-2 pt-2">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400
                  hover:bg-blue-50 dark:hover:bg-gray-800 py-2 px-3 rounded-lg font-medium transition-all
                  ${location.pathname === link.path ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-gray-800" : ""}
                  ${isOpen ? "animate-slide-in" : ""}`}
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className={`block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg
                hover:from-blue-700 hover:to-blue-800 text-center font-medium transition-all
                ${isOpen ? "animate-slide-in" : ""}`}
              style={{ animationDelay: `${navLinks.length * 50}ms` }}
              onClick={() => setIsOpen(false)}
            >
              {t("nav.getStarted")}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
