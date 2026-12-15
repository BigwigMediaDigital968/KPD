// One place for the WhatsApp number and the message every generic "WhatsApp" button opens with.
export const WHATSAPP_NUMBER = "919212717362";

export const WHATSAPP_MESSAGE =
  "Hi Khalsa Property Dealers, I found you on your website. I'd like to know more about properties in Delhi & Gurgaon. Please get in touch.";

export const whatsappLink = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_URL = whatsappLink();
