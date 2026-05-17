import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { WHATSAPP_LINK } from "../config";

export default function Home() {
  const stats = [
    { number: "200+", label: "Clients Served" },
    { number: "400+", label: "Projects Delivered" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support Available" },
  ];

  const services = [
    {
      id: "lead-capture",
      title: "WhatsApp Lead Capture & Tracking",
      description:
        "Capture prospects directly from conversation flows and nurture them through a streamlined pipeline.",
      image: require("../assets/leadcapturing.jpg"),
    },
    {
      id: "smart-crm",
      title: "Smart Lead Tracking CRM",
      description:
        "Manage opportunities, action items, and performance from a polished CRM layer built for modern teams.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "website-development",
      title: "Premium Website Experience",
      description:
        "Launch an elegant website designed for trust, conversions, and seamless WhatsApp engagement.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "smart-card-attendance",
      title: "Smart Card Attendance",
      description:
        "Integrate card-based attendance with operational reporting and security workflows.",
      image: require("../assets/smartcard.jpg"),
    },
    {
      id: "visitor-event-management",
      title: "Visitor & Event Management",
      description:
        "Deliver premium check-in and guest journeys for events, meetings, and visitor operations.",
      image: require("../assets/event.jpg"),
    },
  ];

  const [activeService, setActiveService] = useState(0);

  const testimonials = [
    {
      quote:
        "Knowvato gave our team a premium digital presence and a thoughtful service experience that feels high-end.",
      name: "Sophia Reed",
      role: "CEO, Meridian Advisory",
    },
    {
      quote:
        "The new attendance and visitor systems brought clarity, control, and a polished operational feel.",
      name: "Rohan Patel",
      role: "Facilities Director",
    },
    {
      quote:
        "Every part of the project was handled with premium care, from planning to launch.",
      name: "Amina Walker",
      role: "Chief Operations Officer",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[var(--bg)] text-[var(--text)]"
    >
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="text-sm uppercase tracking-[0.4em] mb-4"
              style={{ color: "var(--secondary)" }}
            ></p>
            <h1 className="text-5xl md:text-6xl font-serif font-bold leading-tight mb-6">
              Premium consulting for modern operations
            </h1>
            <p
              className="max-w-2xl text-lg leading-relaxed mb-8"
              style={{ color: "var(--text)" }}
            >
              We partner with ambitious teams to design warm, sophisticated
              digital experiences that feel considered and business-ready.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/about"
                className="inline-flex items-center rounded-full px-6 py-3 font-semibold transition"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--bg)",
                }}
              >
                Learn About Us
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center rounded-full border px-6 py-3 font-semibold transition"
                style={{
                  borderColor: "var(--secondary)",
                  color: "var(--text)",
                }}
              >
                View Services
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] overflow-hidden shadow-[0_30px_80px_var(--shadow)]"
          >
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
              alt="Boutique consulting team"
              className="w-full h-[520px] object-cover"
              loading="lazy"
            />
          </motion.div>
        </motion.div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl font-serif font-bold mb-6">
              A more thoughtful approach to growth
            </h2>
            <p
              className="text-lg leading-relaxed mb-6"
              style={{ color: "var(--text)" }}
            >
              We combine strategic clarity, polished design, and practical
              execution to help clients simplify operations and create lasting
              value.
            </p>
            <ul
              className="space-y-4 text-base leading-relaxed"
              style={{ color: "var(--text)" }}
            >
              <li>• High-touch consultancy with precise digital delivery.</li>
              <li>• Warm brand expression supported by modern operations.</li>
              <li>• Services that feel premium, secure, and easy to adopt.</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] overflow-hidden shadow-[0_30px_80px_var(--shadow)]"
          >
            <img
              src={require("../assets/growth.jpg")}
              alt="Premium client consulting"
              className="w-full h-[520px] object-cover"
              loading="lazy"
            />
          </motion.div>
        </motion.div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                className="rounded-[28px] border p-8 shadow-[0_20px_40px_var(--shadow)]"
                style={{
                  borderColor: "rgba(28,25,23,0.12)",
                  backgroundColor: "var(--card)",
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
              >
                <div
                  className="text-4xl font-bold mb-3"
                  style={{ color: "var(--primary)" }}
                >
                  {stat.number}
                </div>
                <div className="text-sm" style={{ color: "var(--text)" }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="mb-12 text-center">
            <p
              className="text-sm uppercase tracking-[0.35em] mb-3"
              style={{ color: "var(--secondary)" }}
            >
              Services
            </p>
            <h2 className="text-4xl font-serif font-bold">
              Select capabilities for bold transformation
            </h2>
          </div>

          <div className="relative rounded-[32px] overflow-hidden border border-[rgba(28,25,23,0.12)] bg-[var(--card)] shadow-[0_30px_80px_var(--shadow)] min-h-[520px]">
            <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr] items-stretch h-full">
              <motion.div
                key={`service-image-${activeService}`}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="relative h-[320px] lg:h-full"
              >
                <img
                  src={services[activeService].image}
                  alt={services[activeService].title}
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="p-10 flex flex-col justify-between h-full"
              >
                <div>
                  <p
                    className="text-sm uppercase tracking-[0.35em] mb-4"
                    style={{ color: "var(--secondary)" }}
                  >
                    Featured capability
                  </p>
                  <h3
                    className="text-4xl font-serif font-bold mb-6"
                    style={{ color: "var(--text)" }}
                  >
                    {services[activeService].title}
                  </h3>
                  <p
                    className="text-lg leading-relaxed mb-8"
                    style={{ color: "var(--text)" }}
                  >
                    {services[activeService].description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-3 mb-6">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveService((prev) =>
                          prev === 0 ? services.length - 1 : prev - 1,
                        )
                      }
                      className="rounded-full border px-5 py-3 text-sm font-semibold transition"
                      style={{
                        borderColor: "rgba(28,25,23,0.12)",
                        color: "var(--text)",
                      }}
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveService((prev) => (prev + 1) % services.length)
                      }
                      className="rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--bg)] transition hover:bg-[#9d4702]"
                    >
                      Next
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2 items-center">
                    {services.map((service, idx) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => setActiveService(idx)}
                        className={`h-3 w-3 rounded-full transition ${
                          idx === activeService
                            ? "bg-[var(--primary)]"
                            : "bg-[rgba(28,25,23,0.18)]"
                        }`}
                        aria-label={`Show ${service.title}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--card)]">
        <motion.div
          className="max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-center mb-12">
            <p
              className="text-sm uppercase tracking-[0.35em] mb-3"
              style={{ color: "var(--secondary)" }}
            >
              Client Testimonials
            </p>
            <h2 className="text-4xl font-serif font-bold">
              Trusted by leaders who value premium execution
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {testimonials.map((item, idx) => (
              <div
                key={idx}
                className="rounded-[32px] border p-8"
                style={{
                  borderColor: "rgba(28,25,23,0.12)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <p className="italic mb-6" style={{ color: "var(--text)" }}>
                  “{item.quote}”
                </p>
                <p className="font-semibold" style={{ color: "var(--text)" }}>
                  {item.name}
                </p>
                <p className="text-sm" style={{ color: "var(--text)" }}>
                  {item.role}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="bg-[var(--primary)] text-[var(--bg)] py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className="text-4xl font-semibold mb-4">
            Ready to bring your next project to life?
          </h2>
          <p
            className="text-lg mb-8"
            style={{ color: "rgba(253,250,244,0.92)" }}
          >
            Let’s create an elevated experience with thoughtful technology,
            smooth operations, and polished execution.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              to="/demo"
              className="inline-flex items-center rounded-full px-8 py-3 font-semibold"
              style={{ backgroundColor: "var(--bg)", color: "var(--primary)" }}
            >
              Book a Consultation
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full px-8 py-3 font-semibold border border-[var(--bg)]"
              style={{ color: "var(--bg)" }}
            >
              WhatsApp Chat
            </a>
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
}
