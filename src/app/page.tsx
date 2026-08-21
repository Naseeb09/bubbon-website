"use client";

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-[#FCFCFD] text-[#1A1D26] overflow-x-hidden select-none font-sans">
      
      {/* Ethereal Prism Aura Gradient (Exact match to reference vibe) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Soft Pink / Coral Glow (Top Left) */}
        <div className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] rounded-full bg-[#FCE4E4] opacity-75 blur-[120px]" />
        
        {/* Subtle Warm Yellow Glow (Top Center) */}
        <div className="absolute top-[-15%] left-[30%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-[#FFFAD1] opacity-60 blur-[130px]" />
        
        {/* Soft Cyan / Sky Blue Glow (Top Right) */}
        <div className="absolute top-[-5%] right-[-10%] w-[65vw] h-[65vw] max-w-[750px] max-h-[750px] rounded-full bg-[#E0F2FE] opacity-80 blur-[140px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 pt-8 sm:pt-12 flex justify-between items-center text-[10px] sm:text-[11px] font-bold tracking-[0.25em] text-[#8E94A7] uppercase">
        <div>Est. {new Date().getFullYear()}</div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#64B5F6] animate-pulse" />
          <span>Coming Soon</span>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center px-4 sm:px-6 max-w-5xl mx-auto w-full text-center py-10 sm:py-16">
        
        {/* Prominent Centered Brand Logo */}
        <div className="relative w-36 h-36 sm:w-52 sm:h-52 md:w-64 md:h-64 mb-4 sm:mb-6 transition-transform duration-500 hover:scale-105">
          <Image
            src="/Logo/Logo.png"
            alt="Bubboon Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Headline */}
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#1A1D26] leading-tight mb-4 sm:mb-6">
          Boons are on the{" "}
          <span className="relative inline-block px-1">
            way
            <svg
              className="absolute -bottom-1 sm:-bottom-2 md:-bottom-3 left-0 w-full h-[8px] sm:h-[12px] text-[#64B5F6]/70 pointer-events-none"
              viewBox="0 0 100 20"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 14C25 6 75 6 97 14"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          ....
        </h1>

        <p className="text-xs sm:text-base md:text-lg font-sans font-normal text-[#606575] max-w-md sm:max-w-lg mx-auto leading-relaxed sm:leading-loose">
          Crafting a collection of warm, organic baby-wear. Tailored to wrap your little ones in comfort as gentle as a parent&apos;s embrace.
        </p>

        {/* Minimal Outlined Button (Matching Prismania style) */}
        <div className="mt-8 sm:mt-10">
          <Link 
            href="/about" 
            className="inline-flex items-center justify-center px-7 sm:px-9 py-3 sm:py-3.5 border border-[#1A1D26]/40 text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#1A1D26] uppercase bg-transparent transition-all duration-300 hover:bg-[#1A1D26] hover:text-white hover:border-[#1A1D26] active:scale-95 cursor-pointer"
          >
            Learn More &rarr;
          </Link>
        </div>
      </main>

      {/* Footer Area with Bottom Subscribe Bar */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 pb-8 sm:pb-12 pt-6 flex flex-col gap-8">
        
        {/* Bottom Subscribe Input Strip */}
        <div className="w-full max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          <span className="font-serif text-lg sm:text-xl font-medium text-[#1A1D26] whitespace-nowrap">
            Subscribe
          </span>
          <div className="flex w-full items-center gap-2">
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full px-4 py-2.5 sm:py-3 border border-[#1A1D26]/20 bg-white/50 text-xs sm:text-sm text-[#1A1D26] placeholder-[#8E94A7] focus:outline-none focus:border-[#1A1D26] transition-colors"
            />
            <button 
              type="button"
              className="px-5 sm:px-6 py-2.5 sm:py-3 border border-[#1A1D26]/40 text-[10px] sm:text-xs font-bold tracking-widest text-[#1A1D26] uppercase whitespace-nowrap hover:bg-[#1A1D26] hover:text-white transition-all duration-300"
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="w-full border-t border-[#1A1D26]/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold text-[#8E94A7] tracking-[0.2em] uppercase">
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
        </div>

      </footer>

    </div>
  );
}