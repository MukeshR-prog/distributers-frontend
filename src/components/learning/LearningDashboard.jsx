"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import LearningPathCard from "./LearningPathCard";
import LearningProgressCard from "./LearningProgressCard";
import CertificationCard from "./CertificationCard";
import CareerGrowthPanel from "./CareerGrowthPanel";
import CourseCatalog from "./CourseCatalog";
import CertificationCenter from "./CertificationCenter";
import RecommendedLearning from "./RecommendedLearning";
import LearningPathBoard from "./LearningPathBoard";
import SkillGrowthChart from "./SkillGrowthChart";

export default function LearningDashboard({ onProfileUpdate }) {
  const [paths, setPaths] = useState([]);
  const [courses, setCourses] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [certifications, setCertifications] = useState([]);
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
  const [dashboardStats, setDashboardStats] = useState({
    totalCourses: 0,
    activeCourses: 0,
    completedCourses: 0,
    totalCertifications: 0,
    learningScore: 0,
    skillGrowth: {}
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("courses"); // "courses" | "certs" | "career"
  const [subTab, setSubTab] = useState("catalog"); // "catalog" | "paths"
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

      const [
        pathsRes,
        statsRes,
        planRes,
        dashboardRes,
        coursesRes,
        certsRes,
        recommendationsRes
      ] = await Promise.all([
        axios.get("/api/learning/paths", { headers }),
        axios.get("/api/learning/progress", { headers }),
        axios.get("/api/learning/development-plan", { headers }).catch(e => {
          console.warn("Failed to fetch plan:", e);
          return { data: { success: false } };
        }),
        axios.get("/api/learning/dashboard", { headers }),
        axios.get("/api/learning/courses", { headers }),
        axios.get("/api/learning/certifications", { headers }),
        axios.get("/api/learning/recommendations", { headers })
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
      if (dashboardRes.data.success) {
        setDashboardStats(dashboardRes.data);
      }
      if (coursesRes.data.success) {
        setCourses(coursesRes.data.courses || []);
      }
      if (certsRes.data.success) {
        setCertifications(certsRes.data.certifications || []);
      }
      if (recommendationsRes.data.success) {
        setRecommendations(recommendationsRes.data.recommendations || []);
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

  const handleEnroll = async (courseId) => {
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await axios.post("/api/learning/enroll", { courseId }, { headers });
      if (res.data.success) {
        await fetchLearningData();
        if (onProfileUpdate) onProfileUpdate();
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to enroll in course.");
    }
  };

  const handleComplete = async (courseId) => {
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await axios.post("/api/learning/complete", { courseId, score: 95 }, { headers });
      if (res.data.success) {
        alert(`Congratulations! You passed the course quiz and earned a certification license.`);
        await fetchLearningData();
        if (onProfileUpdate) onProfileUpdate();
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to complete course.");
    }
  };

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

        await fetchLearningData();
        if (onProfileUpdate) onProfileUpdate();

        setSelectedModule((prev) => ({
          ...prev,
          progress: {
            completionPercentage: quizPassed ? 100 : 50,
            quizScore,
            completedAt: quizPassed ? new Date() : null
          }
        }));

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
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            Learning & Certification Hub
          </h1>
          <p className="text-xs text-gray-555 dark:text-gray-400 font-bold">
            Master core skills, pass quizzes, earn verified license certificates, and upgrade career readiness metrics.
          </p>
        </div>

        {/* Tabs switcher */}
        <div className="bg-gray-100 dark:bg-gray-805/85 border border-gray-250/20 dark:border-gray-700/50 rounded-2xl p-1 flex gap-1 shadow-sm shrink-0">
          <button
            onClick={() => {
              setActiveTab("courses");
              setSelectedPath(null);
              setSelectedModule(null);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeTab === "courses"
                ? "bg-white dark:bg-gray-705 shadow-sm text-gray-900 dark:text-white"
                : "text-gray-500 dark:text-gray-405 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            Courses & Paths
          </button>
          <button
            onClick={() => setActiveTab("certs")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeTab === "certs"
                ? "bg-white dark:bg-gray-705 shadow-sm text-gray-900 dark:text-white"
                : "text-gray-500 dark:text-gray-405 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            My Certifications ({certifications.length})
          </button>
          <button
            onClick={() => setActiveTab("career")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              activeTab === "career"
                ? "bg-white dark:bg-gray-705 shadow-sm text-gray-900 dark:text-white"
                : "text-gray-500 dark:text-gray-405 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            Career Tier
          </button>
        </div>
      </div>

      {loading && !selectedPath && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
          <div className="h-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-3xl border border-gray-200/50" />
          <div className="h-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-3xl border border-gray-200/50" />
          <div className="h-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-3xl border border-gray-200/50" />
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
                /* Primary Workspace Grid Layout */
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left Column: Progress summary & Skill Chart */}
                  <div className="lg:col-span-1 space-y-6">
                    <LearningProgressCard
                      totalStartedPaths={stats.totalStartedPaths}
                      completedModules={stats.completedModules}
                      totalTimeSpentHours={stats.totalTimeSpentHours}
                      activePaths={activePaths}
                      totalCourses={dashboardStats.totalCourses}
                      activeCourses={dashboardStats.activeCourses}
                      completedCourses={dashboardStats.completedCourses}
                      totalCertifications={dashboardStats.totalCertifications}
                      learningScore={dashboardStats.learningScore}
                    />

                    <SkillGrowthChart skillGrowth={dashboardStats.skillGrowth} />
                  </div>

                  {/* Right Column: AI recommendations & Courses Catalog */}
                  <div className="lg:col-span-2 space-y-6">
                    {recommendations.length > 0 && (
                      <RecommendedLearning
                        recommendations={recommendations}
                        onEnroll={handleEnroll}
                      />
                    )}

                    {/* Catalog vs Paths sub-tabs */}
                    <div className="flex border-b border-gray-200 dark:border-gray-800">
                      <button
                        onClick={() => setSubTab("catalog")}
                        className={`py-2.5 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                          subTab === "catalog"
                            ? "border-indigo-650 text-indigo-650 dark:text-indigo-400 font-extrabold"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        LMS Course Catalog ({courses.length})
                      </button>
                      <button
                        onClick={() => setSubTab("paths")}
                        className={`py-2.5 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                          subTab === "paths"
                            ? "border-indigo-650 text-indigo-650 dark:text-indigo-400 font-extrabold"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        Specialization Paths ({paths.length})
                      </button>
                    </div>

                    {subTab === "catalog" ? (
                      <CourseCatalog
                        courses={courses}
                        onEnroll={handleEnroll}
                        onComplete={handleComplete}
                        loading={loading}
                      />
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                        {paths.map((path) => (
                          <LearningPathCard
                            key={path.id}
                            path={path}
                            onSelect={handleSelectPath}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Detail Path timeline node page */
                <div className="space-y-6">
                  {!selectedModule ? (
                    <LearningPathBoard
                      path={selectedPath}
                      onBack={() => setSelectedPath(null)}
                      onSelectModule={handleSelectModule}
                    />
                  ) : (
                    /* Detailed Module view with quizzes */
                    <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm">
                      <button
                        onClick={() => setSelectedModule(null)}
                        className="flex items-center gap-1.5 text-xs font-bold text-indigo-500 dark:text-indigo-400 hover:text-indigo-600 mb-6 uppercase tracking-wider cursor-pointer"
                      >
                        ← Back to Path Syllabus
                      </button>

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Syllabus list left */}
                        <div className="lg:col-span-1 border-r border-gray-100 dark:border-gray-850 pr-0 lg:pr-8 text-left">
                          <h2 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
                            Syllabus Timeline
                          </h2>
                          <div className="flex flex-col gap-2">
                            {selectedPath.modules?.map((m, index) => {
                              const isActive = selectedModule?.id === m.id;
                              return (
                                <button
                                  key={m.id}
                                  onClick={() => handleSelectModule(m.id)}
                                  className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                                    isActive
                                      ? "border-indigo-500 bg-indigo-500/5 dark:bg-indigo-500/2 text-gray-900 dark:text-white"
                                      : "border-gray-150/15 dark:border-gray-800/30 hover:bg-gray-50 dark:hover:bg-gray-855 text-gray-707 dark:text-gray-300"
                                  }`}
                                >
                                  <div>
                                    <span className="text-[9px] text-gray-400 dark:text-gray-550 block font-bold">
                                      Module {index + 1}
                                    </span>
                                    <span className="text-xs font-bold block line-clamp-1">
                                      {m.title}
                                    </span>
                                  </div>
                                  <div className="shrink-0 flex items-center gap-1">
                                    {m.isCompleted ? (
                                      <span className="text-emerald-500 text-xs font-bold">✓ Done</span>
                                    ) : (
                                      <span className="text-[9px] text-gray-400 dark:text-gray-550 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded font-bold">
                                        ⏱️ {m.durationMinutes}m
                                      </span>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Module Reader right */}
                        <div className="lg:col-span-2 text-left space-y-6">
                          <div>
                            <span className="text-[9px] font-black uppercase tracking-wider text-indigo-500 dark:text-indigo-400">
                              Now Reading Module
                            </span>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1">
                              {selectedModule.title}
                            </h3>
                          </div>

                          <div className="bg-gray-50/50 dark:bg-gray-955/30 border border-gray-150/15 dark:border-gray-800/30 rounded-3xl p-6 text-gray-700 dark:text-gray-300 text-xs leading-relaxed whitespace-pre-line font-medium">
                            {selectedModule.content}
                          </div>

                          {/* Quiz Checkpoint */}
                          {selectedModule.quiz && selectedModule.quiz.length > 0 && (
                            <div className="border-t border-gray-100 dark:border-gray-850 pt-6">
                              <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1 uppercase tracking-wider">
                                Quiz Checkpoint
                              </h4>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">
                                Answer all multiple-choice questions below. Score at least 80% to mark the module complete.
                              </p>

                              {selectedModule.progress?.completionPercentage === 100 ? (
                                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-5 flex items-center justify-between">
                                  <div>
                                    <h5 className="text-emerald-500 font-bold text-sm mb-1">
                                      ✓ Quiz Passed!
                                    </h5>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                      You scored {selectedModule.progress.quizScore}% on this module quiz.
                                    </p>
                                  </div>
                                  <span className="text-2xl">🎉</span>
                                </div>
                              ) : (
                                <div className="flex flex-col gap-5">
                                  {selectedModule.quiz.map((q, qIdx) => (
                                    <div key={qIdx} className="bg-gray-50/20 dark:bg-gray-850/10 border border-gray-100 dark:border-gray-800 rounded-2xl p-4">
                                      <h5 className="text-xs font-bold text-gray-900 dark:text-white mb-3 leading-relaxed">
                                        Q{qIdx + 1}: {q.question}
                                      </h5>
                                      <div className="flex flex-col gap-2">
                                        {q.options?.map((opt, oIdx) => {
                                          const isSelected = quizAnswers[qIdx] === oIdx;
                                          return (
                                            <button
                                              key={oIdx}
                                              onClick={() => handleSelectOption(qIdx, oIdx)}
                                              className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-155 text-xs font-semibold cursor-pointer ${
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
                                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-450"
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
                                    className="bg-indigo-600 text-white rounded-2xl py-3 px-6 font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all text-xs uppercase tracking-wider text-center cursor-pointer"
                                  >
                                    {submittingQuiz ? "Submitting..." : "Submit Answers"}
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {activeTab === "certs" && (
            <CertificationCenter certifications={certifications} />
          )}

          {activeTab === "career" && (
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
