"use strict";
"use client";

import React from 'react';
import { motion } from "framer-motion";
import { BRAND } from "@/lib/brand";
import {
    Building2,
    LayoutDashboard,
    Activity,
    FileSpreadsheet,
    Landmark,
    FileText
} from "lucide-react";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 px-6 overflow-hidden min-h-[90vh] flex items-center">
            {/* Grid Background - Strictly behind content */}
            <div className="absolute inset-0 bg-grid z-0 opacity-100 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10 w-full">

                {/* Left Column: Content */}
                <div className="animate-in fade-in slide-in-from-left-8 duration-1000 text-center lg:text-left flex flex-col items-center lg:items-start">
                    <h1 className="text-4xl sm:text-5xl md:text-[72px] font-bold tracking-tight mb-6 leading-[1.1] md:leading-[1.0] max-w-2xl">
                        The AI Asset <span className="">Manager</span> for Enterprise <span className="">Real Estate</span>.
                    </h1>
                    <p className="text-base md:text-xl text-slate-400 mb-8 max-w-lg leading-relaxed font-serif">
                        We automate the financial data work that currently takes human teams weeks to perform, allowing you to make real-time decisions.
                    </p>

                    <div className="flex flex-col gap-6 items-center lg:items-start">
                        <p className="font-mono text-[9px] md:text-[10px] uppercase tracking-widest text-slate-500">
                            Trusted by teams managing $500M+ in assets
                        </p>
                        <div className="w-fit">
                            <button onClick={() => document.getElementById("cta-section")?.scrollIntoView({ behavior: "smooth" })} className="btn-gradient px-8 py-3.5 rounded-lg flex items-center gap-3 font-mono uppercase tracking-[0.2em] text-[10px] font-bold group shadow-2xl shadow-orange-500/20">
                                {BRAND.cta.primary}
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Column: Animated UI Dashboard */}
                <div className="relative animate-in fade-in slide-in-from-right-8 duration-1000 delay-300 scale-95 origin-right">

                    {/* Real-time Source tag with Framer Motion float animation */}
                    <motion.div
                        animate={{
                            y: [0, 10, 20, 10, 0]
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute -top-12 right-0 glass-card px-4 py-2 rounded-lg border-orange-500 text-orange-400 font-mono text-[10px] uppercase tracking-[0.2em] z-30 shadow-[0_0_30px_rgba(255,92,0,0.4)]"
                    >
                        Real-time Source of Truth
                    </motion.div>

                    {/* Dashboard Container */}
                    <div className="relative p-0 z-10">

                        {/* Vertical Connecting Line - ORANGE and prominent */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-orange-500/40 -translate-x-1/2 -z-10 hidden lg:block"></div>

                        <div className="relative space-y-8 z-10">

                            {/* Unified View Card */}
                            <div className="glass-card p-6 md:p-8 border-2 border-orange-500/40 rounded-3xl relative overflow-hidden group shadow-2xl shadow-black/90 transform hover:scale-[1.01] transition-transform duration-500">
                                <div className="flex items-center gap-2 mb-6 md:mb-8 text-[9px] font-mono uppercase tracking-[0.3em] font-bold text-[#34D399]">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shadow-[0_0_8px_rgba(52,211,153,0.5)]"></span>
                                    Unified View
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x divide-white/[0.05]">
                                    {[
                                        { label: "Debt Tables", val: "Live", sub: "Auto-Updated" },
                                        { label: "Entities", val: "50", sub: "Synced" },
                                        { label: "Hours Saved", val: "60+", sub: "/month" }
                                    ].map((stat, i) => (
                                        <div key={i} className="px-3 text-center sm:first:pl-0 sm:last:pr-0">
                                            <p className="text-[9px] font-mono text-slate-500 mb-1.5 uppercase tracking-widest">{stat.label}</p>
                                            <p className="text-lg md:text-xl font-bold text-white mb-0.5">{stat.val}</p>
                                            <p className="text-[8px] font-mono text-[#34D399] uppercase tracking-widest">{stat.sub}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 md:mt-8 text-center text-[8px] font-mono text-slate-600 uppercase tracking-[0.4em] font-bold opacity-30">SOURCE DATA</div>
                            </div>

                            {/* assetaiq Core Card */}
                            <div className="glass-card p-8 rounded-3xl shadow-2xl shadow-black/90 border-[#FF5C00]/40 relative transform hover:scale-[1.01] transition-transform duration-500">
                                <div className="flex items-center gap-6 mb-3">
                                    <div className="w-16 h-16 rounded-xl bg-orange-500/5 flex items-center justify-center border border-orange-500/20 shadow-[0_0_40px_rgba(255,92,0,0.15)]">
                                        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-orange-500" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M3 21h18M3 10h18M5 10v11M19 10v11M12 10v11M4 10l8-7 8 7" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-mono text-sm uppercase tracking-[0.3em] text-orange-500 mb-1.5 font-bold">{BRAND.name.toUpperCase()} CORE</h4>
                                        <p className="text-xs text-slate-400 font-serif opacity-80 italic">Documents → Tables Automatically</p>
                                    </div>
                                </div>

                                {/* Orange Loading dots animation */}
                                <div className="flex justify-center gap-2.5 mt-4 animate-loading-dots-orange">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <div key={i} className="w-2.5 h-2.5 rounded-full"></div>
                                    ))}
                                </div>
                            </div>

                            {/* Data Sources Card */}
                            <div className="glass-card p-6 md:p-8 rounded-3xl shadow-2xl shadow-black/90 border-[#FF5C00]/40 transform hover:scale-[1.01] transition-transform duration-500">
                                <div className="flex items-center gap-2 mb-6 md:mb-8 text-[9px] font-mono uppercase tracking-[0.3em] font-bold text-slate-500">
                                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
                                    Data Sources
                                </div>
                                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-6">
                                    {[
                                        { name: "Yardi", icon: Building2 },
                                        { name: "AppFolio", icon: LayoutDashboard },
                                        { name: "Track", icon: Activity },
                                        { name: "Excel", icon: FileSpreadsheet },
                                        { name: "Chase", icon: Landmark }
                                    ].map((source, i) => (
                                        <div key={i} className="flex flex-col items-center gap-2">
                                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:border-white/20 transition-colors shadow-inner">
                                                <source.icon className="w-4 h-4 md:w-5 md:h-5 text-slate-400 opacity-60" />
                                            </div>
                                            <span className="text-[7px] md:text-[8px] font-mono text-slate-400 uppercase tracking-widest text-center">{source.name}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex justify-center mb-6 md:mb-8">
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                                            <FileText className="w-4 h-4 md:w-5 md:h-5 text-orange-500" />
                                        </div>
                                        <span className="text-[7px] md:text-[8px] font-mono text-orange-500 uppercase tracking-widest font-bold">PDFs</span>
                                    </div>
                                </div>
                                <div className="text-center text-[8px] font-mono text-slate-600 uppercase tracking-[0.4em] font-bold opacity-30">INCOMPATIBLE DATA SOURCES</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Backdrop Glow */}
            <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-orange-600/[0.08] rounded-full blur-[160px] -z-10"></div>
            <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-blue-600/[0.05] rounded-full blur-[160px] -z-10"></div>
        </section>
    );
}
