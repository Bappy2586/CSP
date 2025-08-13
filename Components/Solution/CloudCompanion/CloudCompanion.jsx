"use client";
import CloudCompanionCard from "@/Components/Ui/CloudCompanionCard/CloudCompanionCard";
import ai from "../../../assets/images/Solution/cloud companion/AI image.png";
import backup from "../../../assets/images/Solution/cloud companion/Backup image.png";
import blockchain from "../../../assets/images/Solution/cloud companion/Blockchain.png";
import cloudMigration from "../../../assets/images/Solution/cloud companion/Cloud Migration.png";
import cloudOperation from "../../../assets/images/Solution/cloud companion/Cloud operation.png";
import content from "../../../assets/images/Solution/cloud companion/content delivery.png";
import data from "../../../assets/images/Solution/cloud companion/Data image.png";
import database from "../../../assets/images/Solution/cloud companion/database migration.png";
import devops from "../../../assets/images/Solution/cloud companion/devops.png";
import ecommerce from "../../../assets/images/Solution/cloud companion/ecommerce.png";
import front from "../../../assets/images/Solution/cloud companion/front and mobile.png";
import hybrid from "../../../assets/images/Solution/cloud companion/Hybrid.png";
import iot from "../../../assets/images/Solution/cloud companion/IoT.png";

import { useRef, useState } from "react";
import Slider from "react-slick";

const CloudCompanion = () => {
  const cloudCompanionData = [
    {
      id: 1,
      title: "Artificial Intelligence",
      img: ai,
      description: "AI-powered insights for smarter decisions.",
    },
    {
      id: 2,
      title: "Data Archiving",
      img: data,
      description: "Securely store and retrieve old data.",
    },
    {
      id: 3,
      title: "Backup and Restore",
      img: backup,
      description: "Reliable data recovery and protection.",
    },
    {
      id: 4,
      title: "Blockchain Solutions",
      img: blockchain,
      description: "Decentralized security for digital transactions.",
    },
    {
      id: 5,
      title: "Cloud Migration",
      img: cloudMigration,
      description: "Seamless transition to cloud infrastructure.",
    },
    {
      id: 6,
      title: "Cloud Operations",
      img: cloudOperation,
      description: "Optimize and manage cloud performance.",
    },
    {
      id: 7,
      title: "Content Delivery Networks",
      img: content,
      description: "Faster, global content distribution solutions.",
    },
    {
      id: 8,
      title: "Database Migrations",
      img: database,
      description: "Smooth database transition with minimal downtime.",
    },

    {
      id: 9,
      title: "DevOps Practices",
      img: devops,
      description: "Automate, integrate, and deploy efficiently.",
    },

    {
      id: 10,
      title: "E-Commerce Platforms",
      img: ecommerce,
      description: "Scalable solutions for online businesses.",
    },
    {
      id: 11,
      title: "Front-End Web & Mobile Development",
      img: front,
      description: "Engaging, responsive user experiences delivered.",
    },
    {
      id: 12,
      title: "Hybrid Cloud Architectures",
      img: hybrid,
      description: "Combine cloud flexibility and control.",
    },

    {
      id: 13,
      title: "Internet of Things (IoT)",
      img: iot,
      description: "Smart connectivity for real-time insights.",
    },
  ];

  const bgColors = [
    "bg-[#75d2da]",
    "bg-[#ff9856]",
    "bg-[#8eaffe]",
    "bg-[#57c6d1]",
    "bg-[#8eaffe]",
    "bg-[#ff904b]",
    "bg-[#9eb9fe]",
    "bg-[#53c3cf]",
    "bg-[#8cabfd]",
    "bg-[#61c9d4]",
    "bg-[#91b1fe]",
    "bg-[#ff914a]",
    "bg-[#a9c1fd]",
  ];

  const sliderRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);
  const slidesPerPage = 2;
  const totalPages = Math.ceil(cloudCompanionData.length / slidesPerPage);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2.7,
    slidesToScroll: 1,
    afterChange: (index) => setCurrentPage(index / slidesPerPage),

    responsive: [
      {
        breakpoint: 1024, // Large screens (lg)
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768, // Medium screens (md)
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480, // Small screens (sm)
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const goToPage = (pageIndex) => {
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(pageIndex * slidesPerPage);
      setCurrentPage(pageIndex);
    }
  };

  return (
    <section className="py-10 lg:py-20  overflow-hidden lg:mx-0">
      <div className=" flex flex-col gap-3 mx-auto p-4 text-center">
        <h2>Cloud Services & Solutions</h2>
        <p>
          Explore how cutting-edge technologies like IoT, AI, and Data
          Infrastructure are transforming the digital landscape.
        </p>
      </div>
      <div className="container my-10">
        <Slider ref={sliderRef} {...settings}>
          {cloudCompanionData.map((data, i) => (
            <div className="px-0 md:px-2" key={data.id}>
              <CloudCompanionCard
                data={data}
                bgColors={bgColors[i % bgColors?.length]}
              />
            </div>
          ))}
        </Slider>
      </div>

      {/* Pagination Controls */}
      <div className="flex flex-wrap justify-center items-center  gap-2 mt-6 px-2 lg:px-0">
        <button
          className="p-2 text-white bg-primary rounded-md disabled:opacity-50 cursor-pointer"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 0}
        >
          {"<"}
        </button>

        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            className={`w-8 h-8 border rounded-md ${
              currentPage === index ? "bg-accent text-white" : "border-accent"
            }`}
            onClick={() => goToPage(index)}
          >
            {index + 1}
          </button>
        ))}

        {/* Next Button */}
        <button
          className="p-2 text-white bg-primary rounded-md disabled:opacity-50 cursor-pointer"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages - 1}
        >
          {">"}
        </button>
      </div>
    </section>
  );
};

export default CloudCompanion;
