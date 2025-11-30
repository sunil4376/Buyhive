import React from "react";

const cats = [
  "Men Wear",
  "Women Wear",
  "Kids Wear",
  "Face Care & Skin Care",
  "Electronics",
//   "Home & Kitchen",
  "Footwear"
];

export default function Categories() {
  const handleCategoryClick = (category) => {
    const section = document.getElementById(`category-${category.replace(/\s/g, "-")}`);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="max-width px-6 mt-8 bg-[var(--bg)] text-[var(--text)] sticky top-0 z-50">
      <h2 className="text-3xl font-bold text-center mb-6">Browse Categories</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 bg-[var(--bg)] p-4 rounded-xl shadow-md">
        {cats.map((c, i) => (
          <div
            key={i}
            onClick={() => handleCategoryClick(c)}
            className="cursor-pointer bg-[#1a1c24] p-4 md:p-6 rounded-xl text-center hover:border-[#3ae6ff] border border-transparent hover:scale-105 transition"
          >
            {c}
          </div>
        ))}
      </div>
    </section>
  );
}
