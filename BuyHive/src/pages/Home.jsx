import React, { useRef } from "react";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Trending from "../section/Trending";
import FlashSale from "../section/FlashSale";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const categories = [
    "Men Wear",
    "Women Wear",
    "Kids Wear",
    "Face Care & Skin Care",
    "Electronics",
    "Footwear",
  ];

  const browseCategoriesRef = useRef(null);
  const scrollToCategories = () => {
    browseCategoriesRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="space-y-20 bg-[var(--bg)] text-[var(--text)]">
      <Hero />

      {/* Browse Categories */}
      <section ref={browseCategoriesRef}>
        <Categories scrollToCategories={scrollToCategories} />
      </section>

      <Trending />
      <FlashSale />

      {categories.map((cat) => (
        <section
          key={cat}
          id={`category-${cat.replace(/\s/g, "-")}`}
          className="max-w-site mx-auto px-6 py-16"
        >
          <h2 className="text-2xl font-bold mb-6">{cat}</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products
              .filter((p) => p.category === cat)
              .map((product ,index) => (
                <ProductCard key={`${product.id}-${index}`} product={product} />
              ))}
          </div>

          <button
            onClick={scrollToCategories}
            className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Back to Categories
          </button>
        </section>
      ))}
    </div>
  );
}
