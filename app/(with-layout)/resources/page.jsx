import CalculateSection from "@/Components/Resources/CalculateSection/CalculateSection";
import NeedMore from "@/Components/Resources/NeedMore/NeedMore";
import ResourceBanner from "@/Components/Resources/ResourceBanner/ResourceBanner";
import HappyCustomer from "@/Components/Ui/HappyCustomer/HappyCustomer";
import React from "react";
import GetAQuotemodal from "@/Components/Ui/GetAQuoteModal/GetAQuoteModal";

const Resources = () => {
  return (
    <div>
      <ResourceBanner />
      <CalculateSection />
      <NeedMore />
      <HappyCustomer />
      <GetAQuotemodal />
    </div>
  );
};

export default Resources;
