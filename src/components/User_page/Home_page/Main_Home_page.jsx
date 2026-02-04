import React from "react";
import Navbar from "../Navbar";
import Home_VetHero from "./Home_VetHero";
import Veterinary_Services from "./Veterinary_Services";
import Meet_OurVeter from "./Meet_OurVeter";
import Footer from "../Footer";
import Adoption from "./Adoption";

const DOTS = [
  { size: "h-3 w-3", color: "bg-emerald-300/60" },
  { size: "h-2 w-2", color: "bg-amber-300/60" },
  { size: "h-2 w-2", color: "bg-sky-300/50" },
];
export default function Main_Home_page() {
  return (
    <>
      <Navbar />

      <main className="relative overflow-hidden bg-[#F7FBFA]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />
          <div className="absolute left-1/3 -bottom-28 h-80 w-80 rounded-full bg-emerald-100/40 blur-3xl" />
        </div>
        <div className="relative">
          <Home_VetHero />
          <Veterinary_Services />
          <Meet_OurVeter />
          <Adoption/>
        </div>
      </main>
      
      <Footer/>
    </>
  );
}
