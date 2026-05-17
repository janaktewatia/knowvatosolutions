import React from "react";
import { motion } from "framer-motion";

export default function About() {
  const testimonials = [
    {
      quote:
        "Knowvato has become our most trusted strategic partner — thoughtful, polished, and always on point.",
      name: "Isabel Carver",
      role: "Managing Partner",
    },
    {
      quote:
        "Their team elevated our brand experience and simplified how we manage people and events.",
      name: "Ravi Shah",
      role: "Operations Lead",
    },
    {
      quote:
        "Every engagement feels premium, supported by real business insight and smart execution.",
      name: "Maya Chen",
      role: "Head of Growth",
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
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold leading-tight mb-6">
              A premium consulting experience for modern operations.
            </h1>
            <p
              className="max-w-2xl text-lg leading-relaxed mb-6"
              style={{ color: "var(--text)" }}
            >
              We believe the best digital solutions are warm, clear, and built
              to last. Our team combines strategy, design, and operations to
              help businesses feel polished at every touchpoint.
            </p>
            <p
              className="max-w-2xl text-lg leading-relaxed"
              style={{ color: "var(--text)" }}
            >
              From smart attendance systems to refined website experiences, we
              build services that feel premium and perform reliably.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] overflow-hidden shadow-[0_30px_80px_var(--shadow)]"
          >
            <img
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80"
              alt="Consulting and planning session"
              className="w-full h-[520px] object-cover"
              loading="lazy"
            />
          </motion.div>
        </motion.div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-2 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-4xl font-serif font-bold mb-6">Our Story</h2>
            <p
              className="text-lg leading-relaxed mb-4"
              style={{ color: "var(--text)" }}
            >
              Since 2018, Knowvato has helped ambitious organizations transform
              through smart, elegant technology. We deliver high-end experiences
              that are easy to manage and easy to love.
            </p>
            <p
              className="text-lg leading-relaxed"
              style={{ color: "var(--text)" }}
            >
              Our process is rooted in strategy, refined by design, and backed
              by operational discipline.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="rounded-[32px] overflow-hidden shadow-[0_30px_80px_var(--shadow)]">
              <img
                src={require("../assets/consultancy1.png")}
                alt="Premium workplace"
                className="w-full h-[520px] object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <p
            className="text-sm uppercase tracking-[0.35em] mb-3"
            style={{ color: "var(--secondary)" }}
          >
            Client Testimonials
          </p>
          <h2 className="text-4xl font-serif font-bold">
            Stories from the teams we support
          </h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              className="rounded-[32px] border p-8"
              style={{
                borderColor: "rgba(28,25,23,0.12)",
                backgroundColor: "var(--card)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 + idx * 0.08 }}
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
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--primary)] text-[var(--bg)] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            A refined partnership for your next chapter
          </h2>
          <p
            className="text-lg leading-relaxed mb-8"
            style={{ color: "rgba(253,250,244,0.9)" }}
          >
            Let’s build a strong digital foundation with premium service,
            effortless operations, and carefully crafted execution.
          </p>
        </div>
      </section>
    </motion.div>
  );
}
