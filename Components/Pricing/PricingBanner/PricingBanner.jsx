"use client";

import Hero from "@/Components/Ui/Hero/Hero";
import backgroundImage from "../../../assets/images/Pricing/Banner/image.png";
const PricingBanner = () => {
  const buttonRedirectLink = "/pricing";
  return (
    <div>
      <Hero
        BannerImage={backgroundImage}
        title={`Scalable and Secure Cloud Solutions Flexible Pricing for Every Stage of Growth`}
        button1Text={`Start Free Trial`}
        button2Text={`Consult Experts`}
        buttonRedirectLink={buttonRedirectLink}
        paragraph1={`Explore our range of cloud services with transparent, competitive pricing, designed for maximum flexibility and efficiency to scale with your business needs.`}
      />
    </div>
  );
};

export default PricingBanner;
