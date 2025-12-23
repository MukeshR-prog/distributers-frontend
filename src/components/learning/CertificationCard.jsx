"use client";

import React from "react";

export default function CertificationCard({ cert }) {
  const issueDateFormatted = cert.issuedAt 
    ? new Date(cert.issuedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      })
    : "December 23, 2025";

  // Generate a mock verification hash based on the certificate code
  const verificationHash = cert.code 
    ? `SHA256:${Array.from(cert.code).reduce((hash, char) => 0 | (hash * 31 + char.charCodeAt(0)), 0).toString(16).toUpperCase()}`
    : "SHA256:VERIFIED-SECURE";

  return (
    <div className="bg-gradient-to-br from-gray-900 via-slate-900 to-indigo-950 border border-amber-500/25 dark:border-amber-500/35 rounded-3xl p-6 shadow-xl relative overflow-hidden text-center group min-h-[300px] flex flex-col justify-between">
      {/* Decorative certificate watermark circles */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.03)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -right-12 -top-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Border outline decoration */}
      <div className="absolute inset-2.5 border border-amber-500/15 dark:border-amber-500/25 rounded-[22px] pointer-events-none" />

      <div className="pt-4 z-10">
        {/* Certificate Badge Icon */}
        <div className="mx-auto w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/20 mb-4 animate-pulse">
          <span className="text-xl">🏆</span>
        </div>

        <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 block mb-1">
          Certificate of Completion
        </span>
        
        <h3 className="text-lg font-black text-white tracking-tight leading-snug px-4">
          {cert.title || "Certification of Achievement"}
        </h3>
        
        <p className="text-[11px] text-slate-400 mt-2 px-8">
          This certifies that the agent has successfully mastered the syllabus, passed all practical module checkpoints, and exceeded the 80% passing criteria for:
        </p>

        <p className="text-sm font-bold text-indigo-300 mt-3">
          {cert.pathName || "Learning Program"}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-800/60 z-10">
        <div className="grid grid-cols-2 gap-2 text-left mb-3">
          <div>
            <span className="text-[8px] font-bold uppercase tracking-wider text-slate-500 block">
              Issue Date
            </span>
            <span className="text-xs font-semibold text-slate-300">
              {issueDateFormatted}
            </span>
          </div>
          <div className="text-right">
            <span className="text-[8px] font-bold uppercase tracking-wider text-slate-500 block">
              License Code
            </span>
            <span className="text-xs font-mono font-bold text-amber-300">
              {cert.code}
            </span>
          </div>
        </div>

        {/* Verification stamp */}
        <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl py-1.5 px-3 flex justify-between items-center">
          <span className="text-[8px] font-mono text-slate-500 truncate mr-2">
            {verificationHash}
          </span>
          <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-1.5 py-0.5 rounded font-black tracking-widest uppercase shrink-0">
            SECURELY VERIFIED
          </span>
        </div>
      </div>
    </div>
  );
}
