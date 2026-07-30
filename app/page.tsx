import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "./components/CtaBand";
import { ProductCard } from "./components/ProductCard";
import { SectionHeading } from "./components/SectionHeading";
import { featuredProducts } from "./data/products";
import { whatsappHref } from "./lib/contact";

export const metadata: Metadata = {
  title: "Commercial Free Weights & Gym Accessories",
  description:
    "FEITELI supplies configurable dumbbells, weight plates, kettlebells, fixed barbells, benches, racks and Olympic bars from Ningjin, China.",
};

const rangeNumbers = [
  { value: "2.5-50", unit: "kg", label: "Dumbbell range" },
  { value: "2.5-25", unit: "kg", label: "Core plate range" },
  { value: "700-2,000", unit: "lb", label: "Olympic bar ratings" },
  { value: "6-12", unit: "pairs", label: "Rack configurations" },
];

const processSteps = [
  {
    number: "01",
    title: "Select the range",
    copy: "Choose dumbbells, plates, kettlebells, fixed barbells, benches, racks or bars.",
  },
  {
    number: "02",
    title: "Lock the specification",
    copy: "Confirm weight intervals, material, finish, dimensions, logo and target use.",
  },
  {
    number: "03",
    title: "Approve the order",
    copy: "Review the quotation, artwork, packing method, quantity and production schedule.",
  },
  {
    number: "04",
    title: "Coordinate shipment",
    copy: "Follow packing confirmation, loading details and export documentation through one contact.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-grid site-shell">
          <div className="hero-copy">
            <p className="eyebrow">FEITELI / COMMERCIAL FREE WEIGHTS</p>
            <h1>
              Built for the
              <span> free-weight floor.</span>
            </h1>
            <p className="hero-lead">
              Configurable dumbbells, plates, kettlebells, benches, storage and
              bars for distributors, gym projects and private-label buyers.
            </p>
            <div className="hero-actions">
              <a
                className="button button-accent"
                href={whatsappHref(
                  "Hello Kevin, I would like a quotation for FEITELI free weights.",
                )}
                target="_blank"
                rel="noreferrer"
              >
                Request a quotation
              </a>
              <Link className="button button-outline" href="/products">
                Browse products
              </Link>
            </div>
            <div className="hero-assurance" aria-label="Service highlights">
              <span>OEM-ready</span>
              <span>Mixed-order planning</span>
              <span>Export coordination</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="FEITELI product collection">
            <div className="hero-grid-lines" aria-hidden="true" />
            <div className="hero-product hero-product-main">
              <img
                src="/images/products/plates-macaron.webp"
                alt="Colour-coded commercial weight plates"
              />
            </div>
            <div className="hero-product hero-product-small">
              <img
                src="/images/products/dumbbells-hex.webp"
                alt="Hex dumbbell range"
              />
            </div>
            <div className="hero-spec-card">
              <span>CORE RANGE</span>
              <strong>2.5-50 kg</strong>
              <small>Dumbbell configurations</small>
            </div>
            <p className="hero-visual-caption">
              Rubber · TPU · PEV · PVC · CPU · Electroplated
            </p>
          </div>
        </div>
      </section>

      <section className="range-strip">
        <div className="site-shell range-number-grid">
          {rangeNumbers.map((item) => (
            <div className="range-number" key={item.label}>
              <p>
                {item.value} <small>{item.unit}</small>
              </p>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section product-section">
        <div className="site-shell">
          <div className="section-heading-row">
            <SectionHeading
              eyebrow="01 / PRODUCT RANGE"
              title="One focused range. Multiple training zones."
              copy="Start with the products buyers ask for most, then configure the finish, markings and packing around your market."
            />
            <Link className="text-link text-link-large" href="/products">
              View all products <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="featured-grid">
            {featuredProducts.map((product) => (
              <ProductCard compact product={product} key={product.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="site-shell">
          <SectionHeading
            eyebrow="02 / ORDERING PROCESS"
            title="Specification first. Fewer surprises later."
            copy="Every quotation should make the product, finish, unit basis, packaging and delivery responsibility clear before production."
          />
          <div className="process-grid">
            {processSteps.map((step) => (
              <article className="process-card" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="site-shell split-proof">
          <div className="proof-copy">
            <SectionHeading
              light
              eyebrow="03 / PACKING & COORDINATION"
              title="Built around the order, not a generic price list."
              copy="FEITELI coordinates product selection, packing confirmation and shipment details with selected manufacturing partners in Ningjin."
            />
            <ul className="check-list">
              <li>Weight and finish confirmation before quotation</li>
              <li>Logo artwork approval for authorised private labels</li>
              <li>Carton, pallet or wooden-case packing by product</li>
              <li>Mixed-order planning subject to product compatibility</li>
              <li>Photo confirmation before loading when agreed</li>
            </ul>
            <Link className="button button-ghost-light" href="/oem">
              See OEM & order process
            </Link>
          </div>
          <div className="proof-visual">
            <img
              src="/images/proof/packed-pallet.webp"
              alt="Palletised fitness equipment prepared for shipment"
              loading="lazy"
            />
            <div className="proof-note">
              <span>PACKING NOTE</span>
              <strong>Final method follows product weight and route.</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section market-section">
        <div className="site-shell market-grid">
          <div className="market-marker" aria-hidden="true">
            <span>NINGJIN</span>
            <strong>CN</strong>
          </div>
          <div>
            <p className="eyebrow">04 / SOURCING BASE</p>
            <h2>Direct access to a dense fitness-equipment supply cluster.</h2>
            <p>
              Ningjin brings together free-weight, rack, bench, bar and
              accessory manufacturing. FEITELI helps overseas buyers compare
              compatible options and turn them into one clear RFQ.
            </p>
          </div>
          <div className="market-points">
            <p>
              <strong>Focused selection</strong>
              Compare the products that fit your market instead of browsing
              hundreds of unclear listings.
            </p>
            <p>
              <strong>Commercial clarity</strong>
              Confirm unit basis, custom details, packing and trade terms in
              writing.
            </p>
            <p>
              <strong>One export contact</strong>
              Work directly with Kevin for quotation follow-up and order
              coordination.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
