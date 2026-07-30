import Link from "next/link";
import { Brand } from "./Brand";
import { whatsappHref } from "../lib/contact";

const navItems = [
  { href: "/products", label: "Products" },
  { href: "/oem", label: "OEM & Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <>
      <div className="utility-bar">
        <div className="site-shell utility-inner">
          <span>Ningjin, Shandong, China</span>
          <span>Commercial free weights · Export enquiries</span>
        </div>
      </div>
      <header className="site-header">
        <div className="site-shell header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            className="button button-small button-dark header-quote"
            href={whatsappHref(
              "Hello Kevin, I would like to request a FEITELI product quotation.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Request a quote
          </a>
          <details className="mobile-menu">
            <summary aria-label="Open navigation">Menu</summary>
            <nav aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
              <a
                href={whatsappHref(
                  "Hello Kevin, I would like to request a FEITELI product quotation.",
                )}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Kevin
              </a>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
