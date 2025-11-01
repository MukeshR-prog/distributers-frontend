"use client";

import React from "react";

export default function AuthHero({ type = "agent" }) {
  return (
    <div className="relative hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-gray-900 via-slate-900 to-black p-12 overflow-hidden text-white border-r border-gray-800">
      {/* Background Decorator Gradients */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-pulse" />

      {/* Product Branding Header */}
      <div className="relative z-10 flex items-center gap-3">
        <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent">
          Distributer
        </span>
      </div>

      {/* Main Feature / Graphic Area */}
      <div className="relative z-10 my-auto max-w-lg space-y-8">
        {type === "admin" ? (
          // Admin View: Mock Admin Dashboard Overview
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-wider">
                Administration Portal
              </span>
              <h2 className="text-4xl font-extrabold tracking-tight leading-tight">
                Complete Oversight. <br />
                Automated Allocation.
              </h2>
              <p className="text-sm font-medium text-gray-400 leading-relaxed">
                Upload workloads and dispatch leads to agents in seconds. Track operational performance, audit trails, and export clean CSV metrics.
              </p>
            </div>

            {/* Mock Dashboard Preview Window */}
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md space-y-4 shadow-2xl">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <div className="flex gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                </div>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">distributer-overview</span>
              </div>

              {/* Grid of Mini KPIs */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[9px] font-bold text-gray-500 uppercase">Active Agents</span>
                  <div className="text-base font-extrabold mt-0.5">14 / 15</div>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[9px] font-bold text-gray-500 uppercase">Total Tasks</span>
                  <div className="text-base font-extrabold mt-0.5 text-blue-400">12.8k</div>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[9px] font-bold text-gray-500 uppercase">SLA Compliance</span>
                  <div className="text-base font-extrabold mt-0.5 text-green-400">98.4%</div>
                </div>
              </div>

              {/* Simulated Chart Graphic */}
              <div className="h-28 bg-white/5 rounded-xl border border-white/5 p-3 flex flex-col justify-between">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-bold text-gray-500 uppercase">Lead Distributions</span>
                  <span className="text-[9px] font-bold text-green-400 flex items-center gap-0.5">
                    <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    +18.5%
                  </span>
                </div>
                {/* Visual SVG Chart Line */}
                <svg className="w-full h-16 text-blue-500/40" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <path d="M0,25 Q15,10 30,20 T60,5 T90,12 T100,8 L100,30 L0,30 Z" fill="currentColor" />
                  <path d="M0,25 Q15,10 30,20 T60,5 T90,12 T100,8" fill="none" stroke="#3b82f6" strokeWidth={1.5} />
                </svg>
              </div>
            </div>
          </div>
        ) : (
          // Agent View: Mock Workspace Onboarding
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-green-500/10 text-green-400 border border-green-500/20 uppercase tracking-wider">
                Agent Workplace
              </span>
              <h2 className="text-4xl font-extrabold tracking-tight leading-tight">
                Prioritized Queues. <br />
                Simplified Execution.
              </h2>
              <p className="text-sm font-medium text-gray-400 leading-relaxed">
                Say goodbye to scanning messy spreadsheets. Access a curated, SLA-prioritized checklist designed to help you execute assignments efficiently.
              </p>
            </div>

            {/* Mock Workspace Panel */}
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md space-y-4 shadow-2xl">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="text-xs font-bold">Today's Priority Stack</span>
                <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-red-500/20 text-red-400 uppercase">3 Urgent</span>
              </div>

              {/* Task Items */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    <div>
                      <div className="text-xs font-bold">Johnathan Doe</div>
                      <div className="text-[10px] text-gray-500 font-semibold mt-0.5">SLA Overdue by 4h</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-red-400 uppercase bg-red-500/10 px-2 py-0.5 rounded-md border border-red-500/20">Critical</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-yellow-500" />
                    <div>
                      <div className="text-xs font-bold">Clarissa Smith</div>
                      <div className="text-[10px] text-gray-500 font-semibold mt-0.5">Due in 2 Hours</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-yellow-400 uppercase bg-yellow-500/10 px-2 py-0.5 rounded-md border border-yellow-500/20">High</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 opacity-60">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <div>
                      <div className="text-xs font-bold">Markus Webb</div>
                      <div className="text-[10px] text-gray-500 font-semibold mt-0.5">Due Tomorrow</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-blue-400 uppercase bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-500/20">Medium</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="relative z-10 flex justify-between items-center border-t border-white/10 pt-6 text-xs text-gray-500 font-semibold">
        <span>© 2026 Distributer Inc.</span>
        <span className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M2.166 11.37h7.468V3.901H2.166v7.468zm0 4.729h7.468v-3.734H2.166v3.734zm8.468 0h7.2v-7.468h-7.2v7.468zm0-8.468h7.2V3.901h-7.2v3.731z" clipRule="evenodd" />
          </svg>
          AES-256 Secured
        </span>
      </div>
    </div>
  );
}
