"use client";
import { useState } from "react";
import axios from "axios";
import Link from "next/link";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

interface SellFormProps {
  onSuccess?: () => void;
}

export default function SellForm({ onSuccess }: SellFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    title: "",
    description: "",
    purpose: "Buy",
    type: "",
    location: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    areaSqft: "",
    highlights: "[]",
    featuresAmenities: "[]",
    nearby: "[]",
    googleMapUrl: "",
    videoLink: "",
    extraHighlights: "[]",
  });

  const [images, setImages] = useState<FileList | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImages(e.target.files);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      title: "",
      description: "",
      purpose: "Buy",
      type: "",
      location: "",
      price: "",
      bedrooms: "",
      bathrooms: "",
      areaSqft: "",
      highlights: "[]",
      featuresAmenities: "[]",
      nearby: "[]",
      googleMapUrl: "",
      videoLink: "",
      extraHighlights: "[]",
    });
    setImages(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      for (const key in formData) {
        data.append(key, formData[key as keyof typeof formData]);
      }

      if (images) {
        Array.from(images).forEach((file) => {
          data.append("images", file);
        });
      }

      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE}/sellproperty/addsell`,
        data,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      alert(
        "Thank you! Your property is under review. We’ll get back to you soon."
      );
      resetForm();
      onSuccess?.();
    } catch (error) {
      console.error(error);
      alert("Failed to submit listing. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const field =
    "w-full rounded-xl bg-[#f4f6fa] px-4 py-3.5 text-gray-900 placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-[var(--primary-color)]";

  return (
    <form className="space-y-8" onSubmit={handleSubmit}>
      {/* Seller Info */}
      <fieldset>
        <legend className="text-lg font-semibold text-gray-900">Your details</legend>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            name="name"
            aria-label="Your name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
            autoComplete="name"
            className={field}
          />
          <input
            type="email"
            name="email"
            aria-label="Your email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="email"
            className={field}
          />
          <div className="md:col-span-2">
            <PhoneInput
              country={"in"}
              value={formData.phone}
              onChange={(phone) => setFormData({ ...formData, phone })}
              inputProps={{ "aria-label": "Phone number", name: "phone", autoComplete: "tel" }}
              inputStyle={{ width: "100%", height: "52px", borderRadius: "12px", border: "none", background: "#f4f6fa", fontSize: "16px" }}
              buttonStyle={{ border: "none", background: "transparent", borderRadius: "12px 0 0 12px" }}
              containerClass="w-full"
              placeholder="Phone number"
              enableAreaCodes={true}
              enableSearch={true}
            />
          </div>
        </div>
      </fieldset>

      {/* Property Info */}
      <fieldset>
        <legend className="text-lg font-semibold text-gray-900">Property details</legend>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            name="title"
            aria-label="Property title"
            placeholder="Property title, e.g. 3 BHK builder floor"
            value={formData.title}
            onChange={handleChange}
            required
            className={`${field} md:col-span-2`}
          />
          <textarea
            name="description"
            aria-label="Property description"
            placeholder="Describe the property"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className={`${field} md:col-span-2 resize-y`}
          ></textarea>
          <input type="text" name="location" aria-label="Location" placeholder="Location" value={formData.location} onChange={handleChange} className={field} />
          <input type="number" name="price" aria-label="Expected price in rupees" placeholder="Expected price (₹)" value={formData.price} onChange={handleChange} className={field} min={0} />
          <input type="number" name="bedrooms" aria-label="Bedrooms" placeholder="Bedrooms" value={formData.bedrooms} onChange={handleChange} className={field} min={0} />
          <input type="number" name="bathrooms" aria-label="Bathrooms" placeholder="Bathrooms" value={formData.bathrooms} onChange={handleChange} className={field} min={0} />
          <input type="number" name="areaSqft" aria-label="Area in square feet" placeholder="Area (sq ft)" value={formData.areaSqft} onChange={handleChange} className={field} min={0} />
          <input type="text" name="googleMapUrl" aria-label="Google Maps link" placeholder="Google Maps link (optional)" value={formData.googleMapUrl} onChange={handleChange} className={field} />
          <input type="text" name="videoLink" aria-label="Video link" placeholder="Video link (optional)" value={formData.videoLink} onChange={handleChange} className={`${field} md:col-span-2`} />
          <label className="md:col-span-2 flex flex-col gap-2 rounded-xl bg-[#f4f6fa] px-4 py-4 text-sm text-gray-600">
            <span className="font-semibold text-gray-900">Photos</span>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              className="text-sm file:mr-4 file:rounded-full file:border-0 file:bg-[#0b2a5e] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[var(--primary-color)]"
            />
          </label>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto inline-flex items-center justify-center bg-[#0b2a5e] text-white font-semibold py-3.5 px-8 rounded-full hover:bg-[var(--primary-color)] transition disabled:opacity-60"
      >
        {loading ? "Submitting…" : "Submit Property"}
      </button>
      <p className="text-xs text-gray-500">
        By submitting, you agree to our{" "}
        <Link href="/terms" className="underline underline-offset-2 hover:text-[var(--primary-color)]">Terms &amp; Conditions</Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-[var(--primary-color)]">Privacy Policy</Link>.
      </p>
    </form>
  );
}
