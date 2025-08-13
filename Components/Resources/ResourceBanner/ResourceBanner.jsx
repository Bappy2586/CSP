"use client";
import { motion } from "framer-motion";

import Image from "next/image";
import { FaHandPointRight } from "react-icons/fa";
import backgroundImage from "../../../assets/images/Resources/Banner/bgimage.png";

const ResourceBanner = () => {
  const points = [
    {
      id: 1,
      point: "Savings Insights & Storage Cost Drop",
    },
    {
      id: 2,
      point: "No Data Bottlenecks & Downtime",
    },
    {
      id: 3,
      point: "Ease Up SysAdmins & DevOps",
    },
  ];

  const titleVariants = {
    hidden: { opacity: 0, x: -200 },
    visible: { opacity: 1, x: 0 },
  };
  return (
    <div className="relative w-full h-[520px] md:h-[600px] overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={backgroundImage}
          alt="resource Background"
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={titleVariants}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10  mx-auto px-4 h-full flex flex-col gap-5 items-center justify-center text-center"
      >
        <h2 className=" mb-4 lg:w-3xl text-white">
          {`Slash Your Cloud Storage Costs Instantly`}
        </h2>
        <div className="flex  flex-col gap-4 lg:w-3xl text-white md:text-xl md:leading-8">
          <p className="">
            Witness the Savings Yourself. Calculate your storage savings with
            Mackdo AutoScaler, multi-cloud Coordination and predictive resource
            balancing.
          </p>
          {/* {paragraph1 && <p className="">{paragraph1}</p>}
            {paragraph2 && <p className="text-sm">{paragraph2}</p>} */}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-8">
          {points &&
            points.map((data, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="">
                  {/* <Image src={arrow} alt="arrow" /> */}
                  <FaHandPointRight className="text-primary text-xl" />
                </div>
                <p className="text-sm w-36 text-white">{data?.point}</p>
              </div>
            ))}
        </div>

        {/* <p className="mt-4 text-xl md:text-2xl font-bold">Get 4 days trial</p> */}
      </motion.div>
    </div>
  );
};

export default ResourceBanner;
