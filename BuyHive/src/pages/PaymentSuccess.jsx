import React from "react";

export default function PaymentSuccess() {
  return (
    <div className="h-[60vh] flex flex-col justify-center items-center gap-4 bg-[var(--bg)] text-[var(--text)]">
      <h2 className="text-3xl font-bold text-green-400">Payment Successful 🎉</h2>
      <p className="opacity-70">Your order has been placed successfully.</p>
    </div>
  );
}
