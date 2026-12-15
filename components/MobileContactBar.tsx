import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_URL } from "./whatsapp";

/** Fixed Call / WhatsApp bar shown on phones. */
export default function MobileContactBar() {
  return (
    <div className="fixed bottom-0 left-0 w-full flex md:hidden z-[9999]">
      <a
        href="tel:+919212717362"
        className="w-1/2 bg-[var(--primary-color)] text-white py-3 flex items-center justify-center gap-2"
      >
        <FaPhoneAlt size={18} />
        Call Us
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-1/2 bg-white text-green-600 py-3 flex items-center justify-center gap-2 border-l border-white"
      >
        <FaWhatsapp size={18} />
        WhatsApp
      </a>
    </div>
  );
}
