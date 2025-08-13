import "./globals.css";
import Footer from "@/Shared/Footer/Footer";
import Header from "@/Shared/Header/Header";
import "animate.css";
import { Geist, Geist_Mono, Poppins, Roboto,Inter } from "next/font/google";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import '@smastrom/react-rating/style.css'



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const roboto = Roboto({
  weight: "400",
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"], 
  subsets: ["latin"],
});

const inter = Inter({
  weight: ["400", "500", "600", "700"], 
  subsets: ["latin"],
});

export const metadata = {
  title: "Cloud Service Agency",
  description:
    "Bulipe Tech provided Cloud Infrastructure Services,  Cloud Platform Services (PaaS), Cloud Software Services (SaaS,Cloud Consulting & Migration,Cloud Security & Compliance, Managed Cloud Services",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body
      //  style={{ maxWidth: "1440px" ,margin:"0 auto" , 
      //   // border: "1px solid"
      
      
      // }}
        // className={`${geistSans.variable} ${geistMono.variable} antialiased`}
       className={`${poppins.variable} ${inter.variable} ${poppins.className}`}
      >
        {/* <Header /> */}
        {children}
        {/* <Footer /> */}
      </body>
    </html>
  );
}
