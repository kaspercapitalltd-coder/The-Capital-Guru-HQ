'use client';

import { motion } from "motion/react";
import { ArrowUpRight, TrendingUp, Shield, Target, Award } from "lucide-react";

export function WhyChooseUs() {
  const features = [
    {
      icon: <Target className="w-6 h-6 text-[#D4AF37]" />,
      title: "Structured Entries",
      description: "No random trades. Every setup is backed by institutional logic, defined risk-reward, and optimal entry zones."
    },
    {
      icon: <Shield className="w-6 h-6 text-[#D4AF37]" />,
      title: "Risk-First Mindset",
      description: "Capital preservation over aggressive gains. We use strict stop-losses and position sizing to protect portfolios."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-[#D4AF37]" />,
      title: "High-Conviction Setups",
      description: "Quality over quantity. We filter the noise and focus only on A+ setups across Nifty, BankNifty, and premium equities."
    },
    {
      icon: <Award className="w-6 h-6 text-[#D4AF37]" />,
      title: "Premium Community",
      description: "Join an elite circle of 480+ disciplined traders. Trade, learn, and compound wealth without the clutter."
    }
  ];

  return (
    <section className="relative w-full py-32 px-6 bg-rich-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="sticky top-32"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/5 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase">The Edge</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-display text-white tracking-tight leading-tight mb-6">
                Engineered For <br />
                <span className="text-gradient-gold">Discipline.</span>
              </h2>
              <p className="text-zinc-400 font-sans leading-relaxed mb-8 text-lg">
                We operate like a private hedge fund. No gambling, no emotional trading. Just pure mechanical execution based on structural advantages.
              </p>
              
              <a 
                href="https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#D4AF37] font-semibold tracking-wide hover:gap-3 transition-all border-b border-[#D4AF37]/30 pb-1 hover:border-[#D4AF37]"
              >
                Join The Inner Circle <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: idx * 0.1, duration: 0.7 }}
                className="glass-panel p-8 rounded-2xl group hover:border-[#D4AF37]/40 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-surface-secondary to-black border border-white/5 flex items-center justify-center mb-6 shadow-inner group-hover:bg-[#D4AF37]/10 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-display text-white tracking-wide mb-3">{feature.title}</h3>
                <p className="text-zinc-400 font-sans leading-relaxed text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
