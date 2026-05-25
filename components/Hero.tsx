'use client';

import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Activity, BarChart3, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative w-full min-h-[100svh] flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden bg-rich-black">
      {/* Institutional Background Elements */}
      <div className="absolute inset-0 bg-[url('https://i.ibb.co/vxz7vRHn/OG-IMAGE.png')] bg-cover bg-center bg-no-repeat opacity-[0.04] mix-blend-screen pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_80%_at_50%_40%,#000_30%,transparent_100%)] pointer-events-none" />
      
      {/* Oversized Monogram Watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
        <Image 
          src="https://i.ibb.co/bR8bDCp5/122151.png" 
          alt="Monogram" 
          width={800} 
          height={800} 
          className="object-contain filter grayscale"
          priority
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-surface-secondary border border-[#D4AF37]/20 shadow-[0_0_20px_rgba(212,175,55,0.1)] mb-10 backdrop-blur-md"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]"></span>
          </span>
          <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase font-semibold">Institutional Grade Intelligence</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-[6.5rem] font-display text-white tracking-tight leading-[1.05] mb-8 flex flex-col items-center"
        >
          <span className="opacity-95 text-shadow-sm">Trade With Precision.</span>
          <span className="text-gradient-gold pb-2 drop-shadow-[0_0_40px_rgba(212,175,55,0.2)]">Execute With Confidence.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl text-zinc-400 font-sans max-w-3xl mb-12 leading-relaxed tracking-wide opacity-90"
        >
          India&apos;s Premium F&O Trading Intelligence Platform. <br className="hidden md:block" />
          High-conviction NSE & BSE setups built for disciplined traders.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 w-full sm:w-auto px-6 sm:px-0"
        >
          <a href="https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4" target="_blank" rel="noopener noreferrer" className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 lg:py-5 bg-gradient-to-r from-[#C19B2E] via-[#D4AF37] to-[#E6C27A] text-black font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.03] shadow-[0_10px_40px_rgba(212,175,55,0.25)] hover:shadow-[0_15px_50px_rgba(212,175,55,0.4)]">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            <span className="relative text-sm sm:text-base tracking-widest uppercase flex items-center gap-2">
              Apply For Access <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </span>
          </a>
          <Link href="#metrics" className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 lg:py-5 bg-surface-secondary/50 border border-white/10 hover:border-[#D4AF37]/50 text-white font-medium rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-surface-secondary/80">
            <BarChart3 className="w-5 h-5 text-[#D4AF37] group-hover:scale-110 transition-transform" />
            <span className="tracking-widest uppercase text-sm font-semibold">View Terminal</span>
          </Link>
        </motion.div>

        {/* Floating Widgets Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.8 }}
          className="hidden lg:block absolute left-4 lg:left-12 top-1/3 p-4 glass-panel rounded-xl animate-float"
        >
          <div className="flex items-center gap-3">
             <div className="w-2.5 h-2.5 rounded-full bg-accent-success" />
             <div className="flex flex-col items-start">
               <span className="text-xs font-mono text-zinc-500">BANKNIFTY</span>
               <span className="text-sm font-bold text-white text-gradient-gold">+29% GAIN</span>
             </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1 }}
          className="hidden lg:block absolute right-4 lg:right-12 top-1/2 p-4 glass-panel rounded-xl animate-float"
          style={{ animationDelay: '1s' }}
        >
          <div className="flex items-center gap-3">
             <div className="w-2.5 h-2.5 rounded-full bg-accent-success" />
             <div className="flex flex-col items-start">
               <span className="text-xs font-mono text-zinc-500">SYSTEM STATUS</span>
               <span className="text-sm font-bold text-white tracking-widest">EXECUTING</span>
             </div>
          </div>
        </motion.div>

      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4AF37]">Explore</span>
        <ChevronDown className="w-4 h-4 text-[#D4AF37] animate-bounce" />
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 w-full h-48 bg-gradient-to-t from-rich-black via-rich-black/80 to-transparent pointer-events-none z-20" />
    </section>
  );
}
