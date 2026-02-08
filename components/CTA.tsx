"use client";

import { BRAND } from "@/lib/brand";
import WaitlistForm from "@/components/WaitlistForm";

export default function CTA() {
    return (
        <section id="cta-section" className="py-32 px-6">
            <div className="max-w-6xl mx-auto glass-card rounded-3xl md:rounded-[60px] p-8 md:p-20 text-center relative overflow-hidden group border-orange-500/20 shadow-2xl shadow-orange-500/5">
                <div className="relative z-10">
                    <h2 className="text-3xl sm:text-4xl md:text-[72px] font-bold mb-8 tracking-tight leading-tight md:leading-none">
                        Ready to scale <span className="italic">returns?</span>
                    </h2>
                    <p className="text-base md:text-xl text-slate-400 mb-10 md:mb-12 font-serif italic max-w-2xl mx-auto leading-relaxed">
                        Join the enterprise firms already automating their financial data work with {BRAND.name}.
                    </p>
                    <div className="flex justify-center flex-col items-center gap-8 md:gap-10">
                        <WaitlistForm />
                        <div className="flex items-center flex-wrap justify-center gap-6 md:gap-10 opacity-40">
                            {["Enterprise Ready", "SEC Compliant", "256-bit Encryption"].map((t, i) => (
                                <span key={i} className="font-mono text-[7px] md:text-[8px] uppercase tracking-[0.3em] font-bold">{t}</span>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-orange-500/[0.04] blur-[150px] pointer-events-none group-hover:bg-orange-500/[0.06] transition-colors duration-1000"></div>
            </div>
        </section>
    );
}
