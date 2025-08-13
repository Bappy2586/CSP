"use client";
import SliderCard from "@/Components/Ui/SliderCard/SliderCard";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import Slider from "react-slick";
import backgroundImage from "../../../assets/images/Home/Banner/background.png";
import cloudImage from "../../../assets/images/Home/Banner/cloud.png";
import laptopImage from "../../../assets/images/Home/Banner/Macbook.png";
import Link from "next/link";
import { PiSealCheckFill } from "react-icons/pi";

const BannerUpdate = ({}) => {
  const [yAnimation, setYAnimation] = useState([0, -15, 0]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const sliderCardData = [
    {
      id: 1,
      storage: "100 GB Storage",
      description: "Our Cloud Storage solution",
      subDescription: "-Upgrade anytime",
      price: 250,
      features: [
        "100 GB Of Storage",
        "Indian Location",
        "Unlimited Sub Users",
        "Unlimited Devices Sync",
      ],
    },
    {
      id: 2,
      storage: "500 GB Storage",
      description: "Scalable cloud storage for teams",
      subDescription: "-Flexible plans",
      price: 450,
      features: [
        "500 GB Of Storage",
        "Global Locations",
        "Unlimited Sub Users",
        "Unlimited Devices Sync",
      ],
    },
    {
      id: 3,
      storage: "1 TB Storage",
      description: "Enterprise-grade cloud solution",
      subDescription: "-Premium support",
      price: 750,
      features: [
        "1 TB Of Storage",
        "Multiple Regions",
        "Unlimited Sub Users",
        "Unlimited Devices Sync",
      ],
    },
    {
      id: 4,
      storage: "2 TB Storage",
      description: "Ultimate storage for businesses",
      subDescription: "-Customizable options",
      price: 1200,
      features: [
        "2 TB Of Storage",
        "Worldwide Access",
        "Unlimited Sub Users",
        "Unlimited Devices Sync",
      ],
    },
  ];
  const settings = {
    infinite: true,
    speed: 1500, // Match animation duration
    slidesToShow: 2, // Default: 2 slides for larger screens
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,

    responsive: [
      {
        breakpoint: 1280, // Extra large screens
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 1024, // Large screens (laptops)
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768, // Tablets
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480, // Small phones
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 320, // Extra small phones
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  useEffect(() => {
    const updateAnimation = () => {
      if (window.innerWidth >= 768) {
        setYAnimation([0, -20, 0]);
      } else {
        setYAnimation([0, -15, 0]);
      }
    };
    updateAnimation();
    window.addEventListener("resize", updateAnimation);
    return () => window.removeEventListener("resize", updateAnimation);
  }, []);

  return (
    <div className="  relative  min-h-[900px] bg-cover bg-center mb-32 md:mb-0">
      <Image
        alt="Background"
        src={backgroundImage}
        fill
        objectFit="cover"
        className="absolute top-0 left-0 z-[-1]"
      />

      <div className="container ">
        <div className="flex flex-col-reverse justify-center mx-auto md:px-[10px] lg:px-0 sm:py-4 xl:-mt-[30px] md:py-0 md:pb-32 lg:flex-row lg:justify-between">
          <div
            className="flex flex-col justify-center text-center rounded-sm lg:max-w-md xl:max-w-xl lg:text-left lg:mt-0 md:-mt-20 md:mb-[350px] lg:mb-0 
        animate__animated animate__fadeInRight animate-fast"
          >
            <h3 className="flex items-center justify-center lg:justify-start  md:text-[24px] gap-2 mb-3">
              <PiSealCheckFill className="text-3xl" />
              <p className="text-[18px]">99.9% Uptime guaranteed</p>
            </h3>
            <h1 className="w-full text-accent inter-font">
              Innovate Your Future With Scalable Cloud Solutions
            </h1>
            <p className="xl:w-lg sm:text-sm md:text-[20px] py-4 ">
              Advanced cloud solutions that drive performance, security, and
              growth. Built for today, Ready for tomorrow.
            </p>
            <div className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start">
              <Link
                href={"/pricing"}
                className="outline-button font-bold text-primary text-xl mt-4 uppercase  "
              >
                Get For Free Now
              </Link>
            </div>
          </div>

          <div>
            <motion.div
              className="flex items-center justify-center p-4 sm:my-32 md:my-0 lg:mt-0 md:h-[550px] md:w-[550px] xl:w-[600px] xl:h-[600px] mx-auto"
              animate={{ y: yAnimation }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src={cloudImage}
                alt="cloudImage"
                layout="responsive"
                width={80}
                height={80}
              />
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-14  md:-bottom-15 left-1/2 transform -translate-x-1/2 w-full max-w-[780px] ">
          <div className="relative">
            <Image
              className="hidden sm:block"
              src={laptopImage}
              alt="laptopImage"
              layout="responsive"
              width={780}
              height={480}
            />
            <div className="absolute transform -translate-y-1/2 md:top-1/2 left-1/2 -translate-x-1/2 w-[90%] max-w-[600px] ">
              {isClient && (
                <Slider {...settings} className="overflow-hidden ">
                  {sliderCardData.map((data, i) => {
                    const textColor =
                      i % 2 === 0 ? "text-[#2E64ED]" : "text-primary";
                    return (
                      <div key={i} className="">
                        <SliderCard textColor={textColor} data={data} />
                      </div>
                    );
                  })}
                </Slider>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerUpdate;
