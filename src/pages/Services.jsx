import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import HeroSection from "../components/HeroSection";
import ServiceModal from "../components/ServiceModal";
import WhyUs from "../components/WhyUs";
import ServicesGrid from "../components/ServicesGrid";

const services = [
  {
    title: "Container Homes",
    desc: "Luxury, modular 20ft and 40ft homes built sustainably from shipping containers.",
    slug: "container-homes",
    img: "/ai/luxury-container-home.jpg",
    details:
      "Revolution Containers designs, fabricates, and delivers fully finished container homes with insulation, plumbing, electrical systems, and custom interiors ready for installation.",
  },
  {
    title: "Office & Commercial",
    desc: "Modern, mobile offices, cafes, and retail units tailored to your brand.",
    slug: "office-commercial",
    img: "/ai/office-space.jpg",
    details:
      "We provide office pods, pop-up shops, and commercial units that are stylish, durable, and cost-effective, built to your exact specifications.",
  },
  {
    title: "Transport & Crane",
    desc: "Safe, nationwide delivery with our in-house cranes and transport fleet.",
    slug: "transport-crane",
    img: "/ai/containers-modern.jpg",
    details:
      "From lifting to transportation and precise on-site placement, our logistics network ensures your containers are delivered safely anywhere in the country.",
  },
  {
    title: "Ablution Blocks & Parks",
    desc: "Durable sanitation and recreational units for sites and events.",
    slug: "ablution-parks",
    img: "/ai/rooftop-cafe-container.jpg",
    details:
      "Our ablution units and container parks prioritize hygiene, comfort, and durability, perfect for schools, worksites, and event setups.",
  },
  {
    title: "Custom Fabrication",
    desc: "Tailored builds for clinics, classrooms, and specialty container units.",
    slug: "custom-fabrication",
    img: "/ai/ai_1.webp",
    details:
      "We deliver fully customized container builds with flexible layouts, branding, and integrated systems to match your project requirements.",
  },
];

export default function Services() {
  const { theme } = useTheme();
  const [selectedService, setSelectedService] = useState(null);

  return (
    <main
      className={`relative min-h-screen transition-colors duration-700
      ${
        theme === "dark"
          ? "bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-white"
          : "bg-gradient-to-b from-white via-gray-100 to-gray-200 text-slate-900"
      }`}
    >
      <HeroSection
        title="Our Services"
        subtitle="Delivering high-quality, custom container solutions across the region."
        bg="/ai/containers-modern.jpg"
        cta={{ label: "Get a Quote", link: "/contact" }}
        overlay="bg-black/40"
      />

      <ServicesGrid services={services} onSelect={setSelectedService} />

      <WhyUs />

      <ServiceModal
        open={!!selectedService}
        onClose={() => setSelectedService(null)}
        title={selectedService?.title}
      >
        <p className="text-base leading-relaxed">{selectedService?.details}</p>
        {selectedService?.img && (
          <img
            src={selectedService.img}
            alt={selectedService.title}
            className="mt-6 w-full rounded-lg object-cover shadow-lg"
          />
        )}
      </ServiceModal>
    </main>
  );
}
