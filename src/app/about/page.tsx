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
    <div className="relative min-h-screen flex flex-col justify-between bg-[#fbfbf9] text-[#2c303f] overflow-hidden select-none">
      
      {/* Background soft spectrum gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[50%] aspect-square rounded-full bg-[#fdeef0] blur-[130px] opacity-90" />
        <div className="absolute top-[20%] left-[30%] w-[45%] aspect-square rounded-full bg-[#fefbf0] blur-[140px] opacity-80" />
        <div className="absolute top-[-10%] right-[-10%] w-[55%] aspect-square rounded-full bg-[#e3effc] blur-[150px] opacity-90" />
      </div>

      {/* Header */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-8 pt-10 md:pt-14 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2.5 cursor-pointer group">
          {/* Transparent borderless logo container */}
          <div className="relative w-12 h-12 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/Logo/Logo.png"
              alt="Bubboon Logo"
              width={48}
              height={48}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl md:text-2xl font-extrabold tracking-tight text-[#2d3142] leading-none">
              Bubboon
            </span>
            {/* tagline smaller proportional size */}
            <span className="block text-[8px] text-[#a0a5b5] font-extrabold tracking-[0.16em] uppercase mt-0.5">
              Hugs you can wear
            </span>
          </div>
        </Link>

        <Link 
          href="/" 
          className="text-[10px] font-bold text-[#2c303f] hover:text-[#64b5f6] tracking-[0.25em] uppercase border-b border-[#2c303f]/10 hover:border-[#64b5f6]/40 pb-0.5 transition-all duration-300"
        >
          &larr; Back to Home
        </Link>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16 px-8 max-w-6xl mx-auto w-full py-16 md:py-24">
        
        {/* Left Side: Brand Story */}
        <div className="w-full md:w-1/2 text-left space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-[#64b5f6] tracking-[0.25em] uppercase block">
              About the Brand
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight text-[#2c303f] leading-tight">
              Comfort as gentle as a parent&apos;s embrace.
            </h2>
          </div>
          
          <p className="text-sm sm:text-base text-[#7c829c] leading-relaxed font-sans font-medium">
            Bubboon was born out of a simple promise: to make clothes that feel like a warm hug. Every garment in our upcoming collection is made from the finest, ethically sourced organic cotton, ensuring your baby&apos;s skin is treated with the utmost care.
          </p>

          <p className="text-sm sm:text-base text-[#7c829c] leading-relaxed font-sans font-medium">
            From snug cardigans to breathable playwear sets, we design cozy knitwear pieces in comforting earth tones and pastel shades. We can&apos;t wait to share our first collection with your little ones.
          </p>
        </div>

        {/* Right Side: Clean Premium Carousel (Full size but slightly blurred images, object-contain to avoid clipping) */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <div className="relative w-full max-w-[340px] aspect-[4/3] bg-white rounded-[40px] p-4 border border-black/[0.03] shadow-[0_20px_50px_rgba(45,49,66,0.04)] overflow-hidden">
            <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-[#fafafa]">
              <Image
                src={outfits[currentIndex].src}
                alt={outfits[currentIndex].title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain filter blur-[6px] transition-all duration-700 ease-in-out"
                priority
              />
            </div>
          </div>

          {/* Carousel controls */}
          <div className="flex items-center gap-6 mt-6">
            <button 
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-[#2c303f]/10 bg-white/50 backdrop-blur-sm flex items-center justify-center text-xs font-bold transition-all hover:bg-[#2c303f] hover:text-white hover:border-[#2c303f] active:scale-95 cursor-pointer"
            >
              &larr;
            </button>
            
            <div className="text-center min-w-[140px]">
              <h4 className="font-serif text-sm font-bold text-[#2c303f] uppercase tracking-wide">
                {outfits[currentIndex].title}
              </h4>
              <p className="text-[10px] text-[#a0a5b5] tracking-wider mt-1">
                {currentIndex + 1} of {outfits.length}
              </p>
            </div>

            <button 
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-[#2c303f]/10 bg-white/50 backdrop-blur-sm flex items-center justify-center text-xs font-bold transition-all hover:bg-[#2c303f] hover:text-white hover:border-[#2c303f] active:scale-95 cursor-pointer"
            >
              &rarr;
            </button>
          </div>

          <p className="text-[11px] text-[#7c829c] font-medium mt-4 max-w-[280px] text-center italic">
            &quot;{outfits[currentIndex].desc}&quot;
          </p>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto px-8 py-10 border-t border-black/[0.03] flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold text-[#a0a5b5] tracking-[0.2em] uppercase">
        <div className="flex items-center gap-2">
          <span>&copy; {new Date().getFullYear()} Bubboon.</span>
          <span className="text-[#a0a5b5]/30">|</span>
          <span>
            Built by{" "}
            <a 
              href="https://glitched-tech.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#64b5f6] hover:underline"
            >
              Glitched Tech
            </a>
          </span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-[#64b5f6] transition-colors duration-300">
            Instagram
          </a>
          <span>|</span>
          <a href="#" className="hover:text-[#64b5f6] transition-colors duration-300">
            Facebook
          </a>
        </div>
      </footer>

    </div>
  );
}
