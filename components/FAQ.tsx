"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { BRAND } from "@/lib/brand";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 px-6 bg-[#020617] relative overflow-hidden">
            <div className="max-w-3xl mx-auto relative z-10">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight italic text-white">
                        Common Questions
                    </h2>
                    <p className="text-slate-400 font-serif max-w-xl mx-auto leading-relaxed text-sm md:text-base">
                        Enterprise buyers have specific concerns. Here are the answers.
                    </p>
                </div>

                <div className="space-y-4">
                    {BRAND.faqs.map((faq, i) => (
                        <div
                            key={i}
                            className={`rounded-2xl border transition-all duration-500 overflow-hidden ${openIndex === i
                                ? 'bg-white/[0.04] border-orange-500/30 shadow-2xl shadow-orange-500/5'
                                : 'bg-white/[0.02] border-white/5 hover:border-white/10'
                                }`}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full px-6 py-5 md:px-8 md:py-6 flex items-center justify-between text-left group"
                            >
                                <span className={`text-sm md:text-lg font-bold tracking-tight transition-colors duration-300 ${openIndex === i ? 'text-white' : 'text-slate-200 group-hover:text-white'
                                    }`}>
                                    {faq.question}
                                </span>
                                <ChevronDown className={`w-4 h-4 md:w-5 md:h-5 text-slate-500 transition-transform duration-500 ${openIndex === i ? 'rotate-180 text-orange-500' : ''
                                    }`} />
                            </button>

                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.4, ease: "easeOut" }}
                                    >
                                        <div className="px-6 pb-6 md:px-8 md:pb-8">
                                            <p className="text-slate-400 font-serif leading-relaxed text-sm md:text-base">
                                                {faq.answer.replace(/{name}/g, BRAND.name)}
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
