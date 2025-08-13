"use client";

import Image from "next/image";
import img1 from "../../../assets/images/Home/Global partners/AWS.png";
import img2 from "../../../assets/images/Home/Global partners/Azure.png";
import img3 from "../../../assets/images/Home/Global partners/digitalocean.png";
import img4 from "../../../assets/images/Home/Global partners/Google_Cloud.png";
import img5 from "../../../assets/images/Home/Global partners/Hostinger.png";
import img6 from "../../../assets/images/Home/Global partners/IBM.png";
import img7 from "../../../assets/images/Home/Global partners/Linode.png";
import img8 from "../../../assets/images/Home/Global partners/Oracle.png";

const GlobalPartners = () => {
  const partnersData = [
    {
      id: 1,
      img: img1,
    },
    {
      id: 2,
      img: img2,
    },
    {
      id: 3,
      img: img3,
    },
    {
      id: 4,
      img: img4,
    },
    {
      id: 5,
      img: img5,
    },
    {
      id: 6,
      img: img7,
    },
    {
      id: 7,
      img: img6,
    },
    {
      id: 8,
      img: img8,
    },
  ];

  return (
    <section className="py-10 lg:py-20 lg:pb-24">
      <div className=" flex flex-col gap-3 mx-auto  py-10 lg:py-20  text-center lg:w-5xl">
        <h2>GLOBAL PARTNERS WE COLLABORATE WITH</h2>
      </div>
      <div className="container grid justify-center gap-4 md:gap-5 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {partnersData.map((partner, index) => (
          <div
            key={index}
            className=" flex flex-col items-center p-4 overflow-hidden group"
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={partner?.img}
                alt={partner || "partner Logo"}
                width={250}
                height={100}
                className="object-contain grayscale transition-all duration-500 group-hover:grayscale-0 ease-linear p-4"
              />
              <div className="absolute inset-0 transition-opacity duration-300 opacity-100 group-hover:opacity-0 rounded-lg"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GlobalPartners;
