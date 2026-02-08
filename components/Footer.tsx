"use client";

import React from 'react';
import { Logo } from "@/components/Logo";
import { BRAND } from "@/lib/brand";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="py-20 px-6 border-t border-white/5 bg-[#020617]">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 md:gap-12 text-slate-500 text-center md:text-left">
                <div className="flex flex-col items-center md:items-start gap-4">
                    <Logo className="h-6" />
                    <p className="text-[9px] md:text-[10px] font-mono uppercase tracking-[0.3em] opacity-40 max-w-[280px] md:max-w-none">
                        © {BRAND.establishmentYear} {BRAND.name} (v1.5.0). AI Asset Management.
                    </p>
                </div>
                <div className="flex flex-wrap justify-center gap-8 md:gap-12 items-center">
                    <Link href="/privacy" className="hover:text-white transition-colors font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em]">
                        Privacy Policy
                    </Link>
                    <Link href="/terms" className="hover:text-white transition-colors font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em]">
                        Terms of Service
                    </Link>
                </div>
            </div>
        </footer>
    );
}
