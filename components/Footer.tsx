"use client";
import React, { useState } from "react";
import { MapPin, Mail, Phone, Facebook, Instagram } from "lucide-react";
import logo from "../assets/logo.png";
import Image from "next/image";
import Link from "next/link";

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubscribe = async () => {
    if (!email) {
      setMessage("Please enter a valid email.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error("Failed to subscribe");

      setMessage("🎉 Subscription successful!");
      setEmail("");
    } catch (error) {
      setMessage("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const linkCls =
    "inline-flex items-center gap-1 text-blue-100/80 hover:text-white transition-colors";

  return (
    <footer className="relative overflow-hidden bg-[#0b2a5e] text-white">
      {/* Brand accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--primary-color)] via-[#3d74d6] to-[var(--secondary-color)]" />

      <div className="w-11/12 max-w-[88rem] mx-auto pt-10 md:pt-14 pb-20 md:pb-8">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-8 lg:gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-4">
            <div className="inline-flex rounded-xl bg-white px-4 py-2">
              <Image
                src={logo}
                alt="Khalsa Property Dealers"
                draggable="false"
                width={90}
                height={45}
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-blue-100/80 mt-5 max-w-sm">
              Khalsa Property Dealers, operating in Gulabi Bagh, Sanjay Nagar
              since 2008, is a trusted real estate firm with 24+ years of
              experience. With 65+ projects and 2,000+ clients, we now also
              serve Goa and Gurugram, delivering dream homes and high-value
              investment opportunities on time.
            </p>
            <div className="flex gap-3 mt-6">
              <Link
                href="https://www.facebook.com/khalsaproperties"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-[#0b2a5e] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link
                href="https://www.instagram.com/khalsapropertydealers/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-[#0b2a5e] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold text-base mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link className={linkCls} href="/about">About Us</Link></li>
              <li><Link className={linkCls} href="/buy-properties">Buy Property</Link></li>
              <li><Link className={linkCls} href="/sell-properties">Sell Property</Link></li>
              <li><Link className={linkCls} href="/projects">Projects</Link></li>
              <li><Link className={linkCls} href="/blogs">Blog</Link></li>
              <li><Link className={linkCls} href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Property Type */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold text-base mb-4">Property Type</h3>
            <ul className="space-y-2.5 text-sm text-blue-100/80">
              <li>Commercial</li>
              <li>Residential</li>
              <li>Builder Floor</li>
              <li>Plots</li>
            </ul>
          </div>

          {/* Contact + newsletter */}
          <div className="col-span-2 lg:col-span-4">
            <h3 className="font-semibold text-base mb-4">Contact Info</h3>
            <div className="text-sm space-y-3 text-blue-100/80">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-none text-white" />
                Plot 2, Sanjay Nagar, Gulabi Bagh, Delhi - 110007
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-none text-white" />
                <a href="mailto:info@khalsaproperty.in" className="hover:text-white">
                  info@khalsaproperty.in
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-none text-white" />
                <a href="tel:+919212717362" className="hover:text-white">
                  +91 9212717362
                </a>
              </p>
            </div>

            <div className="mt-7 rounded-2xl bg-white/[0.07] p-5">
              <p className="font-semibold mb-3">Unlock the vault of deals</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="px-4 py-2.5 bg-white/10 text-white text-sm flex-grow rounded-lg placeholder-blue-100/50 outline-none ring-1 ring-white/15 focus:ring-white/60 transition"
                />
                <button
                  onClick={handleSubscribe}
                  disabled={loading}
                  className="bg-white text-[#0b2a5e] font-semibold px-5 py-2.5 rounded-lg disabled:opacity-60 hover:bg-blue-50 transition-colors"
                >
                  {loading ? "Subscribing..." : "Subscribe"}
                </button>
              </div>
              {message && <p className="mt-2 text-sm text-blue-50">{message}</p>}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/15 mt-10 md:mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-blue-100/70 text-sm">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()}{" "}
            <span className="text-white font-medium">Khalsa Property Dealers</span>
            . All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <span className="text-white/30">|</span>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>

          <div className="text-center md:text-right">
            Made & Marketed by{" "}
            <Link
              href="https://www.bigwigmediadigital.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-medium hover:underline"
            >
              Bigwig Media Digital
            </Link>
          </div>
        </div>
        <p className="mt-4 text-center md:text-left text-[11px] text-blue-100/40">
          Dehradun photos:{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Dehradun_Hill_View.jpg" target="_blank" rel="noopener noreferrer" className="hover:text-blue-100/80">
            Dehradun Hill View
          </a>{" "}
          and{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Dehradun_Cloud_View.jpg" target="_blank" rel="noopener noreferrer" className="hover:text-blue-100/80">
            Dehradun Cloud View
          </a>{" "}
          by HarshKushwaha7,{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-100/80">
            CC BY-SA 4.0
          </a>
          , cropped.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
