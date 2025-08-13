import Hero from "@/Components/Ui/Hero/Hero";
import BannerImage from "../../../assets/images/Solution/banner/bgimage.png";

const SolutionBanner = () => {
  const title = "Your Cloud Companion for Everything";
  const paragraph =
    "We’ll help you move from just managing your cloud to optimizing it.";
  const button1Text = "Get for free now";
  const buttonRedirectLink = "/pricing";

  return (
    <div>
      <Hero
        BannerImage={BannerImage}
        title={title}
        paragraph2={paragraph}
        button1Text={button1Text}
        buttonRedirectLink={buttonRedirectLink}
      ></Hero>
    </div>
  );
};

export default SolutionBanner;
