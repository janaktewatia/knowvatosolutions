import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Demo() {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const features = [
    {
      title: "Intuitive Dashboard",
      description: "Real-time insights and analytics at your fingertips",
    },
    {
      title: "Advanced Automation",
      description: "Streamline workflows and save valuable time",
    },
    {
      title: "Seamless Integration",
      description: "Connect with your existing tools effortlessly",
    },
    {
      title: "Enterprise Security",
      description: "Bank-grade protection for your data",
    },
    {
      title: "24/7 Support",
      description: "Expert support team always ready to assist",
    },
    {
      title: "Scalable Solutions",
      description: "Grows with your business needs",
    },
  ];

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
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
          <h1 className="text-5xl font-bold mb-4">Book Your Demo</h1>
          <p className="text-xl text-gray-100">
            Experience our platform firsthand. Our experts will walk you through
            personalized solutions for your business.
          </p>
        </motion.div>
      </section>

      {/* Features Preview */}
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
            What You'll Discover
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="p-6 rounded-lg shadow-md hover:shadow-lg transition"
                style={{ backgroundColor: "var(--card)" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              >
                <div className="text-[var(--primary)] text-2xl mb-3">✨</div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p style={{ color: "rgba(28,25,23,0.65)" }} className="text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Booking Form */}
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
          <h2
            className="text-3xl font-bold mb-12 text-center"
            style={{ color: "var(--text)" }}
          >
            Schedule Your Demo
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
                ✓ Thank you! Your demo has been scheduled. Check your email for
                confirmation.
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border rounded-lg px-4 py-3 focus:outline-none transition"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "rgba(28,25,23,0.08)",
                  color: "var(--text)",
                }}
                placeholder="Full Name"
                required
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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

            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none transition mb-6"
              style={{
                backgroundColor: "var(--bg)",
                borderColor: "rgba(28,25,23,0.08)",
                color: "var(--text)",
              }}
              placeholder="Company Name"
              required
            />

            <div className="mb-6">
              <label
                className="block font-semibold mb-3"
                style={{ color: "var(--text)" }}
              >
                Preferred Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full border rounded-lg px-4 py-3 focus:outline-none transition"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "rgba(28,25,23,0.08)",
                  color: "var(--text)",
                }}
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-3">
                Preferred Time
              </label>
              <div className="grid grid-cols-3 gap-3">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 rounded-lg border-2 transition ${
                      selectedTime === time
                        ? "border-cyan-400 bg-cyan-500/10 text-cyan-300 font-semibold"
                        : "hover:border-cyan-400"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold transition"
              style={{ backgroundColor: "var(--primary)", color: "var(--bg)" }}
            >
              Confirm Demo Booking
            </button>
          </form>
        </motion.div>
      </section>
    </motion.div>
  );
}
