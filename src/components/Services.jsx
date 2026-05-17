import React from "react";

const services = [
  {
    title: "WhatsApp Growth Suite",
    desc: "A single platform for campaign automation, lead capture, CRM workflows and customer support on WhatsApp.",
    points: [
      "Campaign automation and follow-up flows",
      "Lead capture from conversations",
      "CRM tracking and pipeline insights",
      "WhatsApp-based customer support",
    ],
  },
  {
    title: "KRA + Help Desk",
    desc: "Track key result areas while managing support via WhatsApp, giving teams a single operational view.",
    points: [
      "KRA performance dashboards",
      "Help desk ticketing on WhatsApp",
      "Automated reminders and escalation",
      "Team productivity monitoring",
    ],
  },
  {
    title: "Smart Attendance Operations",
    desc: "Smart card attendance, visitor and event management integrated with your business workflows.",
    points: [
      "Card-based attendance and access",
      "Visitor pre-registration and badges",
      "Event check-in and guest alerts",
      "Operational reporting",
    ],
  },
  {
    title: "Integrated Websites",
    desc: "Premium websites and landing pages built for conversion, performance, and WhatsApp engagement.",
    points: [
      "Fast, responsive design",
      "WhatsApp call-to-action integration",
      "SEO-friendly structure",
      "Conversion-focused layout",
    ],
  },
];

/**
 * Services - Highlights the actual Knowvato offerings used in the Clientele page.
 */
const Services = () => {
  return (
    <section className="py-24 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p
            className="text-sm uppercase tracking-[0.35em] mb-4"
            style={{ color: "var(--secondary)" }}
          >
            Core Services
          </p>
          <h2
            className="text-4xl font-serif font-bold"
            style={{ color: "var(--text)" }}
          >
            Services that match our clients' real business needs
          </h2>
          <p
            className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed"
            style={{ color: "var(--text)" }}
          >
            We focus on service suites that are built for growth, operational
            clarity, and WhatsApp-enabled customer journeys.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {services.map((service, index) => (
            <div
              key={index}
              className="rounded-[32px] border p-8 shadow-[0_30px_80px_var(--shadow)] transition hover:-translate-y-1"
              style={{
                borderColor: "rgba(28,25,23,0.12)",
                backgroundColor: "var(--card)",
              }}
            >
              <h3
                className="text-2xl font-semibold mb-4"
                style={{ color: "var(--text)" }}
              >
                {service.title}
              </h3>
              <p
                className="leading-relaxed mb-6"
                style={{ color: "var(--text)" }}
              >
                {service.desc}
              </p>
              <ul className="space-y-3">
                {service.points.map((point, pointIndex) => (
                  <li
                    key={pointIndex}
                    className="flex items-start gap-3 text-[var(--text)]"
                  >
                    <span
                      className="mt-1 text-xl"
                      style={{ color: "var(--primary)" }}
                    >
                      •
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
