import React from "react";
import HeroSection from "../components/HeroSection";
import ContactCard from "../components/ContactCard";
import WhatsAppButton from "../components/WhatsAppButton";
import WhyUs from "../components/WhyUs";
import { motion } from "framer-motion";

export default function ContactPage() {
  const heroBg = "/ai/office-space.jpg";
  const mapUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63821.24002309879!2d36.8219!3d-1.286389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10a8b77a0f19%3A0x6d0e7ebf70f9137!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske";

  return (
    <div className="w-full bg-white dark:bg-gray-950">
      <HeroSection
        title="Get in Touch"
        subtitle="Let us build your container solution together. Speak with our expert team today."
        bg={heroBg}
        overlay="bg-black/40"
      />

      <section className="max-w-7xl mx-auto py-16 px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-start"
        >
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100 dark:border-gray-800">
            <ContactCard />
          </div>

          <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100 dark:border-gray-800">
            <iframe
              src={mapUrl}
              width="100%"
              height="700"
              allowFullScreen=""
              loading="lazy"
              title="Revolution Containers Location"
              className="w-full h-[400px] md:h-[700px] border-0"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </motion.div>
      </section>

      <section className="bg-gray-50 dark:bg-gray-900 py-24 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <WhyUs />
        </div>
      </section>

      <WhatsAppButton phone="+254706872269" />
    </div>
  );
}
