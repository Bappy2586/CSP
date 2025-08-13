"use client";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { ImKey } from "react-icons/im";
import backgroundImage from "../../assets/images/AuthPage/banner.png";
import logo from "../../assets/images/AuthPage/logo.png";
import { motion } from "framer-motion"; 
import Link from "next/link";
const ForgotPass = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  const handleForgotPass = (data) => {
    console.log(data);
    reset();
  };

  // Handle Google login (placeholder)
  const handleGoogleLogin = () => {
    console.log("Google login clicked");
  };


// Background animation: Zoom out while moving from right to left
const backgroundVariants = {
    initial: { x: "10%", scale: 1.2 },
    animate: { x: "0", scale: 1.0 },   
    transition: { duration: 1.5, ease: "easeInOut" }, 
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
     {/* Background Image with Animation */}
     <motion.div
        className="absolute inset-0 w-full h-full"
        variants={backgroundVariants}
        initial="initial"
        animate="animate"
        transition={backgroundVariants.transition}
      >
        <Image
          src={backgroundImage}
          alt="Cloud Background"
          fill
          priority
          className="object-cover"
        />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-start justify-center h-screen  lg:ml-24 px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center justify-center gap-2 mb-5 w-full max-w-md ">
          <Link href="/" className="mb-6">
            <Image src={logo} alt="Cloud Background" width={180} height={10} />
          </Link>
          <div className="flex flex-col justify-between items-center mb-6">
            <h6 className=" text-white text-xl font-semibold">
              Forgot Password ?
            </h6>
              <p className="my-2 text-white">
                Enter your email to reset your password.
              </p>
         
          </div>

          {/* Social Login Buttons */}
          <div className="w-full flex flex-col md:flex-row items-center  gap-4  max-w-md mb-6">
            <button
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white text-black rounded-md hover:bg-gray-100 transition-colors cursor-pointer border border-primary"
            >
              <ImKey className="text-2xl text-primary" />
              <p className="text-sm">Sign in with login credentials</p>
            </button>
          </div>

          {/* Divider */}
          <div className="w-full max-w-md flex items-center justify-center mb-6">
            <div className="flex-grow h-px bg-white"></div>
            <span className="px-4 text-white">Or</span>
            <div className="flex-grow h-px bg-white"></div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(handleForgotPass)}
          className="w-full max-w-md space-y-4 pb-5 md:pb-0 "
        >
          <div>
            <label className="block text-white text-sm mb-1">
              E-mail<span className="text-orange-500">*</span>
            </label>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
              })}
              placeholder="Enter your Email Address"
              className="w-full p-3 rounded-md bg-white text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
              //   required
            />
            {errors.email && (
              <p className="text-orange-500 text-xs mt-2">
                {errors.email?.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 my-5 bg-orange-500 text-white font-semibold rounded-md hover:bg-orange-600 transition-colors"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPass;
