import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function HeroSection({ title, subtitle, bg, cta, overlay }) {
  const { theme } = useTheme();

  const gradientText =
    theme === "dark"
      ? "bg-gradient-to-r from-sky-400 to-cyan-300"
      : "bg-gradient-to-r from-blue-600 to-sky-400";

  const textColor = theme === "dark" ? "text-slate-300" : "text-slate-700";
  const isImage = !!bg && (bg.startsWith("/") || bg.startsWith("http"));
  const ctaLabel = cta?.label || cta?.text;

  return (
    <section
      className={`relative py-10 sm:py-14 text-center overflow-hidden transition-colors duration-500 ${
        theme === "dark" ? "bg-dark" : "bg-primary-50"
      } ${!isImage && bg ? bg : ""}`}
      style={
        isImage
          ? {
              backgroundImage: `url(${bg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      {overlay && <div className={`absolute inset-0 ${overlay}`} />}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 px-4 max-w-3xl mx-auto"
      >
        <h1
          className={`font-display font-extrabold mb-3 sm:mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight bg-clip-text text-transparent ${gradientText}`}
        >
          {title}
        </h1>

        <p className={`text-base sm:text-lg md:text-xl mb-5 sm:mb-6 ${textColor}`}>
          {subtitle}
        </p>

        {cta && (
          <motion.a
            href={cta.link}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="inline-block px-6 py-2.5 sm:px-8 sm:py-3 font-semibold rounded-lg text-white bg-gradient-to-r from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/40 hover:shadow-blue-500/60 transition-all"
          >
            {ctaLabel}
          </motion.a>
        )}
      </motion.div>
    </section>
  );
}
