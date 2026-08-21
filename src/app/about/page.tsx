"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function About() {
  const outfits = [
    {
      src: "/Outfits/cardigang.png",
      title: "Cozy Knit Cardigan",
      desc: "Camel-toned, premium soft cotton cardigan. Cozy hugs you can wear."
    },
    {
      src: "/Outfits/knit_animal.png",
      title: "Knit Animal Face Set",
      desc: "Natural cream tone, organic cotton-blend set with cute bear face details."
    },
    {
      src: "/Outfits/flower-tee.png",
      title: "Flower Tee & Short Set",
      desc: "Lightweight pink knitwear set featuring an elegant floral pattern."
    },
    {
      src: "/Outfits/zip-sweater.png",
      title: "Half-Zip Cozy Sweater",
      desc: "Soft heather-gray sweater with a comfortable zip collar design."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? outfits.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === outfits.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-[#FCFCFD] text-[#1A1D26] overflow-x-hidden select-none font-sans">
      
      {/* Ethereal Prism Aura Gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] rounded-full bg-[#FCE4E4] opacity-75 blur-[120px]" />
        <div className="absolute top-[-15%] left-[30%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-[#FFFAD1] opacity-60 blur-[130px]" />
        <div className="absolute top-[-5%] right-[-10%] w-[65vw] h-[65vw] max-w-[750px] max-h-[750px] rounded-full bg-[#E0F2FE] opacity-80 blur-[140px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 pt-8 sm:pt-12 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 sm:gap-4 cursor-pointer group">
          {/* Scaled-up Logo Container */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/Logo/Logo.png"
              alt="Bubboon Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#1A1D26] leading-none">
              Bubboon
            </span>
            <span className="block text-[8px] sm:text-[9px] text-[#8E94A7] font-bold tracking-[0.2em] uppercase mt-1">
              Hugs you can wear
            </span>
          </div>
        </Link>

        <Link 
          href="/" 
          className="text-[10px] sm:text-[11px] font-bold text-[#1A1D26] hover:text-[#64B5F6] tracking-[0.2em] uppercase border-b border-[#1A1D26]/20 hover:border-[#64B5F6] pb-0.5 transition-all duration-300 whitespace-nowrap"
        >
          &larr; Back to Home
        </Link>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow flex flex-col md:flex-row items-center justify-center gap-10 lg:gap-20 px-6 sm:px-12 max-w-6xl mx-auto w-full py-10 md:py-16">
        
        {/* Left Side: Brand Story */}
        <div className="w-full md:w-1/2 text-left space-y-4 sm:space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] sm:text-[11px] font-bold text-[#64B5F6] tracking-[0.25em] uppercase block">
              About the Brand
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1A1D26] leading-tight">
              Comfort as gentle as a parent&apos;s embrace.
            </h2>
          </div>
          
          <p className="text-xs sm:text-base text-[#606575] leading-relaxed font-sans font-normal">
            Bubboon was born out of a simple promise: to make clothes that feel like a warm hug. Every garment in our upcoming collection is made from the finest, ethically sourced organic cotton, ensuring your baby&apos;s skin is treated with the utmost care.
          </p>

          <p className="text-xs sm:text-base text-[#606575] leading-relaxed font-sans font-normal">
            From snug cardigans to breathable playwear sets, we design cozy knitwear pieces in comforting earth tones and pastel shades. We can&apos;t wait to share our first collection with your little ones.
          </p>
        </div>

        {/* Right Side: Clean Ethereal Carousel */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          
          {/* Card-less Borderless Product Showcase (Slight blur, subtle reveal on hover) */}
          <div className="relative w-full max-w-[260px] sm:max-w-[320px] aspect-[4/5] p-2 overflow-hidden group cursor-pointer">
            <div className="relative w-full h-full">
              <Image
                src={outfits[currentIndex].src}
                alt={outfits[currentIndex].title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain filter blur-[2.5px] group-hover:blur-[0.5px] transition-all duration-500 ease-out"
                priority
              />
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-6 mt-4">
            <button 
              onClick={handlePrev}
              aria-label="Previous Outfit"
              className="w-9 h-9 border border-[#1A1D26]/30 flex items-center justify-center text-xs font-bold text-[#1A1D26] transition-all hover:bg-[#1A1D26] hover:text-white active:scale-95 cursor-pointer"
            >
              &larr;
            </button>
            
            <div className="text-center min-w-[150px]">
              <h3 className="font-serif text-xs sm:text-sm font-bold text-[#1A1D26] uppercase tracking-wide">
                {outfits[currentIndex].title}
              </h3>
              <p className="text-[10px] text-[#8E94A7] font-bold tracking-widest mt-1">
                {currentIndex + 1} OF {outfits.length}
              </p>
            </div>

            <button 
              onClick={handleNext}
              aria-label="Next Outfit"
              className="w-9 h-9 border border-[#1A1D26]/30 flex items-center justify-center text-xs font-bold text-[#1A1D26] transition-all hover:bg-[#1A1D26] hover:text-white active:scale-95 cursor-pointer"
            >
              &rarr;
            </button>
          </div>

          <p className="text-xs text-[#606575] font-normal mt-3 sm:mt-4 max-w-[280px] text-center italic">
            &quot;{outfits[currentIndex].desc}&quot;
          </p>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 py-8 sm:py-10 border-t border-[#1A1D26]/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold text-[#8E94A7] tracking-[0.2em] uppercase">
        <div className="flex flex-wrap items-center justify-center gap-2 text-center">
          <span>&copy; {new Date().getFullYear()} Bubboon.</span>
          <span className="hidden sm:inline text-[#8E94A7]/30">|</span>
          <span>
            Built by{" "}
            <a 
              href="https://glitched-tech.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#64B5F6] hover:underline"
            >
              Glitched Tech
            </a>
          </span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-[#64B5F6] transition-colors duration-300">
            Instagram
          </a>
          <span>|</span>
          <a href="#" className="hover:text-[#64B5F6] transition-colors duration-300">
            Facebook
          </a>
        </div>
      </footer>

    </div>
  );
}