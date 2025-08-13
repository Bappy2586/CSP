"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const UpdateCloudServerCard = ({ data }) => {
  const [isHover, setIsHover] = useState(false);

  // Toggle the isHover state on click (for mobile)
  const handleClick = () => {
    setIsHover((prev) => !prev);
  };

  return (
    <div
      // Desktop: Use hover events (md and above)
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      // Mobile: Use click event (below md)
      onClick={handleClick}
      className="cursor-pointer group relative overflow-hidden bg-white shadow-[-6px_5px_2px_4px_rgba(0,0,0,0.1)] rounded-2xl transition-all duration-700 ease-in-out"
    >
      <div className="relative overflow-hidden">
        <Image
          src={data.img}
          alt={data.title}
          width={200}
          height={200}
          className="w-full h-auto transform transition-transform duration-700 ease-in-out group-hover:scale-105 md:group-hover:scale-105"
        />
      </div>

      <div
        className={`px-2 pt-5 flex flex-col gap-4 transition-all duration-700 ease-in-out bg-white h-16 ${
          isHover
            ? "relative -translate-y-full"
            : "group-hover:relative group-hover:-translate-y-full md:group-hover:relative md:group-hover:-translate-y-full"
        }`}
      >
        <h5 className="text-xl font-semibold font-syne">{data.title}</h5>
        <div
          className={`transition-all duration-700 ease-in-out ${
            isHover
              ? "opacity-100 max-h-[200px]"
              : "opacity-0 max-h-0 md:group-hover:opacity-100 md:group-hover:max-h-[200px]"
          } text-gray-600 text-[14px]`}
        >
          {data?.description.length > 150 ? (
            <>{data.description.slice(0, 120)} ...</>
          ) : (
            data?.description
          )}
        </div>
      </div>

      <div className="px-2 py-3 flex items-center justify-center">
        <Link
          href={`/services/${data?.id}`}
          className="outline-button uppercase font-medium"
        >
          Read More
        </Link>
      </div>
    </div>
  );
};

export default UpdateCloudServerCard;
