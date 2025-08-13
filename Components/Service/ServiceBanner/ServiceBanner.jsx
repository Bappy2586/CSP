import Hero from "@/Components/Ui/Hero/Hero";
import BannerImage from "../../../assets/images/Service/Banner/BannerImage.png";

const ServiceBanner = () => {
  const title = "Transform Your Business with Smart Cloud Services";
  const paragraph = "Flexible, scalable, and affordable cloud solutions";
  const button1Text = "Get for free now";
  const buttonRedirectLink = "/pricing";

  return (
    <div>
      <Hero
        BannerImage={BannerImage}
        title={title}
        paragraph2={paragraph}
        button1Text={button1Text}
        // buttonRedirectLink={buttonRedirectLink}
      ></Hero>
    </div>
  );
};

export default ServiceBanner;
