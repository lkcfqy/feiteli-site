import type { Metadata } from "next";
import { InquiryForm } from "../components/InquiryForm";
import { contact, whatsappHref } from "../lib/contact";

export const metadata: Metadata = {
  title: "Contact & RFQ",
  description:
    "Contact FEITELI for commercial free-weight quotations, OEM requirements and mixed-order planning.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero contact-hero">
        <div className="site-shell page-hero-grid">
          <div>
            <p className="eyebrow">CONTACT / REQUEST FOR QUOTATION</p>
            <h1>Start with the market, product and quantity.</h1>
            <p>
              Share your destination market, product range, estimated quantity
              and custom requirements. Lucy will follow up on WhatsApp or
              email.
            </p>
          </div>
          <div className="contact-direct">
            <span>DIRECT CONTACT</span>
            <strong>{contact.name}</strong>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noreferrer"
            >
              {contact.whatsappDisplay}
            </a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
      </section>

      <section className="section contact-section">
        <div className="site-shell contact-grid">
          <InquiryForm />
          <aside className="contact-side">
            <div className="contact-card">
              <p className="eyebrow">WHATSAPP</p>
              <img
                src="/images/contact/whatsapp-qr.webp"
                alt="FEITELI WhatsApp QR code"
              />
              <strong>Scan to chat with Lucy</strong>
              <span>{contact.whatsappDisplay}</span>
            </div>
            <div className="contact-card contact-card-secondary">
              <p className="eyebrow">TIKTOK</p>
              <img
                src="/images/contact/tiktok-qr.webp"
                alt="FEITELI TikTok QR code"
              />
              <strong>Follow product updates</strong>
              <span>Scan with the TikTok app</span>
            </div>
            <div className="rfq-checklist">
              <h2>A faster quote includes:</h2>
              <ul>
                <li>Destination country and port</li>
                <li>Product name or reference photo</li>
                <li>Weight range and material</li>
                <li>Estimated quantity</li>
                <li>Logo and packing requirements</li>
                <li>Preferred trade term</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
