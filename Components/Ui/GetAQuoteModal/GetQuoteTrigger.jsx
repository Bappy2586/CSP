"use client";
import { useState } from "react";
import { GrBlockQuote } from "react-icons/gr";

const QuoteTrigger = () => {
  const [quoteHover, setQuoteHover] = useState(false);

  return (
    <div
      className="flex items-center gap-2 transition-all duration-300 delay-100 hover:bg-[#d331e6] text-[#d331e6] hover:text-white rounded-md border border-[#d331e6] cursor-pointer"
      onClick={() => document.getElementById("quoteModal")?.showModal()}
      onMouseEnter={() => setQuoteHover(true)}
      onMouseLeave={() => setQuoteHover(false)}
    >
      <p
        className={`border rounded-md border-[#d331e6] p-1 ${
          quoteHover ? "border-white transition-all duration-300 delay-100" : ""
        }`}
      >
        <GrBlockQuote className="text-2xl md:text-3xl" />
      </p>
      <p className="pe-2 text-sm flex gap-1">
        <span className="hidden md:block">Get</span>Quote
      </p>
    </div>
  );
};

export default QuoteTrigger;
