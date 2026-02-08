"use strict";
"use client";

import { useState } from "react";
import { BRAND } from "@/lib/brand";

export default function WaitlistForm() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubmitted(true);
        }
    };

    if (submitted) {
        return (
            <div className="p-6 bg-orange-500/10 border border-orange-500/20 rounded-xl text-center animate-in fade-in zoom-in duration-500">
                <p className="text-orange-400 font-medium font-serif">{BRAND.cta.successMessage}</p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-lg">
            <input
                type="email"
                placeholder="Enter your enterprise email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-6 py-4 rounded-xl border border-white/10 bg-white/5 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all font-serif text-white placeholder:text-slate-500 shadow-inner"
            />
            <button
                type="submit"
                className="btn-gradient px-8 py-4 text-white rounded-xl font-mono uppercase tracking-[0.2em] text-[11px] font-bold shadow-lg shadow-orange-500/20 whitespace-nowrap lg:px-12"
            >
                {BRAND.cta.primary}
            </button>
        </form>
    );
}
