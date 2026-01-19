import React from "react";
import { useParams } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import QuoteForm from "../components/QuoteForm";
import PortfolioGrid from "../components/PortfolioGrid";

const sample = {
  "container-homes": {
    title: "Container Homes - 20ft and 40ft",
    subtitle: "Turnkey container homes, fully insulated and finished",
    features: [
      "Insulated walls for comfort",
      "Electrical fit-out ready",
      "Plumbing and sanitation included",
      "Custom interior finishes",
      "Eco-friendly modular design",
    ],
    projects: [
      { title: "20ft Home - Nairobi", caption: "Private residence", image: "/ai/luxury-container-home.jpg" },
      { title: "Family Home - Eldoret", caption: "Spacious family unit", image: "/ai/containers-modern.jpg" },
    ],
  },
  "office-commercial": {
    title: "Office and Commercial Units",
    subtitle: "Modern offices, cafes, and retail pods built to spec",
    features: [
      "Brand-ready interiors",
      "Energy-efficient lighting",
      "Flexible layout options",
      "Secure doors and glazing",
      "Fast deployment timelines",
    ],
    projects: [
      { title: "Office Pod - Mombasa", caption: "Seaside workspace", image: "/ai/office-space.jpg" },
      { title: "Retail Pop-up - Nairobi", caption: "Branded container shop", image: "/ai/rooftop-cafe-container.jpg" },
    ],
  },
  "transport-crane": {
    title: "Transport and Crane Services",
    subtitle: "Safe delivery and precision placement across the country",
    features: [
      "Fleet-based hauling",
      "Crane placement and rigging",
      "Site access planning",
      "Permits and scheduling support",
      "On-site safety protocols",
    ],
    projects: [
      { title: "Container Delivery - Kisumu", caption: "Site placement", image: "/ai/containers-modern.jpg" },
      { title: "Crane Install - Naivasha", caption: "Multi-unit setup", image: "/ai/ai_1.webp" },
    ],
  },
  "ablution-parks": {
    title: "Ablution Blocks and Parks",
    subtitle: "Hygienic sanitation units and public container parks",
    features: [
      "Durable finishes for heavy use",
      "Water and drainage integration",
      "Custom layout planning",
      "Accessible design options",
      "Easy maintenance and cleaning",
    ],
    projects: [
      { title: "Ablution Block - Nakuru", caption: "School sanitation unit", image: "/ai/rooftop-cafe-container.jpg" },
      { title: "Public Park - Thika", caption: "Community container park", image: "/ai/office-space.png" },
    ],
  },
  "custom-fabrication": {
    title: "Custom Fabrication",
    subtitle: "Tailored container builds for clinics, schools, and specialty units",
    features: [
      "Custom layout planning",
      "Material and finish selection",
      "Electrical and plumbing integration",
      "Branding and signage options",
      "Compliance and safety checks",
    ],
    projects: [
      { title: "Clinic Unit - Meru", caption: "Community health facility", image: "/ai/ai_1.webp" },
      { title: "Classroom Block - Machakos", caption: "Modular learning space", image: "/ai/containers-modern.jpg" },
    ],
  },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const data = sample[slug] || sample["container-homes"];

  return (
    <div className="w-full">
      <HeroSection
        title={data.title}
        subtitle={data.subtitle}
        bg="/ai/containers-modern.jpg"
        cta={{ label: "Request a Quote", link: "#quote" }}
        overlay="bg-black/40"
      />

      <section className="container mx-auto py-12 px-4 md:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Why Choose This Service</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white shadow-lg rounded-xl p-6 flex items-center space-x-4 hover:shadow-xl transition-shadow duration-300"
            >
              <span className="text-blue-600 text-2xl font-bold">+</span>
              <p className="text-gray-700 font-medium">{feature}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto py-12 px-4 md:px-8">
        <h3 className="text-2xl font-semibold mb-6 text-gray-800">Recent Projects</h3>
        <PortfolioGrid items={data.projects} limit={6} />
      </section>

      <section id="quote" className="container mx-auto py-12 px-4 md:px-8 bg-gray-50 rounded-xl shadow-inner">
        <h4 className="text-2xl font-semibold mb-4 text-gray-800 text-center">Request a Quote</h4>
        <p className="text-center text-gray-600 mb-8">
          Fill out the form and our team will get back to you within 24 hours.
        </p>
        <QuoteForm />
      </section>
    </div>
  );
}
