"use client";

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const outfits = [
    "/Outfits/cardigang.png",
    "/Outfits/knit_animal.png",
    "/Outfits/flower-tee.png",
    "/Outfits/zip-sweater.png"
  ];

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-[#fbfbf9] text-[#2c303f] overflow-hidden select-none font-sans">
      
      {/* Background soft spectrum gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[50%] aspect-square rounded-full bg-[#fdeef0] blur-[130px] opacity-90" />
        <div className="absolute top-[20%] left-[30%] w-[45%] aspect-square rounded-full bg-[#fefbf0] blur-[140px] opacity-80" />
        <div className="absolute top-[-10%] right-[-10%] w-[55%] aspect-square rounded-full bg-[#e3effc] blur-[150px] opacity-90" />
      </div>

      {/* Abstract blurred background images */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[12%] left-[8%] w-[160px] h-[210px] md:w-[220px] md:h-[290px] rounded-[40px] overflow-hidden opacity-[0.25] rotate-[-8deg] blur-[18px]">
          <Image src={outfits[0]} alt="Garment hint" fill className="object-contain" />
        </div>
        <div className="absolute bottom-[10%] left-[12%] w-[150px] h-[190px] md:w-[200px] md:h-[260px] rounded-[40px] overflow-hidden opacity-[0.22] rotate-[12deg] blur-[16px]">
          <Image src={outfits[1]} alt="Garment hint" fill className="object-contain" />
        </div>
        <div className="absolute top-[15%] right-[6%] w-[170px] h-[220px] md:w-[230px] md:h-[300px] rounded-[40px] overflow-hidden opacity-[0.28] rotate-[6deg] blur-[22px]">
          <Image src={outfits[2]} alt="Garment hint" fill className="object-contain" />
        </div>
        <div className="absolute bottom-[15%] right-[10%] w-[160px] h-[210px] md:w-[210px] md:h-[280px] rounded-[40px] overflow-hidden opacity-[0.25] rotate-[-10deg] blur-[18px]">
          <Image src={outfits[3]} alt="Garment hint" fill className="object-contain" />
        </div>
      </div>

      {/* Header */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-8 pt-10 md:pt-14 flex justify-between items-center">
        <div className="flex items-center gap-2">
          {/* Transparent borderless logo container */}
          <div className="relative w-12 h-12 flex items-center justify-center">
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
            <span className="block text-[9px] text-[#a0a5b5] font-bold tracking-[0.2em] uppercase mt-1">
              Hugs you can wear
            </span>
          </div>
        </div>

        <div className="text-[10px] font-bold text-[#64b5f6] tracking-[0.25em] uppercase">
          Coming Soon
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center px-6 max-w-5xl mx-auto w-full text-center py-20">
        {/* Title / Heading in ONE line */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#2c303f] leading-none mb-8 whitespace-nowrap">
          Boons are on the <span className="text-[#64b5f6] font-normal italic relative px-1">way<span className="absolute bottom-1 md:bottom-2 left-0 w-full h-[2px] bg-[#64b5f6]/30"></span></span>....
        </h1>

        <p className="text-sm sm:text-base md:text-lg font-sans font-medium text-[#7c829c] max-w-lg mx-auto leading-relaxed">
          Crafting a collection of warm, organic baby-wear. Tailored to wrap your little ones in comfort as gentle as a parent&apos;s embrace.
        </p>

        {/* Minimal Link explore trigger */}
        <div className="mt-10">
          <Link 
            href="/about" 
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-[#2c303f]/10 text-xs font-bold tracking-widest text-[#2c303f] uppercase bg-white/40 backdrop-blur-sm transition-all duration-300 hover:bg-[#2c303f] hover:text-white hover:border-[#2c303f] active:scale-95 cursor-pointer"
          >
            Learn More &rarr;
          </Link>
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
