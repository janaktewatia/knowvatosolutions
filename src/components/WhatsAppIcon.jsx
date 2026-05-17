import React from "react";
import whatsappIcon from "../assets/whatsappicon.png";
import { WHATSAPP_LINK } from "../config";

/**
 * WhatsAppIcon - A fixed-position floating action button for quick contact.
 */
const WhatsAppIcon = () => {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[9999] bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
      aria-label="Contact us on WhatsApp"
    >
      <img src={whatsappIcon} alt="WhatsApp chat" className="w-8 h-8" />
    </a>
  );
};

export default WhatsAppIcon;
