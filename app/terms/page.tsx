"use strict";
import React from 'react';
import Link from 'next/link';
import { Logo } from "@/components/Logo";
import { BRAND } from "@/lib/brand";
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-[#020617] text-white py-20 px-6 selection:bg-orange-500/30">
            <div className="max-w-3xl mx-auto">
                <Link href="/" className="inline-flex items-center gap-2 mb-12 text-slate-400 hover:text-orange-500 transition-colors group">
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Back to Home</span>
                </Link>

                <Logo className="h-8 mb-12" />

                <h1 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight italic">Terms of Service</h1>
                <p className="text-slate-500 mb-12 font-mono text-[10px] uppercase tracking-[0.3em]">Effective Date: January 1, 2025</p>

                <article className="prose prose-invert max-w-none font-serif text-slate-400 leading-relaxed">
                    <p className="text-xl text-slate-300 mb-12 italic">
                        Welcome to {BRAND.name}. By accessing our website or using our AI-powered asset management tools, you agree to be bound by the following terms.
                    </p>

                    <h2 className="text-2xl font-bold text-white mt-12 mb-6 tracking-tight">1. Use of Service</h2>
                    <p className="mb-6">
                        {BRAND.name} provides AI-driven financial analysis and automation tools for real estate. You agree to use these services only for lawful purposes. You are responsible for ensuring your team's use of the platform complies with all local and federal regulations.
                    </p>

                    <h2 className="text-2xl font-bold text-white mt-12 mb-6 tracking-tight">2. Intellectual Property</h2>
                    <p className="mb-6">
                        All code, design, and AI algorithms powered by {BRAND.name} are the exclusive property of {BRAND.name}. You may not replicate, decompile, or redistribute our technology without express written permission.
                    </p>

                    <h2 className="text-2xl font-bold text-white mt-12 mb-6 tracking-tight">3. Data Accuracy & Reliance</h2>
                    <p className="mb-6">
                        While our AI strives for perfect accuracy, the "AssetIQ Way" depends on the quality of data ingested. Users are responsible for verifying critical financial conclusions before acting on them. {BRAND.name} is a decision-support tool, not a substitute for professional fiduciary oversight.
                    </p>

                    <h2 className="text-2xl font-bold text-white mt-12 mb-6 tracking-tight">4. Limitation of Liability</h2>
                    <p className="mb-6">
                        {BRAND.name} shall not be liable for any indirect, incidental, or consequential damages resulting from the use of our automation platform or reliance on generated insights.
                    </p>

                    <h2 className="text-2xl font-bold text-white mt-12 mb-6 tracking-tight">5. Subscription & Termination</h2>
                    <p className="mb-6">
                        We reserve the right to modify pricing or terminate services with notice. Users may cancel their subscription in accordance with their signed Master Service Agreement.
                    </p>
                </article>

                <div className="mt-20 pt-10 border-t border-white/5 text-center">
                    <Link href="/" className="btn-gradient px-8 py-3 rounded-lg inline-flex items-center gap-3 font-mono uppercase tracking-[0.2em] text-[10px] font-bold">
                        Start Using {BRAND.name}
                    </Link>
                </div>
            </div>
        </main>
    );
}
