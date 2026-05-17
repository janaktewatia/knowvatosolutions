import React, { useState } from "react";
import { motion } from "framer-motion";
import { PHONE_NUMBER } from "../config";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactMethods = [
    {
      icon: "📧",
      title: "Email",
      value: "sales@knowvato.in",
      link: "mailto:sales@knowvato.in",
    },
    {
      icon: "📞",
      title: "Phone",
      value: PHONE_NUMBER,
      link: `tel:${PHONE_NUMBER.replace(/\D/g, "")}`,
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
      {/* Header */}
      <section className="bg-gradient-to-r from-[var(--secondary)] to-[var(--primary)] text-white py-16 px-6">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-xl text-gray-100">
            We're here to help and answer any questions you might have
          </p>
        </motion.div>
      </section>

      {/* Contact Methods */}
      <section
        className="py-16 px-6"
        style={{ backgroundColor: "var(--card)" }}
      >
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2
            className="text-3xl font-bold mb-12 text-center"
            style={{ color: "var(--text)" }}
          >
            Contact Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <motion.a
                key={index}
                href={method.link}
                className="p-8 rounded-lg shadow-md hover:shadow-lg transition text-center"
                style={{
                  backgroundColor: "var(--bg)",
                  border: "1px solid rgba(28,25,23,0.06)",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
              >
                <div className="text-5xl mb-4">{method.icon}</div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "var(--text)" }}
                >
                  {method.title}
                </h3>
                <p
                  className="text-sm transition"
                  style={{ color: "rgba(28,25,23,0.6)" }}
                >
                  {method.value}
                </p>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact Form */}
      <section
        className="py-16 px-6"
        style={{ backgroundColor: "var(--card)" }}
      >
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-3xl font-bold mb-12 text-center">
            Send us a Message
          </h2>
          <form
            onSubmit={handleSubmit}
            className="p-8 rounded-lg shadow-md"
            style={{
              backgroundColor: "var(--bg)",
              border: "1px solid rgba(28,25,23,0.06)",
            }}
          >
            {submitted && (
              <motion.div
                className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                ✓ Thank you! We've received your message and will get back to
                you soon.
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 focus:outline-none transition"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "rgba(28,25,23,0.08)",
                  color: "var(--text)",
                }}
                placeholder="Your Name"
                required
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 focus:outline-none transition"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "rgba(28,25,23,0.08)",
                  color: "var(--text)",
                }}
                placeholder="Email Address"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 focus:outline-none transition"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "rgba(28,25,23,0.08)",
                  color: "var(--text)",
                }}
                placeholder="Phone Number"
              />
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="border rounded-lg px-4 py-3 focus:outline-none transition"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "rgba(28,25,23,0.08)",
                  color: "var(--text)",
                }}
                placeholder="Subject"
                required
              />
            </div>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none transition mb-6"
              style={{
                backgroundColor: "var(--bg)",
                borderColor: "rgba(28,25,23,0.08)",
                color: "var(--text)",
              }}
              rows="6"
              placeholder="Your Message"
              required
            />

            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold transition"
              style={{ backgroundColor: "var(--primary)", color: "var(--bg)" }}
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </section>
    </motion.div>
  );
}
