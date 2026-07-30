import Link from "next/link";
import { Brand } from "./Brand";
import { contact, whatsappHref } from "../lib/contact";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-shell footer-grid">
        <div className="footer-intro">
          <Brand variant="light" />
          <p>
            Commercial free weights and gym accessories configured for
            distributors, project buyers and private-label programmes.
          </p>
        </div>
        <div>
          <p className="footer-heading">Explore</p>
          <div className="footer-links">
            <Link href="/products">Product range</Link>
            <Link href="/oem">OEM & process</Link>
            <Link href="/about">About FEITELI</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <p className="footer-heading">Contact</p>
          <div className="footer-links">
            <span>{contact.name}</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={whatsappHref()} target="_blank" rel="noreferrer">
              WhatsApp {contact.whatsappDisplay}
            </a>
            <span>{contact.location}</span>
          </div>
        </div>
      </div>
      <div className="site-shell footer-bottom">
        <span>© {new Date().getFullYear()} FEITELI. All rights reserved.</span>
        <span>
          Product specifications are confirmed in the final quotation.
        </span>
      </div>
    </footer>
  );
}
