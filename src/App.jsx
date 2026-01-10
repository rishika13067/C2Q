import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import heroBg from "./assets/services/quantum.jpg";

import aiImg from "./assets/services/ai.png";
import cloudImg from "./assets/services/cloud.png";
import erpImg from "./assets/services/erp.png";

import webImg from "./assets/services/web.jpg";
import optimizeImg from "./assets/services/optimize.jpg";


/* ---------------- LOGO COMPONENT ---------------- */
function LogoIcon({ className = "w-8 h-8", strokeColor = "#4F46E5" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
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
          <span className="text-xl font-bold tracking-tight text-white">C2Q</span>
        </div>

        <div className="hidden md:flex space-x-8 text-white/80 font-medium">
          <a href="#services" className="hover:text-white transition">
            Services
          </a>
          <a href="#why" className="hover:text-white transition">
            Why C2Q
          </a>
          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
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

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/15 to-black/40" />

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="max-w-5xl px-6 text-center text-white">
          {/* LOGO MOTION */}
          <motion.div
            className="mx-auto mb-8 w-24 h-24"
            initial={{ opacity: 0, scale: 0.85, y: -14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <LogoIcon className="w-full h-full" strokeColor="#FFFFFF" />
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
            From Concept to Quality product. We engineer high-performance digital
            solutions for the modern enterprise.
          </motion.p>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
function Services() {
  const services = [
    {
      title: "Enterprise Resource Planning (ERP) — Oracle & SAP",
      desc: `Our team has around 60 plus years of experience in Enterprise Resource Planning (ERP) - Oracle & SAP

Our expertise is mainly in the area of Finance, Manufacturing, Supply Chain planning, CRM & HR

Our Enterprise Resource Planning (ERP) expertise is built on a foundation of seamless integration and business process optimization.

We don’t just implement software, we architect comprehensive ecosystems that unify disparate departments.

By leveraging a deep understanding of industry-leading platforms such as SAP, and Oracle, we ensure that your data flows through a "single source of truth."

Beyond technical deployment, our team acts as a strategic partner throughout the entire digital transformation journey.

We specialize in tailored customizations and cloud-based migrations that respect your unique workflows while adhering to global best practices.

From initial requirements gathering and gap analysis to proactive change management and post-launch support, we prioritize user adoption and long-term scalability.

Our goal is to transform your ERP from a back-office tool into a competitive advantage, enabling your organization to automate routine tasks, achieve regulatory compliance, and respond with agility to an ever-changing market.`,
      points: [
        "Finance • Manufacturing • Supply Chain • CRM • HR",
        "Single source of truth integration",
        "Customization + Cloud migration + Change management",
      ],
      img: erpImg,
      badge: "60+ Years ERP Expertise",
      readMore: true, // ✅ ONLY ERP has Read More
    },
    {
      title: "AI & Data Solutions",
      desc: `We build intelligent systems that automate workflows, unlock insights, and enable faster decision-making through machine learning and advanced analytics.`,
      points: [
        "Predictive analytics & decision intelligence",
        "Automation for operations & workflows",
        "Custom ML solutions for business needs",
      ],
      img: aiImg,
      badge: "AI-Driven Innovation",
      readMore: false,
    },
    {
      title: "Cloud & DevOps",
      desc: `Secure cloud infrastructure and CI/CD pipelines that help your teams deploy faster, scale reliably, and reduce operational overhead.`,
      points: [
        "AWS / Azure / GCP",
        "CI/CD & deployment automation",
        "Monitoring, scaling & security",
      ],
      img: cloudImg,
      badge: "Scalable Cloud Systems",
      readMore: false,
    },
    {
      title: "Web & Mobile Apps",
      desc: `Modern, responsive applications with strong UI/UX, high performance, and a product-first engineering approach.`,
      points: [
        "React / Next.js builds",
        "Mobile-ready UX & design systems",
        "Performance-focused delivery",
      ],
      img: webImg,
      badge: "Modern Product UI",
      readMore: false,
    },
    {
      title: "Optimization",
      desc: `We optimize systems for speed, scalability, stability, and cost-efficiency—without disrupting workflows.`,
      points: ["Performance tuning", "Cost optimization", "Enterprise-grade reliability"],
      img: optimizeImg,
      badge: "Operational Excellence",
      readMore: false,
    },
  ];

  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const current = services[index];

  const nextSlide = () => setIndex((prev) => (prev + 1) % services.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + services.length) % services.length);

  useEffect(() => {
    const timer = setInterval(() => nextSlide(), 7000);
    return () => clearInterval(timer);
  }, []);

  // Collapse Read More when slide changes
  useEffect(() => {
    setExpanded(false);
  }, [index]);

  const canReadMore = current.readMore;

  // Preview only for ERP
  const previewText = current.desc
    .split("\n")
    .filter(Boolean)
    .slice(0, 3)
    .join("\n");

  return (
    <section id="services" className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Our Services
          </h2>
          
        </div>

        {/* Slider Wrapper */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="grid md:grid-cols-2 gap-10 items-center bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden"
            >
              {/* LEFT: TEXT */}
              <div className="p-10 text-left">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold mb-6">
                  {current.badge}
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4 leading-snug">
                  {current.title}
                </h3>

                {/* Description */}
                <div className="mb-8">
                  <p className="text-slate-600 text-base leading-relaxed whitespace-pre-line">
                    {canReadMore ? (expanded ? current.desc : previewText) : current.desc}
                  </p>

                  {/* ✅ Read more only for ERP */}
                  {canReadMore && (
                    <button
                      onClick={() => setExpanded(!expanded)}
                      className="mt-4 text-indigo-600 font-semibold hover:text-indigo-500 transition"
                    >
                      {expanded ? "Show less" : "Read more"}
                    </button>
                  )}
                </div>

                {/* Highlights */}
                <ul className="space-y-3">
                  {current.points.map((pt, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                      <span className="h-2.5 w-2.5 rounded-full bg-indigo-600"></span>
                      {pt}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                
              </div>

              {/* RIGHT: IMAGE */}
              <div className="relative h-[320px] md:h-[520px]">
                <img
                  src={current.img}
                  alt={current.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-black/10 to-transparent" />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Prev/Next Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur border border-slate-200
                       w-12 h-12 rounded-full flex items-center justify-center shadow hover:bg-white transition"
            aria-label="Previous"
          >
            ‹
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur border border-slate-200
                       w-12 h-12 rounded-full flex items-center justify-center shadow hover:bg-white transition"
            aria-label="Next"
          >
            ›
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {services.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === index ? "w-10 bg-indigo-600" : "w-3 bg-slate-300"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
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
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-bold mb-6 text-slate-900"
        >
          Why C2Q?
        </motion.h2>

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
              className="w-full py-3 rounded-lg font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition"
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
