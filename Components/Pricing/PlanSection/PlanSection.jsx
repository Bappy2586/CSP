"use client";
import compute from "@/assets/images/Pricing/plans/computer.png";
import database from "@/assets/images/Pricing/plans/database.png";
import networking from "@/assets/images/Pricing/plans/networking.png";
import storage from "@/assets/images/Pricing/plans/storage.png";
import PlanComponent from "@/Components/Ui/PlanComponent/PlanComponent";
import PricingPlanDropdown from "@/Components/Ui/PricingPlanDropdown/PricingPlanDropdown";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { scroller } from "react-scroll";

const PlanSection = () => {
  const searchParams = useSearchParams();
  const categoryParams = searchParams.get("category");

  const [openDropdownIndex, setOpenDropdownIndex] = useState(null);
  const [category, setCategory] = useState(null);
  const [priceView, setPriceView] = useState("monthly"); // Default to monthly
  const [cpu, setCpu] = useState("Shared"); // Default to Shared CPU

  // Update category and scroll when categoryParams changes
  useEffect(() => {
    if (categoryParams) {
      setCategory(categoryParams);
      scroller.scrollTo(categoryParams, {
        smooth: true,
        duration: 1000,
        offset: -100,
      });
    }
  }, [categoryParams]);


 const plans = [
    {
      name: "Compute",
      // icon: "https://csp.com/com_icom.png",
      icon: compute,

      categories: [
        {
          subCategory: "Shared CPU",

          title: "Shared CPU Pricing and Plans",

          paragraph:
            "Get reliable and affordable hosting with flexible Shared CPU plans.",

          plans: [
            {
              ram: [4, 8, 16, 32, 64],
              vcpu: [4, 8, 16, 32],
              ssd: [80, 160, 320, 640],
            },
          ],

          unitPrice: {
            shared: {},

            dedicated: {
              ramPricePerGB: 0.009,

              vcpuPrice: 0.02,

              ssdPricePerGB: 0.0005,
            },
          },

          discount: {
            monthly: 0.05,

            yearly: 0.15,
          },
        },

        {
          subCategory: "Dedicated CPU",
          title: "Dedicated CPU Pricing and Plans",
          paragraph:
            "Get reliable performance and power for your applications with Dedicated CPU Plans.",

          plans: [
            {
              ram: [4, 8, 16, 32, 64],
              vcpu: [4, 8, 16, 32],
              ssd: [80, 160, 320, 640],
            },
          ],
          unitPrice: {
            shared: {},
            dedicated: {
              ramPricePerGB: 0.009,
              vcpuPrice: 0.012,
              ssdPricePerGB: 0.0005,
            },
          },

          discount: {
            monthly: 0.05,
            yearly: 0.15,
          },
        },

        {
          subCategory: "Kubernetes",
          title: "Kubernetes Pricing and Plans",
          paragraph:
            "Effortlessly manage your containerized apps. Simplify your deployment process today.",

          plans: [
            {
              instanceType: [80, 160, 320, 640],
              node: 1,
              ram: [8, 16, 32, 64],
              vcpu: [4, 8, 16, 32],
            },
          ],

          unitPrice: {
            shared: {
              perInstancePrice: 0.007,
              ramPricePerGB: 0.015,
              perNode: 0.05,
            },
            dedicated: {
              perInstancePrice: 0.007,
              ramPricePerGB: 0.009,
              perNode: 0.05,
            },
          },
          discount: {
            monthly: 0,
            yearly: 0,
          },
        },
      ],
    },

    {
      name: "Storage",
      icon: storage,
      // icon: "https://csp.com/com_icom.png",

      categories: [
        {
          subCategory: "Block Storage",
          title: "Block Storage Pricing and Plans",
          paragraph:
            "Expand your storage with flexible and reliable block storage plans.",

          plans: [
            {
              storageSize: 1000,
            },
          ],

          unitPrice: {
            shared: {},
            dedicated: {
              perStoragePrice: 5,
            },
          },

          discount: {
            monthly: 0,
            yearly: 0,
          },
        },

        {
          subCategory: "Archive Storage",
          title: "Archive Storage Pricing and Plans",
          paragraph:
            "Store your data safely and affordably with our Archive Plans.",

          plans: [
            {
              storageSize: 1000,
            },
          ],

          unitPrice: {
            shared: {},
            dedicated: {
              perStoragePrice: 3,
            },
          },

          discount: {
            monthly: 0,
            yearly: 0,
          },
        },
      ],
    },

    {
      name: "Database",
      icon: database,
      // icon: "https://csp.com/com_icom.png",

      categories: [
        {
          subCategory: "MySQL",
          title: "Block Storage Pricing and Plans",
          paragraph:
            "Expand your storage with flexible and reliable block storage plans.",

          plans: [
            {
              instanceType: [80, 160, 320, 640],
              node: 1,
              ram: [8, 16, 32, 64],
              vcpu: [4, 8, 16, 32],
            },
          ],

          unitPrice: {
            shared: {
              perInstancePrice: 0.005,
              ramPricePerGB: 0.049,
              vcpuPrice: 0.02,
              perNode: 0.05,
            },
            dedicated: {
              perInstancePrice: 0.006,
              ramPricePerGB: 0.009,
              vcpuPrice: 0.12,
              perNode: 0.05,
            },
          },
          discount: {
            monthly: 0.05,
            yearly: 0.15,
          },
        },

        {
          subCategory: "PostGreSQL",
          title: "PostGreSQL Database Pricing and Plans",
          paragraph: "Upgrade to the best database plans with PostGreSQL.",

          plans: [
            {
              instanceType: [80, 160, 320, 640],
              node: 1,
              ram: [8, 16, 32, 64],
              vcpu: [4, 8, 16, 32],
            },
          ],

          unitPrice: {
            shared: {
              perInstancePrice: 0.002,
              ramPricePerGB: 0.009,
              vcpuPrice: 0.02,
              perNode: 0.05,
            },
            dedicated: {
              perInstancePrice: 0.003,
              ramPricePerGB: 0.009,

              vcpuPrice: 0.04,
              perNode: 0.05,
            },
          },
          discount: {
            monthly: 0.05,
            yearly: 0.15,
          },
        },
      ],
    },

    {
      name: "Networking",
      icon: networking,
      // icon: "https://csp.com/com_icom.png",

      categories: [
        {
          subCategory: "Load Balancer",
          title: "LoadBalancer Pricing and Plans",
          paragraph:
            "Keep your servers running smoothly with our Load Balancer Plans.",
          plans: [
            {
              ram: [4, 8, 16, 32, 64],
              vcpu: [4, 8, 16, 32],
              ssd: [80, 160, 320, 640],
            },
          ],
          unitPrice: {
            shared: {
              ramPricePerGB: 0.079,
              vcpuPrice: 0.02,
              ssdPricePerGB: 0.0005,
            },
            dedicated: {
              ramPricePerGB: 0.049,
              vcpuPrice: 0.02,
              ssdPricePerGB: 0.0005,
            },
          },

          discount: {
            monthly: 0,
            yearly: 0,
          },
        },
      ],
    },
  ];



  const handleToggleDropdown = (index) => {
    setOpenDropdownIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section className="md:p-4 py-10 lg:py-14 lg:pb-24 bg-[#e5fdff]">
      <div className="mx-auto p-4 my-6 space-y-2 text-center">
        <h2>Affordable Plans Customized for You</h2>
        <p className="py-5">
          Reliable and secure service at an affordable price
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-2 w-full h-full container">
        <div
          className="bg-white shadow rounded-md w-full md:w-[40%] lg:w-[20%] 
          md:sticky top-[80px] md:top-[110px] min-h-[300px] self-start overflow-y-auto max-h-[calc(100vh-200px)] md:max-h-[calc(100vh-250px)]"
        >
          <div className="flex flex-col">
            {plans.map((singleData, i) => (
              <div key={i} className="border-b border-gray-400 p-4">
                <div
                  className="flex items-center justify-between cursor-pointer transform transition-transform duration-500"
                  onClick={() => {
                    handleToggleDropdown(i);
                  }}
                >
                  <div className="flex items-center gap-4">
                    <Image
                      src={singleData.icon}
                      alt={singleData.name}
                      className="w-8 h-8"
                    />
                    <p className="font-semibold">{singleData?.name}</p>
                  </div>

                  <p className="text-md transition-all duration-500 ease-in-out">
                    {openDropdownIndex === i ? <FaMinus /> : <FaPlus />}
                  </p>
                </div>

                {openDropdownIndex === i && (
                  <div className="m-3">
                    <PricingPlanDropdown
                      setCategory={setCategory}
                      category={category}
                      singleData={singleData}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-md w-full md:w-[60%] lg:w-[80%] p-2 sm:p-4 lg:p-6 overflow-y-auto">
          <div className="flex flex-col gap-6 sm:gap-8 lg:gap-10">
         {plans.map((singlePlan, i) => (
              singlePlan.categories.map((singleCategory, j) => (
                <PlanComponent
                  key={`${i}-${j}`} // Use a unique key for nested maps
                  singlePlan={singlePlan}
                  singleCategory={singleCategory}
                  category={category}
                  priceView={priceView}
                  setPriceView={setPriceView}
                  cpu={cpu}
                  setCpu={setCpu}
                />
              ))
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlanSection;
