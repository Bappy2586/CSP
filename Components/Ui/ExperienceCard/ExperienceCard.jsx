"use Client";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion"; // Import Framer Motion

// Import the background images
import cardBgImage from "@/assets/images/Home/Experience/card-bg-image2.png";
import hoverBgImage from "@/assets/images/Home/Experience/hover-bg-image.png";

const ExperienceCard = ({ data }) => {
  const [isHover, setIsHover] = useState(false);

  // Animation variants for the default background image
  const defaultBgVariants = {
    initial: { opacity: 1, x: 0 },
    hover: {
      opacity: 0,
      x: "-100%",
      transition: { duration: 0.6, ease: "easeInOut" },
    },
    exit: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeInOut" },
    },
  };

  // Animation variants for the hover background image
  const hoverBgVariants = {
    initial: { opacity: 0, x: "100%" },
    hover: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeInOut" },
    },
    exit: {
      opacity: 0,
      x: "100%",
      transition: { duration: 0.6, ease: "easeInOut" },
    },
  };

  return (
    <div
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      className="bg-accent opacity-80 relative w-full  h-full rounded-xl py-3 shadow-[-5px_6px_4px_4px_rgba(0,0,0,0.1)] flex flex-col items-center justify-center cursor-pointer overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 z-0"
        initial="initial"
        animate={isHover ? "hover" : "exit"}
        variants={defaultBgVariants}
      >
        <Image
          src={cardBgImage}
          alt="Default Background"
          fill
          className="object-cover object-center"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 z-0"
        initial="initial"
        animate={isHover ? "hover" : "exit"}
        variants={hoverBgVariants}
      >
        <Image
          src={hoverBgImage}
          alt="Hover Background"
          fill
          className="object-cover object-center"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-3 items-center py-10">
        <Image alt={data?.title} src={data?.img} width={60} height={60} />
        <div className="flex flex-col items-center justify-center">
          <h3 className="my-3 text-2xl font-semibold text-white">
            {data?.title}
          </h3>
          <div className="space-y-1 text-center leading-tight flex flex-col items-center justify-center gap-3">
            <p className="px-3">{data?.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
