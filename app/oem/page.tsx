import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "../components/CtaBand";
import { SectionHeading } from "../components/SectionHeading";

export const metadata: Metadata = {
  title: "OEM & Order Process",
  description:
    "Configure FEITELI free weights with authorised logos, colour, finish, weight markings, packaging and export order coordination.",
};

const customOptions = [
  {
    title: "Branding",
    copy: "Buyer-owned or authorised logo, end-cap artwork, raised lettering and weight markings.",
  },
  {
    title: "Material",
    copy: "Rubber, TPU, PEV, PVC, CPU, painted iron and electroplated steel options by product.",
  },
  {
    title: "Colour",
    copy: "Standard black, weight-coded colours, macaron palettes and project-specific colour matching.",
  },
  {
    title: "Weight range",
    copy: "KG or LB sets, agreed intervals, fixed-barbell combinations and rack-matched configurations.",
  },
  {
    title: "Packing",
    copy: "Carton, pallet or wooden-case planning based on unit weight, order mix and shipping route.",
  },
  {
    title: "Documentation",
    copy: "Quotation, specification confirmation, artwork approval and packing details before shipment.",
  },
];

const orderFlow = [
  ["01", "Send the brief", "Market, product, quantity, target price level and delivery destination."],
  ["02", "Confirm the configuration", "Weight range, material, finish, dimensions, logo and packing."],
  ["03", "Review the quotation", "Unit basis, MOQ, trade term, lead time and payment are stated clearly."],
  ["04", "Approve artwork or sample", "Authorised branding and critical details are signed off before production."],
  ["05", "Production follow-up", "Progress, agreed checks and packing confirmation are coordinated through one contact."],
  ["06", "Shipment handover", "Loading and export documents follow the confirmed trade arrangement."],
];

export default function OemPage() {
  return (
    <main>
      <section className="page-hero oem-hero">
        <div className="site-shell page-hero-grid">
          <div>
            <p className="eyebrow">OEM / PRIVATE LABEL / MIXED ORDERS</p>
            <h1>Configure the product before you compare the price.</h1>
            <p>
              A useful quotation starts with the exact weight range, material,
              finish, artwork, packing and quantity—not only a price per
              kilogram.
            </p>
          </div>
          <div className="oem-hero-swatch">
            <span>BLACK</span>
            <span>COLOUR</span>
            <span>CHROME</span>
            <span>CUSTOM</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-shell">
          <SectionHeading
            eyebrow="01 / CONFIGURATION"
            title="Six decisions that shape the final order."
            copy="Availability, MOQ and cost vary by construction, weight interval and custom work. The final quotation confirms each point."
          />
          <div className="custom-option-grid">
            {customOptions.map((option, index) => (
              <article key={option.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{option.title}</h3>
                <p>{option.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section order-flow-section">
        <div className="site-shell order-flow-grid">
          <div className="order-flow-intro">
            <SectionHeading
              eyebrow="02 / ORDER FLOW"
              title="From RFQ to shipment in six checkpoints."
              copy="The goal is simple: keep commercial decisions visible and reduce avoidable changes after production begins."
            />
            <Link className="button button-dark" href="/contact#inquiry">
              Build your RFQ
            </Link>
          </div>
          <ol className="order-flow-list">
            {orderFlow.map(([number, title, copy]) => (
              <li key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section rights-section">
        <div className="site-shell rights-grid">
          <div>
            <p className="eyebrow">03 / BRAND RIGHTS</p>
            <h2>Private label should protect the buyer and the supplier.</h2>
          </div>
          <div>
            <p>
              FEITELI accepts artwork only when the buyer owns the trademark or
              is authorised to use it. Third-party brand marks are not offered
              for public sale.
            </p>
            <p>
              For new artwork, the logo position, colour, spelling and weight
              markings should be approved in writing before production.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
