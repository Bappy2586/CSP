"use client";

import IndustrySpecificCard from "@/Components/Ui/IndustrySpecificCard/IndustrySpecificCard";
import advertising from "../../../assets/images/Solution/Industry-Specific/advertising.png";
import automotive from "../../../assets/images/Solution/Industry-Specific/automotive.png";
import consumer from "../../../assets/images/Solution/Industry-Specific/consumer.png";
import education from "../../../assets/images/Solution/Industry-Specific/education.png";
import energy from "../../../assets/images/Solution/Industry-Specific/energy.png";
import financial from "../../../assets/images/Solution/Industry-Specific/financial.png";
import gaming from "../../../assets/images/Solution/Industry-Specific/gaming.png";
import government from "../../../assets/images/Solution/Industry-Specific/government.png";
import healthcare from "../../../assets/images/Solution/Industry-Specific/healthcare.png";
import industrial from "../../../assets/images/Solution/Industry-Specific/industrial.png";
import manufacturing from "../../../assets/images/Solution/Industry-Specific/manufacturing.png";
import media from "../../../assets/images/Solution/Industry-Specific/media.png";
import nonprofit from "../../../assets/images/Solution/Industry-Specific/nonprofit.png";
import power from "../../../assets/images/Solution/Industry-Specific/power.png";
import retail from "../../../assets/images/Solution/Industry-Specific/retail.png";
import semiconductor from "../../../assets/images/Solution/Industry-Specific/semiconductor.png";
import sports from "../../../assets/images/Solution/Industry-Specific/sports.png";
import sustainability from "../../../assets/images/Solution/Industry-Specific/sustainability.png";
import telecommunication from "../../../assets/images/Solution/Industry-Specific/telecommunication.png";
import travel from "../../../assets/images/Solution/Industry-Specific/travel.png";

const IndustrySpecific = () => {
  const IndustrySpecificData = [
    {
      id: 1,
      title: "Advertising and Marketing",
      img: advertising,
      description: "Scalable campaigns with data-driven insights.",
    },
    {
      id: 2,
      title: "Automotive",
      img: automotive,
      description: "Smart manufacturing and connected vehicles.",
    },
    {
      id: 3,
      title: "Consumer Packaged Goods",
      img: consumer,
      description: "Real-time analytics for supply chains",
    },
    {
      id: 4,
      title: "Education",
      img: education,
      description: "Secure cloud for digital learning.",
    },
    {
      id: 5,
      title: "Energy and Utilities",
      img: energy,
      description: "Grid optimization with AI insights",
    },
    {
      id: 6,
      title: "Financial Services",
      img: financial,
      description: "Secure transactions with cloud automation.",
    },
    {
      id: 7,
      title: "Gaming Industry",
      img: gaming,
      description: "High-performance gaming with low latency.",
    },
    {
      id: 8,
      title: "Government",
      img: government,
      description: "Secure cloud for public services.",
    },

    {
      id: 9,
      title: "Healthcare and Life Sciences",
      img: healthcare,
      description: "AI-powered diagnostics and data security.",
    },

    {
      id: 10,
      title: "Industrial Sector",
      img: industrial,
      description: "IoT-driven automation and efficiency.",
    },
    {
      id: 11,
      title: "Manufacturing",
      img: manufacturing,
      description: "Smart factories with real-time monitoring.",
    },
    {
      id: 12,
      title: "Media and Entertainment",
      img: media,
      description: "Seamless content delivery at scale.",
    },
    {
      id: 13,
      title: "Nonprofit Organizations",
      img: nonprofit,
      description: "Cloud solutions for social impact.",
    },
    {
      id: 14,
      title: "Power and Utilities",
      img: power,
      description: "Smart grid and energy management.",
    },
    {
      id: 15,
      title: "Retail",
      img: retail,
      description: "Personalized shopping with cloud analytics.",
    },
    {
      id: 16,
      title: "Semiconductor Industry",
      img: semiconductor,
      description: "Scalable design and production tools.",
    },
    {
      id: 17,
      title: "Sports",
      img: sports,
      description: "Real-time data for fan engagement.",
    },
    {
      id: 18,
      title: "Sustainability Initiatives",
      img: sustainability,
      description: "Green cloud for eco-friendly solutions.",
    },
    {
      id: 19,
      title: "Telecommunications",
      img: telecommunication,
      description: "5G-powered connectivity and cloud security.",
    },
    {
      id: 19,
      title: "Travel and Hospitality",
      img: travel,
      description: "AI-driven customer experiences at scale.",
    },
  ];

  return (
    <section className="py-10 lg:py-20 bg-[#f0feff] ">
      <div className=" flex flex-col gap-3 mx-auto p-4 space-y-2 text-center lg:w-5xl">
        <p>Scalable Solutions</p>
        <h2>Industry-Specific Cloud Solutions for Businesses</h2>
      </div>
      <div className="container grid justify-center gap-4 md:gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 my-10 px-2 lg:px-0">
        {IndustrySpecificData.map((data, index) => (
          <div key={index}>
            <IndustrySpecificCard data={data} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default IndustrySpecific;
