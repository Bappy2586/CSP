import Image from "next/image";

const CloudCompanionCard = ({ data,bgColors }) => {
  return (
    <div
      // style={{ backgroundColor: data?.bgColor }}
      className={`w-full h-[350px] flex flex-col justify-center items-center over:border-primary rounded-xl p-8 duration-300 ${bgColors}`}
    >
      <div className="bg-white h-16 w-16 flex justify-center items-center rounded">
        <Image
          className="object-cover h-10 w-10 "
          width={50}
          height={50}
          src={data.img}
          alt={data.title}
        />
      </div>
      <h3 className="my-3 font-semibold text-center text-2xl ">{data?.title}</h3>
      <div className=" leading-tight ">
        <p className="text-center">{data.description}</p>
      </div>
    </div>
  );
};

export default CloudCompanionCard;
