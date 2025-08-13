// components/QuoteButton.tsx
"use client";

import React from "react";

const QuoteButton = ({ QuoteButtonText }) => {
  const openQuoteModal = () => {
    const modal =
      document.getElementById("quoteModal") ||
      document.querySelector("#quoteModal");
    // Check if modal exists and is not null
    if (modal) modal.showModal();
  };

  return (
    <button
      onClick={openQuoteModal}
      className="bg-white font-semibold text-md uppercase p-3 border border-primary text-[#d331e6] hover:text-white hover:bg-primary transition duration-200 delay-75 ease-in-out"
    >
      {QuoteButtonText || "Get a Quote"}
    </button>
  );
};

export default QuoteButton;
