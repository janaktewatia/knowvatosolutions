import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{ backgroundColor: "var(--bg)", borderColor: "var(--secondary)" }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between h-16 gap-4">
          <Link
            to="/"
            className="flex items-center space-x-3"
            onClick={() => setIsOpen(false)}
          >
            <Logo className="w-10 h-10" />
            <div>
              <div className="font-semibold text-[var(--text)]">
                Knowvato Solutions
              </div>
              <div className="text-xs text-[var(--secondary)]">
                Smart IT for Growing Businesses
              </div>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-[var(--text)] hover:text-[var(--primary)] transition text-sm font-medium"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-[var(--text)] hover:text-[var(--primary)] transition text-sm font-medium"
            >
              About
            </Link>
            <Link
              to="/clients"
              className="text-[var(--text)] hover:text-[var(--primary)] transition text-sm font-medium"
            >
              Clientele
            </Link>
            <Link
              to="/integrations"
              className="text-[var(--text)] hover:text-[var(--primary)] transition text-sm font-medium"
            >
              Integrations
            </Link>
            <Link
              to="/products"
              className="text-[var(--text)] hover:text-[var(--primary)] transition text-sm font-medium"
            >
              Services
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/demo"
              className="rounded-full px-5 py-2 text-sm font-semibold transition"
              style={{ backgroundColor: "var(--primary)", color: "var(--bg)" }}
            >
              Book a Consultation
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg"
            style={{ color: "var(--text)" }}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {isOpen && (
          <div
            className="md:hidden pb-6 space-y-4"
            style={{ backgroundColor: "var(--bg)" }}
          >
            <Link
              to="/"
              className="block text-[var(--text)] hover:text-[var(--primary)] transition py-2"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block text-[var(--text)] hover:text-[var(--primary)] transition py-2"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              to="/clients"
              className="block text-[var(--text)] hover:text-[var(--primary)] transition py-2"
              onClick={() => setIsOpen(false)}
            >
              Clientele
            </Link>
            <Link
              to="/integrations"
              className="block text-[var(--text)] hover:text-[var(--primary)] transition py-2"
              onClick={() => setIsOpen(false)}
            >
              Integrations
            </Link>
            <Link
              to="/products"
              className="block text-[var(--text)] hover:text-[var(--primary)] transition py-2"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <div
              className="border-t"
              style={{ borderColor: "var(--secondary)" }}
            />
            <Link
              to="/demo"
              className="block w-full rounded-full px-6 py-2 text-center font-medium"
              style={{ backgroundColor: "var(--primary)", color: "var(--bg)" }}
              onClick={() => setIsOpen(false)}
            >
              Book Consultation
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
