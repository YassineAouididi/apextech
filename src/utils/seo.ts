export const generateMetaTags = (title: string, description: string, url: string, image?: string) => {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      image: image || "/ApexTech-og.png",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      image: image || "/ApexTech-og.png",
    },
  }
}

export const structuredData = {
  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ApexTech",
    url: "https://ApexTech.com",
    logo: "https://ApexTech.com/logo.png",
    description: "Leading IT solutions and digital transformation services",
    sameAs: ["https://www.linkedin.com/company/ApexTech", "https://twitter.com/ApexTech", "https://github.com/ApexTech"],
    contact: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      telephone: "+1-555-123-4567",
      email: "info@ApexTech.com",
    },
  },
}
