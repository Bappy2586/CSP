"use client";

import CloudProductCard from "@/Components/Ui/CloudProductCard/CloudProductCard";
import img1 from "@/assets/images/Home/CloudProduct/Group 47270.png";
import img2 from "@/assets/images/Home/CloudProduct/Layer_1 (1).png";
import img3 from "@/assets/images/Home/CloudProduct/Layer_1 (2).png";
import img4 from "@/assets/images/Home/CloudProduct/Layer_1 (3).png";
import img5 from "@/assets/images/Home/CloudProduct/Layer_1 (4).png";
import img6 from "@/assets/images/Home/CloudProduct/Layer_1 (5).png";
import img7 from "@/assets/images/Home/CloudProduct/Layer_1 (6).png";
import img8 from "@/assets/images/Home/CloudProduct/Layer_1.png";

const CloudProduct = () => {
  const cloudProductData = [
    {
      id: 1,
      title: "Compute & AI ",
      img: img1,
      description:
        "Elite experts craft secure, scalable, and high-performance cloud solutions tailored for growth.",
    },
    {
      id: 2,
      title: "Storage & Databases",
      img: img2,
      description:
        "Tailored solutions are built to fit your business needs, whether it’s a startup or an enterprise.",
    },
    {
      id: 3,
      title: "API & Application Management",
      img: img3,
      description:
        "Advanced protection with industry-leading measures to keep your data safe and compliant.",
    },
    {
      id: 4,
      title: "Environmental & ESG Solutions",
      img: img4,
      description:
        "Effortless cloud transition with expert guidance, ensuring zero hassle and minimal downtime.",
    },
    {
      id: 5,
      title: "Storage & Infrastructure",
      img: img5,
      description:
        "Solutions that evolve with your business, delivering consistent performance as your needs grow.",
    },
    {
      id: 6,
      title: "Cloud & Hybrid Solutions",
      img: img6,
      description:
        "Uninterrupted support to keep your business running seamlessly, anytime, anywhere.",
    },
    {
      id: 7,
      title: "Monitoring & Security",
      img: img7,
      description:
        "Gain actionable insights and data-driven decisions with advanced cloud analytics tools.",
    },
    {
      id: 8,
      title: "Storage & Infrastructure",
      img: img8,
      description:
        "Leverage artificial intelligence to optimize cloud performance and drive innovation.",
    },
  ];

  return (
    <section className="py-10 lg:py-20 lg:pb-24 bg-white ">
      <div className=" flex flex-col gap-3 mx-auto  text-center lg:w-5xl  py-10 lg:py-20 ">
        <h2 className="">Grow Faster with Powerful Cloud Products</h2>
        <p>
          Explore top cloud solutions for better security and business
          efficiency.
        </p>
      </div>

      <div className="container px-2 lg:px-0 flex justify-center">
        <div className="grid gap-3 md:gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center">
          {cloudProductData.map((data, i) => (
            <CloudProductCard key={i} data={data} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CloudProduct;
