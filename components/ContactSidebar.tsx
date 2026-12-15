"use client";
import React, { useState } from "react";
import {
  FaEnvelope,
  FaWhatsapp,
  FaArrowRight,
  FaArrowLeft,
  FaPhoneAlt,
} from "react-icons/fa";
import { WHATSAPP_URL } from "./whatsapp";

const ContactSidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="fixed top-1/2 right-0 transform -translate-y-1/2 z-50">
      {isOpen ? (
        <div className="flex flex-col items-center rounded-l-xl overflow-hidden shadow-lg transition-all duration-300">
          {/* Collapse Button */}
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Collapse contact sidebar"
            aria-expanded={isOpen}
            className="w-12 h-14 bg-black flex items-center justify-center text-white cursor-pointer"
          >
            <FaArrowRight aria-hidden="true" />
          </button>

          {/* Contact Options */}
          <a
            href="/contact"
            className="w-12 h-24 bg-[var(--primary-color)] flex items-center justify-center text-white cursor-pointer"
          >
            <div className="flex flex-col items-center justify-center space-y-1">
              <span className="text-xs rotate-180 writing-vertical">
                Contact Us
              </span>
            </div>
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="w-12 h-14 bg-green-500 flex items-center justify-center text-white cursor-pointer"
          >
            <FaWhatsapp aria-hidden="true" />
          </a>

          <a
            href="tel:+919212717362"
            aria-label="Call us"
            className="w-12 h-14 bg-black flex items-center justify-center text-white cursor-pointer"
          >
            <FaPhoneAlt aria-hidden="true" />
          </a>
        </div>
      ) : (
        // Minimized version with only left-arrow
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Expand contact sidebar"
          aria-expanded={isOpen}
          className="w-10 h-14 bg-black rounded-l-xl flex items-center justify-center text-white shadow-lg cursor-pointer"
        >
          <FaArrowLeft aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

export default ContactSidebar;
