"use client";

import FAQ from "@/Components/Ui/Faq/Faq";
import { useState } from "react";

const FaqSolution = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "When will I be charged for my card?",
      answer:
        "Charges will be applied based on your billing cycle or at the time of purchase. You’ll receive an email notification when your payment is processed.",
    },
    {
      question: "Am I charged for servers that are powered off?",
      answer:
        "No, you will only be charged for resources that are actively running. Powered-off servers won’t incur usage fees, but storage fees may apply.",
    },
    {
      question:
        "Will I be charged for a full month if I use my server for less than 30 days?",
      answer:
        "No, you are billed for actual usage. If your server is used for less than a month, you will only be charged for the days it was active.",
    },
    {
      question: "Can I pay for my resources in advance?",
      answer:
        "Yes, we offer advance payment options. Contact us to arrange prepaid plans.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept various payment methods, including credit/debit cards, PayPal, and bank transfers. For more details, visit our payment page.",
    },
    {
      question: "What’s the cost of the Marketplace 1-Click Apps?",
      answer:
        "The pricing for Marketplace 1-Click Apps varies based on the app you choose. You can check the specific app pricing on its dedicated page.",
    },
  ];

  return (
    <section className=" py-5 md:py-10 lg:py-20 bg-white my-10">
      <div className=" flex flex-col gap-3 mx-auto p-4 space-y-2 text-center lg:w-5xl">
        <h2 className=" mb-16 ">Got Questions? We're Here to Help!</h2>
      </div>
      <div className="container flex flex-col gap-5">
        {faqs.map((faq, index) => (
          <div key={index} className="border-b border-gray-200 pb-2">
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

export default FaqSolution;
