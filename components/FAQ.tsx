'use client';

import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Do you provide assured returns?",
    answer: "No. The stock market involves substantial risk. We provide high-probability institutional setups and strict risk management rules, but we never guarantee profits."
  },
  {
    question: "Which markets do you trade?",
    answer: "We primarily focus on NSE & BSE Futures and Options. Our high-conviction setups revolve around Index options (BankNifty, Nifty) and highly liquid premium equities."
  },
  {
    question: "How do I get access to the Telegram group?",
    answer: "Once you purchase a membership via our Cosmofeed link, you will automatically receive an exclusive invite link to our private Telegram community."
  },
  {
    question: "Do I need a large capital to start?",
    answer: "No, but we strictly advise against using borrowed funds. We emphasize percentage returns and risk management, which scales regardless of your account size."
  },
  {
    question: "Can beginners join elite access?",
    answer: "Yes, provided you have a basic understanding of F&O mechanics. Our focus is on execution discipline, and we share logical rationales behind every setup."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative w-full py-24 px-6 bg-surface-secondary border-y border-white/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-display text-white tracking-tight mb-4"
          >
            System <span className="text-gradient-gold">Clarity.</span>
          </motion.h2>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`glass-panel border-l-2 transition-colors duration-300 overflow-hidden ${openIndex === idx ? 'border-l-[#D4AF37] bg-white/5' : 'border-l-transparent hover:bg-white/[0.02]'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-6 flex items-center justify-between text-left focus:outline-none"
              >
                <span className={`font-display text-lg tracking-wide ${openIndex === idx ? 'text-white' : 'text-zinc-300'}`}>
                  {faq.question}
                </span>
                <span className="ml-4 flex-shrink-0 text-[#D4AF37]">
                  {openIndex === idx ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-zinc-400 font-sans leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
