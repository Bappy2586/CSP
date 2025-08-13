"use client";
const NeedMore = () => {
  const needMoreData = [
    {
      title: "Discover How",
      subTitle:
        "Use our evaluation to recognise your expenditure and determine where exactly does your wastage happens",
      btnText: "Try For Free",
    },
    {
      title: "Or Let Us Demonstrate",
      subTitle:
        "How we guided the biggest business corporations to cut down their cloud storage cost by about 80%",
      btnText: "Request a Demonstration",
    },
  ];
  // Open the quote modal when the button is clicked
  const openQuoteModal = () => {
    if (typeof window !== "undefined") {
      const modal = document.getElementById("quoteModal");
      if (modal) modal.showModal();
    }
  };

  return (
    <section className=" py-10 lg:py-20 bg-white ">
      <div className=" flex flex-col gap-3 mx-auto  pt-10  lg:py-12  text-center lg:w-5xl">
        <h2>Need More Proof?</h2>
      </div>
      <div className="container grid justify-center gap-4 md:gap-10 sm:grid-cols-1 md:grid-cols-2 my-10 px-2 lg:px-0">
        {needMoreData?.map((data, index) => (
          <div key={index}>
            <div
              className="flex flex-col gap-5 justify-center items-center
              bg-gradient-to-l from-[#FDF4FF] to-[#F2F3FF] p-8 lg:p-14 h-full rounded-lg hover:shadow-[-10px_8px_26px_-10px_rgba(0,_0,_0,_0.35)]
              transition-all duration-300 "
            >
              <h6 className=" text-2xl font-semibold">{data?.title}</h6>
              <p>{data?.subTitle}</p>
              <button className="outline-button" onClick={openQuoteModal}>
                {data?.btnText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NeedMore;
