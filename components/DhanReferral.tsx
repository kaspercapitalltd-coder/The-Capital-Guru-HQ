'use client';

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Zap } from "lucide-react";

export function DhanReferral() {
  return (
    <section className="w-full py-32 px-6 relative overflow-hidden bg-rich-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative rounded-3xl p-px overflow-hidden group"
        >
          {/* Animated Gold Border */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rotate-45 animate-[spin_4s_linear_infinite] opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative bg-gradient-to-br from-[#0a0a0a] to-[#050505] rounded-[23px] p-8 sm:p-16 flex flex-col md:flex-row items-center gap-12 lg:gap-20 z-10 overflow-hidden">
            <div className="absolute top-[-50%] left-[-10%] w-[50%] h-[200%] bg-white/5 rotate-12 pointer-events-none blur-3xl mix-blend-overlay" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[100%] bg-[#D4AF37]/5 blur-[100px] pointer-events-none" />
            
            <div className="flex-shrink-0 relative group/img w-full md:w-auto flex justify-center">
              <div className="absolute inset-0 bg-[#D4AF37] blur-3xl opacity-20 group-hover/img:opacity-50 transition-opacity duration-700" />
              <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-3xl overflow-hidden relative border border-[#D4AF37]/20 z-10 shadow-[0_0_50px_rgba(212,175,55,0.15)] group-hover/img:scale-105 transition-transform duration-700">
                <Image 
                  src="https://i.ibb.co/nNhyz92S/dhan-logo.jpg" 
                  alt="Dhan Broker Partner" 
                  fill 
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="flex flex-col items-center md:items-start text-center md:text-left z-10 flex-grow">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-black border border-white/10 rounded-full mb-8">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs uppercase tracking-widest text-zinc-300 font-mono">Preferred Broker Partner</span>
              </div>
              
              <h3 className="text-4xl sm:text-5xl font-display text-white mb-6 leading-tight">
                Execute setups with <br className="hidden md:block"/>
                <span className="text-gradient-gold">lightning speed.</span>
              </h3>
              
              <ul className="flex flex-col gap-3 mb-10 w-full max-w-md">
                 <li className="flex items-center gap-3 text-zinc-400 font-sans">
                    <Zap className="w-4 h-4 text-[#D4AF37]" /> <span className="text-sm">Zero Downtime Execution</span>
                 </li>
                 <li className="flex items-center gap-3 text-zinc-400 font-sans">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" /> <span className="text-sm">Institutional Grade Charting</span>
                 </li>
                 <li className="flex items-center gap-3 text-zinc-400 font-sans">
                    <Zap className="w-4 h-4 text-[#D4AF37]" /> <span className="text-sm">Dedicated F&O Tools</span>
                 </li>
              </ul>
              
              <a 
                href="https://invite.dhan.co/?join=MAHI56"
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn relative inline-flex justify-center items-center gap-3 px-10 py-5 bg-white text-black font-bold tracking-widest uppercase text-sm rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-[1.02] w-full sm:w-auto"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                <span className="relative flex items-center gap-3">
                  Open Free Account <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1.5 transition-transform" />
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
