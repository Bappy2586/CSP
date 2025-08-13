const PricingCard = ({ data }) => {
  return (
    <div
      className="  shadow-[-1px_5px_4px_1px_rgba(0,_0,_0,_0.1)] rounded-md border border-gray-100 hover:border 
    bg-[#f0feff] hover:bg-[#7ad8e0] hover:border-primary py-5 hover:shadow-[-2px_4px_2px_4px_rgba(0,_0,_0,_0.1)] h-full transition-shadow delay-150 duration-300"
    >
      <div className="flex flex-col items-center py-8">
        <h6 className="my-3 text-4xl font-semibold">{data?.title}</h6>
        <div className="space-y-1 leading-tight flex flex-col items-center justify-center gap-3">
          <p>
            <span>${data?.price} USD</span> /Year
          </p>
          <p className="text-xs">
            Cloud Storage: <span>{data?.storage}</span>
          </p>
          <p className="text-xs">
            Bandwidth: <span>{data?.bandwidth}</span>/ Month
          </p>
        </div>
      </div>
    </div>
  );
};

export default PricingCard;
