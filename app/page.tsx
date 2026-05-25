import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustMetrics } from "@/components/TrustMetrics";
import { ExecutionLogs } from "@/components/ExecutionLogs";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { TradingShowcase } from "@/components/TradingShowcase";
import { Pricing } from "@/components/Pricing";
import { DhanReferral } from "@/components/DhanReferral";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Support } from "@/components/Support";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden selection:bg-gold-premium selection:text-black bg-[#050505]">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] sm:top-[-20%] left-[-10%] w-[40%] h-[40%] bg-[#D4AF37]/10 blur-[120px] sm:blur-[180px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] sm:bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#C6A55C]/5 blur-[120px] sm:blur-[200px] rounded-full mix-blend-screen" />
        <div className="absolute top-[40%] right-[-20%] w-[40%] h-[40%] bg-[#D4AF37]/5 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10 flex flex-col items-center w-full">
        <Navbar />
        <Hero />
        <TrustMetrics />
        <ExecutionLogs />
        <WhyChooseUs />
        <TradingShowcase />
        <Pricing />
        <DhanReferral />
        <Testimonials />
        <FAQ />
        <Support />
        <Footer />
      </div>
    </main>
  );
}
