import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import BackButton from "../components/BackButton";
import React from "react";

export default function Cart() {
  const { cart, total, removeFromCart } = useCart();

  return (
    <>
      {/* 🔙 Mobile Back Button */}
      <BackButton />

      <div className="max-w-site mx-auto px-6 py-20 bg-[var(--bg)] text-[var(--text)]">
        <h2 className="text-3xl font-bold mb-10 text-center">Your Cart</h2>

        {cart.length === 0 ? (
          <p className="text-center opacity-70 text-lg">Your cart is empty</p>
        ) : (
          <>
            {/* 🔥 Sirf 8 items show — chahe cart me kitne bhi ho */}
            {cart.slice(0, 8).map((item) => (
              <div
                key={item.cartItemId}
                className="flex flex-col sm:flex-row justify-between items-center gap-6 py-4 border-b border-white/10"
              >
                {/* 🔥 Product Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-36 h-36 min-w-36 min-h-36 object-cover rounded-xl shadow-lg flex-shrink-0"
                />

                {/* 🔥 Product Name */}
                <span className="font-semibold w-full sm:w-1/2 text-center sm:text-left">
                  {item.title}
                </span>

                {/* 🔥 Product Price */}
                <span className="text-green-400 font-semibold text-lg w-full sm:w-1/4 text-center sm:text-right">
                  ₹{item.price}
                </span>

                {/* ❌ Remove Button */}
                <button
                  onClick={() => removeFromCart(item.cartItemId)}
                  className="text-red-500 font-semibold px-2 py-1 rounded hover:bg-red-100 hover:text-red-600 transition-colors"
                >
                  Remove
                </button>
              </div>
            ))}

            {/* 🟡 Total */}
            <h3 className="text-right font-bold text-2xl mt-10">
              Total: <span className="text-yellow-400">₹{total}</span>
            </h3>

            {/* 🛒 Checkout */}
            <Link
              to="/checkout"
              className="block mt-8 w-max ml-auto px-10 py-4 bg-[#3ae6ff] text-black rounded-lg font-bold hover:bg-[#32c1d6] transition-colors"
            >
              Checkout
            </Link>
          </>
        )}
      </div>
    </>
  );
}
