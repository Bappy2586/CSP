"use client";
import Link from "next/link";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";

const SliderCard = ({ data,textColor }) => {
  const {  storage, description, subDescription, price, features } =
    data;

  return (
    <div className="p-9 border border-gray-200 bg-white rounded-xl mx-auto w-full">
      <div className="flex flex-col justify-center items-center gap-3">
        <div>
          <HiOutlineClipboardDocumentList
            className={`${textColor} text-2xl text-center`}
          />
        </div>
        <div className="flex flex-col gap-1 justify-center items-center text-xs">
          <p className="font-extrabold text-lg">{storage}</p>
          <p className="text-gray-500">{description}</p>
          <p className="text-gray-500">{subDescription}</p>

          <div className="flex flex-col justify-center items-center py-2">
            <p className={`${textColor} text-4xl font-extrabold`}>${price}</p>
            <p>/Month</p>
          </div>

          <p className="flex flex-col text-gray-500 justify-center items-center text-xs my-3">
            {features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </p>
        </div>
        <Link href={'/pricing?category=Archive Storage'}  className="cursor-pointer bg-transparent outline-1 outline-primary rounded hover:bg-primary
  hover:text-white transition duration-200 delay-75 ease-in-out p-2 text-sm">
          Purchase Now
        </Link>
      </div>
    </div>
  );
};

export default SliderCard;
