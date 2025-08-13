"use client";
import { Rating } from "@smastrom/react-rating";
import Image from "next/image";

const TechTalkSliderCard = ({ data }) => {
  return (
    <div
      className="flex flex-col overflow-hidden rounded-3xl lg:flex-row-reverse 
    bg-accent p-5 lg:py-20 lg:px-14"
    >
      <div className="flex justify-start lg:justify-center lg:items-center  lg:h-68 max-w-72">
        <Image src={data?.img} alt="" className="" />
      </div>
      <div className="flex flex-col justify-center flex-1 py-6 lg:w-[50%] ">
        <h3 className="text-3xl  text-white">
          Trusted by leaders in the industry
        </h3>
        <p className="my-6 text-white xl:w-3xl ">
          Top companies rely on these cloud services for unmatched performance,
          security, and scalability, driving their growth and success.
        </p>

        <Rating
          style={{ maxWidth: 120 }}
          value={data?.rating}
          readOnly={true}
          className=" mb-5"
        />
        {/* <button
          className="self-start cursor-pointer bg-transparent outline-1 outline-white hover:outline-primary text-white rounded hover:bg-primary
  hover:text-white transition duration-200 delay-75 ease-in p-2 "
        >
          Read Review
        </button> */}
      </div>
    </div>
  );
};

export default TechTalkSliderCard;
