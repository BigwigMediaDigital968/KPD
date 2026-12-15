"use client";

import React, { useId, useState } from "react";
import axios from "axios";
import type { AxiosError } from "axios";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

/**
 * Inline enquiry form for the Contact page. Same two-step flow and endpoints
 * as the enquiry popup (PopUpForm): send an OTP to the email, then verify it.
 */
interface ContactFormProps {
  /** Called once the enquiry is verified (e.g. to close a popup). */
  onDone?: () => void;
  /** Focus the first field on mount (used in the popup). */
  autoFocus?: boolean;
  /** Tighter spacing so the form fits in the popup without scrolling. */
  compact?: boolean;
}

export default function ContactForm({ onDone, autoFocus, compact }: ContactFormProps = {}) {
  const [step, setStep] = useState<"form" | "otp" | "done">("form");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ text: string; error?: boolean } | null>(null);
  const [otp, setOtp] = useState("");
  const [otpSentAt, setOtpSentAt] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", purpose: "", message: "" });

  const api = process.env.NEXT_PUBLIC_API_BASE;
  const hintId = useId();
  const field = `w-full rounded-xl bg-[#f4f6fa] px-4 ${compact ? "py-3" : "py-3.5"} text-gray-900 placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-[var(--primary-color)]`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const sendOtp = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await axios.post(`${api}/api/lead/send-otp`, formData);
      setStatus({ text: `We've sent a 6-digit code to ${formData.email}. It expires in 10 minutes.` });
      setOtpSentAt(Date.now());
      setStep("otp");
    } catch (err: unknown) {
      const ax = err as AxiosError<{ message?: string }>;
      setStatus({
        text: ax.response?.status === 400 ? ax.response.data?.message || "Email already used." : "Something went wrong. Please try again later.",
        error: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await axios.post(`${api}/api/lead/verify-otp`, { email: formData.email, otp });
      setStep("done");
      onDone?.();
    } catch (err: unknown) {
      const ax = err as AxiosError<{ message?: string }>;
      setStatus({ text: ax.response?.data?.message || "Invalid code. Please check and try again.", error: true });
    } finally {
      setLoading(false);
    }
  };

  const canResend = otpSentAt ? Date.now() - otpSentAt > 30000 : true;

  if (step === "done") {
    return (
      <div className="flex flex-col items-start" role="status">
        <CheckCircle2 size={40} className="text-[#25D366]" aria-hidden="true" />
        <h3 className="mt-4 text-2xl text-gray-900">Thank you, {formData.name.split(" ")[0] || "we've got it"}!</h3>
        <p className="mt-2 text-gray-600 leading-relaxed">
          Your enquiry has been received. Our team will call you back on {formData.phone} shortly.
        </p>
      </div>
    );
  }

  return (
    <div>
      {step === "form" ? (
        <form onSubmit={sendOtp} className={`grid ${compact ? "grid-cols-2 gap-2.5" : "grid-cols-1 sm:grid-cols-2 gap-3"}`}>
          <input name="name" autoFocus={autoFocus} aria-label="Full name" placeholder="Full name" autoComplete="name" value={formData.name} onChange={handleChange} required className={`${field} ${compact ? "col-span-2 sm:col-span-1" : "sm:col-span-2"}`} />
          <input type="email" name="email" aria-label="Email" placeholder="Email" autoComplete="email" value={formData.email} onChange={handleChange} required className={field} />
          <input
            type="tel"
            name="phone"
            aria-label="Mobile number, 10 digits"
            placeholder="Mobile number"
            autoComplete="tel-national"
            inputMode="numeric"
            pattern="\d{10}"
            title="Enter a 10-digit mobile number"
            value={formData.phone}
            onChange={handleChange}
            required
            className={field}
          />
          <select name="purpose" aria-label="I want to" value={formData.purpose} onChange={handleChange} required className={`${field} ${compact ? "col-span-2 sm:col-span-1" : "sm:col-span-2"} appearance-none ${formData.purpose ? "" : "text-gray-500"}`}>
            <option value="">I want to…</option>
            <option value="buy">Buy Property</option>
            <option value="sell">Sell Property</option>
          </select>
          <div className={compact ? "col-span-2" : "sm:col-span-2"}>
            <textarea
              name="message"
              aria-label="Your requirements"
              aria-describedby={hintId}
              placeholder="Tell us your requirements: area, budget, size"
              value={formData.message}
              onChange={handleChange}
              rows={compact ? 3 : 4}
              minLength={50}
              required
              className={`${field} resize-y`}
            />
            <p id={hintId} className="mt-1.5 text-xs text-gray-500">
              At least 50 characters ({formData.message.length}/50)
            </p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`${compact ? "col-span-2" : "sm:col-span-2"} mt-1 inline-flex items-center justify-center bg-[#0b2a5e] text-white font-semibold py-3 px-8 rounded-full hover:bg-[var(--primary-color)] transition disabled:opacity-60`}
          >
            {loading ? "Sending…" : "Send Enquiry"}
          </button>
          <p className={`${compact ? "col-span-2" : "sm:col-span-2"} text-xs text-gray-500`}>
            We&rsquo;ll email you a one-time code to confirm your enquiry. By
            sending, you agree to our{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-[var(--primary-color)]">
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      ) : (
        <form onSubmit={verifyOtp} className="space-y-3">
          <input
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            aria-label="6-digit code from your email"
            placeholder="Enter 6-digit code"
            inputMode="numeric"
            autoComplete="one-time-code"
            required
            className={`${field} tracking-[0.3em]`}
          />
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 inline-flex items-center justify-center bg-[#0b2a5e] text-white font-semibold py-3.5 px-8 rounded-full hover:bg-[var(--primary-color)] transition disabled:opacity-60"
            >
              {loading ? "Verifying…" : "Verify & Send"}
            </button>
            <button
              type="button"
              onClick={() => setStep("form")}
              className="inline-flex items-center justify-center font-semibold py-3.5 px-6 rounded-full ring-1 ring-gray-200 hover:bg-gray-50 transition"
            >
              Edit details
            </button>
          </div>
          <button
            type="button"
            onClick={() => sendOtp()}
            disabled={!canResend || loading}
            className="text-sm font-semibold text-[var(--primary-color)] underline underline-offset-4 disabled:text-gray-400 disabled:no-underline"
          >
            {canResend ? "Resend code" : "You can resend the code in 30 seconds"}
          </button>
        </form>
      )}

      {status && (
        <p
          role={status.error ? "alert" : "status"}
          className={`mt-4 rounded-xl px-4 py-3 text-sm ${status.error ? "bg-red-50 text-red-700" : "bg-[#eef3fb] text-[#0b2a5e]"}`}
        >
          {status.text}
        </p>
      )}
    </div>
  );
}
