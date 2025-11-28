"use client"

import type React from "react"
import SEOHead from "../components/SEOHead"
import { useTranslation } from "react-i18next"
import { useScrollAnimation, getStaggerDelay } from "../hooks/useScrollAnimation"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle } from "lucide-react"

export default function ContactPage() {
  const { t } = useTranslation()
  const { ref: contactRef, isVisible: contactVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.1 })
  const { ref: mapRef, isVisible: mapVisible } = useScrollAnimation<HTMLElement>({ threshold: 0.2 })

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", phone: "", message: "" })
    setTimeout(() => setSubmitted(false), 5000)
  }

  const contactInfo = [
    { icon: Mail, title: t("contact.email"), lines: ["info@ApexTech.com", "support@ApexTech.com"], color: "bg-blue-100 text-blue-600" },
    { icon: Phone, title: t("contact.phone"), lines: ["+1 (555) 123-4567", "+1 (555) 987-6543"], color: "bg-green-100 text-green-600" },
    { icon: MapPin, title: t("contact.location"), lines: ["123 Tech Street", "San Francisco, CA 94102"], color: "bg-purple-100 text-purple-600" },
  ]

  return (
    <main className="min-h-screen bg-white">
      <SEOHead
        title={t("nav.contact")}
        description="Get in touch with ApexTech. Contact us for a free consultation on your IT project needs."
        url="https://ApexTech.com/contact"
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
            <MessageSquare className="w-4 h-4" />
            <span className="text-sm font-medium">{t("contact.badge") || "Get In Touch"}</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6 animate-slide-up">{t("contact.title")}</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-slide-up delay-150">
            {t("contact.subtitle")}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="section-padding overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            {/* Contact Info */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <div
                    key={index}
                    className={`flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors group
                      ${contactVisible ? `animate-slide-in ${getStaggerDelay(index, 150)}` : "opacity-0"}`}
                  >
                    <div className={`w-12 h-12 ${info.color} rounded-xl flex items-center justify-center flex-shrink-0
                      group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{info.title}</h3>
                      {info.lines.map((line, i) => (
                        <p key={i} className="text-gray-600">{line}</p>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Contact Form */}
            <div className={`md:col-span-2 ${contactVisible ? "animate-slide-in-right delay-200" : "opacity-0"}`}>
              <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                {submitted && (
                  <div className="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg flex items-center gap-3 animate-bounce-in">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    {t("contact.form.success")}
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="group">
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                      {t("contact.form.name")}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                        transition-all duration-300 hover:border-gray-400"
                      placeholder={t("contact.form.namePlaceholder")}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                      {t("contact.form.email")}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                        transition-all duration-300 hover:border-gray-400"
                      placeholder={t("contact.form.emailPlaceholder")}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                    {t("contact.form.phone")}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                      transition-all duration-300 hover:border-gray-400"
                    placeholder={t("contact.form.phonePlaceholder")}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                    {t("contact.form.message")}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100
                      transition-all duration-300 hover:border-gray-400 resize-none"
                    placeholder={t("contact.form.messagePlaceholder")}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-lg
                    hover:from-blue-700 hover:to-blue-800 transition-all duration-300 font-semibold text-lg
                    hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
                >
                  <span>{t("contact.form.submit")}</span>
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section ref={mapRef} className="section-padding bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-3xl font-bold text-gray-900 text-center mb-8 ${mapVisible ? "animate-slide-up" : "opacity-0"}`}>
            {t("contact.visitUs")}
          </h2>
          <div className={`w-full h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center
            shadow-inner border border-gray-200 group hover:shadow-lg transition-shadow duration-300
            ${mapVisible ? "animate-scale-in delay-200" : "opacity-0"}`}>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4
                group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-gray-600 text-center">
                {t("contact.mapPlaceholder")}
                <br />
                <span className="text-sm text-gray-500">{t("contact.mapNote")}</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
