"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

// ServiceCard component
// This component displays a service card with an image, title, description, and a link to
export default function ServiceCard({ data, imageBgColors }) {
  const [hovered, setHovered] = useState(false);

  // console.log("data", data);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="shadow-[-2px_9px_8px_4px_rgba(0,_0,_0,_0.1)] rounded bg-gray-50 cursor-pointer flex flex-col min-h-[300px] "
    >
      {/* Apply dynamic background color */}
      <div
        className={`h-[110px] ${imageBgColors} flex justify-center items-center rounded-t`}
      >
        <Image
          src={data?.cardIcon}
          className="h-[80px] w-[80px]"
          alt="cardImage"
        />
      </div>

      <div
        className={`flex flex-col px-8 py-6 flex-1 justify-between ${
          hovered && "-mt-1 transition-all delay-150 duration-200 ease-linear"
        }`}
      >
        <div>
          <h6 className="mb-2 text-lg font-semibold sm:text-xl title-font">
            {data?.title}
          </h6>
          <p className="flex-1 mb-4 text-base leading-relaxed">
            {data?.description}
          </p>
        </div>
        <div className="flex ">
          <Link
            href={`/services/${data?.slug}`}
            className="inline-flex items-center justify-center space-x-2 text-sm outline-button w-full"
          >
            Get Start
          </Link>
        </div>
      </div>
    </div>
  );
}
