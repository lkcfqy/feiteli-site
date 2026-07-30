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
  const [query, setQuery] = useState("");
  const filters: Filter[] = ["All products", ...productCategories];
  const normalizedQuery = query.trim().toLowerCase();

  const visibleProducts = useMemo(
    () => {
      const categoryProducts =
        filter === "All products"
          ? products
          : products.filter((product) => product.category === filter);

      if (!normalizedQuery) {
        return categoryProducts;
      }

      return categoryProducts.filter((product) =>
        [
          product.catalogNumber,
          product.name,
          product.category,
          product.range,
          product.materials,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery),
      );
    },
    [filter, normalizedQuery],
  );

  return (
    <>
      <div className="product-search-row">
        <label className="product-search">
          <span>Search the catalogue</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, number, material or range"
          />
        </label>
        <div className="catalogue-total">
          <span>Complete range</span>
          <strong>{products.length}</strong>
          <small>current products</small>
        </div>
      </div>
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
            <span>
              {item === "All products"
                ? products.length
                : products.filter((product) => product.category === item)
                    .length}
            </span>
          </button>
        ))}
      </div>
      <p className="filter-count" aria-live="polite">
        Showing {visibleProducts.length} of {products.length} product
        {visibleProducts.length === 1 ? "" : "s"}
      </p>
      {visibleProducts.length ? (
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <ProductCard product={product} key={product.slug} />
          ))}
        </div>
      ) : (
        <div className="product-empty">
          <strong>No matching products</strong>
          <p>Try a product name, catalogue number, material or another category.</p>
          <button
            type="button"
            onClick={() => {
              setFilter("All products");
              setQuery("");
            }}
          >
            Reset catalogue
          </button>
        </div>
      )}
    </>
  );
}
