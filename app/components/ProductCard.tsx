import Link from "next/link";
import type { Product } from "../data/products";

export function ProductCard({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  return (
    <article className={`product-card${compact ? " product-card-compact" : ""}`}>
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-category">{product.category}</span>
        <span className="product-number">
          No. {product.catalogNumber}
        </span>
      </div>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <dl className="product-specs">
          <div>
            <dt>Range</dt>
            <dd>{product.range}</dd>
          </div>
          <div>
            <dt>Material</dt>
            <dd>{product.materials}</dd>
          </div>
        </dl>
        {!compact ? <p>{product.summary}</p> : null}
        <Link href="/contact#inquiry" className="text-link">
          Request this product <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
