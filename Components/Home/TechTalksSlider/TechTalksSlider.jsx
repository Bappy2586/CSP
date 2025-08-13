"use client";
import TechTalkSliderCard from "@/Components/Ui/TechTalkSliderCard/TechTalkSliderCard";
import { useEffect, useState } from "react";
import img2 from "../../../assets/images/Home/TechTalkSlider/Frame 47405(1).png";
import img1 from "../../../assets/images/Home/TechTalkSlider/Frame 47406(2).png";
import img3 from "../../../assets/images/Home/TechTalkSlider/Frame 47407(3).png";

const TechTalksSlider = () => {
  const sliderData = [
    {
      id: 1,
      title: "Trusted by leaders in the industry",
      img: img1,
      rating: 4,
      description: "Redirect to the solution page’s “By Industry” section",
    },
    {
      id: 2,
      title: "Trusted by leaders in the industry",
      img: img2,
      rating: 3,
      description: "Redirect to the solution page’s “By Industry” section",
    },
    {
      id: 3,
      title: "Trusted by leaders in the industry",
      img: img3,
      rating: 5,
      description:
        "Top companies rely on these cloud services for unmatched performance,security, and scalability, driving their growth and success.",
    },
    {
      id: 4,
      title: "Trusted by leaders in the industry",
      img: img1,
      rating: 2,
      description: "Redirect to the solution page’s “By Industry” section",
    },
    {
      id: 5,
      title: "delivering consistent performance as your needs grow.",
      img: img2,
      rating: 4.5,
      description: "delivering consistent performance as your needs grow.",
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-play functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev === sliderData.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(timer);
  }, [sliderData.length]);

  // Handle dot click
  const handleDotClick = (index) => {
    setActiveSlide(index);
  };

  return (
    <section className="py-10 lg:py-20 overflow-hidden my-5">
      <div className="flex flex-col gap-3 mx-auto py-10 text-center">
        <h2>Tech Talks & Insights</h2>
      </div>
      <div className="container px-2 lg:px-0">
        {/* Slider Container */}
        <div className="relative">
          <div className="overflow-hidden relative">
            {sliderData.map((data, i) => (
              <div
                key={i}
                className={`w-full transition-opacity duration-1000 ease-in-out ${
                  i === activeSlide
                    ? "opacity-100 relative"
                    : "opacity-0 absolute top-0 left-0 pointer-events-none"
                }`}
              >
                <TechTalkSliderCard data={data} />
              </div>
            ))}
          </div>

          {/* Custom Dots */}
          <div className="-mt-5 flex justify-center gap-2">
            {sliderData.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-3 h-3 rounded-full z-20 cursor-pointer ${
                  activeSlide === index ? "bg-primary" : "bg-gray-100"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechTalksSlider;

// "use client";
// import TechTalkSliderCard from "@/Components/Ui/TechTalkSliderCard/TechTalkSliderCard";
// import { useState } from "react";
// import Slider from "react-slick";
// import img2 from "../../../assets/images/Home/TechTalkSlider/Frame 47405(1).png";
// import img1 from "../../../assets/images/Home/TechTalkSlider/Frame 47406(2).png";
// import img3 from "../../../assets/images/Home/TechTalkSlider/Frame 47407(3).png";

// const TechTalksSlider = () => {
//   const sliderData = [
//     {
//       id: 1,
//       title: "Trusted by leaders in the industry",
//       img: img1,
//       rating: 4,
//       description: "Redirect to the solution page’s “By Industry” section",
//     },
//     {
//       id: 2,
//       title: "Trusted by leaders in the industry",
//       img: img2,
//       rating: 3,
//       description: "Redirect to the solution page’s “By Industry” section",
//     },
//     {
//       id: 3,
//       title: "Trusted by leaders in the industry",
//       img: img3,
//       rating: 5,
//       description:
//         "Top companies rely on these cloud services for unmatched performance,security, and scalability, driving their growth and success.",
//     },
//     {
//       id: 4,
//       title: "Trusted by leaders in the industry",
//       img: img1,
//       rating: 2,
//       description: "Redirect to the solution page’s “By Industry” section",
//     },
//     {
//       id: 5,
//       title: "delivering consistent performance as your needs grow.",
//       img: img2,
//       rating: 4.5,
//       description: "delivering consistent performance as your needs grow.",
//     },
//   ];

//   const [oldSlide, setOldSlide] = useState(0);
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [activeSlide2, setActiveSlide2] = useState(0);

//   // const settings = {
//   //   dots: true,
//   //   infinite: true,
//   //   speed: 1000,
//   //   autoplay: true,
//   //   autoplaySpeed: 3000,
//   //   slidesToShow: 1,
//   //   slidesToScroll: 1,
//   //   beforeChange: (current, next) => {
//   //     setOldSlide(current);
//   //     setActiveSlide(next);
//   //   },
//   //   afterChange: (current) => setActiveSlide2(current),
//   // };

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 1000,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     beforeChange: (current, next) => {
//       setOldSlide(current);
//       setActiveSlide(next);
//     },
//     afterChange: (current) => setActiveSlide2(current),
//     appendDots: (dots) => (
//       <div>
//         <ul className="xl:-mt-20">{dots}</ul>
//       </div>
//     ),
//   };

//   return (
//     <section className="py-10 lg:py-20  overflow-hidden my-5">
//       <div className=" flex flex-col gap-3 mx-auto  py-10 text-center">
//         <h2 className="">
//           Tech Talks & Insights
//         </h2>
//       </div>
//       <div className="container px-2 lg:px-0">
//         <Slider {...settings}>
//           {sliderData.map((data,i) => (
//             <TechTalkSliderCard key={i} data={data} />
//           ))}
//         </Slider>
//       </div>
//     </section>
//   );
// };

// export default TechTalksSlider;
