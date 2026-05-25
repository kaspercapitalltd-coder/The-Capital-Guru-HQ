'use client';

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Verma",
      role: "F&O Trader",
      text: "The discipline I've learned here is unmatched. It's not just about calls; it's the strict risk management and logical execution that protects capital.",
      rating: 5
    },
    {
      name: "Abhishek Desai",
      role: "Capital Manager",
      text: "I treat trading like a business now. The Capital Guru's setups are institutional grade. No overtrading, just high-probability structural setups.",
      rating: 5
    },
    {
      name: "Dr. Sandeep Patel",
      role: "Part-time Trader",
      text: "Finding time to analyze the market was tough. The precise levels and execution logic provided here give me the confidence to take high-reward trades.",
      rating: 5
    }
  ];

  return (
    <section className="relative w-full py-24 px-6 bg-rich-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-display text-white tracking-tight mb-4"
          >
            Trusted By The <span className="text-gradient-gold">Elite.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 font-sans max-w-2xl mx-auto"
          >
            Insights from disciplined traders who run their portfolios like a business.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="glass-panel p-8 rounded-2xl relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#D4AF37]/10" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              <p className="text-zinc-300 font-sans font-medium text-lg leading-relaxed mb-8 italic">
                "{t.text}"
              </p>

              <div>
                <h4 className="text-white font-display tracking-wide">{t.name}</h4>
                <p className="text-[#D4AF37] font-mono text-xs uppercase tracking-widest mt-1">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
