import CloudCompanion from "@/Components/Solution/CloudCompanion/CloudCompanion";
import FaqSolution from "@/Components/Solution/FaqSolution/FaqSolution";
import IndustrySpecific from "@/Components/Solution/IndustrySpecific/IndustrySpecific";
import SolutionBanner from "@/Components/Solution/SolutionBanner/SolutionBanner";
import HappyCustomer from "@/Components/Ui/HappyCustomer/HappyCustomer";

const Solutions = () => {
  return (
    <div>
      <SolutionBanner />
      <CloudCompanion />
      <IndustrySpecific/>
      <FaqSolution/>
      <HappyCustomer/>
    </div>
  );
};

export default Solutions;
