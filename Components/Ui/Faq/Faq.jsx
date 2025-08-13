"use client";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { useRef, useEffect } from "react";

const FAQ = ({ faq, index, setOpenIndex, openIndex }) => {
  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleMouseLeave = (index) => {
    if (openIndex === index) {
      setTimeout(() => {
        setOpenIndex(null);
      }, 300);
    }
  };

  const contentRef = useRef(null);

  useEffect(() => {
    // Dynamically set max-height based on content height when open
    if (openIndex === index && contentRef.current) {
      contentRef.current.style.maxHeight = `${contentRef.current.scrollHeight}px`;
    } else if (contentRef.current) {
      contentRef.current.style.maxHeight = "0px";
    }
  }, [openIndex, index]);

  return (
    <div className="bg-white px-4 md:px-0 py-2 ">
      <div
        className="flex justify-between items-center cursor-pointer py-3 text-lg font-medium hover:text-primary transition-all duration-500 ease-in-out"
        onClick={() => toggleAnswer(index)}
      >
        <span>{faq.question}</span>
        <div className="transform transition-transform duration-500">
          {openIndex === index ? (
            <FaMinus className="w-5 h-5 transition-all duration-500 ease-in-out" />
          ) : (
            <FaPlus className="w-5 h-5 transition-all duration-500 ease-in-out" />
          )}
        </div>
      </div>
      <div
        ref={contentRef}
        onMouseLeave={() => handleMouseLeave(index)}
        className="overflow-hidden transition-all duration-500 ease-in-out"
        style={{
          opacity: openIndex === index ? 1 : 0,
          transition: "max-height 500ms ease-in-out, opacity 500ms ease-in-out",
        }}
      >
        <div className="py-2 pl-4 pr-6">{faq.answer}</div>
      </div>
    </div>
  );
};

export default FAQ;