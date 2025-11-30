import React from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

export default function Trending() {
  const trending = products.filter((p) => p.tag === "trending");

  return (
    <section className="max-w-site mx-auto px-6 py-16">
      <h2 className="text-3xl font-extrabold mb-10 text-center bg-gradient-to-r from-[#6b4bff] to-[#00d9ff] bg-clip-text text-transparent">
        🔥 Trending Now
      </h2>

      {trending.length === 0 ? (
        <p className="text-center text-[var(--text-light)] text-lg">
          No trending products available
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {trending.map((product, index) => (
            <ProductCard key={`${product.id}-${index}`} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
