"use client";
import FAQ from "@/Components/Ui/Faq/Faq";
import { useState } from "react";
const ServiceDetailsPageFaq = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <section className=" py-5 md:py-10 lg:py-20 bg-white my-10">
      <div className=" flex flex-col gap-3 mx-auto p-4 space-y-2 text-center lg:w-5xl">
        <h2 className=" mb-16">Got Questions? We're Here to Help!</h2>
      </div>
      <div className="container flex flex-col gap-5">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b border-gray-200 pb-2 ">
            <FAQ
              index={index}
              faq={faq}
              setOpenIndex={setOpenIndex}
              openIndex={openIndex}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceDetailsPageFaq;
