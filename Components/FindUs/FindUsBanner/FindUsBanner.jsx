
"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import backgroundImage from "../../../assets/images/FindUs/findUsBanner.png";

const FindUsBanner = () => {
    const titleVariants = {
        hidden: { opacity: 0, x: -200 },
        visible: { opacity: 1, x: 0 },
      };
    return (
        <div className="relative w-full h-[420px] md:h-[600px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src={backgroundImage}
            alt="Background"
            fill
            priority
            className="object-cover h-full"
          />
        </div>
  
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={titleVariants}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10  mx-auto px-4 h-full flex flex-col gap-5 items-center justify-center text-center"
        >
          <h1 className="text-4xl  md:text-6xl font-bold leading-10 tracking-wide  mb-4 lg:w-3xl text-primary">
            {`Find Us`}
          </h1>
        </motion.div>
      </div>
    );
};

export default FindUsBanner;