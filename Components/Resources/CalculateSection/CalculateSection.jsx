"use client";
import Image from "next/image";
import { useState } from "react";
import rightReg from "../../../assets/images/Resources/CalculateSection/left-reg.png";
import leftReg from "../../../assets/images/Resources/CalculateSection/right-reg.png";

const CalculateSection = () => {
  // Existing states
  const [cloudProvider, setCloudProvider] = useState("Azure");
  const [calculationMethod, setCalculationMethod] = useState("Disk Spend");
  const [diskBudget, setDiskBudget] = useState("");
  const [billingPeriod, setBillingPeriod] = useState("Yearly");
  const [billingStorage, setBillingStorage] = useState("TB");
  const [diskUtilization, setDiskUtilization] = useState(25);
  const [dataGrowthRate, setDataGrowthRate] = useState(25);

  // New state for blur effect
  const [isBlurred, setIsBlurred] = useState(true);

  // Handle Calculate button click
  const handleCalculate = () => {
    console.log({
      cloudProvider,
      calculationMethod,
      diskBudget,
      billingPeriod,
      diskUtilization,
      dataGrowthRate,
      billingStorage,
    });
    setIsBlurred(false);
  };

  // Handle Reset button click
  const handleReset = () => {
    setCloudProvider("Azure");
    setCalculationMethod("Disk Spend");
    setDiskBudget("");
    setBillingPeriod("Yearly");
    setBillingStorage("TB");
    setDiskUtilization(25);
    setDataGrowthRate(25);
    setIsBlurred(true);
  };

  return (
    <section className="py-10 lg:py-20 bg-[#f0feff]">
      <div className="container my-10 px-2 lg:px-0 flex flex-col lg:flex-row w-full gap-4">
        <div className="flex flex-col bg-[#303136] p-6 py-20 rounded-xl shadow-lg w-full lg:w-[40%] text-white">
          {/* Header: Choose your cloud provider */}
          <p className="text-[10px] mb-4">Choose your cloud provider</p>
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 border border-gray-500/50 rounded-lg px-1 py-2">
            {["Azure", "GCP", "AWS"].map((provider, i) => (
              <button
                key={i}
                onClick={() => setCloudProvider(provider)}
                className={`px-10 lg:px-8 xl:px-10 py-2 rounded-md transition-colors duration-300 ease-in-out text-[15px] cursor-pointer ${
                  cloudProvider === provider
                    ? "border border-primary text-primary"
                    : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
                }`}
              >
                {provider}
              </button>
            ))}
          </div>

          {/* Calculation Method */}
          <li className="text-[10px] my-5">Calculate using</li>
          <div className="border border-gray-500/50 rounded-lg flex flex-col gap-3 justify-between items-center py-1 px-1">
            <div className="flex items-center justify-between gap-3 p-1 rounded-lg bg-[#0d0d0e] w-full mx-auto">
              <button
                onClick={() => setCalculationMethod("Disk Spend")}
                className={`px-4 py-2 rounded-md text-[15px] transition-colors duration-300 ease-in-out cursor-pointer ${
                  calculationMethod === "Disk Spend"
                    ? "border border-primary text-primary"
                    : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
                }`}
              >
                Disk Spend
              </button>
              <span className="text-gray-400">Or</span>
              <button
                onClick={() => setCalculationMethod("Disk Provisioned")}
                className={`px-4 py-2 rounded-md transition-colors duration-300 ease-in-out text-[15px] cursor-pointer ${
                  calculationMethod === "Disk Provisioned"
                    ? "border border-primary text-primary"
                    : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
                }`}
              >
                Disk Provisioned
              </button>
            </div>

            {/* Disk Spend Input and Billing Period */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <p className="absolute right-0 bg-gray-700 p-2 rounded-r-md">
                  {calculationMethod === "Disk Provisioned"
                    ? billingStorage
                    : "$"}
                </p>
                <input
                  type="text"
                  value={diskBudget}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value === "" || /^\d*\.?\d*$/.test(value)) {
                      setDiskBudget(value);
                    }
                  }}
                  className="w-full p-2 rounded-md bg-gray-800 text-white outline outline-gray-700 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex items-center gap-1">
                {calculationMethod === "Disk Provisioned" && (
                  <>
                    <button
                      onClick={() => setBillingStorage("TB")}
                      className={`px-8 py-2 rounded-md font-medium transition-colors duration-300 ease-in-out text-[15px] ${
                        billingStorage === "TB"
                          ? "border border-primary text-primary"
                          : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
                      }`}
                    >
                      TB
                    </button>
                    <button
                      onClick={() => setBillingStorage("GB")}
                      className={`px-8 py-2 rounded-md transition-colors duration-300 ease-in-out text-[15px] ${
                        billingStorage === "GB"
                          ? "border border-primary text-primary"
                          : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
                      }`}
                    >
                      GB
                    </button>
                  </>
                )}

                {calculationMethod === "Disk Spend" && (
                  <>
                    <button
                      onClick={() => setBillingPeriod("Yearly")}
                      className={`px-4 py-2 rounded-md font-medium transition-colors duration-300 ease-in-out text-[15px] ${
                        billingPeriod === "Yearly"
                          ? "border border-primary text-primary"
                          : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
                      }`}
                    >
                      Yearly
                    </button>
                    <button
                      onClick={() => setBillingPeriod("Monthly")}
                      className={`px-4 py-2 rounded-md transition-colors duration-300 ease-in-out text-[15px] ${
                        billingPeriod === "Monthly"
                          ? "border border-primary text-primary"
                          : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
                      }`}
                    >
                      Monthly
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Note */}
          {diskUtilization > 45 ? (
            <p className="text-xs text-gray-400 mt-6">
              *Great! Your higher-than-average disk utilization suggests key
              areas for optimization and cost savings.
            </p>
          ) : diskUtilization >= 25 ? (
            <p className="text-xs text-gray-400 mt-6">
              *Your disk utilization is close to the industry average of 25%,
              but optimization can lead to greater savings.
            </p>
          ) : (
            <p className="text-xs text-gray-400 mt-6">
              *Your storage usage is near the typical industry rate of 25%, but
              optimizing it could unlock bigger savings.
            </p>
          )}

          {/* Sliders */}
          <div className="mb-6">
            {/* Disk Utilization Slider */}
            <div className="mb-4">
              <label className="block text-xs mb-2 text-end">
                Disk Utilization
              </label>
              <div className="flex items-center gap-3 border border-gray-500/50 p-3 rounded-md relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={diskUtilization}
                  onChange={(e) => setDiskUtilization(Number(e.target.value))}
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #d331e6 0%, #d331e6 ${diskUtilization}%, #4B5563 ${diskUtilization}%, #4B5563 100%)`,
                  }}
                />
                <span className="text-gray-400 me-8">{diskUtilization}</span>
                <span className="absolute right-0 bg-gray-700 p-3 rounded-r-md">
                  %
                </span>
              </div>
            </div>

            {/* Data Growth Rate Slider */}
            <div className="mb-4">
              <label className="block text-xs mb-2 text-end">
                Data Growth Rate (Annual)
              </label>
              <div className="flex items-center gap-3 border border-gray-500/50 p-3 rounded-md relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={dataGrowthRate}
                  onChange={(e) => setDataGrowthRate(Number(e.target.value))}
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #d331e6 0%, #d331e6 ${dataGrowthRate}%, #4B5563 ${dataGrowthRate}%, #4B5563 100%)`,
                  }}
                />
                <span className="text-gray-400 me-8">{dataGrowthRate}</span>
                <span className="absolute right-0 bg-gray-700 p-3 rounded-r-md">
                  %
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 w-full">
            <button
              onClick={handleCalculate}
              className="primary-button text-black w-[60%]"
            >
              Calculate
            </button>
            <button onClick={handleReset} className="outline-button w-[40%]">
              Reset
            </button>
          </div>
        </div>

        <div
          className="w-full lg:w-[60%] mx-auto flex flex-col gap-5"
          style={{
            filter: isBlurred ? "blur(3px)" : "none",
            backgroundColor: isBlurred ? "rgba(48, 49, 54, 0.95)" : "",
            transition:
              "filter 0.3s ease-in-out, background-color 0.3s ease-in-out",
          }}

          // className={`w-full lg:w-[60%] mx-auto flex flex-col gap-5 ${
          //   isBlurred
          //     ? "blur-[4px] transition duration-300 ease-in-out"
          //     : "filter-none transition duration-300 ease-in-out"
          // }`}
        >
          <div className="flex flex-col bg-[#303136] p-6 py-12 rounded-xl shadow-lg w-full text-white">
            {/* Header Row */}
            <div className="grid grid-cols-3 gap-2 mb-2">
              <div className="text-sm font-medium"></div>
              <div className="text-sm text-gray-400 text-center">
                Before Lucidity
              </div>
              <div className="text-sm text-primary text-center">
                After Lucidity
              </div>
            </div>

            {/* Data Rows */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-5 w-full">
                <div className="py-2 w-[50%]">Disk Utilization</div>
                <div className="flex items-center w-full">
                  <div className="bg-[#686868] text-gray-300 text-sm py-3 rounded-s-lg text-center w-[50%]">
                    {diskUtilization}%
                  </div>
                  <div className="bg-[#26272b] text-gray-300 text-sm py-3 rounded-e-lg text-center w-[50%]">
                    75%
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-5 w-full">
                <div className="py-2 w-[50%]">Monthly Disk Cost</div>
                <div className="flex items-center w-full">
                  <div className="bg-[#686868] text-gray-300 text-sm py-3 rounded-s-lg text-center w-[50%]">
                    ${diskBudget}
                  </div>
                  <div className="bg-[#26272b] text-gray-300 text-sm py-3 rounded-e-lg text-center w-[50%]">
                    $137
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-5 w-full">
                <div className="py-2 w-[50%]">
                  Yearly Downtime<sup>*1</sup>
                </div>
                <div className="flex items-center w-full">
                  <div className="bg-[#686868] text-gray-300 text-sm py-3 rounded-s-lg text-center w-[50%]">
                    1
                  </div>
                  <div className="bg-[#26272b] text-gray-300 text-sm py-3 rounded-e-lg text-center w-[50%]">
                    0
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-5 w-full">
                <div className="py-2 w-[50%]">
                  Yearly DevOps Effort (Days)<sup>*2</sup>
                </div>
                <div className="flex items-center w-full">
                  <div className="bg-[#686868] text-gray-300 text-sm py-3 rounded-s-lg text-center w-[50%]">
                    0
                  </div>
                  <div className="bg-[#26272b] text-gray-300 text-sm py-3 rounded-e-lg text-center w-[50%]">
                    0
                  </div>
                </div>
              </div>
            </div>

            {/* Footnotes */}
            <div className="mt-2 text-xs text-gray-400">
              <p>
                *1 Based on market research, for every 200 TB of data management
                the average downtime is once per year.
              </p>
              <p>*2 200 TB management requires 8h’s monthly.</p>
            </div>
          </div>

          <div className="flex flex-col gap-8 bg-[#303136] px-10 py-8 rounded-lg shadow-xl w-full text-white relative">
            <p className="text-center text-xs text-gray-500">Storage Costs</p>

            <div className="flex flex-col md:flex-row items-center justify-between ">
              <div className="flex flex-col  items-center justify-center absolute right-0 top-5 bg-primary p-2 rounded-l-2xl">
                <p className="text-2xl">0%</p>
                <p className="text-xs">savings</p>
              </div>
              <div className="flex items-center gap-5 md:gap-8">
                <div className="text-sm">
                  <p>Before</p>
                  <p>Lucidity</p>
                </div>

                <div className="mt-10">
                  <div>
                    <Image src={leftReg} alt="reg" />
                  </div>
                  <div className="flex flex-col items-center mt-2 text-[12px]">
                    <p>$30</p>
                    <p>Monthly</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 md:gap-8">
                <div className="text-sm">
                  <p>After</p>
                  <p>Lucidity</p>
                </div>

                <div className="mt-10">
                  <div>
                    <Image src={rightReg} alt="reg" />
                  </div>
                  <div className="flex flex-col items-center mt-2 md:mt-5 text-[12px]">
                    <p>$10</p>
                    <p>Monthly</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-5">
            <div className="flex items-center justify-between gap-10 bg-[#303136] px-5 md:px-10 py-5 rounded-xl shadow-lg w-full">
              <p className="text-white">First Year Savings With Mackdo</p>
              <p className="text-primary text-4xl">$2,354</p>
            </div>
            <div className="flex items-center justify-between gap-10 bg-[#303136] px-5 md:px-10 py-5 rounded-xl shadow-lg w-full">
              <p className="text-white">First Year Savings With Mackdo</p>
              <p className="text-primary text-4xl">$2,354</p>
            </div>
          </div>
        </div>
      </div>
      {/* last */}
    </section>
  );
};

export default CalculateSection;

// "use client";
// import Image from "next/image";
// import { useState } from "react";
// import rightReg from "../../../assets/images/Resources/CalculateSection/left-reg.png";
// import leftReg from "../../../assets/images/Resources/CalculateSection/right-reg.png";

// const CalculateSection = () => {
//   // Existing states
//   const [cloudProvider, setCloudProvider] = useState("Azure");
//   const [calculationMethod, setCalculationMethod] = useState("Disk Spend");
//   const [diskBudget, setDiskBudget] = useState("");
//   const [billingPeriod, setBillingPeriod] = useState("Yearly");
//   const [billingStorage, setBillingStorage] = useState("TB");
//   const [diskUtilization, setDiskUtilization] = useState(25);
//   const [dataGrowthRate, setDataGrowthRate] = useState(25);
//   const [isBlurred, setIsBlurred] = useState(true);

//   // State to store calculation results
//   const [results, setResults] = useState({
//     diskUtilizationWithout: 25,
//     diskUtilizationWith: 75,
//     monthlyCostWithout: 0,
//     monthlyCostWith: 0,
//     yearlyDowntimeWithout: 1,
//     yearlyDowntimeWith: 0,
//     devOpsEffortWithout: 0,
//     devOpsEffortWith: 0,
//     savingsPercentage: 0,
//     firstYearSavings: 0,
//     fiveYearSavings: 0,
//   });

// const handleCalculate = () => {
//   const budget = parseFloat(diskBudget) || 0;
//   const utilization = diskUtilization / 100;
//   const growthRate = dataGrowthRate / 100;
//   const pricePerTB = 20; // $20/TB/month
//   const utilizationWith = 0.75;

//   let monthlyCostWithout = 0;
//   let storageTB = 0;

//   // Step 1: Calculate monthly cost
//   if (calculationMethod === "Disk Spend") {
//     monthlyCostWithout = billingPeriod === "Yearly" ? budget / 12 : budget;
//     storageTB = monthlyCostWithout / (pricePerTB * utilization);
//   } else {
//     storageTB = billingStorage === "TB" ? budget : budget / 1024;
//     monthlyCostWithout = storageTB * pricePerTB * utilization;
//   }

//   // Step 2: Optimized cost
//   const monthlyCostWith = (monthlyCostWithout * utilization) / utilizationWith;

//   // Step 3: Downtime
//   const yearlyDowntimeWithout = Math.ceil(storageTB / 200);
//   const yearlyDowntimeWith = 0;

//   // Step 4: DevOps effort
//   const devOpsEffortWithout = (storageTB / 200) * 4;
//   const devOpsEffortWith = 0;

//   // Step 5: Savings
//   const savingsPercentage = ((monthlyCostWithout - monthlyCostWith) / monthlyCostWithout) * 100;
//   const firstYearSavings = (monthlyCostWithout - monthlyCostWith) * 12;

//   // Step 6: Five-year savings
//   let fiveYearSavings = 0;
//   let currentStorage = storageTB;
//   for (let year = 1; year <= 5; year++) {
//     const yearlyCostWithout = (currentStorage * pricePerTB * utilization) * 12;
//     const yearlyCostWith = (currentStorage * pricePerTB * utilization) / utilizationWith * 12;
//     fiveYearSavings += yearlyCostWithout - yearlyCostWith;
//     currentStorage *= 1 + growthRate;
//   }

//   // Step 7: Set results
//   setResults({
//     diskUtilizationWithout: diskUtilization,
//     diskUtilizationWith: utilizationWith * 100,
//     monthlyCostWithout,
//     monthlyCostWith,
//     yearlyDowntimeWithout,
//     yearlyDowntimeWith,
//     devOpsEffortWithout,
//     devOpsEffortWith,
//     savingsPercentage,
//     firstYearSavings,
//     fiveYearSavings,
//   });

//   // Step 8: Unblur
//   setIsBlurred(false);
// };
//   // Handle Reset button click
//   const handleReset = () => {
//     setCloudProvider("Azure");
//     setCalculationMethod("Disk Spend");
//     setDiskBudget("");
//     setBillingPeriod("Yearly");
//     setBillingStorage("TB");
//     setDiskUtilization(25);
//     setDataGrowthRate(25);
//     setIsBlurred(true);
//     setResults({
//       diskUtilizationWithout: 25,
//       diskUtilizationWith: 75,
//       monthlyCostWithout: 0,
//       monthlyCostWith: 0,
//       yearlyDowntimeWithout: 1,
//       yearlyDowntimeWith: 0,
//       devOpsEffortWithout: 0,
//       devOpsEffortWith: 0,
//       savingsPercentage: 0,
//       firstYearSavings: 0,
//       fiveYearSavings: 0,
//     });
//   };

//   return (
//     <section className="py-10 lg:py-20 bg-[#f0feff]">
//       <div className="container my-10 px-2 lg:px-0 flex flex-col lg:flex-row w-full gap-4">
//         <div className="flex flex-col bg-[#303136] p-6 py-20 rounded-xl shadow-lg w-full lg:w-[40%] text-white">
//           {/* Header: Choose your cloud provider */}
//           <p className="text-[10px] mb-4">Choose your cloud provider</p>
//           <div className="flex flex-col md:flex-row justify-between items-center gap-3 border border-gray-500/50 rounded-lg px-1 py-2">
//             {["AWS", "Azure", "GCP"].map((provider, i) => (
//               <button
//                 key={i}
//                 onClick={() => setCloudProvider(provider)}
//                 className={`px-10 lg:px-8 xl:px-10 py-2 rounded-md transition-colors duration-300 ease-in-out text-[15px] cursor-pointer ${
//                   cloudProvider === provider
//                     ? "border border-primary text-primary"
//                     : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
//                 }`}
//               >
//                 {provider}
//               </button>
//             ))}
//           </div>

//           {/* Calculation Method */}
//           <li className="text-[10px] my-5">Calculate using</li>
//           <div className="border border-gray-500/50 rounded-lg flex flex-col gap-3 justify-between items-center py-1 px-1">
//             <div className="flex items-center justify-between gap-3 p-1 rounded-lg bg-[#0d0d0e] w-full mx-auto">
//               <button
//                 onClick={() => setCalculationMethod("Disk Spend")}
//                 className={`px-4 py-2 rounded-md text-[15px] transition-colors duration-300 ease-in-out cursor-pointer ${
//                   calculationMethod === "Disk Spend"
//                     ? "border border-primary text-primary"
//                     : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
//                 }`}
//               >
//                 Disk Spend
//               </button>
//               <span className="text-gray-400">Or</span>
//               <button
//                 onClick={() => setCalculationMethod("Disk Provisioned")}
//                 className={`px-4 py-2 rounded-md transition-colors duration-300 ease-in-out text-[15px] cursor-pointer ${
//                   calculationMethod === "Disk Provisioned"
//                     ? "border border-primary text-primary"
//                     : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
//                 }`}
//               >
//                 Disk Provisioned
//               </button>
//             </div>

//             {/* Disk Spend Input and Billing Period */}
//             <div className="flex items-center gap-3">
//               <div className="relative">
//                 <p className="absolute right-0 bg-gray-700 p-2 rounded-r-md">
//                   {calculationMethod === "Disk Provisioned"
//                     ? billingStorage
//                     : "$"}
//                 </p>
//                 <input
//                   type="text"
//                   value={diskBudget}
//                   onChange={(e) => {
//                     const value = e.target.value;
//                     if (value === "" || /^\d*\.?\d*$/.test(value)) {
//                       setDiskBudget(value);
//                     }
//                   }}
//                   className="w-full p-2 rounded-md bg-gray-800 text-white outline outline-gray-700 focus:outline-none focus:ring-1 focus:ring-primary"
//                 />
//               </div>
//               <div className="flex items-center gap-1">
//                 {calculationMethod === "Disk Provisioned" && (
//                   <>
//                     <button
//                       onClick={() => setBillingStorage("TB")}
//                       className={`px-8 py-2 rounded-md font-medium transition-colors duration-300 ease-in-out text-[15px] ${
//                         billingStorage === "TB"
//                           ? "border border-primary text-primary"
//                           : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
//                       }`}
//                     >
//                       TB
//                     </button>
//                     <button
//                       onClick={() => setBillingStorage("GB")}
//                       className={`px-8 py-2 rounded-md transition-colors duration-300 ease-in-out text-[15px] ${
//                         billingStorage === "GB"
//                           ? "border border-primary text-primary"
//                           : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
//                       }`}
//                     >
//                       GB
//                     </button>
//                   </>
//                 )}

//                 {calculationMethod === "Disk Spend" && (
//                   <>
//                     <button
//                       onClick={() => setBillingPeriod("Yearly")}
//                       className={`px-4 py-2 rounded-md font-medium transition-colors duration-300 ease-in-out text-[15px] ${
//                         billingPeriod === "Yearly"
//                           ? "border border-primary text-primary"
//                           : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
//                       }`}
//                     >
//                       Yearly
//                     </button>
//                     <button
//                       onClick={() => setBillingPeriod("Monthly")}
//                       className={`px-4 py-2 rounded-md transition-colors duration-300 ease-in-out text-[15px] ${
//                         billingPeriod === "Monthly"
//                           ? "border border-primary text-primary"
//                           : "bg-[#26272b] text-gray-300 hover:bg-gray-600"
//                       }`}
//                     >
//                       Monthly
//                     </button>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Note */}
//           {diskUtilization > 45 ? (
//             <p className="text-xs text-gray-400 mt-6">
//               *Great! Your higher-than-average disk utilization suggests key
//               areas for optimization and cost savings.
//             </p>
//           ) : diskUtilization >= 25 ? (
//             <p className="text-xs text-gray-400 mt-6">
//               *Your disk utilization is close to the industry average of 25%,
//               but optimization can lead to greater savings.
//             </p>
//           ) : (
//             <p className="text-xs text-gray-400 mt-6">
//               *Your storage usage is near the typical industry rate of 25%, but
//               optimizing it could unlock bigger savings.
//             </p>
//           )}

//           {/* Sliders */}
//           <div className="mb-6">
//             {/* Disk Utilization Slider */}
//             <div className="mb-4">
//               <label className="block text-xs mb-2 text-end">
//                 Disk Utilization
//               </label>
//               <div className="flex items-center gap-3 border border-gray-500/50 p-3 rounded-md relative">
//                 <input
//                   type="range"
//                   min="0"
//                   max="100"
//                   value={diskUtilization}
//                   onChange={(e) => setDiskUtilization(Number(e.target.value))}
//                   className="w-full h-1 rounded-lg appearance-none cursor-pointer"
//                   style={{
//                     background: `linear-gradient(to right, #D97706 0%, #D97706 ${diskUtilization}%, #4B5563 ${diskUtilization}%, #4B5563 100%)`,
//                   }}
//                 />
//                 <span className="text-gray-400 me-8">{diskUtilization}</span>
//                 <span className="absolute right-0 bg-gray-700 p-3 rounded-r-md">
//                   %
//                 </span>
//               </div>
//             </div>

//             {/* Data Growth Rate Slider */}
//             <div className="mb-4">
//               <label className="block text-xs mb-2 text-end">
//                 Data Growth Rate (Annual)
//               </label>
//               <div className="flex items-center gap-3 border border-gray-500/50 p-3 rounded-md relative">
//                 <input
//                   type="range"
//                   min="0"
//                   max="100"
//                   value={dataGrowthRate}
//                   onChange={(e) => setDataGrowthRate(Number(e.target.value))}
//                   className="w-full h-1 rounded-lg appearance-none cursor-pointer"
//                   style={{
//                     background: `linear-gradient(to right, #D97706 0%, #D97706 ${dataGrowthRate}%, #4B5563 ${dataGrowthRate}%, #4B5563 100%)`,
//                   }}
//                 />
//                 <span className="text-gray-400 me-8">{dataGrowthRate}</span>
//                 <span className="absolute right-0 bg-gray-700 p-3 rounded-r-md">
//                   %
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex gap-3 w-full">
//             <button
//               onClick={handleCalculate}
//               className="primary-button text-black w-[60%]"
//             >
//               Calculate
//             </button>
//             <button onClick={handleReset} className="outline-button w-[40%]">
//               Reset
//             </button>
//           </div>
//         </div>

//         <div
//           className={`w-full lg:w-[60%] mx-auto flex flex-col gap-5 ${
//             isBlurred ? "blur-[3px]" : "blur-none"
//           } ${
//             isBlurred ? "bg-[rgba(48,49,54,0.95)]" : "bg-transparent"
//           } transition-[filter,colors] duration-300 ease-in-out`}
//         >
//           <div className="flex flex-col bg-[#303136] p-6 py-12 rounded-xl shadow-lg w-full text-white">
//             {/* Header Row */}
//             <div className="grid grid-cols-3 gap-2 mb-2">
//               <div className="text-sm font-medium"></div>
//               <div className="text-sm text-gray-400 text-center">
//                 Before Lucidity
//               </div>
//               <div className="text-sm text-amber-600 text-center">
//                 After Lucidity
//               </div>
//             </div>

//             {/* Data Rows */}
//             <div className="flex flex-col gap-4">
//               <div className="flex items-center gap-5 w-full">
//                 <div className="py-2 w-[50%]">Disk Utilization</div>
//                 <div className="flex items-center w-full">
//                   <div className="bg-[#686868] text-gray-300 text-sm py-3 rounded-s-lg text-center w-[50%]">
//                     {results.diskUtilizationWithout}%
//                   </div>
//                   <div className="bg-[#26272b] text-gray-300 text-sm py-3 rounded-e-lg text-center w-[50%]">
//                     {results.diskUtilizationWith}%
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-5 w-full">
//                 <div className="py-2 w-[50%]">Monthly Disk Cost</div>
//                 <div className="flex items-center w-full">
//                   <div className="bg-[#686868] text-gray-300 text-sm py-3 rounded-s-lg text-center w-[50%]">
//                     ${Math.round(results.monthlyCostWithout).toLocaleString()}
//                   </div>
//                   <div className="bg-[#26272b] text-gray-300 text-sm py-3 rounded-e-lg text-center w-[50%]">
//                     ${Math.round(results.monthlyCostWith).toLocaleString()}
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-5 w-full">
//                 <div className="py-2 w-[50%]">
//                   Yearly Downtime<sup>*1</sup>
//                 </div>
//                 <div className="flex items-center w-full">
//                   <div className="bg-[#686868] text-gray-300 text-sm py-3 rounded-s-lg text-center w-[50%]">
//                     {results.yearlyDowntimeWithout}
//                   </div>
//                   <div className="bg-[#26272b] text-gray-300 text-sm py-3 rounded-e-lg text-center w-[50%]">
//                     {results.yearlyDowntimeWith}
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-5 w-full">
//                 <div className="py-2 w-[50%]">
//                   Yearly DevOps Effort (Days)<sup>*2</sup>
//                 </div>
//                 <div className="flex items-center w-full">
//                   <div className="bg-[#686868] text-gray-300 text-sm py-3 rounded-s-lg text-center w-[50%]">
//                     {Math.round(results.devOpsEffortWithout)}
//                   </div>
//                   <div className="bg-[#26272b] text-gray-300 text-sm py-3 rounded-e-lg text-center w-[50%]">
//                     {results.devOpsEffortWith}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Footnotes */}
//             <div className="mt-2 text-xs text-gray-400">
//               <p>
//                 *1 Based on market research, for every 200 TB of data management
//                 the average downtime is once per year.
//               </p>
//               <p>*2 200 TB management requires 8h’s monthly.</p>
//             </div>
//           </div>

//           <div className="flex flex-col gap-8 bg-[#303136] px-10 py-8 rounded-lg shadow-xl w-full text-white relative">
//             <p className="text-center text-xs text-gray-500">Storage Costs</p>

//             <div className="flex flex-col md:flex-row items-center justify-between">
//               <div className="flex flex-col items-center justify-center absolute right-0 top-5 bg-warning p-2 rounded-l-2xl">
//                 <p className="text-2xl">
//                   {Math.round(results.savingsPercentage)}%
//                 </p>
//                 <p className="text-xs">savings</p>
//               </div>
//               <div className="flex items-center gap-5 md:gap-8">
//                 <div className="text-sm">
//                   <p>Before</p>
//                   <p>Lucidity</p>
//                 </div>

//                 <div className="mt-10">
//                   <div>
//                     <Image src={leftReg} alt="Before Lucidity" />
//                   </div>
//                   <div className="flex flex-col items-center mt-2 text-[12px]">
//                     <p>
//                       ${Math.round(results.monthlyCostWithout).toLocaleString()}
//                     </p>
//                     <p>Monthly</p>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-6 md:gap-8">
//                 <div className="text-sm">
//                   <p>After</p>
//                   <p>Lucidity</p>
//                 </div>

//                 <div className="mt-10">
//                   <div>
//                     <Image src={rightReg} alt="After Lucidity" />
//                   </div>
//                   <div className="flex flex-col items-center mt-2 md:mt-5 text-[12px]">
//                     <p>
//                       ${Math.round(results.monthlyCostWith).toLocaleString()}
//                     </p>
//                     <p>Monthly</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-col md:flex-row items-center gap-5">
//             <div className="flex items-center justify-between gap-10 bg-[#303136] px-5 md:px-10 py-5 rounded-xl shadow-lg w-full">
//               <p className="text-white">First Year Savings</p>
//               <p className="text-primary text-4xl">
//                 ${Math.round(results.firstYearSavings).toLocaleString()}
//               </p>
//             </div>
//             <div className="flex items-center justify-between gap-10 bg-[#303136] px-5 md:px-10 py-5 rounded-xl shadow-lg w-full">
//               <p className="text-white">Five Year Savings</p>
//               <p className="text-primary text-4xl">
//                 ${Math.round(results.fiveYearSavings).toLocaleString()}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CalculateSection;
