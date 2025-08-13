"use client";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Element } from "react-scroll";
import compute from "../../../assets/images/Pricing/plans/computer.png";
import database from "../../../assets/images/Pricing/plans/database.png";
import networking from "../../../assets/images/Pricing/plans/networking.png";
import storage from "../../../assets/images/Pricing/plans/storage.png";

const PlanComponent = ({
  singlePlan,
  singleCategory,
  category,
  priceView,
  setPriceView,
  cpu,
  setCpu,
}) => {
  const [selectedRam, setSelectedRam] = useState(
    singleCategory.plans[0]?.ram?.[0] || 0
  );
  const [selectedVcpu, setSelectedVcpu] = useState(
    singleCategory.plans[0]?.vcpu?.[0] || 0
  );
  const [selectedSsd, setSelectedSsd] = useState(
    singleCategory.plans[0]?.ssd?.[0] || 0
  );
  const [selectedInstanceType, setSelectedInstanceType] = useState(
    singleCategory.plans[0]?.instanceType?.[0] || 0
  );
  const [nodeValues, setNodeValues] = useState(
    singleCategory.plans.map((plan) => plan.node || 1)
  );
  const [storageSizes, setStorageSizes] = useState(
    singleCategory.plans.map((plan) => plan.storageSize || 1000)
  );

  const categoryIcons = {
    Compute: compute,
    Storage: storage,
    Database: database,
    Networking: networking,
  };

  const getIcon = () => {
    return categoryIcons[singlePlan?.name] || compute;
  };

  const handleNodeChange = (index, value) => {
    const newNodeValues = [...nodeValues];
    newNodeValues[index] = value >= 1 ? value : 1;
    setNodeValues(newNodeValues);
  };

  const handleStorageSizeChange = (index, value) => {
    const newStorageSizes = [...storageSizes];
    newStorageSizes[index] = value >= 1 ? value : 1;
    setStorageSizes(newStorageSizes);
  };

  const isSharedPricingAvailable =
    Object.keys(singleCategory?.unitPrice?.shared)?.length > 0;

  const calculatePayablePrice = (
    plan,
    priceView,
    ram,
    vcpu,
    ssd,
    node = 1,
    instanceType,
    storageSize,
    cpuType = "Shared"
  ) => {
    let hourlyPrice = 0;
    let monthlyPrice = 0;
    let yearlyPrice = 0;
    const discount =
      priceView === "yearly"
        ? singleCategory?.discount?.yearly
        : singleCategory?.discount?.monthly;

    const unitPrice =
      cpuType === "Shared" && isSharedPricingAvailable
        ? singleCategory?.unitPrice?.shared
        : singleCategory?.unitPrice?.dedicated;

    if (
      ["Shared CPU", "Dedicated CPU", "Load Balancer"].includes(
        singleCategory?.subCategory
      )
    ) {
      hourlyPrice =
        ram * (unitPrice.ramPricePerGB || 0) +
        vcpu * (unitPrice.vcpuPrice || 0) +
        ssd * (unitPrice.ssdPricePerGB || 0);
    } else if (["Kubernetes"].includes(singleCategory.subCategory)) {
      hourlyPrice =
        instanceType * (unitPrice.perInstancePrice || 0) +
        ram * (unitPrice.ramPricePerGB || 0) +
        node * (unitPrice.perNode || 0);
    } else if (["MySQL", "PostGreSQL"].includes(singleCategory.subCategory)) {
      hourlyPrice =
        instanceType * (unitPrice.perInstancePrice || 0) +
        ram * (unitPrice.ramPricePerGB || 0) +
        node * (unitPrice.perNode || 0);
    } else if (
      ["Block Storage", "Archive Storage"].includes(singleCategory.subCategory)
    ) {
      const perGBPrice = unitPrice.perStoragePrice;
      monthlyPrice = storageSize * perGBPrice;
      yearlyPrice = monthlyPrice * 12;
      const payablePrice =
        priceView === "yearly"
          ? yearlyPrice * (1 - discount)
          : monthlyPrice * (1 - discount);
      return {
        discount: discount * 100,
        perGBPrice: perGBPrice,
        payablePrice: payablePrice.toFixed(2),
        priceLabel: priceView === "yearly" ? "$/year" : "$/mon",
      };
    }

    monthlyPrice = hourlyPrice * 720;
    yearlyPrice = monthlyPrice * 12;
    const payablePrice =
      priceView === "yearly"
        ? yearlyPrice * (1 - discount)
        : monthlyPrice * (1 - discount);

    return {
      discount: discount * 100,
      payablePrice: payablePrice.toFixed(2),
      priceLabel: priceView === "yearly" ? "$/year" : "$/mon",
    };
  };

  useEffect(() => {
    setSelectedRam(singleCategory.plans[0]?.ram?.[0] || 0);
    setSelectedVcpu(singleCategory.plans[0]?.vcpu?.[0] || 0);
    setSelectedSsd(singleCategory.plans[0]?.ssd?.[0] || 0);
    setSelectedInstanceType(singleCategory.plans[0]?.instanceType?.[0] || 0);
    setNodeValues(singleCategory.plans.map((plan) => plan.node || 1));
    setStorageSizes(singleCategory.plans.map((plan) => plan.storageSize || 1000));
  }, [singleCategory]);

  const calculatedPrices = useMemo(() => {
    return singleCategory.plans.map((plan, index) =>
      calculatePayablePrice(
        plan,
        priceView,
        selectedRam,
        selectedVcpu,
        selectedSsd,
        nodeValues[index],
        selectedInstanceType,
        storageSizes[index],
        cpu
      )
    );
  }, [
    singleCategory,
    priceView,
    selectedRam,
    selectedVcpu,
    selectedSsd,
    nodeValues,
    selectedInstanceType,
    storageSizes,
    cpu,
  ]);

  const renderTable = () => {
    const plans = singleCategory?.plans || [];
    if (!plans?.length) return <div>No plans available for this category.</div>;

    switch (singleCategory?.subCategory) {
      case "Shared CPU":
      case "Dedicated CPU":
        return (
          <div>
            <div className="flex justify-end mb-4">
              <button
                onClick={() => setPriceView("yearly")}
                className={`px-4 py-2 rounded-l-full border border-gray-300 ${
                  priceView === "yearly" ? "bg-gray-200" : "bg-white"
                }`}
              >
                Yearly
              </button>
              <button
                onClick={() => setPriceView("monthly")}
                className={`px-4 py-2 rounded-r-full border border-gray-300 ${
                  priceView === "monthly" ? "bg-gray-200" : "bg-white"
                }`}
              >
                Monthly
              </button>
            </div>
            <table className="min-w-full text-xs sm:text-sm md:text-base">
              <thead>
                <tr className="bg-[#f8fafd] border-b border-gray-200">
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    RAM
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    vCPU
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    SSD Disk
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    Discount
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    Payable Price
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700"></th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200 text-center">
                {plans.map((plan, i) => {
                  const { discount, payablePrice, priceLabel } =
                    calculatedPrices[i];
                  return (
                    <tr key={i}>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        <select
                          value={selectedRam}
                          onChange={(e) =>
                            setSelectedRam(parseInt(e.target.value))
                          }
                          className="border rounded px-2 py-1"
                        >
                          {plan.ram.map((option, idx) => (
                            <option key={idx} value={option}>
                              {option} GB
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        <select
                          value={selectedVcpu}
                          onChange={(e) =>
                            setSelectedVcpu(parseInt(e.target.value))
                          }
                          className="border rounded px-2 py-1"
                        >
                          {plan.vcpu.map((option, idx) => (
                            <option key={idx} value={option}>
                              {option} vCPU
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        <select
                          value={selectedSsd}
                          onChange={(e) =>
                            setSelectedSsd(parseInt(e.target.value))
                          }
                          className="border rounded pxPS-2 py-1"
                        >
                          {plan.ssd.map((option, idx) => (
                            <option key={idx} value={option}>
                              {option} GB
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        {discount > 0 ? `${discount}%` : "--"}
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        ${payablePrice} {priceLabel.split("/")[1]}
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4">
                        <button className="pricing-plan-btn">→</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );

      case "Kubernetes":
      case "MySQL":
      case "PostGreSQL":
        return (
          <div>
            {isSharedPricingAvailable && (
              <div className="flex justify-end mb-4">
                <button
                  onClick={() => setCpu("Shared")}
                  className={`px-4 py-2 rounded-l-full border border-gray-300 ${
                    cpu === "Shared" ? "bg-gray-200" : "bg-white"
                  }`}
                >
                  Shared CPU
                </button>
                <button
                  onClick={() => setCpu("Dedicated")}
                  className={`px-4 py-2 rounded-r-full border border-gray-300 ${
                    cpu === "Dedicated" ? "bg-gray-200" : "bg-white"
                  }`}
                >
                  Dedicated CPU
                </button>
              </div>
            )}
            <table className="min-w-full text-xs sm:text-sm md:text-base">
              <thead>
                <tr className="bg-[#f8fafd] border-b border-gray-200">
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    Instance Type
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    Node
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    RAM
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    Discount
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    Payable Price
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700"></th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200 text-center">
                {plans.map((plan, i) => {
                  const { discount, payablePrice, priceLabel } =
                    calculatedPrices[i];
                  return (
                    <tr key={i}>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        <select
                          value={selectedInstanceType}
                          onChange={(e) =>
                            setSelectedInstanceType(parseInt(e.target.value))
                          }
                          className="border rounded px-2 py-1"
                        >
                          {plan.instanceType?.map((option, idx) => (
                            <option key={idx} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        <input
                          type="number"
                          value={nodeValues[i]}
                          onChange={(e) =>
                            handleNodeChange(i, parseInt(e.target.value))
                          }
                          min="1"
                          className="border rounded px-2 py-1 w-16 text-center"
                        />
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        <select
                          value={selectedRam}
                          onChange={(e) =>
                            setSelectedRam(parseInt(e.target.value))
                          }
                          className="border rounded px-2 py-1"
                        >
                          {plan.ram?.map((option, idx) => (
                            <option key={idx} value={option}>
                              {option} GB
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        {discount > 0 ? `${discount}%` : "--"}
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        ${payablePrice} {priceLabel.split("/")[1]}
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4">
                        <button className="pricing-plan-btn">→</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );

      case "Block Storage":
      case "Archive Storage":
        return (
          <table className="min-w-full text-xs sm:text-sm md:text-base">
            <thead>
              <tr className="bg-[#f8fafd] border-b border-gray-200">
                <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                  Storage Size
                </th>
                <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                  Per GB Price
                </th>
                <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                  Discount
                </th>
                <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                  Payable Price
                </th>
                <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700"></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200 text-center">
              {plans.map((plan, i) => {
                const { discount, payablePrice, priceLabel, perGBPrice } =
                  calculatedPrices[i];
                return (
                  <tr key={i}>
                    <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                      <input
                        type="number"
                        value={storageSizes[i]}
                        onChange={(e) =>
                          handleStorageSizeChange(i, parseInt(e.target.value))
                        }
                        min="1"
                        className="border rounded px-2 py-1 w-24 text-center"
                      />{" "}
                      GB
                    </td>
                    <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                      ${perGBPrice.toFixed(2)}/GB
                    </td>
                    <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                      {discount > 0 ? `${discount}%` : "--"}
                    </td>
                    <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                      ${payablePrice} {priceLabel.split("/")[1]}
                    </td>
                    <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4">
                      <button className="pricing-plan-btn">→</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        );

      case "Load Balancer":
        return (
          <div>
            {isSharedPricingAvailable && (
              <div className="flex justify-end mb-4">
                <button
                  onClick={() => setCpu("Shared")}
                  className={`px-4 py-2 rounded-l-full border border-gray-300 ${
                    cpu === "Shared" ? "bg-gray-200" : "bg-white"
                  }`}
                >
                  Shared CPU
                </button>
                <button
                  onClick={() => setCpu("Dedicated")}
                  className={`px-4 py-2 rounded-r-full border border-gray-300 ${
                    cpu === "Dedicated" ? "bg-gray-200" : "bg-white"
                  }`}
                >
                  Dedicated CPU
                </button>
              </div>
            )}
            <table className="min-w-full text-xs sm:text-sm md:text-base">
              <thead>
                <tr className="bg-[#f8fafd] border-b border-gray-200">
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    RAM
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    vCPU
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    SSD Disk
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    Discount
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700">
                    Payable Price
                  </th>
                  <th className="px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-medium tracking-wider text-gray-700"></th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200 text-center">
                {plans.map((plan, i) => {
                  const { discount, payablePrice, priceLabel } =
                    calculatedPrices[i];
                  return (
                    <tr key={i}>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        <select
                          value={selectedRam}
                          onChange={(e) =>
                            setSelectedRam(parseInt(e.target.value))
                          }
                          className="border rounded px-2 py-1"
                        >
                          {plan.ram?.map((option, idx) => (
                            <option key={idx} value={option}>
                              {option} GB
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        <select
                          value={selectedVcpu}
                          onChange={(e) =>
                            setSelectedVcpu(parseInt(e.target.value))
                          }
                          className="border rounded px-2 py-1"
                        >
                          {plan.vcpu?.map((option, idx) => (
                            <option key={idx} value={option}>
                              {option} vCPU
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        <select
                          value={selectedSsd}
                          onChange={(e) =>
                            setSelectedSsd(parseInt(e.target.value))
                          }
                          className="border rounded px-2 py-1"
                        >
                          {plan.ssd?.map((option, idx) => (
                            <option key={idx} value={option}>
                              {option} GB
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        {discount > 0 ? `${discount}%` : "--"}
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4 text-gray-800">
                        ${payablePrice} {priceLabel.split("/")[1]}
                      </td>
                      <td className="px-2 sm:px-4 md:px-6 py-2 sm:py-4">
                        <button className="pricing-plan-btn">→</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );

      default:
        return <div>Unsupported plan category.</div>;
    }
  };

  return (
    <Element name={`${singleCategory?.subCategory}`} className="scroll-mt-0">
      <div
        className={`p-4 sm:p-6 rounded-lg shadow-md ${
          category === singleCategory?.subCategory
            ? "border border-accent"
            : "bg-white border border-gray-50"
        }`}
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <Image
            src={getIcon()}
            alt={`${singlePlan.name}`}
            className="w-8 h-8 sm:w-10 sm:h-10"
            width={40}
            height={40}
          />
          <div className="flex flex-col">
            <h6 className="text-lg sm:text-xl md:text-2xl font-semibold leading-6 sm:leading-8 md:leading-10 tracking-wide text-gray-800">
              {singleCategory?.title}
            </h6>
            <p className="text-xs sm:text-sm md:text-base text-gray-600">
              {singleCategory?.paragraph}
            </p>
          </div>
        </div>

        <div className="my-4 sm:my-6 md:my-8">
          <div className="overflow-x-auto">{renderTable()}</div>
        </div>
      </div>
    </Element>
  );
};

export default PlanComponent;