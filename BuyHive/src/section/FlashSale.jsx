import React from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

export default function FlashSale() {
  const flashSale = products.filter((p) => p.tag === "flash");

  return (
    <section className="max-w-site mx-auto px-6 py-16 bg-gradient-to-r from-[#fff7c2] to-[#ffe8a3] rounded-2xl mt-14 shadow-md border border-yellow-300">
      
      {/* Heading + Limited Time */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center items-center text-center sm:text-left mb-10 gap-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-[#ff7a00] to-[#ff0059] bg-clip-text text-transparent">
          ⚡ Flash Sale
        </h2>

        <p className="text-[#ff0059] font-bold animate-pulse text-base sm:text-lg">
          Limited Time ⏱ Hurry Up!
        </p>
      </div>

      {/* Flash Sale Products */}
      {flashSale.length === 0 ? (
        <p className="text-gray-700 text-center text-lg">
          No flash sale products right now
        </p>
      ) : (
        <div className="grid gap-7 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {flashSale.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
