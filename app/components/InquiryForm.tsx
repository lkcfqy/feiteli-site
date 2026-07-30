"use client";

import { useState, type FormEvent } from "react";
import { productCategories } from "../data/products";
import { contact } from "../lib/contact";

type InquiryState = {
  name: string;
  company: string;
  country: string;
  product: string;
  quantity: string;
  message: string;
};

const initialState: InquiryState = {
  name: "",
  company: "",
  country: "",
  product: productCategories[0],
  quantity: "",
  message: "",
};

export function InquiryForm() {
  const [form, setForm] = useState<InquiryState>(initialState);

  function updateField(field: keyof InquiryState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      "Hello Kevin, I would like a FEITELI quotation.",
      "",
      `Name: ${form.name}`,
      `Company: ${form.company || "Not provided"}`,
      `Country / market: ${form.country}`,
      `Product category: ${form.product}`,
      `Target quantity: ${form.quantity || "To be discussed"}`,
      `Requirements: ${form.message || "Please send available options."}`,
    ];
    const href = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n"),
    )}`;
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="inquiry-form" id="inquiry" onSubmit={handleSubmit}>
      <div className="form-heading">
        <p className="eyebrow">FAST RFQ</p>
        <h2>Tell us what you need.</h2>
        <p>
          Submit the details below and WhatsApp will open with a structured
          enquiry ready to send.
        </p>
      </div>
      <div className="form-grid">
        <label>
          Your name <span aria-hidden="true">*</span>
          <input
            required
            autoComplete="name"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Your full name"
          />
        </label>
        <label>
          Company
          <input
            autoComplete="organization"
            value={form.company}
            onChange={(event) => updateField("company", event.target.value)}
            placeholder="Company or gym name"
          />
        </label>
        <label>
          Country / market <span aria-hidden="true">*</span>
          <input
            required
            autoComplete="country-name"
            value={form.country}
            onChange={(event) => updateField("country", event.target.value)}
            placeholder="e.g. South Korea"
          />
        </label>
        <label>
          Product category
          <select
            value={form.product}
            onChange={(event) => updateField("product", event.target.value)}
          >
            {productCategories.map((category) => (
              <option value={category} key={category}>
                {category}
              </option>
            ))}
            <option value="Mixed order">Mixed order</option>
            <option value="Other">Other / custom request</option>
          </select>
        </label>
        <label className="form-span-two">
          Target quantity
          <input
            value={form.quantity}
            onChange={(event) => updateField("quantity", event.target.value)}
            placeholder="Sets, pieces, kilograms or container plan"
          />
        </label>
        <label className="form-span-two">
          Requirements
          <textarea
            rows={5}
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder="Weight range, material, logo, colour, packaging and target delivery date"
          />
        </label>
      </div>
      <button className="button button-accent button-wide" type="submit">
        Continue on WhatsApp <span aria-hidden="true">→</span>
      </button>
      <p className="form-note">
        This form does not store your information on the website.
      </p>
    </form>
  );
}
