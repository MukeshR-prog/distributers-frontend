"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import LearningPathCard from "./LearningPathCard";
import LearningProgressCard from "./LearningProgressCard";
import CertificationCard from "./CertificationCard";
import CareerGrowthPanel from "./CareerGrowthPanel";

export default function LearningDashboard({ onProfileUpdate, aiRecommendations = [] }) {
  const [paths, setPaths] = useState([]);
  const [stats, setStats] = useState({
    totalStartedPaths: 0,
    completedModules: 0,
    totalTimeSpentHours: 0,
    skillScore: 0,
    careerLevel: "Associate Agent",
    certificationScore: 0,
    learningVelocity: 0,
    growthIndex: 0,
    certifications: []
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("courses"); // "courses" | "certs" | "career"
  const [selectedPath, setSelectedPath] = useState(null);
  const [selectedModule, setSelectedModule] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizFeedback, setQuizFeedback] = useState(null);
  const [submittingQuiz, setSubmittingQuiz] = useState(false);
  const [developmentPlan, setDevelopmentPlan] = useState(null);
  const [regeneratingPlan, setRegeneratingPlan] = useState(false);

  const fetchLearningData = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const [pathsRes, statsRes, planRes] = await Promise.all([
        axios.get("/api/learning/paths", { headers }),
        axios.get("/api/learning/progress", { headers }),
        axios.get("/api/learning/development-plan", { headers }).catch(e => {
          console.warn("Failed to fetch plan:", e);
          return { data: { success: false } };
        })
      ]);

      if (pathsRes.data.success) {
        setPaths(pathsRes.data.paths || []);
      }
      if (statsRes.data.success) {
        setStats(statsRes.data);
      }
      if (planRes && planRes.data.plan) {
        setDevelopmentPlan(planRes.data.plan);
      }
    } catch (err) {
      console.error("Error fetching learning data:", err);
      setError(err.response?.data?.message || "Failed to fetch learning path data.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegeneratePlan = async () => {
    setRegeneratingPlan(true);
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await axios.post("/api/learning/regenerate-plan", {}, { headers });
      if (res.data.success) {
        setDevelopmentPlan(res.data.plan);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to regenerate development plan.");
    } finally {
      setRegeneratingPlan(false);
    }
  };

  useEffect(() => {
    fetchLearningData();
  }, []);

  const handleSelectPath = (path) => {
    setSelectedPath(path);
    setSelectedModule(null);
    setQuizAnswers({});
    setQuizFeedback(null);
  };

  const handleSelectModule = async (moduleId) => {
    setQuizFeedback(null);
    setQuizAnswers({});
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await axios.get(`/api/learning/modules/${moduleId}`, { headers });
      if (res.data.success) {
        setSelectedModule({
          ...res.data.module,
          progress: res.data.progress
        });
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load module details.");
    }
  };

  const handleSelectOption = (questionIdx, optionIdx) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [questionIdx]: optionIdx
    }));
  };

  const handleSubmitQuiz = async () => {
    if (!selectedModule) return;

    const quizLength = selectedModule.quiz?.length || 0;
    const answersArray = [];
    for (let i = 0; i < quizLength; i++) {
      if (quizAnswers[i] === undefined) {
        alert("Please answer all questions before submitting.");
        return;
      }
      answersArray.push(quizAnswers[i]);
    }

    setSubmittingQuiz(true);
    setQuizFeedback(null);
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const res = await axios.post(
        "/api/learning/progress",
        {
          moduleId: selectedModule.id,
          answers: answersArray,
          timeSpent: selectedModule.durationMinutes || 10
        },
        { headers }
      );

      if (res.data.success) {
        const { quizPassed, quizScore, certUnlocked, certification } = res.data;
        setQuizFeedback({
          passed: quizPassed,
          score: quizScore,
          certUnlocked,
          certification
        });

        // Refresh path / progress states
        await fetchLearningData();
        
        // Notify parent if profile updates (like level/xp/points)
        if (onProfileUpdate) {
          onProfileUpdate();
        }

        // Refresh active module progress locally
        setSelectedModule((prev) => ({
          ...prev,
          progress: {
            completionPercentage: quizPassed ? 100 : 50,
            quizScore,
            completedAt: quizPassed ? new Date() : null
          }
        }));

        // Update selected path info in path listings
        if (selectedPath) {
          setPaths((prevPaths) => 
            prevPaths.map((p) => {
              if (p.id === selectedPath.id) {
                const updatedModules = p.modules.map((m) => {
                  if (m.id === selectedModule.id) {
                    return { ...m, isCompleted: quizPassed, quizScore };
                  }
                  return m;
                });
                const completedCount = updatedModules.filter((m) => m.isCompleted).length;
                const completionPercentage = Math.round((completedCount / updatedModules.length) * 100);

                const newPath = {
                  ...p,
                  completionPercentage,
                  modules: updatedModules
                };
                
                // Keep selected path synchronized
                setSelectedPath(newPath);
                return newPath;
              }
              return p;
            })
          );
        }
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to submit quiz progress.");
    } finally {
      setSubmittingQuiz(false);
    }
  };

  const activePaths = paths.filter((p) => (p.completionPercentage || 0) > 0);

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      {/* Overview stats header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            Agent Learning Center
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-bold">
            Acquire specialized skills, earn certified licenses, and upgrade your career operations tier.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="bg-gray-150 dark:bg-gray-800/80 border border-gray-250/20 dark:border-gray-700/50 rounded-2xl p-1 flex gap-1 shadow-sm shrink-0">
          <button
            onClick={() => {
              setActiveTab("courses");
              setSelectedPath(null);
              setSelectedModule(null);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 ${
              activeTab === "courses"
                ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            Paths & Courses
          </button>
          <button
            onClick={() => setActiveTab("certs")}
            className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 ${
              activeTab === "certs"
                ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            My Certifications ({stats.certifications?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab("career")}
            className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 ${
              activeTab === "career"
                ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            Career Tier
          </button>
        </div>
      </div>

      {loading && !selectedPath && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
          <div className="h-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-3xl border border-gray-200/50 dark:border-gray-800/50" />
          <div className="h-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-3xl border border-gray-200/50 dark:border-gray-800/50" />
          <div className="h-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-3xl border border-gray-200/50 dark:border-gray-800/50" />
        </div>
      )}

      {error && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 rounded-3xl p-6 text-center">
          <p className="text-sm font-bold text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <>
          {activeTab === "courses" && (
            <>
              {!selectedPath ? (
                /* Primary Courses Grid & Overview */
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left Column: Progress summary card */}
                  <div className="lg:col-span-1">
                    <LearningProgressCard
                      totalStartedPaths={stats.totalStartedPaths}
                      completedModules={stats.completedModules}
                      totalTimeSpentHours={stats.totalTimeSpentHours}
                      activePaths={activePaths}
                    />
                  </div>

                  {/* Right Column: Path cards listing */}
                  <div className="lg:col-span-2">
                    {aiRecommendations && aiRecommendations.length > 0 && (
                      <div className="bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-500/20 rounded-3xl p-5 mb-6 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-lg">🎯</span>
                          <span className="text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                            AI Learning Recommendations
                          </span>
                        </div>
                        <div className="flex flex-col gap-3">
                          {aiRecommendations.map((rec, idx) => (
                            <div key={idx} className="flex justify-between items-start bg-white/40 dark:bg-gray-900/40 border border-white/20 rounded-2xl p-4 gap-4">
                              <div className="text-left">
                                <span className="text-xs font-black text-gray-800 dark:text-white block mb-1">
                                  Recommended Path: {rec.pathName}
                                </span>
                                <p className="text-xs text-gray-555 dark:text-gray-400">
                                  {rec.reason}
                                </p>
                              </div>
                              <div className="shrink-0 text-right flex flex-col items-end gap-2">
                                <span className="text-[10px] font-black uppercase bg-indigo-500/10 text-indigo-650 px-2 py-0.5 rounded border border-indigo-500/20">
                                  {rec.metric}
                                </span>
                                <button
                                  onClick={() => {
                                    const targetPath = paths.find(p => p.name === rec.pathName);
                                    if (targetPath) {
                                      handleSelectPath(targetPath);
                                    }
                                  }}
                                  className="text-[11px] text-white bg-indigo-650 hover:bg-indigo-700 font-bold px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                                >
                                  Start Focus
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {paths.map((path) => (
                        <LearningPathCard
                          key={path.id}
                          path={path}
                          onSelect={handleSelectPath}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* Detailed Path & Modules view */
                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm">
                  {/* Header / Back action */}
                  <button
                    onClick={() => setSelectedPath(null)}
                    className="flex items-center gap-1.5 text-xs font-bold text-indigo-500 dark:text-indigo-400 hover:text-indigo-600 mb-6 uppercase tracking-wider"
                  >
                    ← Back to Learning Hub
                  </button>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left: Path detail & syllabus list */}
                    <div className="lg:col-span-1 border-r border-gray-100 dark:border-gray-850 pr-0 lg:pr-8">
                      <span className="text-[10px] font-black uppercase text-indigo-500 dark:text-indigo-455 tracking-wider bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-md">
                        {selectedPath.difficulty} Path
                      </span>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-3 mb-2">
                        {selectedPath.name}
                      </h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                        {selectedPath.description}
                      </p>

                      <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-4">
                        Syllabus Modules
                      </h3>

                      <div className="flex flex-col gap-2">
                        {selectedPath.modules?.map((m, index) => {
                          const isActive = selectedModule?.id === m.id;
                          return (
                            <button
                              key={m.id}
                              onClick={() => handleSelectModule(m.id)}
                              className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all duration-200 ${
                                isActive
                                  ? "border-indigo-500 bg-indigo-500/5 dark:bg-indigo-500/2 text-gray-900 dark:text-white"
                                  : "border-gray-150/15 dark:border-gray-800/30 hover:bg-gray-50 dark:hover:bg-gray-850 text-gray-700 dark:text-gray-300"
                              }`}
                            >
                              <div>
                                <span className="text-[10px] text-gray-400 dark:text-gray-550 block font-bold">
                                  Module {index + 1}
                                </span>
                                <span className="text-sm font-bold block line-clamp-1">
                                  {m.title}
                                </span>
                              </div>
                              <div className="shrink-0 flex items-center gap-1">
                                {m.isCompleted ? (
                                  <span className="text-emerald-500 text-sm">✓ Done</span>
                                ) : (
                                  <span className="text-[10px] text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">
                                    ⏱️ {m.durationMinutes}m
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right: Active Module Reader / Quiz */}
                    <div className="lg:col-span-2 text-left">
                      {!selectedModule ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400 dark:text-gray-500">
                          <span className="text-4xl mb-3">📖</span>
                          <h4 className="text-base font-bold">Select a Module</h4>
                          <p className="text-xs">Click a module in the syllabus list to read contents and take the quiz.</p>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-6">
                          <div>
                            <span className="text-[9px] font-black uppercase tracking-wider text-indigo-500 dark:text-indigo-400">
                              Now Reading
                            </span>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                              {selectedModule.title}
                            </h3>
                            <span className="text-xs text-gray-400 dark:text-gray-500 block mt-1">
                              Estimated duration: {selectedModule.durationMinutes} minutes
                            </span>
                          </div>

                          {/* Core content block */}
                          <div className="bg-gray-50/50 dark:bg-gray-950/30 border border-gray-150/15 dark:border-gray-800/30 rounded-3xl p-6 text-gray-700 dark:text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                            {selectedModule.content}
                          </div>

                          {/* Quiz Section */}
                          {selectedModule.quiz && selectedModule.quiz.length > 0 && (
                            <div className="border-t border-gray-100 dark:border-gray-850 pt-6">
                              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                                Module Quiz Checkpoint
                              </h4>
                              <p className="text-xs text-gray-555 dark:text-gray-450 mb-6">
                                Answer all multiple-choice questions below. You must score at least 80% to pass and mark the module complete.
                              </p>

                              {/* Completed State */}
                              {selectedModule.progress?.completionPercentage === 100 ? (
                                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-5 flex items-center justify-between">
                                  <div>
                                    <h5 className="text-emerald-500 font-bold text-sm mb-1">
                                      ✓ Quiz Passed!
                                    </h5>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                      You scored {selectedModule.progress.quizScore}% on this module.
                                    </p>
                                  </div>
                                  <span className="text-2xl">🎉</span>
                                </div>
                              ) : (
                                /* Interactive Quiz Questions */
                                <div className="flex flex-col gap-6">
                                  {selectedModule.quiz.map((q, qIdx) => (
                                    <div key={qIdx} className="bg-gray-50/20 dark:bg-gray-850/10 border border-gray-100 dark:border-gray-800 rounded-2xl p-4">
                                      <h5 className="text-sm font-bold text-gray-900 dark:text-white mb-3">
                                        Q{qIdx + 1}: {q.question}
                                      </h5>
                                      <div className="flex flex-col gap-2">
                                        {q.options?.map((opt, oIdx) => {
                                          const isSelected = quizAnswers[qIdx] === oIdx;
                                          return (
                                            <button
                                              key={oIdx}
                                              onClick={() => handleSelectOption(qIdx, oIdx)}
                                              className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-150 text-xs font-semibold ${
                                                isSelected
                                                  ? "border-indigo-500 bg-indigo-500/5 dark:bg-indigo-500/2 text-gray-900 dark:text-white"
                                                  : "border-gray-150/15 dark:border-gray-800/30 hover:bg-gray-50 dark:hover:bg-gray-850 text-gray-600 dark:text-gray-400"
                                              }`}
                                            >
                                              <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 text-[10px] ${
                                                isSelected
                                                  ? "border-indigo-500 text-indigo-500 bg-indigo-500/10 font-bold"
                                                  : "border-gray-300 dark:border-gray-700"
                                              }`}>
                                                {isSelected && "✓"}
                                              </span>
                                              {opt}
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  ))}

                                  {quizFeedback && (
                                    <div className={`p-4 rounded-2xl border text-center ${
                                      quizFeedback.passed 
                                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                                        : "bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-455"
                                    }`}>
                                      <h5 className="font-bold text-sm">
                                        {quizFeedback.passed 
                                          ? "Congratulations! You Passed!" 
                                          : "Quiz Failed. Please Try Again."}
                                      </h5>
                                      <p className="text-xs mt-1">
                                        Score: {quizFeedback.score}% (Passing criteria: 80%)
                                      </p>
                                      {quizFeedback.certUnlocked && (
                                        <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                                          <p className="text-amber-600 dark:text-amber-400 font-bold text-xs">
                                            🏆 New License Issued: {quizFeedback.certification?.title}
                                          </p>
                                        </div>
                                      )}
                                    </div>
                                  )}

                                  <button
                                    onClick={handleSubmitQuiz}
                                    disabled={submittingQuiz}
                                    className="bg-indigo-600 text-white rounded-2xl py-3 px-6 font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all text-sm uppercase tracking-wider text-center"
                                  >
                                    {submittingQuiz ? "Submitting..." : "Submit Answers"}
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === "certs" && (
            /* Certifications Grid View */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stats.certifications?.map((c) => (
                <CertificationCard key={c.id} cert={c} />
              ))}
              
              {stats.certifications?.length === 0 && (
                <div className="col-span-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-12 text-center shadow-sm">
                  <span className="text-3xl block mb-3">🎓</span>
                  <h4 className="text-base font-bold text-gray-800 dark:text-gray-200">
                    No Certificates Issued Yet
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-sm mx-auto">
                    Complete all modules within a syllabus path with quiz scores of at least 80% to automatically earn a verification license!
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === "career" && (
            /* Career Progression Timeline */
            <CareerGrowthPanel
              careerLevel={stats.careerLevel}
              skillScore={stats.skillScore}
              growthIndex={stats.growthIndex}
              completedPathsCount={stats.certifications?.length || 0}
              userLevel={stats.level || 1}
              productivityScore={stats.productivityScore || 0}
              developmentPlan={developmentPlan}
              regeneratingPlan={regeneratingPlan}
              onRegeneratePlan={handleRegeneratePlan}
            />
          )}
        </>
      )}
    </div>
  );
}
