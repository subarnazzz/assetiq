"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, Percent, Zap, ArrowRight } from 'lucide-react';
import { BRAND } from "@/lib/brand";

export default function ProblemStats() {
    return (
        <section className="py-24 px-6 bg-gradient-to-b from-[#1a0f14] via-[#020617] to-black relative overflow-hidden">
            {/* Background radial glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/[0.03] blur-[150px] rounded-full pointer-events-none"></div>

            <div className="max-w-4xl mx-auto relative z-10">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-6 tracking-tight italic text-slate-100">
                        Enterprise Real Estate Firms Fly Blind for Weeks
                    </h2>
                    <p className="text-slate-400 font-serif max-w-2xl mx-auto leading-relaxed text-sm md:text-base">
                        Your data lives in incompatible systems, so you rely on human analysts to manually copy-paste exports into a "Master Spreadsheet." This process takes 60+ hours a month. By the time it's ready, the data is stale. This lag creates blind spots that cost up to 10% ($700K on $100M assets) of your NOI annually.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {BRAND.stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`p-6 md:p-8 rounded-2xl border ${stat.borderAlpha} ${stat.bgAlpha} backdrop-blur-sm flex flex-col items-center text-center group hover:bg-white/[0.02] transition-colors`}
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-white/[0.03] border border-white/5 group-hover:border-white/10 transition-colors`}>
                                <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                            </div>
                            <div className="text-2xl md:text-4xl font-bold mb-2 tracking-tight">
                                {stat.value}
                            </div>
                            <div className="text-[9px] md:text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] font-bold">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-6 md:p-10 rounded-3xl bg-[#22161B]/60 border border-orange-500/30 flex flex-col items-center text-center relative overflow-hidden group shadow-2xl backdrop-blur-md"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-orange-500/[0.05] to-transparent pointer-events-none"></div>

                    <p className="text-slate-300 font-serif max-w-xl mb-10 leading-relaxed text-sm">
                        {BRAND.name} is your always-on AI Asset Manager. We unify all your real estate data so you can trust your numbers again. Ingest chaotic exports. Audit for leakage. Report in real-time. Make decisions immediately, not next month.
                    </p>

                    <button className="btn-gradient px-8 py-4 rounded-xl flex items-center gap-3 font-mono uppercase tracking-[0.3em] text-[11px] font-bold group shadow-xl shadow-orange-600/20 hover:scale-[1.02] transition-all">
                        Get Your 60 Hours Back
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
