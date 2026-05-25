'use client';

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerBg = useTransform(
    scrollY,
    [0, 50],
    ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.85)"]
  );

  return (
    <motion.header
      style={{ backgroundColor: headerBg }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled ? "border-white/5 backdrop-blur-xl shadow-lg" : "border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="relative w-12 h-12 overflow-hidden rounded-lg border border-white/10 group-hover:border-[#D4AF37]/50 shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">
            <Image 
              src="https://i.ibb.co/bR8bDCp5/122151.png" 
              alt="THE CAPITAL GURU" 
              fill 
              sizes="48px"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-display font-semibold tracking-widest text-white text-xl sm:text-2xl transform origin-left transition-all duration-300 group-hover:text-gradient-gold">
            THE CAPITAL GURU
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="#metrics" className="text-zinc-400 hover:text-white text-xs font-mono uppercase tracking-widest transition-colors">Performance</Link>
          <Link href="#pricing" className="text-zinc-400 hover:text-white text-xs font-mono uppercase tracking-widest transition-colors">Memberships</Link>
          <a href="https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4" target="_blank" rel="noopener noreferrer" className="relative group overflow-hidden px-6 py-3 rounded-md border border-[#D4AF37]/30 bg-[#D4AF37]/5 hover:bg-[#D4AF37]/10 transition-all duration-300 flex items-center gap-2">
            <span className="relative z-10 text-[#D4AF37] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              Join Elite <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}
