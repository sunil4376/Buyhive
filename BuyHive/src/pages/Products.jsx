import products from "../data/products";
import ProductCard from "../components/ProductCard";
import BackButton from "../components/BackButton";   // 🔥 Back Button import
import React from "react";

export default function Products() {
  return (
    <>
      {/* 🔙 Mobile Back Button (Home page par redirect karega) */}
      <BackButton />

      <section className="max-width px-6 py-16 bg-[var(--bg)] text-[var(--text)]">
        <h2 className="text-3xl font-bold mb-10 text-center">All Products</h2>

        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
