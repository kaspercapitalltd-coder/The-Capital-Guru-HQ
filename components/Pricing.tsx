'use client';

import { motion } from "motion/react";
import { Check, Zap, ShieldAlert, Award } from "lucide-react";

export function Pricing() {
  const plans = [
    { name: "2 Weeks Elite", price: "1,799", duration: "14 Days", popular: false, badge: "STARTER ACCESS" },
    { name: "Monthly Elite", price: "3,299", duration: "1 Month", popular: true, badge: "MOST CHOSEN" },
    { name: "6 Months Elite", price: "15,999", duration: "6 Months", popular: false, badge: "MOST POPULAR" },
    { name: "12 Months Elite", price: "26,999", duration: "1 Year", popular: false, badge: "BEST VALUE" }
  ];

  return (
    <section id="pricing" className="relative w-full py-32 px-6 bg-rich-black border-y border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-rich-black to-rich-black pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6"
          >
            <ShieldAlert className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-xs font-mono tracking-widest text-zinc-300 uppercase">Strict Member Limit Applied</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-display text-white tracking-tight mb-6"
          >
            Access The <span className="text-gradient-gold">Inner Circle.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 font-sans max-w-2xl mx-auto text-lg"
          >
            Institutional intelligence reserved for serious traders. Select your level of commitment.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className={`relative p-px rounded-[20px] overflow-hidden group transition-all duration-500 hover:-translate-y-2 flex ${
                plan.popular ? 'shadow-[0_20px_50px_rgba(212,175,55,0.15)] z-10' : ''
              }`}
            >
              {/* Amex Black Card Style Backgrounds & Borders */}
              <div className={`absolute inset-0 transition-opacity duration-500 ${plan.popular ? 'bg-gradient-to-b from-[#D4AF37] to-[#C19B2E] opacity-50 blur-[2px]' : 'bg-white/10 group-hover:bg-[#D4AF37]/30'}`} />
              
              <div className={`relative w-full h-full bg-[#0a0a0a] rounded-[19px] p-8 flex flex-col items-start overflow-hidden ${plan.popular ? 'before:absolute before:inset-0 before:bg-[url("https://i.ibb.co/vxz7vRHn/OG-IMAGE.png")] before:opacity-10 before:mix-blend-overlay' : ''}`}>
                
                {/* Monogram Watermark */}
                <div className="absolute right-[-20%] bottom-[-10%] w-64 h-64 bg-[url('https://i.ibb.co/bR8bDCp5/122151.png')] bg-contain bg-no-repeat bg-center opacity-5 pointer-events-none grayscale" />

                <div className="w-full flex justify-between items-start mb-8">
                  <div className="text-[#D4AF37] text-xs font-mono tracking-widest uppercase font-semibold">
                    {plan.badge}
                  </div>
                  {plan.popular && <Award className="w-5 h-5 text-[#D4AF37]" />}
                </div>
                
                <h3 className="text-white text-2xl font-display mb-2">{plan.name}</h3>
                
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-2xl text-zinc-500 font-sans">₹</span>
                  <span className="text-5xl font-mono font-bold text-white tracking-tight">{plan.price}</span>
                </div>

                <ul className="flex flex-col gap-4 mb-10 flex-grow relative z-10 w-full">
                  {["High-conviction setups", "Risk management rules", "Live market intelligence", "Exclusive community access"].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 justify-start text-sm text-zinc-300 font-sans">
                      <Check className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="https://cosmofeed.com/vig/6a0c3b251be92d0013bbe3c4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative z-10 w-full py-4 rounded-xl flex items-center justify-center text-sm font-bold tracking-widest uppercase transition-all duration-300 overflow-hidden ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-[#C19B2E] via-[#D4AF37] to-[#E6C27A] text-black shadow-lg hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-[1.02]' 
                      : 'bg-white/5 text-white hover:bg-white/10 border border-white/10 hover:border-[#D4AF37]/50'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                  Join {plan.duration}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.5 }}
           className="mt-16 text-center"
        >
           <p className="text-[10px] sm:text-xs text-zinc-500 font-mono uppercase tracking-[0.2em] max-w-3xl mx-auto leading-relaxed border-t border-white/5 pt-8">
             <strong className="text-zinc-400">THE CAPITAL GURU IS NOT SEBI REGISTERED.</strong><br/> Trading involves substantial risk. Past performance is not indicative of future results. We do not guarantee profits, fixed returns, or assured income.
           </p>
        </motion.div>
      </div>
    </section>
  );
}
