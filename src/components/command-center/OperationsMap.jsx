"use client";

import React from "react";

export default function OperationsMap({ activeRisks }) {
  const risksList = activeRisks || [];

  // Group risks by Department and then Team
  const departmentsMap = {};

  risksList.forEach(item => {
    const dept = item.department || "General Operations";
    const team = item.team || "Default Team";

    if (!departmentsMap[dept]) {
      departmentsMap[dept] = {};
    }

    if (!departmentsMap[dept][team]) {
      departmentsMap[dept][team] = {
        teamName: team,
        agents: [],
        totalTasks: 0,
        riskSum: 0
      };
    }

    departmentsMap[dept][team].agents.push(item);
    departmentsMap[dept][team].totalTasks += item.metrics?.activeTasks || 0;
    departmentsMap[dept][team].riskSum += item.metrics?.riskScore || 0;
  });

  const getTeamRiskCategory = (avgRisk) => {
    if (avgRisk > 75) return "Critical";
    if (avgRisk > 50) return "High";
    if (avgRisk > 25) return "Medium";
    return "Low";
  };

  const getRiskColor = (cat) => {
    switch (cat) {
      case "Critical":
        return "bg-rose-500/10 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 border-rose-500/30";
      case "High":
        return "bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/30";
      case "Medium":
        return "bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-500/30";
      default:
        return "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm mb-6">
      <div className="border-b border-gray-100 dark:border-gray-850 pb-3 mb-6">
        <h2 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider">
          Operations Distribution Map
        </h2>
        <p className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase tracking-widest mt-0.5">
          Real department and team workload matrices
        </p>
      </div>

      <div className="space-y-6">
        {Object.keys(departmentsMap).length === 0 ? (
          <div className="h-32 flex items-center justify-center text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest border border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
            No departments loaded
          </div>
        ) : (
          Object.keys(departmentsMap).map((deptName, idx) => {
            const teams = departmentsMap[deptName];
            let deptTasks = 0;
            let deptRiskSum = 0;
            let deptAgentCount = 0;

            Object.values(teams).forEach(t => {
              deptTasks += t.totalTasks;
              deptRiskSum += t.riskSum;
              deptAgentCount += t.agents.length;
            });

            const avgDeptRisk = deptAgentCount > 0 ? Math.round(deptRiskSum / deptAgentCount) : 0;
            const deptRiskCat = getTeamRiskCategory(avgDeptRisk);

            return (
              <div key={idx} className="border border-gray-100 dark:border-gray-850/80 bg-gray-50/20 dark:bg-gray-950/10 rounded-2xl p-5 space-y-4">
                {/* Department Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-150/40 dark:border-gray-850 pb-3">
                  <div>
                    <h3 className="text-sm font-black text-gray-900 dark:text-white tracking-tight">
                      🏢 {deptName}
                    </h3>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest mt-0.5">
                      {deptAgentCount} agents assigned
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <span className="text-[9px] text-gray-405 dark:text-gray-500 font-bold uppercase block">Dept Workload</span>
                      <span className="text-xs font-black text-gray-850 dark:text-gray-200">{deptTasks} active tasks</span>
                    </div>
                    <div className={`px-2.5 py-1 rounded border text-xxs font-black uppercase ${getRiskColor(deptRiskCat)}`}>
                      Risk: {deptRiskCat} ({avgDeptRisk}%)
                    </div>
                  </div>
                </div>

                {/* Teams Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Object.keys(teams).map((teamName, tIdx) => {
                    const teamData = teams[teamName];
                    const avgTeamRisk = teamData.agents.length > 0 ? Math.round(teamData.riskSum / teamData.agents.length) : 0;
                    const teamRiskCat = getTeamRiskCategory(avgTeamRisk);

                    return (
                      <div key={tIdx} className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-850 rounded-xl p-4 flex flex-col justify-between shadow-sm">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h4 className="text-xs font-extrabold text-gray-900 dark:text-white">
                                {teamName}
                              </h4>
                              <span className="text-[9px] text-gray-400 dark:text-gray-500 font-bold block uppercase mt-0.5">
                                {teamData.agents.length} active agents
                              </span>
                            </div>
                            <span className={`px-1.5 py-0.5 rounded border text-[8px] font-extrabold uppercase flex-shrink-0 ${getRiskColor(teamRiskCat)}`}>
                              {teamRiskCat}
                            </span>
                          </div>

                          {/* Agents Micro List */}
                          <div className="space-y-2">
                            <span className="text-[8px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-wider block">Agent Allocation:</span>
                            <div className="space-y-1.5 max-h-[120px] overflow-y-auto pr-1">
                              {teamData.agents.map((ag, aIdx) => (
                                <div key={aIdx} className="flex items-center justify-between text-xxs font-semibold bg-gray-50/50 dark:bg-gray-950/20 px-2.5 py-1.5 rounded-lg border border-gray-100 dark:border-gray-850">
                                  <span className="text-gray-800 dark:text-gray-200 truncate pr-2 max-w-[100px]" title={ag.name}>
                                    {ag.name}
                                  </span>
                                  <div className="flex items-center gap-2 flex-shrink-0">
                                    <span className="text-gray-400">Tasks: {ag.metrics?.activeTasks || 0}</span>
                                    <span className={`h-2 w-2 rounded-full ${
                                      ag.metrics?.riskScore > 75 ? "bg-rose-500" : ag.metrics?.riskScore > 50 ? "bg-amber-500" : ag.metrics?.riskScore > 25 ? "bg-blue-500" : "bg-emerald-500"
                                    }`} title={`Risk Score: ${ag.metrics?.riskScore || 0}%`} />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="border-t border-gray-100 dark:border-gray-850/80 pt-2.5 mt-4 flex items-center justify-between">
                          <span className="text-[9px] text-gray-400 dark:text-gray-500 font-extrabold uppercase">Team Load:</span>
                          <span className="text-xs font-black text-gray-900 dark:text-white">
                            {teamData.totalTasks} tasks
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
