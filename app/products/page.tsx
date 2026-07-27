import type { Metadata } from "next";
import { CtaBand } from "../components/CtaBand";
import { ProductExplorer } from "../components/ProductExplorer";

export const metadata: Metadata = {
  title: "Product Range",
  description:
    "Browse FEITELI dumbbells, plates, kettlebells, fixed barbells, benches, racks, Olympic bars and compact cardio options.",
};

export default function ProductsPage() {
  return (
    <main>
      <section className="page-hero page-hero-products">
        <div className="site-shell page-hero-grid">
          <div>
            <p className="eyebrow">FEITELI / PRODUCT RANGE</p>
            <h1>A focused range for commercial free-weight floors.</h1>
            <p>
              Browse the core configurations, then send the target weight
              range, finish, logo, packing and quantity for a project-specific
              quotation.
            </p>
          </div>
          <div className="page-hero-card">
            <span>AVAILABLE FINISHES</span>
            <p>Rubber · TPU · PEV · PVC · CPU · Painted · Electroplated</p>
          </div>
        </div>
      </section>
      <section className="section products-page-section">
        <div className="site-shell">
          <div className="product-disclaimer">
            <strong>Private-label policy</strong>
            <p>
              Product photos illustrate available styles. Only buyer-owned or
              authorised trademarks are accepted; final artwork and
              specifications are confirmed before production.
            </p>
          </div>
          <ProductExplorer />
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
