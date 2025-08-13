"use client";
import FAQ from "@/Components/Ui/Faq/Faq";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

const FaqPricing = () => {
  const searchParams = useSearchParams();
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "When will my card be charged?",
      answer:
        "Your card will be charged based on your billing cycle and usage.",
    },
    {
      question: "Am I charged when I enter my credit card?",
      answer:
        "No, we do not charge your card upon entry. However, a temporary pre-authorization may be sent to your bank to verify your payment method.",
    },
    {
      question: "Why am I billed for powered-off servers?",
      answer:
        "Even when powered off, servers still consume storage and reserved resources, which incur charges.",
    },
    {
      question:
        "Will I be charged for a full month if I use my server for less than a month?",
      answer:
        "No, charges are based on actual usage. You only pay for the time your server is active.",
    },
    {
      question: "Can I pay in advance for my resources?",
      answer: "Yes, we offer prepayment options for added flexibility.",
    },
    {
      question: "What forms of payment do you accept?",
      answer:
        "We accept Visa and Mastercard (both debit and credit). For additional payment options, including wire transfers and purchase orders, please contact our support team.",
    },
    {
      question: "Do you accept Mobile Banking?",
      answer:
        "Yes, we support mobile banking options, including bKash and Nagad. For more details, please contact our support team",
    },
  ];

  return (
    <section id="faq" className="py-5 md:py-10 lg:py-20 bg-white my-10">
      <div className="flex flex-col gap-3 mx-auto p-4 space-y-2 text-center lg:w-5xl">
        <h2 className="mb-16">Got Questions? We're Here to Help!</h2>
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

export default FaqPricing;
