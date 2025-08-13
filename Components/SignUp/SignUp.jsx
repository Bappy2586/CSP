"use client";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import backgroundImage from "../../assets/images/AuthPage/banner.png";
import logo from "../../assets/images/AuthPage/logo.png";
import { motion } from "framer-motion"; 

const SignUp = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm();

  const handleSignUp = (data) => {
    console.log(data);
    reset();
  };

  
  
  const backgroundVariants = {
    initial: { x: "-5%", scale: 1.1 }, 
    animate: { x: "0", scale: 1.2 }, 
    transition: { duration: 1, ease: "easeInOut", },
  };


  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Image */}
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
        <div className="flex flex-col items-center justify-center gap-2 my-5 w-full max-w-md ">
          <Link href={'/'} className="my-6">
            <Image src={logo} alt="Cloud Background" width={180} height={10} />
          </Link>
          <div className="flex flex-col justify-between items-center mb-6">
            <h6 className=" text-white text-xl font-semibold">Create an Account</h6>
            <div className="text-white flex flex-col md:flex-row items-center md:gap-2 text-sm">
              Already have an account ?{" "}
              <Link className="text-primary hover:underline" href="/login">
                {" "}
                Sign In here
              </Link>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(handleSignUp)}
          className="w-full max-w-md space-y-4 pb-4"
        >
          <div>
            <label className="block text-white text-sm mb-1">
              First Name<span className="text-primary">*</span>
            </label>
            <input
              type="text"
              {...register("firstName", {
                required: "First Name is required",
              })}
              placeholder="Enter your First Name"
              className="w-full p-3 rounded-md bg-white text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
              //   required
            />

            {errors.firstName && (
              <p className="text-primary text-xs mt-2">
                {errors.firstName?.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-white text-sm mb-1">
              Last Name<span className="text-primary">*</span>
            </label>
            <input
              type="text"
              {...register("lastName", {
                required: "Last Name is required",
              })}
              placeholder="Enter your Last Name"
              className="w-full p-3 rounded-md bg-white text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
              //   required
            />

            {errors.lastName && (
              <p className="text-primary text-xs mt-2">
                {errors.lastName?.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-white text-sm mb-1">
              Message<span className="text-primary">*</span>
            </label>
            <textarea
              type="text"
              {...register("message", {
                required: "Message is required",
              })}
              placeholder="Enter your Message"
              className="w-full p-3 rounded-md bg-white text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
              //   required
            />
            {errors.message && (
              <p className="text-primary text-xs mt-2">
                {errors.message?.message}
              </p>
            )}
          </div>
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
              //   required
            />
            {errors.email && (
              <p className="text-primary text-xs mt-2">
                {errors.email?.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-white text-sm mb-1">
              Password<span className="text-primary">*</span>
            </label>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
              })}
              placeholder="Enter Password"
              className="w-full p-3 rounded-md bg-white text-gray-500 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
              //   required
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
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
