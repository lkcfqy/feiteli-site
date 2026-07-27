"use client";

import { useMemo, useState } from "react";
import {
  productCategories,
  products,
  type ProductCategory,
} from "../data/products";
import { ProductCard } from "./ProductCard";

type Filter = "All products" | ProductCategory;

export function ProductExplorer() {
  const [filter, setFilter] = useState<Filter>("All products");
  const filters: Filter[] = ["All products", ...productCategories];

  const visibleProducts = useMemo(
    () =>
      filter === "All products"
        ? products
        : products.filter((product) => product.category === filter),
    [filter],
  );

  return (
    <>
      <div className="product-filters" aria-label="Filter product categories">
        {filters.map((item) => (
          <button
            className={filter === item ? "is-active" : ""}
            type="button"
            key={item}
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="filter-count" aria-live="polite">
        Showing {visibleProducts.length} product
        {visibleProducts.length === 1 ? "" : "s"}
      </p>
      <div className="product-grid">
        {visibleProducts.map((product) => (
          <ProductCard product={product} key={product.slug} />
        ))}
      </div>
    </>
  );
}
