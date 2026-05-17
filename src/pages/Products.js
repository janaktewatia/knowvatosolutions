import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { WHATSAPP_LINK } from "../config";

export default function Products() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [clienteleIndex, setClienteleIndex] = useState(0);

  const services = [
    {
      id: "whatsapp-automation",
      icon: "💬",
      title: "WhatsApp Campaign Automation",
      description:
        "Automate personalized WhatsApp campaigns, trigger responses, and keep every customer moment on target.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
      bullets: [
        "Automated message flows for every campaign",
        "Personalized customer journeys on WhatsApp",
        "Performance tracking and repeated follow-ups",
      ],
    },
    {
      id: "lead-capture",
      icon: "📱",
      title: "WhatsApp Lead Capture & Tracking",
      description:
        "Capture leads from conversations, rank prospects, and move them smoothly through your sales process.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
      bullets: [
        "Capture leads directly from WhatsApp conversations",
        "Assign prospects to your sales team instantly",
        "Track lead progress with clear status cards",
      ],
    },
    {
      id: "smart-crm",
      icon: "📊",
      title: "Smart Lead Tracking CRM",
      description:
        "Monitor opportunities, follow activity, and accelerate decisions with a CRM built for fast-moving teams.",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
      bullets: [
        "Pipeline visibility for every deal",
        "Activity tracking, reminders, and follow-ups",
        "Insightful dashboards for faster decisions",
      ],
    },
    {
      id: "website-development",
      icon: "🌐",
      title: "Business Website Development",
      description:
        "Launch modern, elegant websites with clear messaging, performance-first design, and a premium visual presence.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
      bullets: [
        "Responsive design that looks polished on every screen",
        "Conversion-focused content and navigation",
        "SEO-friendly, fast-loading pages",
      ],
    },
    {
      id: "landing-page",
      icon: "🚀",
      title: "Landing Page + WhatsApp Integration",
      description:
        "Convert visitors into conversations with high-impact landing pages linked directly to WhatsApp engagement.",
      image:
        "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=1200&q=80",
      bullets: [
        "High-impact landing pages built to convert",
        "Embedded WhatsApp contact points for instant leads",
        "Clear visual hierarchy and fast load times",
      ],
    },
    {
      id: "smart-card-attendance",
      icon: "🆔",
      title: "Smart Card Attendance",
      description:
        "Streamline workforce access and attendance tracking with smart ID card systems and secure reporting.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
      bullets: [
        "Card-based entry with instant attendance capture",
        "Daily attendance dashboards for managers",
        "Secure access and fewer manual check-ins",
      ],
    },
    {
      id: "visitor-event-management",
      icon: "🎟️",
      title: "Visitor & Event Management",
      description:
        "Deliver seamless check-in experiences for guests, events, and meetings through smart operations.",
      image:
        "https://images.unsplash.com/photo-1515169067865-5387ec356754?auto=format&fit=crop&w=1200&q=80",
      bullets: [
        "Pre-registration and fast check-in flows",
        "Guest badge and host notification support",
        "Event capacity and attendee tracking",
      ],
    },
    {
      id: "kra",
      icon: "📈",
      title: "KRA (Key Result Areas)",
      description:
        "Set clear performance metrics and track KRAs with transparent reporting for your entire team.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
      bullets: [
        "Define and align KRAs across teams",
        "Real-time performance tracking and dashboards",
        "Quarterly and annual goal management",
      ],
    },
    {
      id: "help-desk",
      icon: "🎧",
      title: "Help Desk Integrated with WhatsApp",
      description:
        "Manage customer support tickets through WhatsApp with centralized workflows and fast resolution.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
      bullets: [
        "Receive support requests directly on WhatsApp",
        "Ticket tracking and assignment workflows",
        "Quick resolution with built-in knowledge base",
      ],
    },
  ];

  const clienteles = [
    {
      name: "TechStartup Inc.",
      logo: "🚀",
      description:
        "Increased lead conversion by 300% with our WhatsApp automation.",
    },
    {
      name: "RetailCorp Limited",
      logo: "🛍️",
      description: "Streamlined operations with smart card attendance system.",
    },
    {
      name: "EventPro Solutions",
      logo: "🎟️",
      description:
        "Delivered seamless event check-in that increased throughput by 40%.",
    },
  ];

  // Simple handlers for sliders
  const handlePrevService = () =>
    setActiveIndex((i) => (i - 1 + services.length) % services.length);
  const handleNextService = () =>
    setActiveIndex((i) => (i + 1) % services.length);
  const handlePrevClientele = () =>
    setClienteleIndex((i) => (i - 1 + clienteles.length) % clienteles.length);
  const handleNextClientele = () =>
    setClienteleIndex((i) => (i + 1) % clienteles.length);

  /* Service Slider Section */

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center">
            <motion.div
              key={`image-${activeIndex}`}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="relative rounded-[32px] overflow-hidden shadow-[0_30px_80px_var(--shadow)]"
            >
              <img
                src={services[activeIndex].image}
                alt={services[activeIndex].title}
                className="w-full h-[520px] object-cover"
                loading="lazy"
              />

              <button
                onClick={handlePrevService}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition z-10"
                aria-label="Previous service"
              >
                <span className="text-xl">←</span>
              </button>
              <button
                onClick={handleNextService}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition z-10"
                aria-label="Next service"
              >
                <span className="text-xl">→</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="p-6 lg:p-10"
            >
              <p
                className="text-sm uppercase tracking-[0.3em] mb-4"
                style={{ color: "var(--secondary)" }}
              >
                Featured Service
              </p>
              <motion.h2
                key={`title-${activeIndex}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="text-4xl font-serif font-bold mb-6"
              >
                {services[activeIndex].title}
              </motion.h2>
              <motion.p
                key={`desc-${activeIndex}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.08 }}
                className="text-lg leading-relaxed mb-6"
                style={{ color: "var(--text)" }}
              >
                {services[activeIndex].description}
              </motion.p>

              <motion.ul
                key={`bullets-${activeIndex}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.16 }}
                className="space-y-3 mb-6"
              >
                {services[activeIndex].bullets.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[var(--text)]"
                  >
                    <span className="text-2xl">•</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </motion.ul>

              <div className="flex items-center gap-4 flex-wrap mb-6">
                <Link
                  to={`/services/${services[activeIndex].id}`}
                  className="inline-flex items-center rounded-full px-6 py-3 font-semibold transition"
                  style={{
                    backgroundColor: "var(--primary)",
                    color: "var(--bg)",
                  }}
                >
                  Explore Service
                </Link>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full border px-6 py-3 font-semibold transition"
                  style={{
                    borderColor: "var(--secondary)",
                    color: "var(--text)",
                  }}
                >
                  Chat on WhatsApp
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {services.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`h-3 w-3 rounded-full transition-all ${activeIndex === idx ? "bg-[var(--primary)]" : "bg-[rgba(28,25,23,0.18)]"}`}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${s.title}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clientele Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl font-serif font-bold mb-6">
              Our Clientele & Success Stories
            </h2>
            <p
              className="text-lg leading-relaxed mb-8"
              style={{ color: "var(--text)" }}
            >
              We partner with ambitious businesses to deliver premium solutions
              that drive real results.
            </p>
            <div className="space-y-6">
              <motion.div
                key={`clientele-${clienteleIndex}`}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.6 }}
                className="rounded-[24px] border p-8"
                style={{
                  borderColor: "rgba(28,25,23,0.12)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="text-4xl w-14 h-14 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: "var(--primary)",
                      color: "var(--bg)",
                    }}
                  >
                    {clienteles[clienteleIndex].logo}
                  </div>
                  <div>
                    <p
                      className="font-semibold text-lg"
                      style={{ color: "var(--text)" }}
                    >
                      {clienteles[clienteleIndex].name}
                    </p>
                  </div>
                </div>
                <p className="italic text-lg" style={{ color: "var(--text)" }}>
                  "{clienteles[clienteleIndex].description}"
                </p>
              </motion.div>
            </div>

            {/* Clientele Navigation */}
            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={handlePrevClientele}
                className="bg-white/80 hover:bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg transition"
                aria-label="Previous client"
              >
                <span>←</span>
              </button>
              <div className="flex gap-2">
                {clienteles.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="h-2 w-2 rounded-full transition-all"
                    style={{
                      backgroundColor:
                        clienteleIndex === idx
                          ? "var(--primary)"
                          : "rgba(28,25,23,0.18)",
                    }}
                    onClick={() => setClienteleIndex(idx)}
                  />
                ))}
              </div>
              <button
                onClick={handleNextClientele}
                className="bg-white/80 hover:bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg transition"
                aria-label="Next client"
              >
                <span>→</span>
              </button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] overflow-hidden shadow-[0_25px_60px_var(--shadow)]"
          >
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80"
              alt="Our clients"
              className="w-full h-[460px] object-cover"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
