'use client';

import { motion } from "motion/react";
import { Users, TrendingUp, History, ShieldAlert } from "lucide-react";

export function TrustMetrics() {
  const metrics = [
    {
      icon: <History className="w-6 h-6 text-[#D4AF37]" />,
      value: "7+",
      label: "Years Experience",
      subtext: "Navigating volatile markets with precision rules."
    },
    {
      icon: <Users className="w-6 h-6 text-[#D4AF37]" />,
      value: "480+",
      label: "Active Members",
      subtext: "An exclusive community of disciplined traders."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-[#D4AF37]" />,
      value: "₹3Cr+",
      label: "Combined Profit",
      subtext: "Shared by members utilizing our setups."
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-[#D4AF37]" />,
      value: "NSE & BSE",
      label: "F&O Focused",
      subtext: "Specialized in Nifty, BankNifty equities."
    }
  ];

  return (
    <section id="metrics" className="relative w-full py-32 px-6 bg-surface-secondary border-b border-white/5 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('https://i.ibb.co/vxz7vRHn/OG-IMAGE.png')] opacity-[0.02] bg-cover bg-center pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl lg:text-6xl font-display text-white tracking-tight mb-6"
          >
            Institutional Caliber. <br className="md:hidden" /><span className="text-gradient-gold">Proven Edge.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 font-sans max-w-2xl mx-auto text-lg"
          >
            We don&apos;t just predict the market. We execute with algorithmic discipline and risk control.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8, type: "spring" }}
              className="glass-panel p-8 rounded-2xl flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-500 hover:border-[#D4AF37]/30 hover:shadow-[0_20px_40px_rgba(212,175,55,0.05)]"
            >
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#111] to-[#000] border border-white/5 mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500 relative">
                <div className="absolute inset-0 bg-[#D4AF37] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl" />
                <div className="relative z-10">{metric.icon}</div>
              </div>
              <div className="text-4xl sm:text-5xl font-mono font-bold text-white tracking-tight mb-2 group-hover:text-gradient-gold transition-colors duration-500">
                {metric.value}
              </div>
              <div className="text-lg font-semibold text-zinc-200 mb-3 font-display tracking-wide uppercase text-[#D4AF37]">
                {metric.label}
              </div>
              <p className="text-sm text-zinc-500 leading-relaxed font-sans max-w-[200px]">
                {metric.subtext}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
