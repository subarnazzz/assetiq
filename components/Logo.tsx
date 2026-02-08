import React from 'react';

export function Logo({ className = "h-8" }: { className?: string }) {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <svg
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8"
            >
                <rect width="40" height="40" rx="8" fill="#FF5C00" />
                <path
                    d="M10 20C10 14.4772 14.4772 10 20 10V30C14.4772 30 10 25.5228 10 20Z"
                    fill="white"
                    fillOpacity="0.8"
                />
                <path
                    d="M20 10C25.5228 10 30 14.4772 30 20C30 25.5228 25.5228 30 20 30V10Z"
                    fill="white"
                    fillOpacity="0.2"
                />
                <path
                    d="M18 16L22 20L18 24"
                    stroke="#0D0D12"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <span className="font-mono text-xl font-bold tracking-tighter uppercase text-white">
                asset<span className="text-orange-500 font-black italic">iq</span>
            </span>
        </div>
    );
}
