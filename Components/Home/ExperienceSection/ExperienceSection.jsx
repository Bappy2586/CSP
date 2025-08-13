"use client";

import ExperienceCard from "@/Components/Ui/ExperienceCard/ExperienceCard";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import img1 from "../../../assets/images/Home/Experience/cloud.png";
import img2 from "../../../assets/images/Home/Experience/customize.png";
import bg from "../../../assets/images/Home/Experience/experienceBg.png";
import img6 from "../../../assets/images/Home/Experience/expert.png";
import img5 from "../../../assets/images/Home/Experience/scalable.png";
import img4 from "../../../assets/images/Home/Experience/seamless.png";
import img3 from "../../../assets/images/Home/Experience/security.png";

const ExperienceSection = () => {
  const exData = [
    {
      title: "Cloud Masters",
      img: img1,
      description:
        "Elite experts craft secure, scalable, and high-performance cloud solutions tailored for growth.",
    },
    {
      title: "Customized Cloud",
      img: img2,
      description:
        "Tailored solutions are built to fit your business needs, whether it’s a startup or an enterprise.",
    },
    {
      title: "Top-Notch Security",
      img: img3,
      description:
        "Advanced protection with industry-leading measures to keep your data safe and compliant.",
    },
    {
      title: "Seamless Migration",
      img: img4,
      description:
        "Effortless cloud transition with expert guidance, ensuring zero hassle and minimal downtime.",
    },
    {
      title: "Scalable Infrastructure",
      img: img5,
      description:
        "Solutions that evolve with your business, delivering consistent performance as your needs grow.",
    },
    {
      title: "24/7 Expert Support",
      img: img6,
      description:
        "Uninterrupted support to keep your business running seamlessly, anytime, anywhere.",
    },
  ];

  // Ref for the section to detect when it enters the viewport
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  // Animation variants for heading and paragraph
  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  // Animation variants for cards
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: i * 0.2, // Staggered animation for each card
      },
    }),
  };

  return (
    <section className="relative py-10 md:mt-16 lg:py-24" ref={sectionRef}>
      {/* Background Image */}
      <Image
        src={bg}
        alt="Background"
        fill
        className="object-cover object-center -z-10"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-white/90 -z-10"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 py-10 lg:py-20 text-center flex flex-col gap-3 lg:w-2xl mx-auto"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={textVariants}
      >
        <motion.h2 variants={textVariants}>Experience the Difference</motion.h2>
        <motion.p variants={textVariants}>
          We help businesses by providing reliable performance, simplicity, and
          strong support.
        </motion.p>
      </motion.div>

      <div className="container px-2 lg:px-0 flex justify-center">
        <div className="grid gap-3 md:gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center">
          {exData.map((data, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={cardVariants}
            >
              <ExperienceCard data={data} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
