"use client";

import React, { useState, useEffect, memo } from "react";
import axios from "axios";
import ChallengeCard from "./ChallengeCard";

function MissionTracker() {
  const [filterType, setFilterType] = useState("all"); // 'all' | 'daily' | 'weekly'
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchChallenges = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const response = await axios.get("/api/gamification/challenges", { headers });
      if (response.data.success) {
        setChallenges(response.data.challenges || []);
      } else {
        setError("Failed to fetch missions.");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to load missions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChallenges();
  }, []);

  const filteredChallenges = challenges.filter((c) => {
    if (filterType === "all") return true;
    return c.challenge.type === filterType;
  });

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      {/* Header and Toggle Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white">
            Daily & Weekly Missions
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-bold">
            Complete daily and weekly operations challenges to earn bonus rewards
          </p>
        </div>

        {/* Filters */}
        <div className="bg-gray-100 dark:bg-gray-800/80 border border-gray-200/50 dark:border-gray-700/50 rounded-2xl p-1 flex gap-1 shadow-sm shrink-0">
          {["all", "daily", "weekly"].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 ${
                filterType === type
                  ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-48"
            />
          ))}
        </div>
      ) : error ? (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 rounded-3xl p-6 text-center">
          <p className="text-sm font-bold text-red-600 dark:text-red-400">{error}</p>
          <button
            onClick={fetchChallenges}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded-2xl text-xs font-bold hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredChallenges.map((item) => (
              <div key={item.challenge._id}>
                <ChallengeCard
                  title={item.challenge.title}
                  description={item.challenge.description}
                  type={item.challenge.type}
                  targetType={item.challenge.targetType}
                  currentValue={item.progress.currentValue}
                  targetValue={item.progress.targetValue}
                  isCompleted={item.progress.isCompleted}
                  xpReward={item.challenge.xpReward}
                  pointsReward={item.challenge.pointsReward}
                />
              </div>
            ))}
          </div>

          {filteredChallenges.length === 0 && (
            <div className="bg-white dark:bg-gray-900 border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-8 text-center shadow-sm">
              <span className="text-xs font-bold text-gray-400 dark:text-gray-500">
                No active missions available under this category.
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default memo(MissionTracker);
