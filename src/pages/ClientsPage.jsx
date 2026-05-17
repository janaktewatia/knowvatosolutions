import React from "react";
import Logo from "../components/Logo";
import Clientele from "../components/Clientele";
import Services from "../components/Services";

/**
 * ClientsPage - Modular layout for showcasing clients, testimonials, and services.
 */
const ClientsPage = () => {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Hero Section */}
      <header
        className="py-20 border-b"
        style={{ borderColor: "var(--secondary)" }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <Logo className="h-12 w-auto" />
          </div>
          <p
            className="text-sm uppercase tracking-[0.3em] mb-4"
            style={{ color: "var(--secondary)" }}
          >
            Our Partners
          </p>
          <h1
            className="text-4xl font-serif font-bold sm:text-5xl lg:text-6xl tracking-tight"
            style={{ color: "var(--text)" }}
          >
            The Companies We Support
          </h1>
          <p
            className="mt-6 max-w-2xl mx-auto text-lg opacity-90 leading-relaxed"
            style={{ color: "var(--text)" }}
          >
            Helping brands build better digital experiences for their users
            through innovation and quality.
          </p>
          <div className="mt-8">
            <a
              href="/demo"
              className="inline-flex items-center px-6 py-3 text-base font-semibold rounded-full shadow transition"
              style={{ backgroundColor: "var(--primary)", color: "var(--bg)" }}
            >
              Book Your Demo
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Main Sections */}
        <Services />
        <Clientele />

        {/* Contact Us CTA Section */}
        <section className="py-20" style={{ backgroundColor: "transparent" }}>
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2
              className="text-3xl font-bold mb-4"
              style={{ color: "var(--text)" }}
            >
              Ready to accelerate your business?
            </h2>
            <p className="text-lg mb-8" style={{ color: "var(--text)" }}>
              Our consultants and engineers are ready to help you solve your
              most complex challenges.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-3 text-base font-semibold rounded-full shadow transition"
              style={{ backgroundColor: "var(--primary)", color: "var(--bg)" }}
            >
              Contact Our Team
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ClientsPage;
