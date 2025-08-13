"use client";
import { MdMenu } from "react-icons/md";
import Drawer from "@/Components/Ui/Drawer/Drawer";
import GetAQuoteModal from "@/Components/Ui/GetAQuoteModal/GetAQuoteModal";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logo from "../../assets/images/mackdo logo.png";
import QuoteTrigger from "@/Components/Ui/GetAQuoteModal/GetQuoteTrigger";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isShowMenu, setIsShowMenu] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const menuItems = (
    <>
      <li className={pathname === "/" ? "text-primary" : "text-black"}>
        <Link href="/" className="link-hover-effect">
          Home
        </Link>
      </li>
      <li className={pathname === "/services" ? "text-primary" : "text-black"}>
        <Link href="/services" className="link-hover-effect">
          Services
        </Link>
      </li>
      <li className={pathname === "/solutions" ? "text-primary" : "text-black"}>
        <Link href="/solutions" className="link-hover-effect">
          Solutions
        </Link>
      </li>
      <li className={pathname === "/products" ? "text-primary" : "text-black"}>
        <Link href="/products" className="link-hover-effect">
          Products
        </Link>
      </li>
      <li className={pathname === "/pricing" ? "text-primary" : "text-black"}>
        <Link href="/pricing" className="link-hover-effect">
          Pricing
        </Link>
      </li>
      <li className={pathname === "/resources" ? "text-primary" : "text-black"}>
        <Link href="/resources" className="link-hover-effect">
          Resources
        </Link>
      </li>
    </>
  );

  const rightMenu = (
    <>
      <label
        htmlFor="side-drawer"
        className="drawer-button primary-button text-white"
      >
        <MdMenu className="text-xl md:text-2xl" />
      </label>
    </>
  );

  return (
    <>
      <div
        className={
          scrolled
            ? "w-full flex items-center justify-between z-30 h-25 sticky top-0 bg-[white] animate__animated animate__fadeInDown animate-fast opacity-0 shadow-[-1px_6px_5px_1px_rgba(0,_0,_0,_0.1)]"
            : "flex items-center justify-between z-30 h-25 sticky top-0 w-full bg-white shadow-[-1px_6px_5px_1px_rgba(0,_0,_0,_0.1)]"
        }
      >
        <div className="navbar p-0 container">
          <div className="navbar-start xl:w-[40%]">
            <div className="dropdown">
              <ul
                tabIndex={0}
                className={`menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow rounded-box w-52 bg-[#232323] ${
                  isShowMenu ? "block" : "hidden"
                }`}
              >
                {menuItems}
              </ul>
            </div>
            <Link href={"/"} className="flex gap-2 items-center">
              <Image
                src={logo}
                alt="Logo"
                className="cursor-pointer w-auto"
                width={100}
                height={100}
              />
            </Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="flex gap-6 xl:gap-8 px-1">{menuItems}</ul>
          </div>
          <div className="navbar-end flex items-center gap-2 md:gap-5">
            <QuoteTrigger /> {/* Replaced the inline button with this */}
            <ul className="flex gap-1 items-center">{rightMenu}</ul>
          </div>
        </div>
      </div>
      <Drawer />
      <GetAQuoteModal /> {/* Keep the modal rendered here */}
    </>
  );
};

export default Header;
