import React from "react";
import { motion } from "framer-motion";
import HeroSection from "../components/HeroSection";
import WhyUs from "../components/WhyUs";
import Testimonials from "../components/Testimonials";
import { Building2, Link2 } from "lucide-react";

const heroBg = "/ai/containers-modern.jpg";

export default function About() {
  return (
    <div>
      <HeroSection
        title="About Us"
        subtitle="Let us build your container solution together. Speak with our expert team today."
        bg={heroBg}
        overlay="bg-black/40"
      />

      <section className="max-w-7xl mx-auto px-6 py-16 text-center text-gray-800">
        <h2 className="text-3xl font-bold mb-8 text-gray-900">Our Mission and Vision</h2>
        <div className="grid md:grid-cols-2 gap-10 text-left">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-blue-600">Our Mission</h3>
            <p>
              To deliver high-quality, customizable container solutions that empower businesses,
              organizations, and individuals to build sustainably, flexibly, and affordably.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-blue-600">Our Vision</h3>
            <p>
              To be East Africa's most trusted and innovative container solutions company, leading
              the way in modular construction, logistics, and design excellence.
            </p>
          </div>
        </div>
      </section>

      <WhyUs />

      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10 text-gray-900">Meet Our Team</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
            {[
              { name: "Project Lead", role: "Client Delivery", img: "/ai/office-space.jpg" },
              { name: "Operations Lead", role: "Logistics & Installations", img: "/ai/containers-modern.jpg" },
              { name: "Fabrication Lead", role: "Workshop & Quality", img: "/ai/luxury-container-home.jpg" },
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-28 h-28 mx-auto rounded-full object-cover mb-4"
                />
                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-10 text-gray-900 flex items-center justify-center gap-2">
          <Building2 className="w-6 h-6 text-blue-600" />
          Our Clients
        </h2>
        <p className="max-w-2xl mx-auto text-gray-600 mb-10">
          We are proud to deliver dependable, on-time, and customized container projects for
          organizations across the region.
        </p>
        <div className="flex flex-wrap justify-center gap-10">
          {["Developers", "NGOs", "Government Agencies", "Logistics Firms", "SMEs"].map((client, i) => (
            <div key={i} className="text-gray-700 font-medium bg-white border rounded-xl px-6 py-3 shadow-sm">
              {client}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10 text-gray-900 flex items-center justify-center gap-2">
            <Link2 className="w-6 h-6 text-blue-600" />
            Our Partners
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 mb-10">
            We collaborate with trusted industry partners to bring you innovative, efficient, and
            eco-friendly container solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-10">
            {["Steel Suppliers", "Logistics Partners", "Engineering Firms", "Interior Specialists"].map((partner, i) => (
              <div key={i} className="text-gray-700 font-medium bg-white border rounded-xl px-6 py-3 shadow-sm">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionFade>
        <Testimonials />
      </SectionFade>
    </div>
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
