"use strict";
"use client";

import React, { useState, useEffect } from "react";
import { Logo } from "./Logo";
import { BRAND } from "@/lib/brand";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToCTA = () => {
        setMobileMenuOpen(false);
        const element = document.getElementById("cta-section");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    const navLinks = [
        { name: "Solutions", href: "#solutions" },
        { name: "Platform", href: "#platform" },
        { name: "About", href: "#about" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? "bg-slate-950/80 backdrop-blur-md border-b border-white/5 py-3" : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-12">
                    <Logo className="h-6 md:h-7" />

                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link key={link.name} href={link.href} className="text-slate-400 hover:text-white transition-colors font-mono uppercase tracking-widest text-[10px]">
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={scrollToCTA}
                        className="hidden sm:block btn-gradient px-6 py-2.5 text-white rounded-lg font-mono uppercase tracking-widest text-[10px] md:text-[11px] font-bold shadow-lg shadow-orange-500/20"
                    >
                        {BRAND.cta.primary}
                    </button>

                    <button
                        className="md:hidden text-white p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-slate-950/95 backdrop-blur-xl border-b border-white/5 overflow-hidden"
                    >
                        <div className="flex flex-col gap-6 p-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-slate-300 hover:text-white transition-colors font-mono uppercase tracking-[0.3em] text-xs"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <button
                                onClick={scrollToCTA}
                                className="btn-gradient px-6 py-4 text-white rounded-xl font-mono uppercase tracking-widest text-xs font-bold shadow-lg shadow-orange-500/20 w-full"
                            >
                                {BRAND.cta.primary}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
