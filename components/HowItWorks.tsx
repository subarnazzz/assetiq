"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Layers,
    RotateCw,
    Target,
    FileText,
    MousePointer2
} from 'lucide-react';
import { BRAND } from "@/lib/brand";

const stepVisuals: Record<string, React.ReactNode> = {
    ingest: (
        <div className="mt-8 p-4 bg-white/[0.02] border border-white/5 rounded-xl relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-orange-500" />
                </div>
                <span className="text-[10px] font-mono text-slate-400">rent_roll_q4.xlsx</span>
                <RotateCw className="w-3 h-3 text-orange-500/40 ml-auto animate-spin-slow" />
            </div>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-4">
                <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="h-full bg-orange-500"
                />
            </div>
            <div className="bg-orange-950/20 border border-orange-500/20 rounded-lg p-2 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></div>
                <span className="text-[9px] font-mono text-orange-500 uppercase tracking-widest font-bold">12 rows updated</span>
            </div>
        </div>
    ),
    audit: (
        <div className="mt-8 p-6 bg-white/[0.02] border border-white/5 rounded-xl flex items-center justify-between">
            <div className="space-y-4 flex-1">
                <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-slate-500">Maintenance View</span>
                    <div className="w-8 h-4 bg-white/10 rounded-full relative p-0.5">
                        <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
                    </div>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-orange-500 font-bold">Investor View</span>
                    <div className="w-8 h-4 bg-orange-500 rounded-full relative p-0.5">
                        <div className="w-3 h-3 bg-white rounded-full ml-auto"></div>
                    </div>
                </div>
            </div>
            <div className="ml-6 w-12 h-12 rounded-full border border-orange-500/20 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-orange-500/10 blur-xl rounded-full"></div>
                <Target className="w-6 h-6 text-orange-500" />
            </div>
        </div>
    ),
    report: (
        <div className="mt-8 p-4 bg-white/[0.02] border border-white/5 rounded-xl">
            <div className="flex justify-between items-end mb-4">
                <div>
                    <p className="text-[9px] font-mono text-slate-500 mb-1">NOI</p>
                    <p className="text-xl font-bold text-orange-500">$58,000</p>
                </div>
                <div className="text-right">
                    <span className="text-[8px] font-mono text-emerald-500 uppercase font-bold">+12% vs LY</span>
                </div>
            </div>
            <div className="border-t border-white/5 pt-3">
                <p className="text-[8px] font-mono text-slate-500 flex items-center gap-1">
                    <MousePointer2 className="w-2.5 h-2.5" />
                    Source: <span className="text-slate-300">Lease_Agreement.pdf</span>
                </p>
                <p className="text-[8px] font-mono text-slate-600 pl-3.5 mt-1">
                    Page 12, Section 4.2.3
                </p>
            </div>
        </div>
    )
};

export default function HowItWorks() {
    return (
        <section className="py-24 px-6 bg-[#020617] relative">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight italic">
                        How Your AI Asset Manager Works
                    </h2>
                    <p className="text-slate-400 font-serif max-w-2xl mx-auto leading-relaxed">
                        {BRAND.name} unifies all your real estate data automatically. No complex integrations. Real-time visibility.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {BRAND.howItWorksSteps.map((step, i) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            className="group p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-orange-500/40 transition-all duration-500 flex flex-col h-full shadow-2xl"
                        >
                            <div className="mb-8">
                                <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <step.icon className="w-6 h-6 text-orange-500" />
                                </div>
                                <span className="text-[10px] font-mono text-orange-500 uppercase tracking-[0.3em] font-bold block mb-4">
                                    {step.header}
                                </span>
                                <h3 className="text-3xl font-bold mb-4 italic tracking-tight">{step.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed font-serif">
                                    {step.description}
                                </p>
                            </div>

                            <div className="mt-auto">
                                {stepVisuals[step.id]}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
