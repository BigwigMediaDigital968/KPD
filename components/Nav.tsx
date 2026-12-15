"use client";
import React, { useEffect, useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Facebook,
  Instagram,
  Phone,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import logo from "../assets/logo.png";
import { usePathname } from "next/navigation";
import Link from "next/link";

type NavLink =
  | { label: string; href: string; dropdown?: undefined }
  | { label: string; href?: undefined; dropdown: { label: string; href: string; note: string }[] };

const links: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Property",
    dropdown: [
      { label: "Buy", href: "/buy-properties", note: "Homes, plots and shops" },
      { label: "Sell", href: "/sell-properties", note: "List with KPD" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

const PHONE = "+919212717362";
const PHONE_LABEL = "+91 92127 17362";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [propertyOpen, setPropertyOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isActive = (href?: string) =>
    href === "/" ? pathname === "/" : !!href && pathname?.startsWith(href);
  const propertyActive = ["/buy-properties", "/sell-properties"].some((h) =>
    pathname?.startsWith(h)
  );

  // Slim the bar once the page moves
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and with Escape
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-white font-[family-name:var(--font-geist-sans)] transition-shadow duration-300 ${
        scrolled || menuOpen ? "shadow-[0_8px_24px_-12px_rgba(11,42,94,0.25)]" : ""
      }`}
    >
      {/* Top strip: collapses after scrolling */}
      <div
        className={`grid bg-[#0b2a5e] text-white transition-[grid-template-rows] duration-300 ${
          scrolled ? "grid-rows-[0fr]" : "grid-rows-[1fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="w-11/12 max-w-[88rem] mx-auto h-9 flex items-center justify-between gap-4 text-[13px]">
            <div className="flex items-center gap-5">
              <a
                href={`tel:${PHONE}`}
                className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                {PHONE_LABEL}
              </a>
              <a
                href="mailto:info@khalsaproperty.in"
                aria-label="Email info@khalsaproperty.in"
                className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">info@khalsaproperty.in</span>
              </a>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="hidden md:inline text-white/60 mr-2">
                Property dealers in Delhi &amp; Gurgaon
              </span>
              <a
                href="https://www.facebook.com/khalsaproperties"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-7 h-7 rounded-full flex items-center justify-center text-white/85 hover:bg-white hover:text-[#0b2a5e] transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.instagram.com/khalsapropertydealers/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-7 h-7 rounded-full flex items-center justify-center text-white/85 hover:bg-white hover:text-[#0b2a5e] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="w-11/12 max-w-[88rem] mx-auto h-16 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center shrink-0" aria-label="Khalsa Property Dealers, home">
          <Image
            src={logo}
            alt="Khalsa Property Dealers"
            width={120}
            height={60}
            priority
            className="object-contain h-12 w-auto"
            draggable="false"
          />
        </Link>

        {/* Desktop links */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-1 text-[15px] font-medium text-gray-700">
          {links.map((link) =>
            link.dropdown ? (
              <div key={link.label} className="relative group">
                <button
                  type="button"
                  aria-haspopup="true"
                  className={`flex items-center gap-1 px-4 py-2 rounded-full transition-colors ${
                    propertyActive
                      ? "bg-[#eef3fb] text-[#0b2a5e]"
                      : "hover:bg-[#f4f6fa] hover:text-[#0b2a5e]"
                  }`}
                >
                  {link.label}
                  <ChevronDown
                    size={15}
                    className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                  />
                </button>
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-200">
                  <div className="w-64 bg-white rounded-2xl p-2 shadow-[0_18px_40px_-12px_rgba(11,42,94,0.3)]">
                    {link.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className={`group/item flex items-center justify-between gap-3 px-4 py-3 rounded-xl transition-colors ${
                          isActive(sub.href) ? "bg-[#eef3fb]" : "hover:bg-[#f4f6fa]"
                        }`}
                      >
                        <span>
                          <span className="block text-[15px] font-semibold text-gray-900">{sub.label}</span>
                          <span className="block text-[13px] font-normal text-gray-500">{sub.note}</span>
                        </span>
                        <ArrowUpRight
                          size={16}
                          className="text-[#0b2a5e] opacity-40 transition group-hover/item:opacity-100 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`px-4 py-2 rounded-full transition-colors ${
                  isActive(link.href)
                    ? "bg-[#eef3fb] text-[#0b2a5e]"
                    : "hover:bg-[#f4f6fa] hover:text-[#0b2a5e]"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${PHONE}`}
            className="hidden sm:inline-flex items-center gap-2 bg-[#0b2a5e] text-white text-sm font-semibold pl-2 pr-5 py-2 rounded-full hover:bg-[#14469d] active:scale-[0.98] transition"
          >
            <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            Call Now
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden w-11 h-11 rounded-full bg-[#f4f6fa] text-[#0b2a5e] flex items-center justify-center hover:bg-[#eef3fb] transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile and tablet menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden grid transition-[grid-template-rows] duration-300 ${
          menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden" inert={!menuOpen}>
          <nav
            aria-label="Mobile"
            className="w-11/12 max-w-[88rem] mx-auto pt-2 pb-5 max-h-[calc(100dvh-110px)] overflow-y-auto"
          >
            <ul className="space-y-1 text-lg font-medium text-gray-900">
              {links.map((link) =>
                link.dropdown ? (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => setPropertyOpen((o) => !o)}
                      aria-expanded={propertyOpen}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-colors ${
                        propertyActive ? "bg-[#eef3fb] text-[#0b2a5e]" : "hover:bg-[#f4f6fa]"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        size={18}
                        className={`transition-transform ${propertyOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ${
                        propertyOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden" inert={!propertyOpen}>
                        <div className="grid grid-cols-2 gap-2 px-2 pt-2 pb-1">
                          {link.dropdown.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setMenuOpen(false)}
                              className={`rounded-2xl px-4 py-3 transition-colors ${
                                isActive(sub.href)
                                  ? "bg-[#0b2a5e] text-white"
                                  : "bg-[#f4f6fa] hover:bg-[#eef3fb]"
                              }`}
                            >
                              <span className="block text-base font-semibold">{sub.label}</span>
                              <span
                                className={`block text-[13px] font-normal ${
                                  isActive(sub.href) ? "text-white/75" : "text-gray-500"
                                }`}
                              >
                                {sub.note}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`block px-4 py-3 rounded-2xl transition-colors ${
                        isActive(link.href) ? "bg-[#eef3fb] text-[#0b2a5e]" : "hover:bg-[#f4f6fa]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              )}
            </ul>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={`tel:${PHONE}`}
                className="inline-flex items-center justify-center gap-2 bg-[#0b2a5e] text-white font-semibold py-3 rounded-full"
              >
                <Phone className="w-4 h-4" aria-hidden="true" /> Call
              </a>
              <a
                href={`https://wa.me/${PHONE.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3 rounded-full"
              >
                <FaWhatsapp className="w-4 h-4" aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
