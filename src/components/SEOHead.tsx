"use client"

interface SEOHeadProps {
  title: string
  description: string
  image?: string
  url?: string
  type?: string
}

export default function SEOHead({ title, description, image, url, type = "website" }: SEOHeadProps) {
  const fullTitle = `${title} | ApexTech`
  const fullUrl = url || window.location.href

  React.useEffect(() => {
    // Update document title
    document.title = fullTitle

    // Update meta tags
    updateMetaTag("description", description)
    updateMetaTag("og:title", fullTitle, "property")
    updateMetaTag("og:description", description, "property")
    updateMetaTag("og:url", fullUrl, "property")
    updateMetaTag("og:type", type, "property")
    if (image) {
      updateMetaTag("og:image", image, "property")
    }

    // Update structured data
    updateStructuredData({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: fullTitle,
      description,
      url: fullUrl,
    })
  }, [title, description, image, fullUrl, type])

  return null
}

function updateMetaTag(name: string, content: string, attr = "name") {
  let tag = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement
  if (!tag) {
    tag = document.createElement("meta")
    tag.setAttribute(attr, name)
    document.head.appendChild(tag)
  }
  tag.content = content
}

function updateStructuredData(data: any) {
  let script = document.querySelector('script[type="application/ld+json"]') as HTMLScriptElement
  if (!script) {
    script = document.createElement("script")
    script.type = "application/ld+json"
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(data)
}

import React from "react"
