"use client";

import React from "react";
import DevelopmentPlanCard from "./DevelopmentPlanCard";
import MilestoneTracker from "./MilestoneTracker";

const TIERS = [
  {
    name: "Associate Agent",
    description: "Initial onboarding status",
    requirements: "Baseline starter tier",
    check: (completed, lvl, prod) => true
  },
  {
    name: "Professional Agent",
    description: "Competent core operator",
    requirements: "Completed 1 Path & Productivity >= 75",
    check: (completed, lvl, prod) => completed >= 1 && prod >= 75
  },
  {
    name: "Senior Agent",
    description: "Experienced queue coordinator",
    requirements: "Completed 2 Paths & Productivity >= 80",
    check: (completed, lvl, prod) => completed >= 2 && prod >= 80
  },
  {
    name: "Lead Agent",
    description: "Team mentor & escalation lead",
    requirements: "Completed 3 Paths, User Level >= 5 & Productivity >= 85",
    check: (completed, lvl, prod) => completed >= 3 && lvl >= 5 && prod >= 85
  },
  {
    name: "Operations Specialist",
    description: "High-performance master coordinator",
    requirements: "Completed 4 Paths, User Level >= 10 & Productivity >= 90",
    check: (completed, lvl, prod) => completed >= 4 && lvl >= 10 && prod >= 90
  },
  {
    name: "Operations Expert",
    description: "Elite operational strategist",
    requirements: "Completed 6 Paths, User Level >= 15 & Productivity >= 95",
    check: (completed, lvl, prod) => completed >= 6 && lvl >= 15 && prod >= 95
  }
];

export default function CareerGrowthPanel({ 
  careerLevel = "Associate Agent", 
  skillScore = 0, 
  growthIndex = 0, 
  completedPathsCount = 0, 
  userLevel = 1, 
  productivityScore = 0,
  developmentPlan = null,
  regeneratingPlan = false,
  onRegeneratePlan
}) {
  
  // Find current tier index
  const currentTierIndex = TIERS.findIndex(t => t.name === careerLevel);

  return (
    <div className="flex flex-col gap-6">
      {/* Upper Career Tier Progress layout */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 dark:border-gray-800 pb-6 mb-6 gap-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
              Career Tier Progression
            </span>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              Current: <span className="text-indigo-600 dark:text-indigo-400">{careerLevel}</span>
            </h2>
          </div>

          {/* Growth Index & Skill Score Badges */}
          <div className="flex gap-3">
            <div className="bg-indigo-550/10 border border-indigo-500/20 rounded-2xl px-4 py-2 text-center">
              <span className="text-[9px] font-black uppercase text-indigo-500 dark:text-indigo-400 tracking-wider block">
                Growth Index
              </span>
              <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">{growthIndex} / 100</span>
            </div>
            <div className="bg-emerald-550/10 border border-emerald-500/20 rounded-2xl px-4 py-2 text-center">
              <span className="text-[9px] font-black uppercase text-emerald-500 dark:text-emerald-450 tracking-wider block">
                Skill Score
              </span>
              <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">{skillScore}%</span>
            </div>
          </div>
        </div>

        {/* Target Criteria Checklist */}
        <div className="bg-gray-50/50 dark:bg-gray-950/30 rounded-2xl p-4 border border-gray-150/10 dark:border-gray-800/30 mb-6">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-550 mb-3 text-left">
            Your Core Stats for Promotion Check
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex items-center justify-between bg-white dark:bg-gray-900 rounded-xl p-3 border border-gray-100 dark:border-gray-800">
              <span className="text-xs text-gray-450 dark:text-gray-500">Completed Paths</span>
              <span className="text-sm font-black text-gray-800 dark:text-gray-200">{completedPathsCount}</span>
            </div>
            <div className="flex items-center justify-between bg-white dark:bg-gray-900 rounded-xl p-3 border border-gray-100 dark:border-gray-800">
              <span className="text-xs text-gray-450 dark:text-gray-500">User Experience Level</span>
              <span className="text-sm font-black text-gray-800 dark:text-gray-200">Lv. {userLevel}</span>
            </div>
            <div className="flex items-center justify-between bg-white dark:bg-gray-900 rounded-xl p-3 border border-gray-100 dark:border-gray-800">
              <span className="text-xs text-gray-450 dark:text-gray-500">Productivity Score</span>
              <span className="text-sm font-black text-gray-800 dark:text-gray-200">{productivityScore}</span>
            </div>
          </div>
        </div>

        {/* Visual Progression Nodes (Tiers Timeline) */}
        <div className="relative mt-8">
          {/* Connection path line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-250 dark:bg-gray-800 hidden md:block md:top-6 md:left-6 md:right-6 md:h-0.5 md:w-auto z-0" />

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 relative z-10">
            {TIERS.map((tier, idx) => {
              const isCompleted = idx < currentTierIndex;
              const isCurrent = idx === currentTierIndex;
              const isLocked = idx > currentTierIndex;

              let circleColor = "bg-gray-205 dark:bg-gray-800 text-gray-450 dark:text-gray-600 border-gray-300 dark:border-gray-700";
              let cardBg = "border-gray-100 dark:border-gray-850 opacity-60";

              if (isCompleted) {
                circleColor = "bg-emerald-500 text-white border-emerald-600 shadow-md shadow-emerald-500/20";
                cardBg = "border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/2";
              } else if (isCurrent) {
                circleColor = "bg-indigo-600 text-white border-indigo-700 shadow-lg shadow-indigo-600/35 ring-4 ring-indigo-500/20 animate-pulse";
                cardBg = "border-indigo-500 dark:border-indigo-400 bg-indigo-500/5 dark:bg-indigo-500/2 shadow-sm scale-105 transform";
              }

              return (
                <div key={idx} className="flex md:flex-col items-start md:items-center text-left md:text-center group transition-all duration-300">
                  {/* Node Circle Indicator */}
                  <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center shrink-0 mb-0 md:mb-4 z-10 font-bold transition-all duration-300 ${circleColor}`}>
                    {isCompleted ? "✓" : idx + 1}
                  </div>

                  {/* Node Info Card */}
                  <div className={`ml-4 md:ml-0 border rounded-2xl p-4 transition-all duration-300 w-full ${cardBg}`}>
                    <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-1 leading-tight">
                      {tier.name}
                    </h4>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500 mb-2 leading-snug">
                      {tier.description}
                    </p>
                    <span className="text-[9px] font-bold block text-indigo-500 dark:text-indigo-455">
                      {tier.requirements}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Personalized Development Plan Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <DevelopmentPlanCard 
          plan={developmentPlan}
          loading={regeneratingPlan}
          onRegenerate={onRegeneratePlan}
        />
        <MilestoneTracker 
          milestones={developmentPlan?.milestones || []}
          loading={regeneratingPlan}
        />
      </div>
    </div>
  );
}
