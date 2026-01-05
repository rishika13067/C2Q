import React from "react";
import { motion } from "framer-motion";
import heroBg from "./assets/quantum.jpg";

/* ---------------- LOGO COMPONENT ---------------- */
// This creates the geometric globe from your original logo using SVG
function LogoIcon({ className = "w-8 h-8", strokeColor = "#4F46E5" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.path
        d="M50 5L89.1 27.5V72.5L50 95L10.9 72.5V27.5L50 5Z"
        stroke={strokeColor}
        strokeWidth="2.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      <motion.path
        d="M50 5L10.9 72.5M50 5L89.1 72.5M10.9 27.5L89.1 27.5M10.9 27.5L50 95M89.1 27.5L50 95M10.9 72.5L89.1 72.5"
        stroke={strokeColor}
        strokeWidth="1.5"
        opacity="0.6"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
      />
    </svg>
  );
}

/* ---------------- MAIN APP ---------------- */
export default function App() {
  return (
    <div className="bg-white text-slate-900 scroll-smooth min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <WhyC2Q />
      <CTA />
      <Footer />
    </div>
  );
}

/* ---------------- NAVBAR ---------------- */
function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <LogoIcon strokeColor="#FFFFFF" className="w-8 h-8" />
          <span className="text-xl font-bold tracking-tight text-white">
            C2Q
          </span>
        </div>

        <div className="hidden md:flex space-x-8 text-white/80 font-medium">
          <a href="#services" className="hover:text-white transition">Services</a>
          <a href="#why" className="hover:text-white transition">Why C2Q</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </div>
      </div>
    </nav>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/20 to-black/40" />

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="max-w-5xl px-6 text-center text-white">

          {/* LOGO with MOTION */}
          <motion.div
  className="mx-auto mb-8 w-24 h-24"
  initial={{ opacity: 0, scale: 0.85, y: -14 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  transition={{ duration: 0.9, ease: "easeOut" }}
>
  <LogoIcon
    className="w-full h-full"
    strokeColor="#FFFFFF" // soft indigo for hero
  />
</motion.div>


          {/* HEADING */}
          <motion.h1
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2, duration: 0.8 }}
  className="text-5xl md:text-6xl font-bold tracking-tight text-white"
>
  C2Q Technologies
</motion.h1>


          {/* SUBTEXT */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 text-lg md:text-xl text-slate-200 leading-relaxed"
          >
            From concept to quality product . We engineer high-performance digital
            solutions for the modern enterprise.
          </motion.p>

        </div>
      </div>

      {/* Bottom fade (smooth transition to next section) */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}



/* ---------------- SERVICES ---------------- */
function Services() {
  const services = [
    { title: "Custom Software", desc: "Tailored solutions engineered for scale." },
    { title: "AI & Data", desc: "ML-powered insights and automation." },
    { title: "Cloud & DevOps", desc: "Secure infrastructure and CI/CD." },
    { title: "Web & Mobile", desc: "High-quality apps with elite UX." },
    { title: "Optimization", desc: "Enterprise resource planning." },
  ];

  // Animation variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          Our Services
        </h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6"
        >
          {services.map((s, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="p-6 bg-white rounded-2xl border border-slate-100
                         shadow-sm hover:shadow-lg transition-shadow"
            >
              <h3 className="font-bold text-indigo-600 mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-slate-500">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- WHY C2Q ---------------- */


function WhyC2Q() {
  return (
    <section
      id="why"
      className="relative py-32 bg-gradient-to-b from-white to-slate-100 text-center"
    >
      <div className="max-w-3xl mx-auto px-6">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-bold mb-6 text-slate-900"
        >
          Why C2Q?
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6, ease: "easeOut" }}
          className="text-lg md:text-xl text-slate-600 leading-relaxed"
        >
          We blend engineering excellence with business-first thinking to deliver
          reliable, scalable, and future-ready technology.
        </motion.p>

      </div>
    </section>
  );
}


/* ---------------- CTA ---------------- */
function CTA() {
  return (
    <section id="contact" className="py-24 mt-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12">

        {/* LEFT: INFO */}
        <div>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            Contact Us
          </h2>

          <p className="text-slate-600 mb-8">
            Have an idea or a project in mind? Let’s talk and see how C2Q can
            help you turn it into reality.
          </p>

          <div className="space-y-4 text-slate-700">
            <p>
              📧 <span className="font-semibold">Email:</span>{" "}
              <a
                href="mailto:contact@c2qtechnologies.com"
                className="text-indigo-600 hover:underline"
              >
                contact@c2qtechnologies.com
              </a>
            </p>

            <p>
              🌍 <span className="font-semibold">Location:</span> India / Global
            </p>
          </div>
        </div>

        {/* RIGHT: FORM */}
        <form
          action="mailto:contact@c2qtechnologies.com"
          method="POST"
          encType="text/plain"
          className="bg-slate-50 p-8 rounded-2xl border border-slate-200"
        >
          <div className="space-y-5">
            <input
              type="text"
              placeholder="Your name"
              required
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <input
              type="email"
              placeholder="Your email"
              required
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <textarea
              rows="4"
              placeholder="Tell us about your project"
              required
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold
                         bg-indigo-600 text-white
                         hover:bg-indigo-500 transition"
            >
              Send Message
            </button>
          </div>
        </form>

      </div>
    </section>
  );
}


/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="py-10 text-center text-slate-400 text-sm border-t border-slate-100">
      © {new Date().getFullYear()} C2Q Technologies. All rights reserved.
    </footer>
  );
}