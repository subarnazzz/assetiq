"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Building2,
    Briefcase,
    Construction,
    Hotel,
    FileSpreadsheet,
    FileText,
    CheckCircle2,
    AlertCircle,
    XCircle,
    Clock
} from 'lucide-react';
import { BRAND } from "@/lib/brand";

export default function FeatureTabs() {
    const [activeTab, setActiveTab] = useState(BRAND.tabs[0]);

    return (
        <section className="py-20 px-2 md:px-6 bg-[#020617]">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-8 md:mb-12">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 tracking-tight italic">Ingest. Audit. Report.</h2>
                    <p className="text-slate-400 font-serif max-w-xl mx-auto leading-relaxed text-sm">
                        Drop your chaotic exports (PDFs, Excel, CSVs) into {BRAND.name}. Our AI stitches data together, audits for leakage, and automates your reporting.
                    </p>
                </div>

                {/* Tab Buttons */}
                <div className="flex justify-start md:justify-center mb-0 relative z-10 w-full overflow-hidden">
                    <div className="flex bg-white/[0.02] border border-white/5 rounded-t-xl p-1 overflow-x-auto no-scrollbar max-w-full">
                        <div className="flex gap-1 md:gap-3 p-1 overflow-x-auto no-scrollbar justify-start md:justify-center">
                            {BRAND.tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab)}
                                    className={`relative flex items-center gap-2 px-5 py-3 text-[9px] font-mono uppercase tracking-[0.2em] transition-all duration-500 rounded-lg overflow-hidden ${activeTab.id === tab.id
                                        ? 'text-orange-500'
                                        : 'text-slate-500 hover:text-slate-300'
                                        }`}
                                >
                                    {activeTab.id === tab.id && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute inset-0 bg-white/[0.05] border border-white/10 rounded-lg"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <span className="relative z-10 flex items-center gap-2">
                                        <tab.icon className={`w-3.5 h-3.5 ${activeTab.id === tab.id ? 'text-orange-500' : 'text-slate-500'}`} />
                                        {tab.label}
                                    </span>
                                    {activeTab.id === tab.id && (
                                        <motion.div
                                            layoutId="activeUnderline"
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tab Content */}
                <div className="relative glass-card rounded-xl md:rounded-2xl overflow-hidden border-orange-500/10 bg-[#0f172a]/40 shadow-2xl">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="px-3 py-8 md:p-12"
                        >
                            <div className="grid lg:grid-cols-[1.2fr,2fr] gap-8 md:gap-12">
                                <div>
                                    <span className="text-[8px] md:text-[9px] font-mono text-slate-500 uppercase tracking-[0.3em] md:tracking-[0.4em] block mb-4 md:mb-6 font-bold">
                                        {activeTab.operator}
                                    </span>
                                    <div className="space-y-2 md:space-y-3 mb-5 md:mb-8">
                                        {activeTab.files.map((file, i) => (
                                            <div key={i} className="flex items-center gap-2.5 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 bg-white/[0.03] rounded-lg border border-white/10 group hover:border-orange-500/30 transition-colors">
                                                <div className="w-7 h-7 md:w-8 md:h-8 rounded-md bg-orange-500/5 flex items-center justify-center border border-orange-500/10 shrink-0">
                                                    <file.icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-orange-500/60" />
                                                </div>
                                                <span className="text-[10px] md:text-[11px] font-mono text-slate-300 truncate max-w-[150px] md:max-w-none">{file.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="w-full md:w-auto md:min-w-[40%] bg-orange-600 hover:bg-orange-500 text-white text-[8px] sm:text-[9px] md:text-[10px] font-mono font-bold uppercase tracking-[0.1em] sm:tracking-[0.2em] md:tracking-[0.3em] px-3 md:px-6 py-2.5 md:py-3.5 rounded-lg transition-all duration-300 shadow-lg shadow-orange-600/20 active:scale-[0.98] flex items-center justify-center">
                                        {activeTab.buttonText}
                                    </button>
                                </div>

                                <div className="relative">
                                    <div className="flex items-center gap-2 mb-6">
                                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]"></span>
                                        <h4 className="text-[8px] sm:text-[9px] font-mono text-orange-500 uppercase tracking-[0.2em] sm:tracking-[0.4em] font-bold">
                                            {activeTab.auditTitle}
                                        </h4>
                                    </div>

                                    <div className="overflow-x-auto rounded-xl bg-white/[0.02] border border-white/5 p-1 md:p-1.5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                                        <table className="w-full text-left min-w-[500px] md:min-w-0">
                                            <thead>
                                                <tr>
                                                    {activeTab.tableHeaders.map((header, i) => (
                                                        <th key={i} className="px-3 md:px-4 py-3.5 text-[8px] sm:text-[9px] font-mono text-slate-500 uppercase tracking-[0.1em] sm:tracking-[0.3em] font-bold border-b border-white/5 whitespace-nowrap">
                                                            {header}
                                                        </th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-white/5">
                                                {activeTab.tableData.map((row, i) => (
                                                    <tr key={i} className="group hover:bg-white/[0.03] transition-colors">
                                                        <td className="px-3 md:px-4 py-4 text-[11px] sm:text-sm font-medium text-slate-200 font-serif">
                                                            {Object.values(row)[0]}
                                                        </td>
                                                        <td className="px-3 md:px-4 py-4 text-[11px] sm:text-sm font-medium text-slate-400 font-serif">
                                                            {Object.values(row)[1]}
                                                        </td>
                                                        <td className="px-3 md:px-4 py-4 text-[11px] sm:text-sm font-medium text-slate-400 font-serif">
                                                            {Object.values(row)[2]}
                                                        </td>
                                                        <td className="px-4 py-4">
                                                            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border w-fit ${row.statusType === 'success' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                                                row.statusType === 'warning' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                                                    'bg-red-500/10 text-red-400 border-red-500/20'
                                                                }`}>
                                                                {row.statusType === 'success' ? <CheckCircle2 className="w-3 h-3" /> :
                                                                    row.statusType === 'warning' ? <AlertCircle className="w-3 h-3" /> :
                                                                        <XCircle className="w-3 h-3" />}
                                                                <span className="text-[9px] font-mono uppercase tracking-widest font-bold">
                                                                    {row.status}
                                                                </span>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>

                                    <div className="mt-6 flex items-center gap-2.5 px-5 py-4 bg-orange-950/20 border border-orange-500/20 rounded-xl relative overflow-hidden group">
                                        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/[0.02] to-transparent"></div>
                                        <span className="text-orange-500 text-lg font-bold">$</span>
                                        <p className="text-orange-400/90 text-[8px] sm:text-[10px] font-mono uppercase tracking-[0.1em] sm:tracking-[0.3em] font-bold relative z-10">
                                            {activeTab.footer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
