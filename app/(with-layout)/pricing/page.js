import FaqPricing from "@/Components/Pricing/FaqPricing/FaqPricing";
import PaymentSystem from "@/Components/Pricing/PaymentSystem/PaymentSystem";
import PlanSection from "@/Components/Pricing/PlanSection/PlanSection";
import PriceSection from "@/Components/Pricing/PriceSection/PriceSection";
import PricingBanner from "@/Components/Pricing/PricingBanner/PricingBanner";
import HappyCustomer from "@/Components/Ui/HappyCustomer/HappyCustomer";

const Pricing = () => {
  return (
    <div>
      <PricingBanner />
      <PriceSection />
      <PlanSection />
      <PaymentSystem/>
      <FaqPricing />
      <HappyCustomer />
    </div>
  );
};

export default Pricing;
