"use client";
import { useState, useEffect } from "react";
import { BiSolidPhoneCall } from "react-icons/bi";
import { MdOutlineMail } from "react-icons/md";
import { BsFillBuildingFill } from "react-icons/bs";
import { useForm } from "react-hook-form";
import axiosPublic from "@/Utils/axiosPublic";

const Location = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  const [submissionStatus, setSubmissionStatus] = useState({
    loading: false,
    success: false,
    error: null,
  });

  const handleContact = async (data) => {
    setSubmissionStatus({ loading: true, success: false, error: null });

    try {
      const urlParams = new URLSearchParams(window.location.search);

      const payload = {
        name: data?.name,
        email: data?.email,
        number: data?.number,
        description: data?.description,
        source_website: window.location.origin,
        page_url: window.location.href,
        referrer: document.referrer || "direct",
        timestamp: new Date().toISOString(),
        user_agent: navigator.userAgent,
        form_type: "find_us",
        message: data?.message || "No message provided",
        subject: "Contact Form Submission",
      };

      const response = await axiosPublic.post("/contacts", payload, {
        headers: {
          "X-API-KEY": "euAPQeFBtGnERWAnuH5HtDwWXo0tGV84",
          "X-SECRET-KEY":
            "VWOHF3mPDwW48ktceFNYzxTPAInIk3poJg48ZVvlj5mADE6kLVC0jPZ4VepHE12O",
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200 || response.status === 201) {
        setSubmissionStatus({
          loading: false,
          success: true,
          error: null,
        });
        reset();
      } else {
        throw new Error("Unexpected response status");
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      const errorMessage =
        error.response?.data?.message ||
        "Failed to submit the form. Please try again later.";
      console.log("Error message:", errorMessage);

      setSubmissionStatus({
        loading: false,
        success: false,
        error: errorMessage,
      });
    }
  };

  useEffect(() => {
    if (submissionStatus.success) {
      const timer = setTimeout(() => {
        setSubmissionStatus({ loading: false, success: false, error: null });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submissionStatus.success]);

  return (
    <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 md:gap-8 lg:gap-10 px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12 lg:py-16">
      {/* Left Section: Contact Info and Form */}
      <div className="w-full lg:w-1/2">
        {/* Contact Info */}
        <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
          <div className="flex gap-3 sm:gap-4 items-center">
            <span className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex justify-center items-center text-white text-xl sm:text-2xl md:text-3xl rounded-lg bg-yellow-500">
              <BiSolidPhoneCall />
            </span>
            <p className="text-sm md:text-base">
              +44 738-4593551, +44 204-6296654
            </p>
          </div>
          <div className="flex gap-3 sm:gap-4 items-center">
            <span className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex justify-center items-center text-white text-xl sm:text-2xl md:text-3xl rounded-lg bg-yellow-500">
              <MdOutlineMail />
            </span>
            <p className="text-sm md:text-base">info@mackdo.com</p>
          </div>
          <div className="flex gap-3 sm:gap-4 items-center">
            <span className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex justify-center items-center text-white text-lg sm:text-xl md:text-2xl rounded-lg bg-yellow-500">
              <BsFillBuildingFill />
            </span>
            <p className="text-sm md:text-base">
              258-262 Romford Road, Forest Gate, E7 9HZ London.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="mt-6 sm:mt-8 md:mt-10 shadow-xl rounded-2xl p-4 sm:p-5 md:p-6 md:py-8 lg:py-12 bg-white">
          {/* Status Message */}
          {(submissionStatus.success || submissionStatus.error) && (
            <div className="flex flex-col items-center justify-center gap-4 p-6 mb-4 bg-gray-100 rounded-md eas-in-out duration-300 tarnsition-all">
              <h4 className="text-lg font-semibold text-gray-800">
                {submissionStatus.success
                  ? "Message Sent Successfully!"
                  : "Oops! Something went wrong"}
              </h4>
              <p className="text-sm text-gray-600">
                {submissionStatus.success
                  ? "Thank you for contacting us. We'll get back to you soon."
                  : submissionStatus.error}
              </p>
              <button
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-secondary transition-colors"
                onClick={() =>
                  setSubmissionStatus({
                    loading: false,
                    success: false,
                    error: null,
                  })
                }
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13.5 4.5L4.5 13.5M4.5 4.5L13.5 13.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {submissionStatus.success ? "Send Another" : "Try Again"}
              </button>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit(handleContact)}
            className="w-full space-y-3 sm:space-y-4 md:space-y-5"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name<span className="text-primary">*</span>
              </label>
              <input
                type="text"
                {...register("name", {
                  required: "Name is required",
                })}
                placeholder="Enter your Name"
                className="w-full px-2 py-2 sm:px-3 sm:py-3 rounded-md border border-gray-200 bg-white text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary text-xs sm:text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={submissionStatus.loading}
              />
              {errors.name && (
                <p className="text-primary text-xs mt-1 sm:mt-2">
                  {errors.name?.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                E-mail<span className="text-primary">*</span>
              </label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
                placeholder="Enter your Email Address"
                className="w-full px-2 py-2 sm:px-3 sm:py-3 rounded-md border border-gray-200 bg-white text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary text-xs sm:text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={submissionStatus.loading}
              />
              {errors.email && (
                <p className="text-primary text-xs mt-1 sm:mt-2">
                  {errors.email?.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Number<span className="text-primary">*</span>
              </label>
              <input
                type="tel"
                {...register("number", {
                  required: "Number is required",
                  pattern: {
                    value: /^[0-9]+$/,
                    message: "Please enter a valid phone number (numbers only)",
                  },
                })}
                placeholder="Enter your Phone Number"
                className="w-full px-2 py-2 sm:px-3 sm:py-3 rounded-md border border-gray-200 bg-white text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary text-xs sm:text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                onKeyPress={(e) => {
                  if (
                    !/[0-9]/.test(e.key) &&
                    e.key !== "Backspace" &&
                    e.key !== "ArrowLeft" &&
                    e.key !== "ArrowRight"
                  ) {
                    e.preventDefault();
                  }
                }}
                disabled={submissionStatus.loading}
              />
              {errors.number && (
                <p className="text-primary text-xs mt-1 sm:mt-2">
                  {errors.number?.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description<span className="text-primary">*</span>
              </label>
              <textarea
                {...register("description", {
                  required: "Description is required",
                })}
                placeholder="Enter description"
                className="w-full px-2 py-2 sm:px-3 sm:py-3 rounded-md border border-gray-200 bg-white text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary h-16 sm:h-20 md:h-24 resize-none text-xs sm:text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={submissionStatus.loading}
              />
              {errors.description && (
                <p className="text-primary text-xs mt-1 sm:mt-2">
                  {errors.description?.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="px-3 py-2 sm:px-4 sm:py-2 md:px-4 md:py-3 bg-primary text-white font-semibold rounded-md hover:bg-secondary transition-colors text-xs sm:text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              disabled={submissionStatus.loading}
            >
              {submissionStatus.loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    ></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                "Submit"
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Right Section: Google Maps Iframe */}
      <div className="w-full lg:w-1/2 mt-6 lg:mt-0">
        <div className="relative w-full h-0 pb-[56.25%] sm:pb-[75%] md:pb-[56.25%] lg:pb-[75%] xl:mt-16">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2481.20958532851!2d0.02081587640413107!3d51.54605577182208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a797fd0a8f77%3A0x1e5dbe10f0212948!2s258-262%20Romford%20Rd%2C%20London%20E7%209HZ%2C%20UK!5e0!3m2!1sen!2sbd!4v1750329346433!5m2!1sen!2sbd"
            className="absolute top-0 left-0 w-full h-full lg:h-[572px] rounded-2xl"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Location;
