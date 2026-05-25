'use client';

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const logs = [
  { asset: "BANKNIFTY", strike: "48500 CE", return: "+29%", time: "11:42 AM" },
  { asset: "NIFTY", strike: "22800 PE", return: "+38%", time: "13:15 PM" },
  { asset: "RELIANCE", strike: "2900 CE", return: "+35%", time: "09:30 AM" },
  { asset: "SENSEX", strike: "74000 PE", return: "+23%", time: "14:20 PM" },
  { asset: "BANKNIFTY", strike: "48700 PE", return: "+33%", time: "10:15 AM" },
  { asset: "FINNIFTY", strike: "23500 CE", return: "+21%", time: "15:05 PM" },
];

export function ExecutionLogs() {
  return (
    <section className="relative w-full py-6 border-y border-white/5 bg-[#0a0a0a] overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
      
      <div className="flex">
        <motion.div
          animate={{ x: [0, -1400] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 25,
          }}
          className="flex whitespace-nowrap gap-4 px-6 items-center"
        >
          {/* Double the array for seamless looping */}
          {[...logs, ...logs, ...logs].map((log, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-4 px-4 py-2 bg-black border border-white/5 rounded hover:border-[#D4AF37]/30 transition-colors group cursor-default"
            >
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-success animate-pulse" />
                <span className="text-[10px] font-mono text-zinc-500">{log.time}</span>
              </div>
              <div className="h-6 w-px bg-white/10 mx-1" />
              <div className="flex gap-2 items-center">
                <span className="text-xs font-mono text-white uppercase tracking-wider">{log.asset}</span>
                <span className="text-xs font-mono text-zinc-400">{log.strike}</span>
              </div>
              <div className="h-6 w-px bg-white/10 mx-1" />
              <div className="flex items-center gap-1 text-accent-success">
                <ArrowUpRight className="w-3 h-3" />
                <span className="text-sm font-mono font-bold tracking-widest">{log.return}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
