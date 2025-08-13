"use client";
import Image from "next/image";

const CareAboutCard = ({ data }) => {
  return (
    <div className="mx-auto flex flex-col h-full w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[450px] rounded-xl">
      <div
        className="w-full rounded-xl bg-gradient-to-r from-[#c939f1] via-[#2152CF]  to-[#8BABFD] p-[3px] hover:bg-gradient-to-r
         hover:from-[#b86a6a] hover:via-[#cc94a4] hover:via-[#abebf5] hover:to-[#FD8B8B] transition-all duration-300 ease-in-out"
      >
        <div className="flex flex-col min-h-[250px] w-full bg-white p-6 sm:p-8 rounded-[calc(1rem-8px)] hover:shadow-[-10px_10px_20px_rgba(0,0,0,0.2)] 
        transition-all duration-300 ease-in-out">
          <Image
            className="object-cover h-10 w-10 sm:h-12 sm:w-12"
            width={50}
            height={50}
            src={data.img}
            alt={data.title}
          />
          <h3 className="my-3 font-semibold text-base sm:text-lg">
            {data?.title}
          </h3>
          <div className="leading-tight flex-1">
            <p className="text-sm sm:text-base">
              
            {data.description?.length > 100 ? (
            <>{data?.description?.slice(0, 100)} ...</>
          ) : (
            data?.description
          )}
              
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareAboutCard;