import { Link } from "react-router-dom";
import React from "react";

export default function Checkout() {
  return (
    <div className="max-width px-6 py-20 space-y-6 bg-[var(--bg)] text-[var(--text)]">
      <h2 className="text-3xl font-bold text-center mb-8">Checkout</h2>

      <input className="w-full bg-[#1a1c24] p-4 rounded-lg" placeholder="Full Name" />
      <input className="w-full bg-[#1a1c24] p-4 rounded-lg" placeholder="Address" />
      <input className="w-full bg-[#1a1c24] p-4 rounded-lg" placeholder="Phone Number" />

      <Link
        to="/success"
        className="block text-center mt-6 px-10 py-4 bg-[#3ae6ff] text-black rounded-lg font-bold"
      >
        Pay Now
      </Link>
    </div>
  );
}
