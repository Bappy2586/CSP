import Image from "next/image";

const IndustrySpecificCard = ({ data }) => {
  return (
    <div className="group p-6 rounded-lg border border-gray-200 transition-all duration-300 cursor-pointer 
      flex flex-col items-center justify-center h-full bg-white py-10 
      hover:border-primary shadow-lg  hover:shadow-lg ">
      
      <div className="relative w-10 h-10 mx-auto overflow-hidden aspect-square">
        <Image
          src={data?.img}
          alt={data?.title}
          layout="fill"
          objectFit="contain"
          className="grayscale brightness-0 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-300"
        />
      </div>

      <h3 className="mt-4 text-lg font-bold text-center">{data?.title}</h3>
      <p className="text-center text-sm">{data?.description}</p>
    </div>
  );
};

export default IndustrySpecificCard;
