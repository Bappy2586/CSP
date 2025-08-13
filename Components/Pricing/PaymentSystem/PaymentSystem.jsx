import PaymentSystemCard from "@/Components/Ui/PaymentSystemCard/PaymentSystemCard";
import img1 from "../../../assets/images/Pricing/payment system/invoice.png";
import img3 from "../../../assets/images/Pricing/payment system/pay.png";
import img2 from "../../../assets/images/Pricing/payment system/payment.png";

const PaymentSystem = () => {
  const paymentSystemData = [
    {
      id: 1,
      title: "Receive Your Invoice",
      img: img1,
    },
    {
      id: 2,
      title: "Payment Method ",
      img: img2,
    },
    {
      id: 3,
      title: "Pay- Smoothly",
      img: img3,
    },
  ];
  return (
    <section className=" py-5 md:py-10 lg:py-20 bg-white ">
      <div className=" flex flex-col gap-3 mx-auto py-10 lg:py-12 text-center lg:w-5xl">
        <h2>Affordable Plans Customized for You</h2>
        <p>Reliable and secure service at affordable price</p>
      </div>
      <div className="container grid justify-center gap-4 md:gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-10 px-2 lg:px-0">
        {paymentSystemData.map((data, index) => (
          <div key={index}>
            <PaymentSystemCard data={data} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PaymentSystem;
