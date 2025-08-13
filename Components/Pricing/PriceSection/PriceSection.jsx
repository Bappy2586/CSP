import PricingCard from "@/Components/Ui/PricingCard/PricingCard";

const PriceSection = () => {
  const pricingData = [
    { title: "Basic", price: "135.40", storage: "50 GB", bandwidth: "1 TB" },
    { title: "Business", price: "545", storage: "500 GB", bandwidth: "1 TB" },
    {
      title: "Enterprise",
      price: "1435.40",
      storage: "50 GB",
      bandwidth: "1 TB",
    },
  ];

  return (
    <section className="py-10 lg:py-20  ">
      <div className=" flex flex-col gap-3 mx-auto py-5 lg:py-12   text-center lg:w-5xl">
        <h2>Reliable and Fast Cloud Dedicated Server</h2>
      </div>
      <div className="container grid justify-center gap-4 md:gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-10 px-2 lg:px-0">
        {pricingData.map((data, index) => (
          <div key={index}>
            <PricingCard data={data} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PriceSection;
