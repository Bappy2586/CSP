"use client";
import Image from "next/image";
import { useState } from "react";

const CloudServerCard = ({ data }) => {
  const [isHover, setIsHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      className={`bg-white shadow-[-6px_5px_2px_4px_rgba(0,_0,_0,_0.1)] hover:shadow-none  rounded-2xl 
         overflow-hidden group transition-all duration-700 ease-in-out cursor-pointer ${
           isHover ? "max-h-[600px]" : "max-h-[340px]"
         }`}
    >
      <div className="h-48 relative overflow-hidden">
        <Image
          src={data.img}
          alt={data.title}
          className="absolute top-0 left-0 h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <h2 className="card-title">{data.title}</h2>
        <p
          className={`py-2 transition-all duration-700 ease-in-out overflow-hidden ${
            isHover ? "opacity-100 max-h-40" : "opacity-0 max-h-0"
          }`}
        >
          {data.description}
        </p>

        <div className=" card-actions ">
          <button className="primary-button">Read More</button>
        </div>
      </div>
      {/* last */}
    </div>
  );
};

export default CloudServerCard;
