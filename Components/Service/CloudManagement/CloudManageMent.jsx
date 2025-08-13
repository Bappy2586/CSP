import dashboard from "@/assets/images/Service/cloudManagement/dashboard.png";
import phone from "@/assets/images/Service/cloudManagement/phone.png";
import Image from "next/image";

export default function CloudManageMent() {
  return (
    <section className="py-10 lg:py-20 bg-[#b6e7ec]">
      <div className=" flex flex-col gap-3 mx-auto p-4 space-y-2 text-center lg:w-5xl">
        <h2>Effortless Cloud Management</h2>
        <p>
          Let us manage your applications so you can focus on your business.
        </p>
      </div>
      <div className="container mt-10 px-2 lg:px-0">
        <div
          className=" flex flex-col items-center lg:flex-row mx-auto
         justify-between gap-2"
        >
          <div className="">
            <Image src={dashboard} alt="dashbboard"></Image>
          </div>
          <div className="">
            <Image src={phone} alt="blank phone"></Image>
          </div>
        </div>
      </div>
    </section>
  );
}
