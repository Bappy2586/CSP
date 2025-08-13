"use client";
import Loading from "@/app/loading";
import Image from "next/image";
import { useState } from "react";
import AWS from "../../../assets/images/Products/Cost/AWS.png";
import Azure from "../../../assets/images/Products/Cost/Azure.png";
import GCP from "../../../assets/images/Products/Cost/GCP.png";
import Macdora from "../../../assets/images/Products/Cost/Macdora.png";

const CloudCost = () => {
  const [selectedCPU, setSelectedCPU] = useState(2);
  const cpus = [2, 4, 8];

  const plans = [
    {
      id: 1,
      cpu: 2,
      memory: "4 GiB Memory",
      storage: "80 GiB Storage",
      bandwidth: "1,000 GiB Bandwidth",
      provider: "Macdora",
      logo: Macdora,
      price: 18.0,
      description: "Includes bandwidth",
    },
    {
      id: 2,
      cpu: 2,
      memory: "4 GiB Memory",
      storage: "80 GiB Storage",
      bandwidth: "1,000 GiB Bandwidth",
      provider: "AWS",
      logo: AWS,
      price: 18.0,
      description: "Includes bandwidth",
    },

    {
      id: 3,
      cpu: 2,
      memory: "8 GiB Memory",
      storage: "160 GiB Storage",
      bandwidth: "2,000 GiB Bandwidth",
      provider: "GCP",
      logo: GCP,
      price: 18.0,
      description: "Includes bandwidth",
    },

    {
      id: 4,
      cpu: 2,
      memory: "4 GiB Memory",
      storage: "80 GiB Storage",
      bandwidth: "1,000 GiB Bandwidth",
      provider: "Azure",
      logo: Azure,
      price: 18.0,
      description: "Includes bandwidth",
    },

    {
      id: 5,
      cpu: 4,
      memory: "4 GiB Memory",
      storage: "80 GiB Storage",
      bandwidth: "1,000 GiB Bandwidth",
      provider: "Macdora",
      logo: Macdora,
      price: 28.0,
      description: "Includes bandwidth",
    },
    {
      id: 6,
      cpu: 4,
      memory: "4 GiB Memory",
      storage: "80 GiB Storage",
      bandwidth: "1,000 GiB Bandwidth",
      provider: "AWS",
      logo: AWS,
      price: 28.0,
      description: "Includes bandwidth",
    },

    {
      id: 7,
      cpu: 4,
      memory: "8 GiB Memory",
      storage: "160 GiB Storage",
      bandwidth: "2,000 GiB Bandwidth",
      provider: "GCP",
      logo: GCP,
      price: 28.0,
      description: "Includes bandwidth",
    },

    {
      id: 8,
      cpu: 4,
      memory: "4 GiB Memory",
      storage: "80 GiB Storage",
      bandwidth: "1,000 GiB Bandwidth",
      provider: "Azure",
      logo: Azure,
      price: 28.0,
      description: "Includes bandwidth",
    },

    {
      id: 9,
      cpu: 8,
      memory: "4 GiB Memory",
      storage: "80 GiB Storage",
      bandwidth: "1,000 GiB Bandwidth",
      provider: "Macdora",
      logo: Macdora,
      price: 38.0,
      description: "Includes bandwidth",
    },
    {
      id: 10,
      cpu: 8,
      memory: "4 GiB Memory",
      storage: "80 GiB Storage",
      bandwidth: "1,000 GiB Bandwidth",
      provider: "AWS",
      logo: AWS,
      price: 38.0,
      description: "Includes bandwidth",
    },

    {
      id: 11,
      cpu: 8,
      memory: "8 GiB Memory",
      storage: "160 GiB Storage",
      bandwidth: "2,000 GiB Bandwidth",
      provider: "GCP",
      logo: GCP,
      price: 38.0,
      description: "Includes bandwidth",
    },

    {
      id: 12,
      cpu: 8,
      memory: "4 GiB Memory",
      storage: "80 GiB Storage",
      bandwidth: "1,000 GiB Bandwidth",
      provider: "Azure",
      logo: Azure,
      price: 38.0,
      description: "Includes bandwidth",
    },
  ];

  const filteredPlans = plans.filter((plan) => plan.cpu === selectedCPU);

  return (
    <section className="py-5 md:py-10 lg:py-20 bg-[#f1fbfd] ">
      <div className=" flex flex-col gap-3 mx-auto p-4 space-y-2 pt-5  lg:pt-14 text-center lg:w-5xl">
        <h2>Say Goodbye to High Cloud Costs</h2>
      </div>
      <div className="container  my-10 px-2 rounded-md   ">
        <div className="bg-[#9ae9f0] p-6 rounded-t-xl 2xl:w-6xl mx-auto shadow-[0px_-4px_35px_19px_rgba(0,0,0,0.1)] ">
          <div className="py-4">
            <h1 className="text-primary mb-2">
              Affordable Virtual Machine Pricing
            </h1>
            <p className="text-lg ">
              Get clear, predictable pricing with our all-in-one packages and
              start saving today. Compare and choose the best value options,
              based on top cloud providers like AWS, GCP, and Azure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center justify-center mt-10">
            {cpus.map((cpu, i) => (
              <button
                key={i}
                onClick={() => setSelectedCPU(cpu)}
                className={`py-3 rounded cursor-pointer ${
                  selectedCPU === cpu
                    ? "bg-gray-200 transition-all duration-100 border border-white"
                    : "bg-white border border-white"
                }`}
              >
                {cpu} CPUs
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-1 lg:p-6 rounded-b-xl 2xl:w-6xl mx-auto  shadow-[0px_-4px_35px_19px_rgba(0,0,0,0.1)]">
          <div className="bg-gray-200 md:p-5 text-center rounded-md">
            <div className="text-sm md:text-base text-gray-600 flex justify-center items-center gap-4 ">
              <p>4 GiB Memory</p> | <p> 80 GiB Storage</p> |
              <p>1,000 GiB Bandwidth</p>
            </div>
          </div>

          {filteredPlans.length > 0 ? (
            filteredPlans.map((plan, i) => (
              <div
                key={i}
                className="flex justify-between items-center border-b border-gray-400 py-8 lg:px-5"
              >
                <div className="flex items-center space-x-10 h-12 w-12">
                  <Image
                    src={plan?.logo}
                    alt={plan.provider}
                    className=" object-cover"
                  />
                  <span className="text-xl md:text-2xl font-semibold">
                    {plan.provider}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <p
                    className={`text-2xl md:text-4xl  ${
                      i === 0
                        ? "text-accent font-semibold"
                        : "text-gray-800 font-medium"
                    }`}
                  >
                    ${plan?.price}
                  </p>
                  <p className="text-sm md:text-base">{plan?.description}</p>
                </div>
              </div>
            ))
          ) : (
            <Loading />
          )}
        </div>
      </div>
    </section>
  );
};

export default CloudCost;
