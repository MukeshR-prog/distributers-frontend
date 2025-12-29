"use client";

import React from "react";

export default function SkillGrowthChart({ skillGrowth = {} }) {
  const skills = [
    { name: "Communication", value: skillGrowth.Communication || 20, color: "from-pink-500 to-rose-500", glow: "shadow-pink-500/20" },
    { name: "Leadership", value: skillGrowth.Leadership || 20, color: "from-violet-500 to-indigo-500", glow: "shadow-violet-500/20" },
    { name: "Operations", value: skillGrowth.Operations || 20, color: "from-emerald-500 to-teal-500", glow: "shadow-emerald-500/20" },
    { name: "Analytics", value: skillGrowth.Analytics || 20, color: "from-cyan-500 to-blue-500", glow: "shadow-cyan-500/20" },
    { name: "Customer Service", value: skillGrowth["Customer Service"] || skillGrowth.customerService || 20, color: "from-amber-500 to-orange-500", glow: "shadow-amber-500/20" }
  ];

  return (
    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full text-left">
      <div>
        <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider mb-2">
          Skill Growth Progression
        </h3>
        <p className="text-[11px] text-gray-500 dark:text-gray-400 font-bold mb-6">
          Real-time capabilities radar compiled from your course certifications.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {skills.map((skill, index) => (
          <div key={index} className="space-y-1">
            <div className="flex justify-between items-center text-xs font-bold text-gray-700 dark:text-gray-300">
              <span>{skill.name}</span>
              <span className="text-[10px] font-black uppercase tracking-wider bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">
                {skill.value}%
              </span>
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2.5 overflow-hidden border border-gray-200/20 dark:border-gray-700/20">
              <div
                className={`bg-gradient-to-r ${skill.color} h-full rounded-full transition-all duration-1000 ${skill.glow} shadow-sm`}
                style={{ width: `${skill.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
