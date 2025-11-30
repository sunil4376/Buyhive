import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import React from "react";

export default function CartButton() {
  const { cart } = useCart();

  if (cart.length === 0) return null;

  return (
    <Link
      to="/cart"
      className="
        fixed right-5 z-[9999]
        bg-blue-500 text-white px-4 py-3 rounded-full shadow-lg
        flex items-center gap-2 hover:bg-blue-600 transition-all

        bottom-6 md:bottom-6
      "
    >
      🛒
      <span className="bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
        {cart.length}
      </span>
    </Link>
  );
}
