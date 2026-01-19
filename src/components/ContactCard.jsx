import React from "react";
import QuoteForm from "./QuoteForm";
import { Phone, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 md:p-8 space-y-8 border border-gray-100 dark:border-gray-800"
    >
      <div className="space-y-5">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Contact Information
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Reach out using the details below or complete the form and our team will
          respond promptly.
        </p>

        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-full">
              <Phone className="w-5 h-5 text-blue-700 dark:text-cyan-400" />
            </div>
            <a
              href="tel:+254706872269"
              className="text-lg font-medium text-gray-800 dark:text-gray-200 hover:text-blue-700 transition-colors"
            >
              +254 706 872 269
            </a>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-full">
              <Mail className="w-5 h-5 text-blue-700 dark:text-cyan-400" />
            </div>
            <a
              href="mailto:info@revolutioncontainers.co.ke"
              className="text-lg font-medium text-gray-800 dark:text-gray-200 hover:text-blue-700 transition-colors"
            >
              info@revolutioncontainers.co.ke
            </a>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-full">
              <MapPin className="w-5 h-5 text-blue-700 dark:text-cyan-400" />
            </div>
            <span className="text-lg font-medium text-gray-800 dark:text-gray-200">
              Nairobi, Kenya
            </span>
          </div>
        </div>
      </div>

      <hr className="border-gray-200 dark:border-gray-700" />

      <div>
        <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
          Request a Free Quote
        </h4>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Share your requirements and we will prepare a tailored quote.
        </p>
        <QuoteForm />
      </div>
    </motion.div>
  );
}
