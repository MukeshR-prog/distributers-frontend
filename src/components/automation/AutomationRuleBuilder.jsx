"use client";

import React, { useState, useEffect } from "react";

export default function AutomationRuleBuilder({ isOpen, onClose, onSave, editingRule = null }) {
  const [name, setName] = useState("");
  const [triggerType, setTriggerType] = useState("OVERDUE_TASKS");
  const [operator, setOperator] = useState(">");
  const [value, setValue] = useState("20");
  const [actionType, setActionType] = useState("CREATE_ALERT");
  const [alertMessage, setAlertMessage] = useState("Critical threshold breached on active records.");
  const [reportType, setReportType] = useState("analytics");

  // Simulation test states
  const [simLoading, setSimLoading] = useState(false);
  const [simulationResult, setSimulationResult] = useState(null);
  const [simError, setSimError] = useState("");

  useEffect(() => {
    if (editingRule) {
      setName(editingRule.name || "");
      setTriggerType(editingRule.triggerType || "OVERDUE_TASKS");
      setOperator(editingRule.condition?.operator || ">");
      setValue(editingRule.condition?.value !== undefined ? String(editingRule.condition.value) : "");
      setActionType(editingRule.action?.type || "CREATE_ALERT");
      setAlertMessage(editingRule.action?.params?.message || "");
      setReportType(editingRule.action?.params?.reportType || "analytics");
    } else {
      setName("");
      setTriggerType("OVERDUE_TASKS");
      setOperator(">");
      setValue("20");
      setActionType("CREATE_ALERT");
      setAlertMessage("Critical threshold breached on active records.");
      setReportType("analytics");
    }
    setSimulationResult(null);
    setSimError("");
  }, [editingRule, isOpen]);

  // Adjust defaults when triggerType changes to maintain schema logic
  useEffect(() => {
    if (!editingRule) {
      if (triggerType === "SLA_RISK") {
        setOperator("==");
        setValue("Critical Risk");
        setActionType("CREATE_ALERT");
      } else if (triggerType === "OVERDUE_TASKS") {
        setOperator(">");
        setValue("20");
        setActionType("GENERATE_AI_SUMMARY");
      } else if (triggerType === "WORKLOAD_THRESHOLD") {
        setOperator(">");
        setValue("10");
        setActionType("CREATE_ALERT");
      } else {
        // Weekly / Monthly report
        setOperator("==");
        setValue("");
        setActionType("GENERATE_REPORT");
      }
    }
  }, [triggerType]);

  const compileRuleData = () => {
    const isSchedule = triggerType === "WEEKLY_REPORT" || triggerType === "MONTHLY_REPORT";
    let conditionField = "";
    if (triggerType === "OVERDUE_TASKS") conditionField = "overdueTasks";
    else if (triggerType === "SLA_RISK") conditionField = "slaRisk";
    else if (triggerType === "WORKLOAD_THRESHOLD") conditionField = "activeTasks";

    const condition = isSchedule ? null : {
      field: conditionField,
      operator,
      value: triggerType === "SLA_RISK" ? value : Number(value)
    };

    const params = {};
    if (actionType === "CREATE_ALERT") {
      params.message = alertMessage;
    } else if (actionType === "GENERATE_REPORT") {
      params.reportType = reportType;
    }

    return {
      name,
      triggerType,
      condition,
      action: {
        type: actionType,
        params
      }
    };
  };

  const handleTestRule = async () => {
    setSimLoading(true);
    setSimError("");
    setSimulationResult(null);

    const ruleData = compileRuleData();
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/automation/test`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(ruleData)
      });
      const data = await response.json();
      if (data.success) {
        setSimulationResult(data);
      } else {
        setSimError(data.message || "Failed to execute simulation test.");
      }
    } catch (err) {
      setSimError("Network error executing rule simulation.");
    } finally {
      setSimLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const ruleData = compileRuleData();
    onSave(ruleData);
  };

  if (!isOpen) return null;

  const showCondition = triggerType !== "WEEKLY_REPORT" && triggerType !== "MONTHLY_REPORT";

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-905 border border-gray-200 dark:border-gray-800 rounded-3xl max-w-2xl w-full p-6 shadow-2xl animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-800 mb-6">
          <h3 className="text-lg font-black text-gray-900 dark:text-white">
            {editingRule ? "Edit Automation Rule" : "Create Automation Rule"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 dark:text-gray-500 hover:text-gray-650 dark:hover:text-gray-300 transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Rule Name */}
            <div className="md:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400">Rule Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Critical SLA Alert Runner"
                required
                className="w-full text-xs font-bold bg-gray-50 dark:bg-gray-850 border border-gray-200 dark:border-gray-800 text-gray-850 dark:text-gray-150 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            {/* Trigger Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400">Trigger Type</label>
              <select
                value={triggerType}
                onChange={(e) => setTriggerType(e.target.value)}
                className="w-full text-xs font-bold bg-gray-50 dark:bg-gray-850 border border-gray-200 dark:border-gray-800 text-gray-850 dark:text-gray-150 rounded-xl px-4 py-3 focus:outline-none focus:ring-2"
              >
                <option value="OVERDUE_TASKS">Overdue Tasks Limit</option>
                <option value="SLA_RISK">Predictive SLA Risk Category</option>
                <option value="WORKLOAD_THRESHOLD">Agent Workload Capacity</option>
                <option value="WEEKLY_REPORT">Weekly Report Schedule</option>
                <option value="MONTHLY_REPORT">Monthly Report Schedule</option>
              </select>
            </div>

            {/* Action Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400">Action to Execute</label>
              <select
                value={actionType}
                onChange={(e) => setActionType(e.target.value)}
                className="w-full text-xs font-bold bg-gray-50 dark:bg-gray-850 border border-gray-200 dark:border-gray-800 text-gray-850 dark:text-gray-150 rounded-xl px-4 py-3 focus:outline-none focus:ring-2"
              >
                {triggerType !== "WEEKLY_REPORT" && triggerType !== "MONTHLY_REPORT" && (
                  <>
                    <option value="CREATE_ALERT">Broadcast Alert Notification</option>
                    <option value="GENERATE_AI_SUMMARY">Generate AI Insights Summary</option>
                  </>
                )}
                <option value="GENERATE_REPORT">Generate Automated Report</option>
              </select>
            </div>

            {/* Condition Blocks */}
            {showCondition && (
              <div className="md:col-span-2 grid grid-cols-3 gap-4 bg-gray-50/50 dark:bg-gray-850/20 p-4 rounded-2xl border border-gray-150 dark:border-gray-800/60">
                <div className="col-span-1 space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide">Operator</label>
                  <select
                    value={operator}
                    onChange={(e) => setOperator(e.target.value)}
                    disabled={triggerType === "SLA_RISK"}
                    className="w-full text-xs font-bold bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-850 dark:text-gray-150 rounded-xl px-3 py-2.5 focus:outline-none"
                  >
                    <option value=">">&gt; (Greater Than)</option>
                    <option value="<">&lt; (Less Than)</option>
                    <option value="==">== (Equals)</option>
                  </select>
                </div>
                <div className="col-span-2 space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 dark:text-gray-550 uppercase tracking-wide">Value</label>
                  {triggerType === "SLA_RISK" ? (
                    <select
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      className="w-full text-xs font-bold bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-850 dark:text-gray-150 rounded-xl px-3 py-2.5 focus:outline-none"
                    >
                      <option value="Critical Risk">Critical Risk</option>
                      <option value="High Risk">High Risk</option>
                      <option value="Medium Risk">Medium Risk</option>
                      <option value="Low Risk">Low Risk</option>
                    </select>
                  ) : (
                    <input
                      type="number"
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      required
                      min="0"
                      className="w-full text-xs font-bold bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-850 dark:text-gray-150 rounded-xl px-3 py-2 focus:outline-none"
                    />
                  )}
                </div>
              </div>
            )}

            {/* Action Params Detail */}
            {actionType === "CREATE_ALERT" && (
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">Alert Notification Message</label>
                <input
                  type="text"
                  value={alertMessage}
                  onChange={(e) => setAlertMessage(e.target.value)}
                  placeholder="e.g. Critical SLA Breach Alert issued!"
                  required
                  className="w-full text-xs font-bold bg-gray-50 dark:bg-gray-850 border border-gray-200 dark:border-gray-800 text-gray-850 dark:text-gray-150 rounded-xl px-4 py-3 focus:outline-none"
                />
              </div>
            )}

            {actionType === "GENERATE_REPORT" && (
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">Report Type Option</label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="w-full text-xs font-bold bg-gray-50 dark:bg-gray-850 border border-gray-200 dark:border-gray-800 text-gray-850 dark:text-gray-150 rounded-xl px-4 py-3 focus:outline-none"
                >
                  <option value="analytics">Analytics Data Report</option>
                  <option value="leaderboard">Performance Leaderboards Report</option>
                  <option value="performance">Agent Coaching Metrics Report</option>
                </select>
              </div>
            )}
          </div>

          {/* Test Rule Simulation Preview Panel */}
          {simulationResult && (
            <div className="bg-emerald-50/20 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/30 p-4 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <h5 className="text-xs font-black text-emerald-700 dark:text-emerald-400">Rule Simulation Preview</h5>
                <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${
                  simulationResult.estimatedImpact === "High" ? "bg-rose-50 border-rose-200 text-rose-700" :
                  simulationResult.estimatedImpact === "Medium" ? "bg-amber-50 border-amber-200 text-amber-700" :
                  "bg-blue-50 border-blue-200 text-blue-700"
                }`}>
                  Estimated Impact: {simulationResult.estimatedImpact}
                </span>
              </div>
              <div className="space-y-1.5 text-xxs font-bold text-gray-650 dark:text-gray-300">
                <div>
                  <span className="text-gray-400 block mb-0.5 uppercase tracking-wide">Matched Entities:</span>
                  {simulationResult.matchedEntities.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {simulationResult.matchedEntities.map((ent, i) => (
                        <span key={i} className="px-2 py-0.5 bg-white dark:bg-gray-850 border border-gray-200 dark:border-gray-800 rounded font-semibold">
                          {ent.name} {ent.activeTasks ? `(${ent.activeTasks} tasks)` : ent.riskScore ? `(${ent.riskScore}% risk)` : ""}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="font-semibold text-gray-400 dark:text-gray-500">None</span>
                  )}
                </div>
                <div>
                  <span className="text-gray-400 block mb-0.5 uppercase tracking-wide">Expected Actions list:</span>
                  <ul className="list-disc pl-4 space-y-0.5 font-semibold leading-relaxed">
                    {simulationResult.expectedActions.map((act, i) => (
                      <li key={i}>{act}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {simError && (
            <div className="bg-rose-50/50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/30 p-3 rounded-xl text-center text-rose-800 dark:text-rose-400 text-xxs font-bold">
              {simError}
            </div>
          )}

          {/* Action buttons */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleTestRule}
              disabled={simLoading}
              className="px-5 py-2.5 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-850 border border-gray-250 dark:border-gray-800 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
            >
              {simLoading ? "Simulating..." : "Test Rule (Simulation)"}
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-xs font-bold text-gray-500 dark:text-gray-400 hover:text-gray-750 dark:hover:text-gray-250 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                {editingRule ? "Save Changes" : "Save Rule"}
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}
