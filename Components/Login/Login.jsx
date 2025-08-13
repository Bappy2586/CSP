"use client";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { MdPhoneIphone } from "react-icons/md";
import backgroundImage from "../../assets/images/AuthPage/banner.png";
import logo from "../../assets/images/AuthPage/logo.png";
import { motion } from "framer-motion"; 

const LogIn = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  const handleLogin = (data) => {
    console.log(data);
    reset();
  };

  const handleGoogleLogin = () => {
    console.log("Google login clicked");
  };

  const handleOtpLogin = () => {
    console.log("OTP login clicked");
  };

  
  const backgroundVariants = {
    initial: { x: "5%", scale: 1.1 }, // Start slightly off-screen and zoomed in
    animate: { x: "0", scale: 1.2 }, // Move slightly to the right and zoom out
    transition: { duration: 1, ease: "easeInOut", },
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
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
      <div  className="relative z-10 flex flex-col items-start justify-center h-screen lg:ml-24 px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center justify-center gap-2 mb-5 w-full max-w-md">
          <Link href={"/"} className="mb-6">
            <Image src={logo} alt="Cloud Background" width={180} height={10} />
          </Link>
          <div className="flex flex-col justify-between items-center mb-6">
            <h6 className="text-white text-xl font-semibold">Sign In To Mackdo</h6>
            <div className="text-white flex flex-col md:flex-row items-center md:gap-2 text-sm">
              New here?
              <Link className="text-primary hover:underline" href="/signup">
                {" "}
                Create an Account
              </Link>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="w-full flex flex-col md:flex-row items-center gap-4 max-w-md mb-6">
            <button
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white text-black rounded-md hover:bg-gray-100 transition-colors cursor-pointer border border-primary"
            >
              <FcGoogle className="text-2xl" />
              <p className="text-sm">Continue with Google</p>
            </button>
            <button
              onClick={handleOtpLogin}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white text-black rounded-md hover:bg-gray-100 transition-colors cursor-pointer border border-primary"
            >
              <MdPhoneIphone className="text-2xl" />
              <p className="text-sm">Login with OTP</p>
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
          onSubmit={handleSubmit(handleLogin)}
          className="w-full max-w-md space-y-4 pb-5 md:pb-0"
        >
          <div>
            <label className="block text-white text-sm mb-1">
              E-mail<span className="text-primary">*</span>
            </label>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
              })}
              placeholder="Enter your Email Address"
              className="w-full p-3 rounded-md bg-white text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.email && (
              <p className="text-primary text-xs mt-2">
                {errors.email?.message}
              </p>
            )}
          </div>

          <div className="relative">
            <div className="flex justify-between">
              <label className="block text-white text-sm mb-1">
                Password<span className="text-primary">*</span>
              </label>
              <Link
                href={"/forgot-password"}
                className="text-primary cursor-pointer text-xs mb-1"
              >
                Forgot Password
              </Link>
            </div>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
              })}
              placeholder="Enter Password"
              className="w-full p-3 rounded-md bg-white text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {errors.password && (
              <p className="text-primary text-xs mt-2">
                {errors.password?.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="w-full py-3 my-5 bg-primary cursor-pointer text-white font-semibold rounded-md hover:bg-secondary transition-colors"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LogIn;