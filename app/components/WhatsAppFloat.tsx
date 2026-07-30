import { whatsappHref } from "../lib/contact";

export function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappHref(
        "Hello Kevin, I am interested in FEITELI fitness equipment.",
      )}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with FEITELI on WhatsApp"
    >
      <span aria-hidden="true">WA</span>
      <strong>WhatsApp</strong>
    </a>
  );
}
