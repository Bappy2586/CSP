import Image from "next/image";

const PaymentSystemCard = ({data}) => {
  return (
    <div
      className="flex flex-col items-center justify-center shadow-md bg-[#f6f3fe]  rounded-md p-8 
            hover:shadow-[-10px_10px_20px_rgba(0,0,0,0.2)] h-full transition-shadow duration-300"
    >
      <div className="h-24 w-20 flex justify-center items-center rounded">
        <Image
          className="object-cover h-24 w-20 "
          width={50}
          height={50}
          src={data?.img}
          alt={data?.title}
        />
      </div>
      <h3 className="my-3 font-semibold text-2xl ">{data?.title}</h3>
    </div>
  );
};

export default PaymentSystemCard;
