"use strict";
import React from 'react';
import Link from 'next/link';
import { Logo } from "@/components/Logo";
import { BRAND } from "@/lib/brand";
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-[#020617] text-white py-20 px-6 selection:bg-orange-500/30">
            <div className="max-w-3xl mx-auto">
                <Link href="/" className="inline-flex items-center gap-2 mb-12 text-slate-400 hover:text-orange-500 transition-colors group">
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Back to Home</span>
                </Link>

                <Logo className="h-8 mb-12" />

                <h1 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight italic">Privacy Policy</h1>
                <p className="text-slate-500 mb-12 font-mono text-[10px] uppercase tracking-[0.3em]">Effective Date: January 1, 2025</p>

                <article className="prose prose-invert max-w-none font-serif text-slate-400 leading-relaxed">
                    <p className="text-xl text-slate-300 mb-12 italic">
                        At {BRAND.name}, we believe that your financial data is your most sensitive asset. Our privacy practices are built around the principle of data minimization and maximum security.
                    </p>

                    <h2 className="text-2xl font-bold text-white mt-12 mb-6 tracking-tight">1. Data We Collect</h2>
                    <p className="mb-6">
                        To provide our AI Asset Management services, we ingest the financial exports you provide (PDFs, Excel, CSVs). This data includes rent rolls, utility bills, loan statements, and general ledgers. We do not sell this data to third parties.
                    </p>

                    <h2 className="text-2xl font-bold text-white mt-12 mb-6 tracking-tight">2. How We Use AI</h2>
                    <p className="mb-6">
                        Our proprietary AI models process your data to identify NOI leakage, audit for discrepancies, and automate reporting. Your raw data is partitioned; while our models improve through generalized patterns, they do not "leak" or "share" your specific financial figures with other clients.
                    </p>

                    <h2 className="text-2xl font-bold text-white mt-12 mb-6 tracking-tight">3. Security Infrastructure</h2>
                    <p className="mb-6">
                        All data is encrypted in transit via TLS 1.3 and at rest using AES-256 encryption. Access to your environment is strictly controlled via multi-factor authentication and role-based access controls.
                    </p>

                    <h2 className="text-2xl font-bold text-white mt-12 mb-6 tracking-tight">4. Third-Party Sharing</h2>
                    <p className="mb-6">
                        We only share data with third-party service providers (like our cloud hosting partners) necessary to deliver our services. These partners are bound by strict confidentiality agreements.
                    </p>

                    <h2 className="text-2xl font-bold text-white mt-12 mb-6 tracking-tight">5. Contact</h2>
                    <p className="mb-6">
                        If you have questions about our privacy practices, please contact us through the {BRAND.name} dashboard or reach out via our primary domain at {BRAND.domain}.
                    </p>
                </article>

                <div className="mt-20 pt-10 border-t border-white/5 text-center">
                    <Link href="/" className="btn-gradient px-8 py-3 rounded-lg inline-flex items-center gap-3 font-mono uppercase tracking-[0.2em] text-[10px] font-bold">
                        Return to {BRAND.name}
                    </Link>
                </div>
            </div>
        </main>
    );
}
