"use client";

import FAQ from "@/Components/Ui/Faq/Faq";
import { useState } from "react";

const FaqService = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What types of assets can I manage?",
      answer:
        "You can manage IT equipment, software licenses, cloud resources, and more.",
    },
    {
      question: "Can workflows be customized for my business?",
      answer: "Absolutely, you can create workflows that fit your exact needs.",
    },
    {
      question: "How does asset tracking work?",
      answer:
        "We provide dashboards and reports that show where your assets are and how they’re used.",
    },
    {
      question: "Can I automate approvals and tasks?",
      answer: "Yes, you can automate routine steps to speed up your processes.",
    },
    {
      question: "Is this service good for remote teams?",
      answer:
        "Definitely. Teams can collaborate and manage workflows from anywhere.",
    },
    {
      question: "How secure is my asset and workflow data?",
      answer:
        "We use strong encryption and access control to keep everything safe.",
    },
  ];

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

export default FaqService;
