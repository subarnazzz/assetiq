"use strict";
"use client";

import React from 'react';
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureTabs from "@/components/FeatureTabs";
import ProblemStats from "@/components/ProblemStats";
import HowItWorks from "@/components/HowItWorks";
import Integrations from "@/components/Integrations";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#020617] text-white selection:bg-orange-500/30 overflow-x-hidden">
      <Navbar />

      <Hero />
      <FeatureTabs />


      <HowItWorks />
      <Integrations />





      <ProblemStats />

      <FAQ />

      <CTA />

      <Footer />
    </main>
  );
}
