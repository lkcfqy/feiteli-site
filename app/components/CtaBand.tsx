import Link from "next/link";
import { whatsappHref } from "../lib/contact";

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="site-shell cta-inner">
        <div>
          <p className="eyebrow">READY TO SOURCE?</p>
          <h2>Send one clear RFQ. Build the right free-weight range.</h2>
        </div>
        <div className="cta-actions">
          <a
            className="button button-accent"
            href={whatsappHref(
              "Hello Kevin, I would like to discuss a FEITELI order.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Kevin
          </a>
          <Link className="button button-ghost-light" href="/contact">
            Send an RFQ
          </Link>
        </div>
      </div>
    </section>
  );
}
