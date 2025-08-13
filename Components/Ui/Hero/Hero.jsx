"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const Hero = ({
  BannerImage,
  title,
  paragraph1,
  paragraph2,
  button1Text,
  button2Text,
}) => {
  const titleVariants = {
    hidden: { opacity: 0, x: -200 },
    visible: { opacity: 1, x: 0 },
  };
  const openQuoteModal = () => {
    if (typeof window !== "undefined") {
      const modal = document.getElementById("quoteModal");
      if (modal) modal.showModal();
    }
  };

  return (
    <div className="relative w-full h-[520px] md:h-[600px] overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={BannerImage}
          alt="Cloud Background"
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px]"></div>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={titleVariants}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10  mx-auto px-4 h-full flex flex-col items-center justify-center text-center"
      >
        <h2 className=" mb-4 lg:w-4xl">{title}</h2>
        <div className="flex flex-col gap-4 lg:w-4xl">
          {paragraph1 && <p className="">{paragraph1}</p>}
          {paragraph2 && <p className="text-sm">{paragraph2}</p>}
        </div>
        <div className="flex items-center gap-5 mt-2 md:mt-5">
          {button1Text && (
            <button
              className=" primary-button transition-colors text-sm md:text-base "
              onClick={openQuoteModal}
            >
              {button1Text}
            </button>
          )}
          {button2Text && (
            <button
              onClick={openQuoteModal}
              className=" outline-button font-bold text-primary transition-colors text-sm md:text-base "
            >
              {button2Text}
            </button>
          )}
        </div>

        <p className="mt-4 text-xl md:text-2xl font-bold">Get 4 days trial</p>
      </motion.div>
    </div>
  );
};

export default Hero;
