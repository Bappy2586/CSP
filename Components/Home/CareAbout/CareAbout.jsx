"use client";
import CareAboutCard from "@/Components/Ui/CareAboutCard/CareAboutCard";
import { useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import img2 from "../../../assets/images/Home/CareAbout/Layer_1 (1).png";
import img3 from "../../../assets/images/Home/CareAbout/Layer_1 (2).png";
import img4 from "../../../assets/images/Home/CareAbout/Layer_1 (3).png";
import img5 from "../../../assets/images/Home/CareAbout/Layer_1 (4).png";
import img6 from "../../../assets/images/Home/CareAbout/Layer_1 (5).png";
import img1 from "../../../assets/images/Home/CareAbout/Layer_1.png";

const careAboutData = [
  {
    id: 1,
    title: "Artificial Intelligence",
    img: img1,
    description: "Redirect to the solution page’s “By Industry” section",
    category: "By industry",
  },
  {
    id: 2,
    title: "Automotive",
    img: img2,
    description: "Redirect to the solution page’s “By Industry” section",
    category: "By industry",
  },
  {
    id: 3,
    title: "Education",
    img: img3,
    description: "Redirect to the solution page’s “By Industry” section",
    category: "By industry",
  },
  {
    id: 4,
    title: "Healthcare and Life Sciences",
    img: img4,
    description: "Redirect to the solution page’s “By Industry” section",
    category: "By industry",
  },
  {
    id: 5,
    title: "Power and Utilities",
    img: img5,
    description: "delivering consistent performance as your needs grow.",
    category: "By industry",
  },
  {
    id: 6,
    title: "Explore More",
    img: img6,
    description:
      "Uninterrupted support to keep your business running seamlessly, anytime, anywhere.",
    category: "By industry",
  },
  {
    id: 7,
    title: "Advertising and Marketing",
    img: img1,
    description: "Redirect to the solution page’s “By Industry” section.",
    category: "Use case",
  },
  {
    id: 8,
    title: "Automotive",
    img: img2,
    description: "Redirect to the solution page’s “By Industry” section",
    category: "Use case",
  },
  {
    id: 9,
    title: "Education",
    img: img1,
    description: "Redirect to the solution page’s “By Industry” section",
    category: "Use case",
  },
  {
    id: 10,
    title: "Healthcare and Life Sciences",
    img: img4,
    description: "Redirect to the solution page’s “By Industry” section",
    category: "Use case",
  },
  {
    id: 11,
    title: "Power and Utilities",
    img: img5,
    description: "Redirect to the solution page’s “By Industry” section",
    category: "Use case",
  },
  {
    id: 12,
    title: "Explore More",
    img: img6,
    description:
      "Redirect to the solution page’s “By Industry” section Redirect to the solution page’s “By Industry” section",
    category: "Use case",
  },
];

const CareAbout = () => {
  const [industry, setIndustry] = useState(false);
  const [selectIndustry, setSelectIndustry] = useState("By industry");

  const filterCareAboutData =
    selectIndustry === "All"
      ? careAboutData
      : careAboutData?.filter((card) => card?.category === selectIndustry);

  return (
    <section id={`we_care_about`} className="py-10 lg:py-20 lg:pb-24 bg-[#b6e7ec]">
      <div className="flex flex-col justify-center items-center gap-3 mx-auto text-center lg:w-5xl py-10 lg:py-20">
        <h2 className="">We Care About</h2>
        <div
          onClick={() => {
            setIndustry(!industry);
          }}
          className="flex items-center gap-2 bg-primary text-white p-2 w-36 justify-center cursor-pointer relative"
        >
          <p>{selectIndustry}</p>
          <p>
            <MdKeyboardArrowDown
              className={`text-2xl transition-transform duration-300 ease-in-out ${
                industry ? "rotate-180" : "rotate-0"
              }`}
            />
          </p>
        </div>

        <div className="flex justify-center z-10 absolute mt-60 h-auto group">
          <div
            className="flex flex-col gap-3 bg-primary w-36 transition-all duration-500 ease-in-out overflow-hidden"
            style={{
              maxHeight: industry ? "200px" : "0px",
              opacity: industry ? 1 : 0,
              transform: industry ? "translateY(0)" : "translateY(-20px)",
            }}
          >
            <p
              onClick={() => setSelectIndustry("By industry")}
              className="cursor-pointer text-white hover:bg-primary transition-all duration-300 ease-in-out p-2"
            >
              By industry
            </p>
            <p
              onClick={() => setSelectIndustry("Use case")}
              className="cursor-pointer text-white hover:bg-primary transition-all duration-300 ease-in-out p-2"
            >
              Use case
            </p>
            <p
              onClick={() => setSelectIndustry("All")}
              className="cursor-pointer text-white hover:bg-primary transition-all duration-300 ease-in-out p-2"
            >
              All
            </p>
          </div>
        </div>
      </div>

      <div className="container px-2 lg:px-0 flex justify-center">
        <div className="grid gap-3 md:gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center">
          {filterCareAboutData.map((data, i) => (
            <CareAboutCard key={i} data={data} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareAbout;
