import DropdownService from "@/Components/Ui/DrawerDropdown/DropdownService";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
// import crossButton from "../../../assets/images/Drawer/cross-button.png";
import logo from "../../../assets/images/Drawer/logo.png";
import { RxCross1 } from "react-icons/rx";


const Drawer = () => {
  const [serviceDropdown, setServiceDropdown] = useState(false);
  const closeDrawer = () => {
    document.getElementById("side-drawer").checked = false;
  };

  const sidebarMenu = (
    <>
      <li className={usePathname === "/" ? "text-primary" : "text-black"}>
        <Link onClick={closeDrawer} href="/" className="link-hover-effect">
          Home
        </Link>
      </li>

      <li
        onClick={() => setServiceDropdown(!serviceDropdown)}
        className={usePathname === "/" ? "text-primary" : "text-black"}
      >
        <div className="link-hover-effect cursor-pointer flex items-center gap-1">
          <p className="">Service</p>{" "}
          <p>
            <RiArrowDropDownLine
              className={`${serviceDropdown && "text-primary"} text-2xl`}
            />
          </p>
        </div>

        {serviceDropdown && (
          <div className="m-3">
            <DropdownService closeDrawer={closeDrawer} />
          </div>
        )}
      </li>

      {/* mobile menu */}

      <li
        className={`block lg:hidden ${
          usePathname === "/solutions" ? "text-primary" : "text-black"
        }`}
      >
        <Link
          onClick={closeDrawer}
          href="/solutions"
          className="link-hover-effect"
        >
          Solutions
        </Link>
      </li>

      <li
        className={`block lg:hidden ${
          usePathname === "/products" ? "text-primary" : "text-black"
        }`}
      >
        <Link
          onClick={closeDrawer}
          href="/products"
          className="link-hover-effect"
        >
          Products
        </Link>
      </li>

      <li
        className={`block lg:hidden ${
          usePathname === "/solutions" ? "text-primary" : "text-black"
        }`}
      >
        <Link
          onClick={closeDrawer}
          href="/pricing"
          className="link-hover-effect"
        >
          Pricing
        </Link>
      </li>

      <li
        className={`block lg:hidden ${
          usePathname === "/solutions" ? "text-primary" : "text-black"
        }`}
      >
        <Link
          onClick={closeDrawer}
          href="/resources"
          className="link-hover-effect"
        >
          Resources
        </Link>
      </li>

      <li
        className={usePathname === "/find-us" ? "text-primary" : "text-black"}
      >
        <Link
          onClick={closeDrawer}
          href="/find-us"
          className="link-hover-effect"
        >
          Find Us
        </Link>
      </li>

      <li className={usePathname === "/terms" ? "text-primary" : "text-black"}>
        <Link onClick={closeDrawer} href="/terms" className="link-hover-effect">
          Terms & Conditions
        </Link>
      </li>
      <div className="flex flex-col md:flex-row items-start lg:items-center gap-3 my-3">
        <li
          className={
            usePathname === "/"
              ? "text-primary mb-5 lg:mb-0"
              : "text-black mb-5 lg:mb-0"
          }
        >
          <Link
            onClick={closeDrawer}
            href="/signup"
            className="outline-button "
          >
            Signup
          </Link>
        </li>

        <li>
          <Link onClick={closeDrawer} href="/login" className="primary-button">
            Login
          </Link>
        </li>
      </div>
    </>
  );

  return (
    <div className="drawer drawer-end z-50 ">
      <input id="side-drawer" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content">{/* Page content here */}</div>
      <div className="drawer-side">
        <label
          htmlFor="side-drawer"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <ul className="bg-gradient-to-b from-[#44C5FF] to-[#E1FCFF] min-h-full w-[80%] md:w-[50%] lg:w-[30%] p-4">
          {/* Sidebar content here */}
          <div className="flex justify-end">
            <button
              onClick={() =>
                (document.getElementById("side-drawer").checked = false)
              }
              className="m-5 text-2xl hover:text-red-500 cursor-pointer"
              aria-label="Close drawer"
            >
              <RxCross1  className="text-white font-extrabold hover:text-red-500 transform transition-all duration-300 ease-in-out"/>
              {/* <Image
                src={crossButton}
                alt="close"
                className="cursor-pointer"
                width={40}
                height={40}
              /> */}
            </button>
          </div>

          <div className="mt-16 p-4 flex flex-col gap-5">
            <Image
              src={logo}
              alt="Logo"
              className="cursor-pointer"
              width={200}
              height={150}
            />
            <div className="my-5">
              <div className="flex flex-col mb-6">
                <div className="form-control w-full">
                  <input
                    type="search"
                    className="input border border-gray-200 text-black rounded-xl h-12 text-sm focus:outline-none focus:border-primary"
                    placeholder="Search"
                  />
                </div>
              </div>
              <div>
                <ul className="flex flex-col gap-3">{sidebarMenu}</ul>
              </div>
            </div>
          </div>
        </ul>
      </div>
    </div>
  );
};

export default Drawer;
