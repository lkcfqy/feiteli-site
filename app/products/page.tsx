import type { Metadata } from "next";
import { CtaBand } from "../components/CtaBand";
import { ProductExplorer } from "../components/ProductExplorer";
import { products } from "../data/products";

export const metadata: Metadata = {
  title: "Complete Product Catalogue",
  description:
    "Browse all current FEITELI dumbbells, plates, kettlebells, fixed barbells, benches, racks, Olympic bars and compact cardio products.",
};

export default function ProductsPage() {
  return (
    <main>
      <section className="page-hero page-hero-products">
        <div className="site-shell page-hero-grid">
          <div>
            <p className="eyebrow">FEITELI / COMPLETE PRODUCT CATALOGUE</p>
            <h1>The full current range, in one place.</h1>
            <p>
              Search all {products.length} products currently offered through
              FEITELI, then send the catalogue number, quantity, finish, logo
              and destination for a project-specific quotation.
            </p>
          </div>
          <div className="page-hero-card">
            <span>CURRENT CATALOGUE</span>
            <p>{products.length} products across seven buying categories</p>
          </div>
        </div>
      </section>
      <section className="section products-page-section">
        <div className="site-shell">
          <div className="product-disclaimer">
            <strong>Factory catalogue note</strong>
            <p>
              Product photos and names reflect current factory moulds and
              available configurations. Final marking, logo, material, weight
              range, packing and commercial terms are confirmed in the
              quotation.
            </p>
          </div>
          <ProductExplorer />
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
