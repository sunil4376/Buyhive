import React from "react";

export default function Hero() {
  return (
    <section className="bg-[var(--bg)] text-[var(--text)] px-6 py-24 bg-gradient-to-r from-[#12141d] to-[#1a1f2c] text-center">
     <h1
  className="
    text-3xl sm:text-4xl md:text-6xl lg:text-7xl
    font-extrabold mb-5 leading-snug tracking-wide px-2
  "
>
  Shop Smart
  <span className="block">
    • Shop <span className="text-[#3ae6ff]">Premium</span>
  </span>
</h1>

      <p className="text-sm sm:text-base md:text-lg opacity-75 max-w-xl mx-auto px-3">
        A single destination for fashion, beauty, electronics & more at unbeatable prices.
      </p>

      <button className="mt-10 px-8 py-3 sm:px-10 sm:py-4 bg-[#3ae6ff] text-black font-bold rounded-full text-base sm:text-lg hover:scale-105 transition">
        Start Shopping
      </button>
    </section>
  );
}
