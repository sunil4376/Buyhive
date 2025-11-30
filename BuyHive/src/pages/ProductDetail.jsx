import React, { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import BackButton from "../components/BackButton";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id == id);
  const { addToCart } = useCart();
  const swipeTriggered = useRef(false); // ✅ flag to prevent multiple back

  // If product not found
  if (!product) {
    return (
      <h2 className="text-center text-2xl py-20">❌ Product Not Found</h2>
    );
  }

  const title = product.title || product.name;
  const description = product.description || product.desc || "No description available.";

  useEffect(() => {
    let startX = 0;

    const handleTouchStart = (e) => {
      startX = e.touches[0].clientX;
      swipeTriggered.current = false; // reset on new touch
    };

    const handleTouchEnd = (e) => {
      const endX = e.changedTouches[0].clientX;
      const diff = endX - startX;

      // Right swipe (>70px) AND only if not triggered yet
      if (diff > 70 && !swipeTriggered.current) {
        swipeTriggered.current = true;
        window.history.back();
      }
    };

    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  return (
    <>
      <BackButton />

      <div className="max-w-site mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
        {/* IMAGE */}
        <img
          src={product.image}
          className="rounded-xl w-full max-h-[500px] object-cover"
        />

        {/* DETAILS */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{title}</h1>
          <p className="opacity-80 leading-7 mb-6">{description}</p>
          <p className="text-[#3ae6ff] font-bold text-3xl mb-8">₹{product.price}</p>

          <button
            onClick={() => addToCart(product)}
            className="px-10 py-4 bg-[#3ae6ff] hover:bg-[#18cfee] transition text-black font-bold rounded-lg"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
}
