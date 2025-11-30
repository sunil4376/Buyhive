import { Link } from "react-router-dom";
import { useState } from "react";
import React from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-[#0b0f19]/80 border-b border-white/10">

      <div className="max-width px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-3xl font-extrabold">
          <span className="text-[#3ae6ff]">Buy</span>Hive
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-[15px] font-semibold">
          <Link to="/" className="hover:text-[#3ae6ff]">Home</Link>
          <Link to="/products" className="hover:text-[#3ae6ff]">Shop</Link>
          <Link to="/cart" className="hover:text-[#3ae6ff]">Cart</Link>
        </nav>

        {/* Hamburger (Mobile Only) */}
        <button
          className="md:hidden flex flex-col gap-[6px]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`w-7 h-[3px] bg-white transition ${
              menuOpen ? "rotate-45 translate-y-[9px]" : ""
            }`}
          ></span>
          <span
            className={`w-7 h-[3px] bg-white transition ${
              menuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`w-7 h-[3px] bg-white transition ${
              menuOpen ? "-rotate-45 -translate-y-[9px]" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`md:hidden transition-all bg-black/70 backdrop-blur-xl 
        ${menuOpen ? "max-h-40" : "max-h-0"} overflow-hidden`}
      >
        <nav className="flex flex-col px-6 py-3 gap-5 text-[17px] font-semibold">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/products" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link to="/cart" onClick={() => setMenuOpen(false)}>Cart</Link>
        </nav>
      </div>
    </header>
  );
}
