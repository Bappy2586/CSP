import Hero from "@/Components/Ui/Hero/Hero";
import React from "react";
import BannerImage from "../../../assets/images/Products/Banner/bgimage.png";
// products page banner component
const ProductBanner = () => {
  const title = "Dedicated Cloud Servers for High-Performance Tasks";
  const paragraph1 =
    "Our cloud servers give you exclusive access to powerful CPU instances. This ensures consistent, uninterrupted performance for your most demanding tasks.";
  const paragraph2 =
    " No more slowdowns from shared resources. Our dedicated cloud servers provide exclusive access to powerful CPUs for reliable and uninterrupted performance. Built for demanding workloads, they ensure fast speeds and stable operation. Plus, you have full control to restart, rebuild, or reboot anytime.";

  const button1Text = "Start Free Trial";
  const button2Text = "Consult Experts";

  return (
    <Hero
      BannerImage={BannerImage}
      title={title}
      paragraph1={paragraph1}
      paragraph2={paragraph2}
      button1Text={button1Text}
      button2Text={button2Text}
    />
  );
};

export default ProductBanner;
