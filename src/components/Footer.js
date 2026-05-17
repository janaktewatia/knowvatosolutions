import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { PHONE_NUMBER } from "../config";

export default function Footer() {
  const phoneUrl = `tel:${PHONE_NUMBER.replace(/\D/g, "")}`;

  return (
    <footer
      className="pt-16 pb-8"
      style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <Logo className="h-10 w-10" />
              <span
                className="font-semibold text-lg"
                style={{ color: "var(--text)" }}
              >
                Knowvato
              </span>
            </Link>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(28,25,23,0.75)" }}
            >
              We help businesses make every interaction smarter, more secure,
              and more efficient.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4" style={{ color: "var(--text)" }}>
              Navigation
            </h3>
            <ul
              className="space-y-3 text-sm"
              style={{ color: "rgba(28,25,23,0.75)" }}
            >
              <li>
                <Link
                  to="/products"
                  className="hover:text-[var(--primary)] transition"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/clients"
                  className="hover:text-[var(--primary)] transition"
                >
                  Clientele
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-[var(--primary)] transition"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[var(--primary)] transition"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/demo"
                  className="hover:text-[var(--primary)] transition"
                >
                  Book a Consultation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" style={{ color: "var(--text)" }}>
              Contact
            </h3>
            <div
              className="space-y-3 text-sm"
              style={{ color: "rgba(28,25,23,0.75)" }}
            >
              <p>
                <span
                  className="font-semibold"
                  style={{ color: "var(--text)" }}
                >
                  Phone:
                </span>
                <br />
                <a
                  href={phoneUrl}
                  className="hover:text-[var(--primary)] transition"
                >
                  {PHONE_NUMBER}
                </a>
              </p>
              <p>
                <span
                  className="font-semibold"
                  style={{ color: "var(--text)" }}
                >
                  Email:
                </span>
                <br />
                <a
                  href="mailto:hello@knowvato.com"
                  className="hover:text-[var(--primary)] transition"
                >
                  hello@knowvato.com
                </a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4" style={{ color: "var(--text)" }}>
              Follow Us
            </h3>
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com"
                className="w-10 h-10 rounded-full transition flex items-center justify-center"
                style={{ backgroundColor: "var(--card)", color: "var(--text)" }}
                target="_blank"
                rel="noreferrer"
              >
                in
              </a>
              <a
                href="https://www.facebook.com"
                className="w-10 h-10 rounded-full transition flex items-center justify-center"
                style={{ backgroundColor: "var(--card)", color: "var(--text)" }}
                target="_blank"
                rel="noreferrer"
              >
                f
              </a>
              <a
                href="https://www.instagram.com"
                className="w-10 h-10 rounded-full transition flex items-center justify-center"
                style={{ backgroundColor: "var(--card)", color: "var(--text)" }}
                target="_blank"
                rel="noreferrer"
              >
                ig
              </a>
            </div>
          </div>
        </div>

        <div
          className="border-t pt-8"
          style={{ borderColor: "rgba(28,25,23,0.12)" }}
        >
          <p
            className="text-center text-sm"
            style={{ color: "rgba(28,25,23,0.6)" }}
          >
            © 2024 Knowvato. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
