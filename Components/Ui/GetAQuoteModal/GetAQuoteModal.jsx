"use client";
import Image from "next/image";
import { useForm } from "react-hook-form";
import logo from "../../../assets/images/Quote Modal/modal logo.png";
import ReCAPTCHA from "react-google-recaptcha";
import { useRef, useState } from "react";

import axiosPublic from "@/Utils/axiosPublic";

const GetAQuoteModal = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  const handleQuote = async (data) => {
    setIsSubmitting(true);

    try {
      const urlParams = new URLSearchParams(window.location.search);
      const payload = {
        name: data.name,
        email: data.email,
        phone: data.number,
        subject: "Quote Request For Server Services",
        message: `Quote Request - vCPU: ${data.vcpu}, RAM: ${data.ram}, Storage: ${data.storage}`,
        source_website: window.location.origin,
        recaptcha_token: recaptchaToken, // Include reCAPTCHA token
        metadata: {
          page_url: window.location.href,
          referrer: document.referrer || "direct",
          timestamp: new Date().toISOString(),
          user_agent: navigator.userAgent,
          form_type: "quote_request",
          vcpu: data.vcpu,
          ram: data.ram,
          storage: data.storage,
        },
      };

      const response = await axiosPublic.post("/contacts", payload, {
        headers: {
          "X-API-KEY": "euAPQeFBtGnERWAnuH5HtDwWXo0tGV84",
          "X-SECRET-KEY": "6LeqKWorAAAAADP2q4UzXCjIp675F9LU6adeuJ32",
          "Content-Type": "application/json",
        },
      });

      alert("Quote request submitted successfully!");
      reset();
      closeModal();
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      if (error.response) {
        alert(
          `Error: ${
            error.response.data?.message || "Failed to submit quote request"
          }`
        );
      } else if (error.request) {
        alert("Network error. Please check your connection and try again.");
      } else {
        alert("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    document.getElementById("quoteModal").close();
  };

  return (
    <div>
      <dialog id="quoteModal" className="modal">
        <div className="modal-box">
          <div className="bg-primary flex justify-between items-center h-16 px-2">
            <Image src={logo} width={150} height={100} alt="logo" />
            <form method="dialog">
              <button className="btn btn-sm btn-circle hover:text-red-500">
                ✕
              </button>
            </form>
          </div>

          <div className="mt-4">
            <form onSubmit={handleSubmit(handleQuote)}>
              <div className="flex flex-col md:flex-row gap-4 my-5">
                {/* vCPU Field */}
                <div className="form-control w-full">
                  <label htmlFor="vcpu" className="text-sm my-3">
                    vCPU*
                  </label>
                  <input
                    type="text"
                    {...register("vcpu", {
                      required: "vCPU is required",
                    })}
                    className="input border w-full p-2 border-gray-200 focus:outline-none focus:border-primary rounded"
                    placeholder="4"
                  />
                  {errors.vcpu && (
                    <p className="text-red-500 text-xs mt-2">
                      {errors.vcpu?.message}
                    </p>
                  )}
                </div>
                {/* RAM Field */}
                <div className="form-control w-full">
                  <label htmlFor="ram" className="text-sm my-3">
                    RAM*
                  </label>
                  <input
                    type="text"
                    {...register("ram", {
                      required: "RAM is required",
                    })}
                    className="input border w-full p-2 border-gray-200 focus:outline-none focus:border-primary rounded"
                    placeholder="8 GB"
                  />
                  {errors.ram && (
                    <p className="text-red-500 text-xs mt-2">
                      {errors.ram?.message}
                    </p>
                  )}
                </div>
                {/* Storage Field */}
                <div className="form-control w-full">
                  <label htmlFor="storage" className="text-sm my-3">
                    Storage*
                  </label>
                  <input
                    type="text"
                    {...register("storage", {
                      required: "Storage is required",
                    })}
                    className="input border border-gray-200 w-full p-2 focus:outline-none focus:border-primary rounded"
                    placeholder="100 GB"
                  />
                  {errors.storage && (
                    <p className="text-red-500 text-xs mt-2">
                      {errors.storage?.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                {/* Full Name Field */}
                <div className="form-control w-full">
                  <label htmlFor="name" className="text-sm my-2">
                    Full Name*
                  </label>
                  <input
                    type="text"
                    {...register("name", {
                      required: "Name is required",
                    })}
                    className="input border w-full p-2 border-gray-200 focus:outline-none focus:border-primary rounded"
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-2">
                      {errors.name?.message}
                    </p>
                  )}
                </div>
                {/* Phone Number Field */}
                <div className="form-control w-full">
                  <label htmlFor="number" className="text-sm my-2">
                    Contact Number*
                  </label>
                  <input
                    type="tel"
                    {...register("number", {
                      required: "Phone Number is required",
                      pattern: {
                        value: /^[0-9+\-\s()]+$/,
                        message: "Please enter a valid phone number",
                      },
                    })}
                    className="input border w-full p-2 border-gray-200 focus:outline-none focus:border-primary rounded"
                    placeholder="Enter your phone number"
                  />
                  {errors.number && (
                    <p className="text-red-500 text-xs mt-2">
                      {errors.number?.message}
                    </p>
                  )}
                </div>
                {/* Email Field */}
                <div className="form-control w-full">
                  <label htmlFor="email" className="text-sm my-2">
                    Email*
                  </label>
                  <input
                    type="email"
                    {...register("email", {
                      required: "Email Address is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Please enter a valid email address",
                      },
                    })}
                    className="input border border-gray-200 w-full p-2 focus:outline-none focus:border-primary rounded"
                    placeholder="Enter your email address"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-2">
                      {errors.email?.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex items-center gap-6 mt-8 pb-5 lg:pb-0">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`inline-flex justify-center primary-button text-white w-full ${
                    isSubmitting
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:opacity-90"
                  }`}
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default GetAQuoteModal;
