'use client';

import { motion } from "motion/react";
import Image from "next/image";

export function TradingShowcase() {
  return (
    <section className="relative w-full py-24 px-6 overflow-hidden bg-surface-secondary">
      {/* Cinematic ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[500px] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto flex flex-col items-center relative z-10">
        <div className="text-center mb-16 max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-display text-white tracking-tight mb-6"
          >
            Terminal-Grade <span className="text-gradient-gold">Insights.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 font-sans text-lg"
          >
            Experience institutional level market analysis delivered directly to you. Real-time charting, order flow context, and execution logic.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full rounded-2xl glass-panel-gold p-1 md:p-2 shadow-[0_30px_100px_-20px_rgba(212,175,55,0.15)] relative"
        >
          {/* Top Bar simulating a terminal window */}
          <div className="w-full bg-[#0a0a0a] rounded-t-xl px-4 py-3 flex items-center justify-between border-b border-white/5">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">The Capital Guru // Terminal</div>
            <div className="w-12" /> {/* Spacer */}
          </div>
          
          <div className="relative w-full aspect-[16/9] bg-[#050505] rounded-b-xl overflow-hidden flex items-center justify-center p-6 sm:p-12">
            {/* We will construct a realistic but abstract luxury dashboard SVG/HTML representation */}
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full h-full">
              
              <div className="col-span-2 flex flex-col gap-6">
                <div className="h-2/3 glass-panel rounded-xl border border-white/5 p-6 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4">
                    <span className="text-accent-success font-mono text-sm border border-accent-success/20 bg-accent-success/10 px-2 py-1 rounded">LONG</span>
                  </div>
                  <h4 className="text-white font-display text-xl mb-1">NIFTY 50</h4>
                  <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest mb-6">22,850.45 • Volatility Low</p>
                  
                  {/* Abstract Chart */}
                  <div className="absolute bottom-0 left-0 w-full h-1/2 flex items-end px-4 gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    {[40,55,45,70,60,85,90,110,95,130,120,150].map((h, i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-[#D4AF37]/20 to-[#D4AF37]/60 rounded-t-sm" style={{ height: `${(h/150)*100}%` }} />
                    ))}
                  </div>
                </div>

                <div className="h-1/3 grid grid-cols-2 gap-6">
                  <div className="glass-panel rounded-xl p-4 flex flex-col justify-center">
                    <span className="text-zinc-500 font-mono text-xs mb-1">PROFIT FACTOR</span>
                    <span className="text-2xl text-white font-display text-gradient-gold">2.4x</span>
                  </div>
                  <div className="glass-panel rounded-xl p-4 flex flex-col justify-center">
                    <span className="text-zinc-500 font-mono text-xs mb-1">WIN RATE</span>
                    <span className="text-2xl text-white font-display">82.5%</span>
                  </div>
                </div>
              </div>

              <div className="col-span-1 glass-panel rounded-xl p-6 flex flex-col gap-4 overflow-hidden">
                <h4 className="text-white font-display text-lg mb-2">Live Execution</h4>
                {[
                  { sym: "RELIANCE", act: "BUY", val: "2950" },
                  { sym: "HDFC", act: "SELL", val: "1450" },
                  { sym: "TCS", act: "BUY", val: "3900" },
                  { sym: "INFY", act: "BUY", val: "1650" }
                ].map((t, i) => (
                  <div key={i} className="flex items-center justify-between pb-3 border-b border-white/5 last:border-0">
                    <div className="flex flex-col">
                      <span className="text-white font-mono text-sm">{t.sym}</span>
                      <span className={`text-xs font-mono mt-0.5 ${t.act === 'BUY' ? 'text-accent-success' : 'text-red-500'}`}>{t.act}</span>
                    </div>
                    <span className="text-zinc-300 font-mono text-sm pr-2">{t.val}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
