import React from "react";
import { clients, testimonials } from "./clientsData";

const Clientele = () => {
  return (
    <div className="bg-[var(--bg)]">
      {/* Logo Grid Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2
            className="text-center text-sm font-semibold uppercase tracking-wide mb-6"
            style={{ color: "var(--secondary)" }}
          >
            Trusted by teams worldwide
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-6 lg:grid-cols-6 items-center">
            {clients.map((client) => (
              <div
                key={client.name}
                className="col-span-1 flex justify-center py-8 px-4 rounded-xl transition-all duration-500 hover:scale-[1.02]"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="max-h-12 filter grayscale opacity-80 hover:filter-none hover:opacity-100 transition"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 mx-4 lg:mx-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-3xl font-bold text-center mb-12"
            style={{ color: "var(--text)" }}
          >
            What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl p-6 shadow-xl flex flex-col justify-between transform hover:-translate-y-2 transition-transform duration-300"
                style={{ backgroundColor: "var(--card)" }}
              >
                <div>
                  <div className="flex gap-1 text-yellow-400 mb-4 text-lg">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p
                    className="text-lg leading-relaxed italic"
                    style={{ color: "var(--text)" }}
                  >
                    "{item.content}"
                  </p>
                </div>
                <div
                  className="mt-6 flex items-center gap-4 border-t pt-6"
                  style={{ borderColor: "rgba(28,25,23,0.06)" }}
                >
                  <img
                    className="h-12 w-12 rounded-full object-cover shadow-md"
                    src={item.image}
                    alt={item.author}
                  />
                  <div>
                    <p
                      className="font-bold leading-tight"
                      style={{ color: "var(--text)" }}
                    >
                      {item.author}
                    </p>
                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--secondary)" }}
                    >
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Clientele;
