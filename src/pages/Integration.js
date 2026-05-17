import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Integration() {
  const integrations = [
    {
      title: "WhatsApp Integration",
      description:
        "Connect WhatsApp to your CRM, support systems, and customer journeys for real-time engagement.",
      image: require("../assets/whatsAppintegration.png"),
      alt: "WhatsApp integration workflow",
    },
    {
      title: "API Integration",
      description:
        "Create secure connections with APIs and webhooks that keep your tools aligned and your data flowing.",
      image: require("../assets/APIintegration.png"),

      alt: "API integration dashboard",
    },
    {
      title: "Payment Gateway Integration",
      description:
        "Enable reliable online payments through trusted gateways, billing flows, and settlement automation.",
      image: require("../assets/pgintegration.png"),

      alt: "Payment gateway integration",
    },
    {
      title: "Smart Card Device Integration",
      description:
        "Link smart card attendance and access hardware into one operational system for secure, visible control.",
      image: require("../assets/attendanceintegration.png"),

      alt: "Smart card device integration",
    },
  ];

  return (
    <motion.div
      className="min-h-screen bg-[var(--bg)] text-[var(--text)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p
            className="text-sm uppercase tracking-[0.35em] mb-4"
            style={{ color: "var(--secondary)" }}
          ></p>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
            Integration services that connect your business end to end
          </h1>
          <p
            className="mx-auto max-w-2xl text-lg leading-relaxed"
            style={{ color: "var(--text)" }}
          >
            From WhatsApp to APIs, payments, and smart hardware, these
            integration sections use clear imagery and smooth motion to show how
            systems work together.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          {integrations.map((item, idx) => {
            const textFrom = idx % 2 === 1 ? -50 : 50;
            const imageFrom = -textFrom;
            return (
              <motion.div
                key={item.title}
                className={`grid gap-8 items-center lg:grid-cols-[0.95fr_1.05fr] ${
                  idx % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
              >
                <motion.div
                  initial={{ opacity: 0, x: imageFrom }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: idx * 0.08 + 0.05 }}
                  className={`rounded-[32px] overflow-hidden ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-[420px] object-cover"
                    loading="lazy"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: textFrom }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: idx * 0.08 + 0.05 }}
                  className="space-y-6"
                >
                  <h2
                    className="text-4xl font-serif font-bold"
                    style={{ color: "var(--text)" }}
                  >
                    {item.title}
                  </h2>
                  <p
                    className="text-lg leading-relaxed"
                    style={{ color: "var(--text)" }}
                  >
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span
                      className="rounded-full bg-[var(--card)] px-4 py-2 text-sm font-medium"
                      style={{ color: "var(--text)" }}
                    >
                      Business-grade
                    </span>
                    <span
                      className="rounded-full bg-[var(--card)] px-4 py-2 text-sm font-medium"
                      style={{ color: "var(--text)" }}
                    >
                      Smooth setup
                    </span>
                    <span
                      className="rounded-full bg-[var(--card)] px-4 py-2 text-sm font-medium"
                      style={{ color: "var(--text)" }}
                    >
                      Clear visibility
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
