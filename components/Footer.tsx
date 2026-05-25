'use client';

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, ShieldAlert, ChevronDown } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  return (
    <footer className="w-full border-t border-white/5 bg-rich-black pt-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#D4AF37]/5 via-rich-black to-rich-black pointer-events-none" />
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12 mb-20 relative z-10">
        <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-sm">
          <Link href="/" className="flex items-center gap-4 mb-6 group">
            <div className="relative w-12 h-12 overflow-hidden rounded-lg border border-white/10 group-hover:border-[#D4AF37]/50 transition-colors bg-black">
              <Image 
                src="https://i.ibb.co/bR8bDCp5/122151.png" 
                alt="THE CAPITAL GURU" 
                fill 
                sizes="48px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-display font-semibold tracking-widest text-[#D4AF37] text-xl">
              THE CAPITAL GURU
            </span>
          </Link>
          <p className="text-sm text-zinc-500 font-sans leading-relaxed tracking-wide">
            India&apos;s Premium F&O Trading Intelligence Platform. Elevating the standard of systematic trading execution safely.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <a
            href="https://t.me/+B1AvTJmcl-EyOTQ1"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center md:items-end gap-3"
          >
            <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/10 group-hover:border-[#3390ec] transition-colors p-1 bg-surface-secondary shadow-[0_0_20px_rgba(51,144,236,0.1)] group-hover:shadow-[0_0_30px_rgba(51,144,236,0.3)]">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src="https://i.ibb.co/LdJbkpTR/TELEGRAM.png"
                  alt="Telegram Community"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-[#3390ec]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-full backdrop-blur-sm">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
            </div>
            <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold group-hover:text-white transition-colors">Join Free Telegram</span>
          </a>
        </div>
      </div>

      {/* Compliance Section */}
      <div className="max-w-7xl mx-auto border-t border-white/5 pt-10 relative z-10">
        <div className="flex flex-col items-center">
          <button 
            onClick={() => setShowDisclaimer(!showDisclaimer)}
            className="flex items-center gap-2 group mb-6 px-4 py-2 rounded-full border border-white/5 bg-surface-secondary hover:border-[#D4AF37]/30 transition-all duration-300"
          >
            <ShieldAlert className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 group-hover:text-white transition-colors">Regulatory & Compliance Disclosure</span>
            <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform duration-300 ${showDisclaimer ? 'rotate-180' : ''}`} />
          </button>
          
          <AnimatePresence>
            {showDisclaimer && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden w-full max-w-4xl"
              >
                <div className="glass-panel-gold p-8 rounded-2xl mb-8 text-xs leading-loose text-zinc-400 font-sans shadow-inner">
                  <p className="mb-4 text-justify font-medium text-zinc-300">
                    Trading in Futures & Options involves substantial market risk and may not be suitable for every investor. Past performance is not indicative of future results. We do not guarantee profits, fixed returns, or assured income.
                  </p>
                  <p className="mb-4 text-justify">
                    All trade setups, market views, and educational content shared by THE CAPITAL GURU are strictly for educational and informational purposes only. Users are advised to consult their financial advisor before taking any trading or investment decisions.
                  </p>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-black/50 border border-white/5 mt-6">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse flex-shrink-0" />
                    <p className="uppercase tracking-widest font-mono text-[10px] text-[#D4AF37] font-semibold">
                      THE CAPITAL GURU is not SEBI registered.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] sm:text-xs text-zinc-600 font-mono tracking-widest uppercase pb-6">
          <p>&copy; {new Date().getFullYear()} The Capital Guru. All rights reserved.</p>
          <div className="flex items-center gap-4 mt-4 sm:mt-0">
             <Link href="#" className="hover:text-white transition-colors text-zinc-500">Terms</Link>
             <Link href="#" className="hover:text-white transition-colors text-zinc-500">Privacy</Link>
             <span className="text-[#D4AF37]/50 ml-2">Institutional Grade Edge.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
