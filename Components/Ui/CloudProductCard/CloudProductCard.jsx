"use client";
import Image from "next/image";

const CloudProductCard = ({ data }) => {
  return (
    <div
      className="flex flex-col bg-[#f3feff] border border-[#80e5ef] hover:border-primary rounded-md p-8 
   shadow-md hover:shadow-[-10px_10px_20px_rgba(0,0,0,0.2)] h-full transition-shadow duration-300"
    >
      <div className="bg-accent h-14 w-14 flex justify-center items-center rounded">
        <Image
          className="object-cover h-10 w-10 "
          width={50}
          height={50}
          src={data.img}
          alt={data.title}
        />
      </div>
      <h5 className="my-3 font-semibold ">{data?.title}</h5>
      <div className=" leading-tight">
        <p className="text-sm">{data.description}</p>
      </div>
    </div>
  );
};

export default CloudProductCard;
