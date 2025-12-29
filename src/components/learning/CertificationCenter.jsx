"use client";

import React from "react";

export default function CertificationCenter({ certifications = [] }) {
  const handleDownload = (cert) => {
    alert(`Downloading PDF Certificate License: ${cert.title || cert.code || 'Verification Credential'}`);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm">
        <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider mb-2">
          Verified Certifications Center
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-bold">
          Official credentials verifying your operations, leadership, and technical qualifications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((c) => {
          const certTitle = c.title || (c.courseId ? `Certification in ${c.courseId.title}` : c.pathId ? `Certification in ${c.pathId.name}` : "Operations Cert");
          const codeString = c.certificateNumber || c.code || "CERT-PENDING";
          const dateString = c.issuedAt ? new Date(c.issuedAt).toLocaleDateString() : new Date().toLocaleDateString();
          const expString = c.expiresAt ? new Date(c.expiresAt).toLocaleDateString() : "Never Expires";

          return (
            <div
              key={c._id || c.id}
              className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">🏆</span>
                  <span className="text-[9px] font-black uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-md">
                    Verified Credential
                  </span>
                </div>

                <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2 leading-snug">
                  {certTitle}
                </h4>
                
                <div className="space-y-1.5 text-xs text-gray-550 dark:text-gray-450 border-t border-gray-100 dark:border-gray-800/50 pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-400 dark:text-gray-500">License ID:</span>
                    <span className="font-mono text-[9px] bg-gray-100 dark:bg-gray-850 px-1.5 py-0.5 rounded font-black text-gray-800 dark:text-gray-200">{codeString}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-400 dark:text-gray-500">Issued On:</span>
                    <span>{dateString}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-400 dark:text-gray-500">Expires On:</span>
                    <span className={expString === "Never Expires" ? "text-emerald-500 font-bold" : ""}>{expString}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <button
                  onClick={() => handleDownload(c)}
                  className="w-full bg-indigo-650 hover:bg-indigo-700 text-white rounded-2xl py-2 px-3 text-xs font-bold text-center cursor-pointer transition-colors shadow-sm flex items-center justify-center gap-1.5"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download PDF License
                </button>
              </div>
            </div>
          );
        })}

        {certifications.length === 0 && (
          <div className="col-span-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-12 text-center shadow-sm">
            <span className="text-3xl block mb-3 animate-bounce">🎓</span>
            <h4 className="text-base font-bold text-gray-850 dark:text-gray-200">
              No Certifications Earned Yet
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Complete any active LMS courses or path syllabuses with passing scores to earn official verified certifications here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
