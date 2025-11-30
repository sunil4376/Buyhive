import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[var(--bg)] text-[var(--text)] bg-[#12141d] border-t border-white/10 mt-20">
      <div className="max-width px-6 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold">Join the Hive Community 🐝</h2>
        <p className="opacity-70 max-w-xl mx-auto">
          Subscribe for exclusive deals, limited edition drops & new arrivals.
        </p>
        <input
          type="email"
          placeholder="Enter email"
          className="px-5 py-3 rounded-full bg-[#1b1e29] outline-none w-72 text-center"
        />
        <p className="text-sm opacity-60 pt-6">
          © {new Date().getFullYear()} BuyHive – Premium Shopping Platform
        </p>
      </div>
    </footer>
  );
}
