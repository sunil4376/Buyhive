import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import products from "../data/products";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { id, name, title, price, discount, image, images } = product;
  const [added, setAdded] = useState(false);

  const discountedPrice = discount ? price - (price * discount) / 100 : price;

  const handleAddToCart = () => {
    addToCart({ ...product, price: discountedPrice });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="relative bg-white rounded-xl shadow-lg p-4 flex flex-col items-center hover:scale-105 transition-transform duration-300">

      {/* 🔗 Click to go to product page */}
      <Link to={`/product/${id}`} className="flex flex-col items-center w-full">

        {/* Discount Badge */}
        {discount && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            {discount}% OFF
          </span>
        )}

        {/* Product Image */}
        {images ? (
          <picture>
            {images.webp && (
              <source
                srcSet={`${images.thumb}.webp 300w, ${images.small}.webp 600w, ${images.medium}.webp 1000w, ${images.large}.webp 1500w`}
                type="image/webp"
              />
            )}
            <source
              srcSet={`${images.thumb} 300w, ${images.small} 600w, ${images.medium} 1000w, ${images.large} 1500w`}
              type="image/jpeg"
            />
            <img
              src={images.medium || image}
              alt={name || title}
              className="w-32 h-32 object-contain mb-4"
              loading="lazy"
            />
          </picture>
        ) : (
          <img
            src={image}
            alt={name || title}
            className="w-32 h-32 object-contain mb-4"
            loading="lazy"
          />
        )}

        {/* Product Name */}
        <h3 className="text-lg font-semibold mb-2 text-center">
          {name || title}
        </h3>
      </Link>

      {/* Price Section */}
      {discount ? (
        <div className="flex items-center gap-2">
          <span className="text-gray-400 line-through">Rs.{price.toFixed(2)}</span>
          <span className="text-red-500 font-bold">Rs.{discountedPrice.toFixed(2)}</span>
        </div>
      ) : (
        <span className="text-gray-800 font-semibold">Rs.{price.toFixed(2)}</span>
      )}

      {/* 🛒 Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        className={`mt-4 rounded-full transition-all duration-300 font-semibold ${
          added
            ? "bg-green-500 text-white scale-75 px-4 py-2"
            : "bg-blue-500 text-white px-6 py-3 hover:scale-110"
        }`}
      >
        {added ? "✔ Added" : "Add to Cart"}
      </button>

      {/* Toast */}
      {added && (
        <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded text-sm shadow animate-bounce">
          Added!
        </div>
      )}
    </div>
  );
}
