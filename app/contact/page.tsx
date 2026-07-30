import type { Metadata } from "next";
import { whatsappHref } from "../lib/contact";

export const metadata: Metadata = {
  title: "Contact on WhatsApp",
  description:
    "Contact Kevin at FEITELI on WhatsApp for product quotations, OEM requirements and mixed-order planning.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero contact-hero contact-simple">
        <div className="site-shell contact-simple-inner">
          <p className="eyebrow">CONTACT / WHATSAPP</p>
          <h1>Tell Kevin what you need.</h1>
          <p>
            Send the product, quantity and destination market. Kevin will
            follow up directly with available options and quotation details.
          </p>
          <a
            className="button button-accent contact-whatsapp-button"
            href={whatsappHref(
              "Hello Kevin, I would like to discuss a FEITELI product quotation.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Chat with Kevin on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
