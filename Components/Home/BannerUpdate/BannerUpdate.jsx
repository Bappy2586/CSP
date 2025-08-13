"use client";
const { useEffect, useState } = require("react");
const Slider = require("react-slick").default;
const { motion } = require("framer-motion");
const Link = require("next/link").default;
const Image = require("next/image").default;
const cmsService = require("@/Lib/api/cmsService").default;
const SliderCard =
  require("@/Components/Ui/SliderCard/SliderCard").default;

const BannerUpdate = () => {
  const [yAnimation, setYAnimation] = useState([0, -15, 0]);
  const [isClient, setIsClient] = useState(false);

  const [heading, setHeading] = useState("");
  const [description, setDescription] = useState("");
  const [trialText, setTrialText] = useState("");
  const [sliderCardData, setSliderCardData] = useState([]);
  const [bannerImage, setBannerImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setIsClient(true);
    async function fetchBannerData() {
      try {
        const res = await cmsService.getWebsiteContent();
        const homePage = res?.data?.en?.["home-page"];

        const heroSection =
          homePage?.["hero-section-for-home"];
        setHeading(heroSection?.heading || "");
        setDescription(heroSection?.description || "");
        setTrialText(heroSection?.trialText || "");
        setBannerImage(heroSection?.image || null);

        const sliderCards = homePage?.["slider-cards"];
        setSliderCardData(
          Array.isArray(sliderCards) ? sliderCards : []
        );
      } catch (err) {
        setHeading("");
        setDescription("");
        setTrialText("");
        setBannerImage(null);
        setSliderCardData([]);
      } finally {
        setLoading(false);
      }
    }
    fetchBannerData();
  }, []);

  const settings = {
    infinite: true,
    speed: 1500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 2 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
      { breakpoint: 320, settings: { slidesToShow: 1 } },
    ],
  };

  useEffect(() => {
    const updateAnimation = () => {
      if (window.innerWidth >= 768) {
        setYAnimation([0, -20, 0]);
      } else {
        setYAnimation([0, -15, 0]);
      }
    };
    updateAnimation();
    window.addEventListener("resize", updateAnimation);
    return () =>
      window.removeEventListener("resize", updateAnimation);
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }
  if (
    !heading &&
    !description &&
    sliderCardData.length === 0
  ) {
    return <div>No Banner Data</div>;
  }

  return (
    <div className="relative min-h-[900px] bg-cover bg-center mb-32 md:mb-0">
      <Image
        alt="Background"
        src={bannerImage ? bannerImage : backgroundImage}
        fill
        objectFit="cover"
        className="absolute top-0 left-0 z-[-1]"
        priority
      />

      <div className="container ">
        <div className="flex flex-col-reverse justify-center mx-auto md:px-[10px] lg:px-0 sm:py-4 md:py-0 lg:py-2 lg:flex-row lg:justify-between">
          <div className="flex flex-col justify-center text-center rounded-sm lg:max-w-md xl:max-w-xl lg:text-left lg:mt-0 md:mb-96 lg:mb-0 animate__animated animate__fadeInRight animate-fast">
            <h1 className="w-full text-accent">
              {heading}
            </h1>
            <p className="xl:w-xl sm:text-sm md:text-[16px] text-justify mx-auto py-4 tracking-wide">
              {description}
            </p>
            <div className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start">
              <Link
                href={"/signup"}
                className="primary-button text-white mt-4"
              >
                Get For Free Now
              </Link>
            </div>
            <p className="mt-3 text-accent text-xl font-bold my-16">
              {trialText}
            </p>
          </div>

          <div>
            <motion.div
              className="flex items-center justify-center p-4 sm:my-32 md:my-0 lg:mt-0 md:h-[540px] md:w-[540px] xl:w-[600px] xl:h-[600px] mx-auto"
              animate={{ y: yAnimation }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                src={cloudImage}
                alt="cloudImage"
                layout="responsive"
                width={80}
                height={80}
              />
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-14 md:bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-[780px]">
          <div className="relative">
            <Image
              className="hidden sm:block"
              src={laptopImage}
              alt="laptopImage"
              layout="responsive"
              width={780}
              height={480}
            />
            <div className="absolute transform -translate-y-1/2 md:top-1/2 left-1/2 -translate-x-1/2 w-[90%] max-w-[600px] ">
              {isClient && sliderCardData.length > 0 && (
                <Slider
                  {...settings}
                  className="overflow-hidden "
                >
                  {sliderCardData.map((data, i) => {
                    const textColor =
                      i % 2 === 0
                        ? "text-[#2E64ED]"
                        : "text-primary";
                    return (
                      <div
                        key={i}
                        className=""
                      >
                        <SliderCard
                          textColor={textColor}
                          data={data}
                        />
                      </div>
                    );
                  })}
                </Slider>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

module.exports = BannerUpdate;
