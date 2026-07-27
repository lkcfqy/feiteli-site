import type { Metadata } from "next";
import { CtaBand } from "../components/CtaBand";
import { SectionHeading } from "../components/SectionHeading";

export const metadata: Metadata = {
  title: "About FEITELI",
  description:
    "FEITELI is an owner-led export team coordinating commercial free weights and gym accessories from Ningjin, Shandong, China.",
};

const principles = [
  {
    number: "01",
    title: "Direct communication",
    copy: "Buyers speak directly with the export team handling product selection, quotation and follow-up.",
  },
  {
    number: "02",
    title: "Specification clarity",
    copy: "We confirm the product basis before treating a marketplace reference as a real quotation.",
  },
  {
    number: "03",
    title: "Authorised branding",
    copy: "OEM artwork must be buyer-owned or authorised, with the final version approved before production.",
  },
  {
    number: "04",
    title: "Practical coordination",
    copy: "Packing, mixed orders and shipment details are planned around the actual product and route.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero about-hero">
        <div className="site-shell page-hero-grid">
          <div>
            <p className="eyebrow">ABOUT FEITELI</p>
            <h1>A compact export team with a focused product range.</h1>
            <p>
              FEITELI connects overseas buyers with configurable free weights,
              benches, racks and bars from Ningjin’s fitness-equipment supply
              cluster.
            </p>
          </div>
          <div className="about-hero-statement">
            <span>OUR ROLE</span>
            <strong>
              Select.
              <br />
              Configure.
              <br />
              Coordinate.
            </strong>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-shell about-story-grid">
          <SectionHeading
            eyebrow="01 / HOW WE WORK"
            title="Small enough to stay close to every enquiry."
          />
          <div className="about-story-copy">
            <p className="large-copy">
              FEITELI is not presented as a giant manufacturer. We work as an
              export and supply-coordination partner, helping buyers turn a
              broad factory market into a clear product shortlist and RFQ.
            </p>
            <p>
              Our starting range covers the core of a commercial free-weight
              floor: dumbbells, plates, kettlebells, fixed barbells, benches,
              storage and Olympic bars. Product construction and manufacturing
              partner can vary by order, so the final quotation confirms the
              responsible specification.
            </p>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="site-shell">
          <SectionHeading
            eyebrow="02 / WORKING PRINCIPLES"
            title="Four habits behind a better export order."
          />
          <div className="principle-grid">
            {principles.map((principle) => (
              <article key={principle.number}>
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cluster-section">
        <div className="site-shell cluster-grid">
          <div className="cluster-code" aria-hidden="true">
            37°39′N
            <br />
            116°48′E
          </div>
          <div>
            <p className="eyebrow">03 / NINGJIN, SHANDONG</p>
            <h2>Close to the products we sell.</h2>
            <p>
              Ningjin’s dense supplier network gives buyers access to multiple
              constructions, finishes and price levels. Our job is to make the
              comparison useful—and keep the chosen specification clear.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
