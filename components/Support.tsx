'use client';

import { motion } from "motion/react";
import { Mail, MessageCircle, Phone } from "lucide-react";

export function Support() {
  const contacts = [
    {
      icon: <Mail className="w-6 h-6 text-[#D4AF37]" />,
      label: "Support Email",
      value: "mahir@thecapitalguru.net",
      href: "mailto:mahir@thecapitalguru.net"
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-[#D4AF37]" />,
      label: "Telegram",
      value: "@TheCapitalGuruSupport",
      href: "https://t.me/TheCapitalGuruSupport"
    },
    {
      icon: <Phone className="w-6 h-6 text-[#D4AF37]" />,
      label: "WhatsApp / Call",
      value: "+91 91067 13107",
      href: "https://wa.me/919106713107"
    }
  ];

  return (
    <section className="relative w-full py-24 px-6 bg-rich-black">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-display text-white tracking-tight mb-4"
        >
          Dedicated <span className="text-gradient-gold">Support.</span>
        </motion.h2>
        <motion.p
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.1 }}
           className="text-zinc-400 font-sans max-w-2xl mx-auto mb-16"
        >
          Have questions regarding elite access or technical issues? Connect with our dedicated support desk.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contacts.map((contact, idx) => (
             <motion.a
               href={contact.href}
               target="_blank"
               rel="noopener noreferrer"
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.1 }}
               className="glass-panel p-8 rounded-2xl flex flex-col items-center justify-center text-center group hover:-translate-y-1 hover:border-[#D4AF37]/50 transition-all duration-300"
             >
               <div className="w-14 h-14 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#D4AF37]/10 group-hover:border-[#D4AF37]/30 transition-all duration-300">
                 {contact.icon}
               </div>
               <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-2">{contact.label}</span>
               <span className="text-white font-medium group-hover:text-[#D4AF37] transition-colors">{contact.value}</span>
             </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
