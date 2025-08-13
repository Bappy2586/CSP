"use client";

import bg from "@/assets/images/HappyCustomer/HappyCustomerBg.png";
import Image from "next/image";
import GetAQuoteModal from "../GetAQuoteModal/GetAQuoteModal";
export default function HappyCustomer() {
  const openQuoteModal = () => {
    if (typeof window !== "undefined") {
      const modal = document.getElementById("quoteModal");
      if (modal) modal.showModal();
    }
  };
  return (
    <div className=" py-16 relative w-full  overflow-hidden">
      <Image
        src={bg}
        alt="Background"
        fill
        className="object-cover object-center -z-10"
      />

      {/*  Overlay */}
      <div className="absolute inset-0 bg-black/60  -z-10"></div>
      <div className=" container flex flex-col lg:flex-row lg:items-center justify-between px-2 lg:px-0 ">
        <div className="">
          <h3 className=" text-3xl   text-white xl:w-[780px] mx-auto ">
            Be a part of our happy customer and experience top-notch cloud
            service
          </h3>
        </div>
        <div className="flex flex-col  gap-4">
          <div className="space-x-2  py-2 lg:py-0 text-white">
            <span className="text-xl">We are here for you</span>
          </div>
          <div className="flex items-center gap-2">
            <p onClick={openQuoteModal} className="primary-button text-white ">
              Start Trial
            </p>
            <p className="text-white">Or</p>
            <p onClick={openQuoteModal} className="primary-button text-white">
              Free Consultation
            </p>
          </div>
        </div>
      </div>
      <GetAQuoteModal />
    </div>
  );
}
