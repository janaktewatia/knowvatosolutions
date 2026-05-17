import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import Demo from "./pages/Demo";
import ServiceDetail from "./pages/ServiceDetail";
import ClientsPage from "./pages/ClientsPage";
import Integration from "./pages/Integration";
import AskAI from "./components/AskAI";
import whatsappIcon from "./assets/whatsappicon.png";
import { WHATSAPP_LINK } from "./config";

const themeOptions = [
  {
    id: "warm",
    label: "Warm Prestige",
    background: "#FDFAF4",
    primary: "#B45309",
    secondary: "#D97706",
    accent: "#FDE68A",
    text: "#1C1917",
    card: "#fff5e0",
    shadow: "rgba(180,83,9,0.16)",
  },
];

function AnimatedRoutes({ theme }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes key={location.pathname} location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/clientele" element={<ClientsPage />} />
        <Route path="/integrations" element={<Integration />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/demo" element={<Demo />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const themeId = "warm";
  const theme =
    themeOptions.find((option) => option.id === themeId) || themeOptions[0];

  return (
    <BrowserRouter>
      <div
        className="flex flex-col min-h-screen"
        style={{
          backgroundColor: theme.background,
          color: theme.text,
          "--bg": theme.background,
          "--primary": theme.primary,
          "--secondary": theme.secondary,
          "--accent": theme.accent,
          "--text": theme.text,
          "--card": theme.card,
          "--shadow": theme.shadow,
        }}
      >
        <Navbar />
        <main className="flex-grow">
          <AnimatedRoutes theme={theme} />
        </main>
        <Footer />

        <AskAI />

        {/* WhatsApp Floating Button */}
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          aria-label="Open WhatsApp chat"
          className="fixed z-50 right-5 bottom-5"
        >
          <span className="relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-[0_20px_50px_rgba(37,211,102,0.24)] hover:bg-[#1ebe5c] transition-transform duration-300 transform hover:-translate-y-0.5">
            <img src={whatsappIcon} alt="WhatsApp" className="w-7 h-7" />
          </span>
        </a>
      </div>
    </BrowserRouter>
  );
}

export default App;
