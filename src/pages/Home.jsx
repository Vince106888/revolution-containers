import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import Hero from "../components/Hero";
import WhyUs from "../components/WhyUs";
import Testimonials from "../components/Testimonials";
import ContainerSizeSlider from "../components/ContainerSizeSlider";
import WhatsAppButton from "../components/WhatsAppButton";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import ProcessSection from "../components/ProcessSection";
import PortfolioSection from "../components/PortfolioSection";

const services = [
  { title: "Container Homes", desc: "Turnkey 20ft and 40ft modern homes with premium interiors.", slug: "container-homes" },
  { title: "Office & Commercial", desc: "Smart modular offices, pop-up shops, and workstations.", slug: "office-commercial" },
  { title: "Transport & Crane", desc: "Nationwide delivery, installation, and heavy-lift logistics.", slug: "transport-crane" },
  { title: "Ablution Blocks & Parks", desc: "Durable sanitation and recreational container parks.", slug: "ablution-parks" },
  { title: "Custom Fabrication", desc: "Tailored builds from clinics to classrooms.", slug: "custom-fabrication" },
];

const processSteps = [
  { title: "Design & Fabrication", desc: "We create custom 3D designs and precision fabrication in our workshop." },
  { title: "Transport & Delivery", desc: "Nationwide delivery and crane installation, on time and on budget." },
  { title: "Installation & Support", desc: "We handle finishing, electrical, plumbing, and post-install support." },
];

const portfolioItems = [
  { title: "20ft Home - Nairobi", caption: "Luxury private residence", image: "/ai/luxury-container-home.jpg" },
  { title: "Office Pod - Mombasa", caption: "Seaside modular workspace", image: "/ai/office-space.jpg" },
  { title: "Container Park - Nakuru", caption: "Community event park", image: "/ai/rooftop-cafe-container.jpg" },
];

export default function Home() {
  const { theme } = useTheme();

  return (
    <main
      className={`relative min-h-screen overflow-hidden transition-colors duration-700 
      ${
        theme === "dark"
          ? "bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-white"
          : "bg-gradient-to-b from-white via-gray-100 to-gray-200 text-slate-900"
      }`}
    >
      <Hero />
      <AboutSection />
      <ServicesSection services={services} />
      <WhyUs />
      <ContainerSizeSlider />
      <ProcessSection steps={processSteps} />
      <PortfolioSection items={portfolioItems} />

      <SectionFade>
        <Testimonials />
      </SectionFade>

      <WhatsAppButton phone="+254706872269" />
    </main>
  );
}

const SectionFade = ({ children }) => (
  <motion.section
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
    className="py-10 sm:py-14 lg:py-16 container mx-auto px-4 sm:px-6 lg:px-12"
  >
    {children}
  </motion.section>
);
