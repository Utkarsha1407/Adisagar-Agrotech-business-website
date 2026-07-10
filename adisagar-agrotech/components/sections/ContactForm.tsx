"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/data";

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    requirement: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Hello Adisagar Agrotech, I'd like to enquire about raisins supply.`,
      ``,
      `Name: ${form.name}`,
      form.company && `Company: ${form.company}`,
      form.phone && `Phone: ${form.phone}`,
      form.requirement && `Requirement: ${form.requirement}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  const inputClass =
    "focus-ring w-full border border-line bg-paper px-4 py-3.5 text-sm text-ink placeholder:text-ink-soft/40 transition-colors focus:border-gold-dark";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-xs font-medium uppercase tracking-wide text-ink-soft/70">
            Your Name *
          </label>
          <input
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="company" className="mb-2 block text-xs font-medium uppercase tracking-wide text-ink-soft/70">
            Company Name
          </label>
          <input
            id="company"
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="Business / firm name"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-2 block text-xs font-medium uppercase tracking-wide text-ink-soft/70">
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            required
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="requirement" className="mb-2 block text-xs font-medium uppercase tracking-wide text-ink-soft/70">
            Requirement
          </label>
          <select
            id="requirement"
            name="requirement"
            value={form.requirement}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select product</option>
            <option value="Golden Raisins">Golden Raisins</option>
            <option value="Green Raisins">Green Raisins</option>
            <option value="Both">Both</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-xs font-medium uppercase tracking-wide text-ink-soft/70">
          Order Details / Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us your quantity, packaging preference, and delivery location…"
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        className="focus-ring group inline-flex items-center gap-2 bg-ink px-8 py-4 text-sm font-medium text-ivory transition-colors hover:bg-gold-dark"
      >
        Send Enquiry via WhatsApp
        <Send size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
      </button>
      <p className="text-xs leading-relaxed text-ink-soft/55">
        Submitting opens WhatsApp with your enquiry pre-filled, sent directly
        to our team — no data is stored on this website.
      </p>
    </form>
  );
}
