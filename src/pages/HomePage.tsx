import Hero from "../components/Hero"
import Services from "../components/Services"
import WhyChooseUs from "../components/WhyChooseUs"
import Technologies from "../components/Technologies"
import Testimonials from "../components/Testimonials"
import CTA from "../components/CTA"
import SEOHead from "../components/SEOHead"

export default function HomePage() {
  return (
    <main>
      <SEOHead
        title="Home"
        description="ApexTech - Transform your business with cutting-edge IT solutions. Web development, cloud services, and cybersecurity."
        url="https://apextech.com"
      />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Technologies />
      <Testimonials />
      <CTA />
    </main>
  )
}
