"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Building2,
    FileSpreadsheet,
    CreditCard,
    Building,
    HardHat,
    Briefcase,
    Zap,
    Landmark,
    ArrowRight
} from 'lucide-react';
import { BRAND } from "@/lib/brand";

export default function Integrations() {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % BRAND.integrations.systemIcons.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-24 px-6 bg-[#020617] relative overflow-hidden">
            <div className="max-w-4xl mx-auto flex flex-col items-center">
                {/* Badge */}
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 mb-8">
                    <Zap className="w-3 h-3 text-orange-500 fill-orange-500" />
                    <span className="text-[10px] font-mono font-bold text-orange-500 uppercase tracking-widest">90+ Systems</span>
                </div>

                {/* Heading */}
                <div className="text-center mb-24">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight italic">Connect Everything</h2>
                    <p className="text-slate-400 font-serif max-w-xl mx-auto leading-relaxed">
                        No APIs required. {BRAND.name} reads the exports you already generate from any system.
                    </p>
                </div>

                {/* Animation Hub */}
                <div className="relative w-full aspect-square max-w-[320px] md:max-w-md flex items-center justify-center mb-16 scale-[0.8] md:scale-100">
                    {/* Central Hub */}
                    <div className="relative z-20">
                        <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow-[0_0_50px_rgba(249,115,22,0.3)] relative">
                            <div className="absolute inset-0 bg-white/10 rounded-2xl animate-pulse"></div>
                            <Landmark className="w-10 h-10 text-white" />

                            {/* Hub Glow Ring */}
                            <div className="absolute -inset-1 border border-orange-500/50 rounded-2xl pointer-events-none"></div>
                        </div>
                    </div>

                    {/* Orbiting Icons */}
                    {BRAND.integrations.systemIcons.map((item, i) => (
                        <div
                            key={item.id}
                            className="absolute transition-all duration-700"
                            style={{
                                transform: `translate(${item.x}px, ${item.y}px)`
                            }}
                        >
                            <div className={`w-12 h-12 rounded-xl bg-white/[0.03] border transition-all duration-500 flex items-center justify-center ${activeIndex === i ? 'border-orange-500/50 bg-white/[0.06] shadow-[0_0_20px_rgba(249,115,22,0.15)]' : 'border-white/5'}`}>
                                <item.icon className={`w-5 h-5 transition-colors duration-500 ${activeIndex === i ? 'text-orange-500' : 'text-slate-500'}`} />
                            </div>

                            {/* Path Line to Hub */}
                            <div className={`absolute top-1/2 left-1/2 -z-10 h-[100px] w-[1px] bg-gradient-to-b from-orange-500/0 via-orange-500/10 to-orange-500/0 origin-top`}
                                style={{
                                    transform: `rotate(${i * 60}deg)`,
                                    height: '100px',
                                    display: 'none' // We'll use the dot instead
                                }}
                            ></div>
                        </div>
                    ))}



                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ x: 0, y: 0, opacity: 0 }}
                            animate={{
                                x: BRAND.integrations.systemIcons[activeIndex].x,
                                y: BRAND.integrations.systemIcons[activeIndex].y,
                                opacity: 1
                            }}
                            exit={{ x: 0, y: 0, opacity: 0 }}
                            transition={{ duration: 0.8, ease: "easeInOut" }}
                            className="absolute z-10 w-2 h-2 bg-orange-500 rounded-full shadow-[0_0_12px_rgba(249,115,22,1)]"
                        />
                    </AnimatePresence>

                    {/* Orbit Circles (Decorative) */}
                    <div className="absolute w-[180px] md:w-[200px] h-[180px] md:h-[200px] border border-white/[0.05] rounded-full pointer-events-none"></div>
                    <div className="absolute w-[260px] md:w-[300px] h-[260px] md:h-[300px] border border-white/[0.02] rounded-full pointer-events-none"></div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap justify-center gap-2 max-w-2xl mb-12">
                    {BRAND.integrations.tags.map((tag, i) => (
                        <span key={i} className={`px-4 py-2 rounded-lg text-[10px] font-mono uppercase tracking-[0.2em] border border-white/5 bg-white/[0.02] ${tag === "+100 more" ? 'text-orange-500 border-orange-500/20' : 'text-slate-500'}`}>
                            {tag}
                        </span>
                    ))}
                </div>

                {/* CTA */}
                <button className="flex items-center gap-2 text-orange-500 font-mono text-[11px] uppercase tracking-[0.3em] font-bold hover:gap-4 transition-all group">
                    View all integrations
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
            </div>
        </section>
    );
}
