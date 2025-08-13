"use client";

import FAQ from "@/Components/Ui/Faq/Faq";
import { useState } from "react";

const FaqProducts = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      id: 1,
      question:
        "What types of workloads can I run with your cloud computing services?",
      answer:
        "Our cloud computing solutions are designed to handle a wide range of workloads, from general applications to complex, resource-intensive tasks like machine learning and big data processing.",
    },
    {
      id: 2,
      question: "How secure is my data stored in your cloud?",
      answer:
        "We offer highly secure cloud storage with encryption, backups, and compliance with industry standards to protect your data at all times.",
    },
    {
      id: 3,
      question: "How can I start building AI models on your platform?",
      answer:
        "You can quickly get started with our easy-to-use tools and services for training, deploying, and managing machine learning models, all integrated with our scalable cloud infrastructure.",
    },
    {
      id: 4,
      question: "Can I migrate my existing databases to your cloud?",
      answer:
        "Yes, we provide seamless migration tools to help you move your existing databases to our cloud platform with minimal downtime and no data loss.",
    },
    {
      id: 5,
      question:
        "What kind of network performance can I expect from your services?",
      answer:
        "We accept various payment methods, including credit/debit cards, PayPal, and bank transfers. For more details, visit our payment page.",
    },
    {
      id: 6,
      question: "How do you protect my data from unauthorized access?",
      answer:
        "We use a variety of security measures, including encryption, identity access management (IAM), and DDoS protection, to safeguard your data and applications from threats. ",
    },
    {
      id: 7,
      question: "How do I migrate my applications to your cloud?",
      answer:
        "Our cloud migration tools make it easy to transfer applications and data to the cloud with minimal downtime and disruption, while ensuring a smooth transition to the cloud environment.",
    },
    {
      id: 8,
      question:
        "HHow do your developer tools help streamline my development process?",
      answer:
        "Our developer tools automate processes like CI/CD pipelines, API management, and more, enabling faster and more efficient development cycles, helping you deliver products quicker.",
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

export default FaqProducts;
