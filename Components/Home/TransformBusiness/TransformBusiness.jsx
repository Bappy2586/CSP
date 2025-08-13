"use client";

import GetAQuoteModal from "@/Components/Ui/GetAQuoteModal/GetAQuoteModal";
import Link from "next/link";

const TransformBusiness = () => {
  return (
    <section className="py-10 lg:py-20 lg:pb-24 bg-[#eefdff]">
      <div className="">
        <div className=" flex flex-col py-5 md:pt-5  gap-3 mx-auto  text-center lg:w-5xl">
          <h2 className="mb-10">Ready to Transform Your Business?</h2>
        </div>
        <div className=" container ">
          <div className="bg-white rounded-t-xl p-5 border border-accent">
            <h5 className="md:text-xl font-semibold ">
              Join thousands of companies that trust Mackdo for their cloud
              computing needs. Let’s revolutionize the way you work with the
              power of the cloud.
            </h5>

            <p className="my-4">
              Be a part of our happy customer and experience top notch cloud
              service
            </p>
          </div>

          <div className="bg-accent rounded-b-xl p-12 flex justify-center items-center">
            <div className="flex flex-col justify-center items-center  md:flex-row gap-4 md:gap-10 mx-auto md:w-2xl">
              <p
                onClick={() =>
                  document.getElementById("quoteModal").showModal()
                }
                className="transform-business-button "
              >
                Request a Demo
              </p>
              <p
                onClick={() =>
                  document.getElementById("quoteModal").showModal()
                }
                className="transform-business-button "
              >
                Talk to an Expert
              </p>
              <Link href={"/signup"} className="transform-business-button ">
                Sign Up Now
              </Link>
            </div>
          </div>
        </div>
      </div>
      <GetAQuoteModal />
    </section>
  );
};

export default TransformBusiness;
