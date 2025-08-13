
"use client"; 

import dynamic from "next/dynamic";
import ErrorData from "../assets/error.json";
import Link from "next/link";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Lottie animationData={ErrorData} className="w-72 h-72" />
      <h2 className="text-2xl font-bold">Page Not Found</h2>
      <Link href="/" className="text-blue-500 mt-4">
        Go Back Home
      </Link>
    </div>
  );
}





