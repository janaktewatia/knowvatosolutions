// Central site configuration
// Read the WhatsApp number from an environment variable for deploy-time configuration.
// In Create React App and many React toolchains, environment variables exposed to
// the browser must be prefixed with `REACT_APP_`.
const RAW_WHATSAPP_NUMBER =
  process.env.REACT_APP_WHATSAPP_NUMBER || "+917876987677";
export const PHONE_NUMBER = "+91 78769 87677";
export const WHATSAPP_NUMBER = String(RAW_WHATSAPP_NUMBER).replace(/\D/g, "");
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
export default {
  PHONE_NUMBER,
  WHATSAPP_NUMBER,
  WHATSAPP_LINK,
};
