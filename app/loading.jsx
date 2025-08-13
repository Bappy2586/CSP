"use client";
import { MoonLoader } from "react-spinners";

const Loading = () => {
  return (
    <div className="w-full flex justify-center z-50 h-[580px]">
      <MoonLoader size={50} className="text-primary" />
    </div>
  );
};

export default Loading;
