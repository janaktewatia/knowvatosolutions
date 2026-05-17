import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

const serviceData = {
  "whatsapp-automation": {
    title: "WhatsApp Campaign Automation",
    category: "Automation",
    type: "WhatsApp Campaigns",
    description:
      "Automate bulk and personalized WhatsApp messages, track replies, and trigger follow-ups based on customer actions.",
    icon: "💬",
    features: [
      "Bulk message automation with personalization",
      "Automated reply triggers and follow-ups",
      "Lead capture from incoming messages",
      "Campaign analytics and delivery tracking",
      "Integration with CRM and databases",
      "Scheduled messaging campaigns",
    ],
    benefits: [
      "Increase customer engagement by 300%+",
      "Reduce manual message sending by 95%",
      "Better response rates and conversion",
      "Save 10+ hours per week on manual outreach",
    ],
    specs: {
      works_with: ["WhatsApp Business API", "Twilio", "Custom APIs", "Zapier"],
      ideal_for: ["SMEs", "Agencies", "E-commerce", "Real Estate", "Education"],
    },
    process: [
      "Discovery call to understand your use case",
      "Setup and API configuration",
      "Template creation and testing",
      "Launch and ongoing optimization",
    ],
  },
  "lead-capture": {
    title: "WhatsApp Lead Capture & Tracking",
    category: "Marketing & Sales",
    type: "Lead Tracking & CRM",
    description:
      "Capture leads directly from WhatsApp, assign them to sales reps, and monitor their journey in one dashboard.",
    icon: "📱",
    features: [
      "Automatic lead capture from WhatsApp",
      "Lead assignment and routing",
      "Conversation history and notes",
      "Real-time notifications for new leads",
      "Lead scoring and qualification",
      "Sales pipeline visualization",
    ],
    benefits: [
      "Never miss a sales opportunity",
      "Reduce lead response time to minutes",
      "Improve team productivity by 40%",
      "Clear visibility into sales pipeline",
    ],
    specs: {
      works_with: ["WhatsApp", "CRM Systems", "Slack", "Email", "SMS"],
      ideal_for: ["Sales Teams", "Real Estate", "Consulting", "B2B Companies"],
    },
    process: [
      "Assessment of current sales workflow",
      "System configuration and integration",
      "Team training and onboarding",
      "Performance monitoring and optimization",
    ],
  },
  "smart-crm": {
    title: "Smart Lead Tracking CRM",
    category: "Marketing & Sales",
    type: "Lead Tracking & CRM",
    description:
      "Visualize your full sales pipeline, set reminders, and track performance with a lightweight CRM designed for growing teams.",
    icon: "📊",
    features: [
      "Visual sales pipeline management",
      "Contact management and segmentation",
      "Task and reminder system",
      "Performance dashboards and reports",
      "Email and activity tracking",
      "Mobile app for on-the-go access",
    ],
    benefits: [
      "Reduce sales cycle time by 25%",
      "Increase win rate by 15-20%",
      "Better forecast accuracy",
      "Improved team collaboration",
    ],
    specs: {
      works_with: ["Email", "Calendar", "WhatsApp", "SMS", "API Integrations"],
      ideal_for: ["Sales Teams", "SMEs", "Service Providers", "Agencies"],
    },
    process: [
      "Needs assessment and customization",
      "Data migration from existing systems",
      "Team training and setup",
      "Ongoing support and optimization",
    ],
  },
  "website-development": {
    title: "Business Website Development",
    category: "Web & Design",
    type: "Website Development",
    description:
      "Design and develop modern, responsive websites optimized for speed, SEO, and conversions.",
    icon: "🌐",
    features: [
      "Modern, responsive design",
      "SEO optimization",
      "Fast loading times",
      "Mobile-first approach",
      "CMS integration",
      "Contact forms and lead capture",
    ],
    benefits: [
      "Increase online visibility",
      "Better user experience",
      "Higher conversion rates",
      "Professional brand presence",
    ],
    specs: {
      works_with: ["React", "Next.js", "WordPress", "Shopify", "Custom CMS"],
      ideal_for: [
        "Small Businesses",
        "Startups",
        "Service Providers",
        "E-commerce",
      ],
    },
    process: [
      "Strategy and planning session",
      "Design and wireframing",
      "Development and testing",
      "Launch and ongoing support",
    ],
  },
  "landing-page": {
    title: "Landing Page + WhatsApp Integration",
    category: "Web & Design",
    type: "Website Development",
    description:
      "Launch high-converting landing pages with embedded WhatsApp chat and lead forms.",
    icon: "🚀",
    features: [
      "High-converting landing page design",
      "Embedded WhatsApp chat widget",
      "Lead capture forms",
      "A/B testing capabilities",
      "Analytics integration",
      "Mobile optimized",
    ],
    benefits: [
      "Increase lead generation by 50%+",
      "Reduce cost per lead",
      "Better customer engagement",
      "Quick setup and deployment",
    ],
    specs: {
      works_with: [
        "WhatsApp API",
        "Twilio",
        "Lead Forms",
        "Analytics Platforms",
      ],
      ideal_for: ["Agencies", "Digital Marketers", "E-commerce", "Consultants"],
    },
    process: [
      "Campaign brief and goal setting",
      "Landing page design",
      "Integration and setup",
      "Launch and optimization",
    ],
  },
  "it-consultation": {
    title: "IT Strategy Consultation",
    category: "Support & Consulting",
    type: "IT Consultation",
    description:
      "Get expert guidance on infrastructure, tools, security, and digital transformation tailored to your business.",
    icon: "👨‍💼",
    features: [
      "Business technology assessment",
      "Infrastructure recommendations",
      "Security audit and recommendations",
      "Tool stack optimization",
      "Digital transformation roadmap",
      "Cost-benefit analysis",
    ],
    benefits: [
      "Align IT with business goals",
      "Improve security posture",
      "Optimize technology spending",
      "Reduce operational risks",
    ],
    specs: {
      works_with: [
        "Cloud Platforms",
        "Enterprise Tools",
        "Security Systems",
        "APIs",
      ],
      ideal_for: ["SMEs", "Growing Companies", "Enterprises", "Startups"],
    },
    process: [
      "Initial consultation and discovery",
      "Assessment and analysis",
      "Strategic recommendations",
      "Implementation support",
    ],
  },
  "managed-support": {
    title: "Managed IT Support",
    category: "Support & Consulting",
    type: "Maintenance & Support",
    description:
      "24/7 monitoring, troubleshooting, and maintenance to keep your systems and applications running smoothly.",
    icon: "🔧",
    features: [
      "24/7 system monitoring",
      "Proactive maintenance",
      "Incident response and resolution",
      "Performance optimization",
      "Security updates and patches",
      "Detailed reporting",
    ],
    benefits: [
      "99.9% uptime guarantee",
      "Reduced downtime and issues",
      "Faster problem resolution",
      "Peace of mind",
    ],
    specs: {
      works_with: [
        "Cloud Systems",
        "On-premise Servers",
        "Applications",
        "Databases",
      ],
      ideal_for: ["SMEs", "Enterprises", "E-commerce", "SaaS Companies"],
    },
    process: [
      "System audit and assessment",
      "Monitoring setup",
      "SLA agreement",
      "Ongoing management and optimization",
    ],
  },
  "api-integration": {
    title: "API Integration & Automation",
    category: "Integrations & API",
    type: "Integrations & API",
    description:
      "Connect your CRM, website, WhatsApp, and other tools with custom integrations and automation flows.",
    icon: "🔗",
    features: [
      "Custom API development",
      "Third-party integrations",
      "Workflow automation",
      "Real-time data sync",
      "Error handling and logging",
      "Performance optimization",
    ],
    benefits: [
      "Eliminate manual data entry",
      "Faster information flow",
      "Better business intelligence",
      "Increased efficiency",
    ],
    specs: {
      works_with: [
        "REST APIs",
        "GraphQL",
        "Webhooks",
        "Message Queues",
        "Custom Protocols",
      ],
      ideal_for: ["Tech Companies", "SaaS", "Agencies", "E-commerce"],
    },
    process: [
      "Integration requirements gathering",
      "API design and planning",
      "Development and testing",
      "Deployment and monitoring",
    ],
  },
  "smart-card-attendance": {
    title: "Smart Card Attendance",
    category: "Operations",
    type: "Attendance & Access",
    description:
      "Secure card-based attendance and access control with daily reporting and easy admin controls.",
    icon: "🆔",
    features: [
      "Card-based check-in/out",
      "Daily and monthly attendance reports",
      "Integration with payroll and HR systems",
      "Real-time monitoring and alerts",
    ],
    benefits: [
      "Accurate attendance tracking",
      "Reduced manual errors",
      "Improved operational oversight",
    ],
    specs: {
      works_with: ["Card Readers", "HR Systems", "APIs"],
      ideal_for: ["Schools", "Offices", "Event Organizers"],
    },
    process: [
      "Requirement gathering",
      "Hardware selection and setup",
      "Integration and testing",
      "Training and handover",
    ],
  },
  "visitor-event-management": {
    title: "Visitor & Event Management",
    category: "Operations",
    type: "Visitor Management",
    description:
      "Polished check-in flows, visitor badges, and event guest management that create a great first impression.",
    icon: "🎟️",
    features: [
      "Pre-registration and QR check-in",
      "Visitor badges and printing",
      "Host alerts and visitor logs",
      "Event scheduling and capacity management",
    ],
    benefits: [
      "Faster check-in for guests",
      "Better on-site visibility",
      "Professional guest experience",
    ],
    specs: {
      works_with: ["QR Scanners", "Ticketing Systems", "APIs"],
      ideal_for: ["Events", "Corporate Offices", "Venues"],
    },
    process: [
      "Event/onboarding planning",
      "System setup and integration",
      "Staff training",
      "Live event support",
    ],
  },
};

export default function ServiceDetail() {
  const { id } = useParams();
  const service = serviceData[id];

  if (!service) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Service not found</h1>
          <Link
            to="/products"
            style={{ color: "var(--primary)" }}
            className="hover:underline"
          >
            Back to services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
      style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
    >
      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[24px] overflow-hidden mb-8 shadow-[0_20px_60px_var(--shadow)]">
            <img
              src={
                service.heroImage ||
                `https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1400&q=80`
              }
              alt={service.title}
              className="w-full h-72 object-cover"
              loading="lazy"
            />
          </div>

          <div className="text-5xl mb-6">{service.icon}</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {service.title}
          </h1>
          <div className="flex items-center space-x-4 mb-6">
            <span
              className="px-4 py-2 rounded-full text-sm font-semibold"
              style={{ backgroundColor: "var(--accent)", color: "var(--text)" }}
            >
              {service.category}
            </span>
            <span
              className="px-4 py-2 rounded-full text-sm"
              style={{ backgroundColor: "var(--card)", color: "var(--text)" }}
            >
              {service.type}
            </span>
          </div>
          <p style={{ color: "rgba(28,25,23,0.75)" }} className="text-xl">
            {service.description}
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-16"
        >
          <h2
            className="text-3xl font-bold mb-8"
            style={{ color: "var(--text)" }}
          >
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.features.map((feature, idx) => (
              <div key={idx} className="flex items-start">
                <span
                  className="mr-3 text-xl"
                  style={{ color: "var(--primary)" }}
                >
                  ✓
                </span>
                <p style={{ color: "rgba(28,25,23,0.72)" }}>{feature}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-16 p-8 rounded-lg"
          style={{ backgroundColor: "var(--card)" }}
        >
          <h2
            className="text-3xl font-bold mb-8"
            style={{ color: "var(--text)" }}
          >
            Benefits & Outcomes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start">
                <span
                  className="mr-3 text-xl"
                  style={{ color: "var(--primary)" }}
                >
                  🎯
                </span>
                <p style={{ color: "rgba(28,25,23,0.72)" }}>{benefit}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Specifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-16"
        >
          <h2
            className="text-3xl font-bold mb-8"
            style={{ color: "var(--text)" }}
          >
            Specifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3
                className="font-semibold text-lg mb-4"
                style={{ color: "var(--text)" }}
              >
                Works With
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.specs.works_with.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full text-sm"
                    style={{
                      backgroundColor: "var(--card)",
                      color: "var(--text)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3
                className="font-semibold text-lg mb-4"
                style={{ color: "var(--text)" }}
              >
                Ideal For
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.specs.ideal_for.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full text-sm"
                    style={{
                      backgroundColor: "var(--accent)",
                      color: "var(--text)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-16"
        >
          <h2
            className="text-3xl font-bold mb-8"
            style={{ color: "var(--text)" }}
          >
            Implementation Process
          </h2>
          <div className="space-y-4">
            {service.process.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start p-6 rounded-lg"
                style={{ backgroundColor: "var(--card)" }}
              >
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-full"
                  style={{
                    backgroundColor: "var(--primary)",
                    color: "var(--bg)",
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                </div>
                <p
                  style={{ color: "rgba(28,25,23,0.72)" }}
                  className="pt-1 ml-4"
                >
                  {step}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="p-12 rounded-lg text-center"
          style={{ backgroundColor: "var(--primary)", color: "var(--bg)" }}
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p
            className="text-lg mb-8"
            style={{ color: "rgba(253,250,244,0.92)" }}
          >
            Schedule a demo with our experts to see how this service can benefit
            your business.
          </p>
          <Link
            to="/demo"
            className="inline-block px-8 py-3 rounded-lg font-semibold transition"
            style={{ backgroundColor: "var(--bg)", color: "var(--primary)" }}
          >
            Book a Demo
          </Link>
        </motion.div>
      </div>

      {/* Related Services */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="py-16 mt-16"
        style={{ backgroundColor: "var(--card)" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-3xl font-bold mb-8"
            style={{ color: "var(--text)" }}
          >
            Explore More Services
          </h2>
          <Link
            to="/products"
            className="inline-block px-8 py-3 rounded-lg font-semibold transition"
            style={{ backgroundColor: "var(--primary)", color: "var(--bg)" }}
          >
            View All Services
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
