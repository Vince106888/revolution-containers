import React from "react";
import HeroSection from "../components/HeroSection";
import PortfolioGrid from "../components/PortfolioGrid";

const heroBg = "/ai/containers-modern.jpg";

const items = [
  {
    title: "Office Conversion Project",
    caption: "Customized office space from 40ft container",
    image: "/ai/office-space.jpg",
  },
  {
    title: "Mobile Clinic",
    caption: "Portable health facility container design",
    image: "/ai/luxury-container-home.jpg",
  },
  {
    title: "Classroom Block",
    caption: "Sustainable modular learning spaces",
    image: "/ai/containers-modern.jpg",
  },
  {
    title: "Cold Storage Unit",
    caption: "Temperature-controlled container build",
    image: "/ai/ai_1.webp",
  },
  {
    title: "Luxury Container Home",
    caption: "Modern residential container build",
    image: "/ai/luxury-container-home.jpg",
  },
  {
    title: "Security Office Unit",
    caption: "Guard house container fabrication",
    image: "/ai/office-space.png",
  },
  {
    title: "Workshop Unit",
    caption: "Heavy-duty fabrication workshop container",
    image: "/ai/containers-modern.jpg",
  },
  {
    title: "Cafe Container",
    caption: "Custom container restaurant setup",
    image: "/ai/rooftop-cafe-container.jpg",
  },
  {
    title: "Logistics Storage",
    caption: "Industrial container storage setup",
    image: "/ai/containers-modern.jpg",
  },
];

export default function Portfolio() {
  return (
    <div>
      <HeroSection
        title="Our Portfolio"
        subtitle="Explore a selection of container transformations and projects delivered across the region."
        bg={heroBg}
        overlay="bg-black/40"
      />

      <section className="max-w-6xl mx-auto px-6 py-16 text-center text-gray-700">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">
          Crafting Innovative Container Solutions
        </h2>
        <p className="max-w-3xl mx-auto text-gray-600 mb-12">
          From modern office spaces and mobile clinics to housing, cafes, and storage units, we
          transform simple containers into functional, beautiful, and durable solutions tailored
          to our clients' needs. Each project reflects our commitment to precision, creativity,
          and quality.
        </p>

        <PortfolioGrid items={items} limit={9} />
      </section>

      <section className="bg-blue-700 text-white py-16 text-center">
        <h2 className="text-2xl font-semibold mb-4">
          Have a project in mind?
        </h2>
        <p className="mb-6 text-white/90">
          Let us help you transform your idea into a functional, stylish container solution.
        </p>
        <a
          href="/contact"
          className="inline-block bg-white text-blue-700 font-medium px-6 py-3 rounded-xl shadow hover:bg-gray-100 transition"
        >
          Talk to Our Team
        </a>
      </section>
    </div>
  );
}
