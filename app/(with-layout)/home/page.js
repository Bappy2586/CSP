"use client"
import Banner from "@/Components/Home/Banner/Banner";
import BannerUpdate from "@/Components/Home/BannerUpdate/BannerUpdate";
import CareAbout from "@/Components/Home/CareAbout/CareAbout";
import CloudProduct from "@/Components/Home/CloudProduct/CloudProduct";
import ExperienceSection from "@/Components/Home/ExperienceSection/ExperienceSection";
import GlobalPartners from "@/Components/Home/GlobalPartners/GlobalPartners";
import ServerSection from "@/Components/Home/ServerSection/ServerSection";
import TechTalksSlider from "@/Components/Home/TechTalksSlider/TechTalksSlider";
import TransformBusiness from "@/Components/Home/TransformBusiness/TransformBusiness";
import HappyCustomer from "@/Components/Ui/HappyCustomer/HappyCustomer";
import { useEffect, useState } from "react";

import cmsService from "../../../Lib/api/cmsService"





export default function Home() {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cmsData = await cmsService.getWebsiteContent();
        console.log("All CMS Data:", cmsData); // ✅ You will see all data here
        setData(cmsData);
      } catch (error) {
        console.error("Failed to load CMS data:", error);
        setErrorMsg("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);


  return (
    <div>
      <Banner />
      {/* <BannerUpdate/> */}
      <ExperienceSection />
      <ServerSection />
      <CloudProduct />
      <CareAbout />
      <TechTalksSlider />
      <GlobalPartners />
      <TransformBusiness />
      <HappyCustomer/>
    </div>
  );
}
