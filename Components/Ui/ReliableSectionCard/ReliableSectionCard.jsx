import Image from "next/image";

const ReliableSectionCard = ({ data }) => {
  return (
    <div
      className="group flex flex-col cursor-pointer 
      bg-gradient-to-br from-[#F9FEFF] to-[#D2F3F5] 
      hover:bg-gradient-to-br hover:from-[#F4FFF7] hover:to-[#FFF2F2] 
      border border-accent hover:border-primary rounded-md p-5 lg:p-8 shadow-xl
      hover:shadow-[-10px_10px_20px_rgba(0,0,0,0.2)] h-full 
      transition-all duration-300 "
    >
      <div className="h-14 w-14 flex justify-center items-center rounded">
        <Image
          className="object-cover h-12 w-12 grayscale brightness-50 
          group-hover:grayscale-0 group-hover:brightness-100 
          transition-all duration-300"
          width={50}
          height={50}
          src={data?.img}
          alt={data?.title}
        />
      </div>
      <h3 className="my-3 font-semibold">{data?.title}</h3>
      <div className="leading-tight">
        <p className="text-sm">{data?.description}</p>
      </div>
      <div>
        <ul className="mt-3   text-gray-800 text-sm">
          {data?.points?.map((point, index) => (
            <li key={index}>• {point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ReliableSectionCard;
