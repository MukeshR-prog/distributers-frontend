"use client";

import React, { useState, useEffect, memo } from "react";
import axios from "axios";
import LeaderboardPodium from "./LeaderboardPodium";

function SeasonLeaderboard({ currentUserId }) {
  const [activeTab, setActiveTab] = useState("season");
  const [standings, setStandings] = useState([]);
  const [seasonInfo, setSeasonInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchLeaderboard = async (tab) => {
    setLoading(true);
    setError("");
    try {
      let url = "/api/gamification/leaderboard/season";
      if (tab === "weekly") url = "/api/gamification/leaderboard/weekly";
      else if (tab === "monthly") url = "/api/gamification/leaderboard/monthly";
      else if (tab === "all-time") url = "/api/gamification/leaderboard/all-time";

      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      
      const response = await axios.get(url, { headers });
      if (response.data.success) {
        setStandings(response.data.standings || []);
        if (tab === "season") {
          setSeasonInfo(response.data.season);
        } else {
          setSeasonInfo(null);
        }
      } else {
        setError("Failed to load leaderboard data.");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to load leaderboard.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard(activeTab);
  }, [activeTab]);

  const topThree = standings.slice(0, 3);
  const otherStandings = standings.slice(3);

  const getThemeClass = (theme) => {
    const t = (theme || "").toLowerCase();
    if (t.includes("emerald")) return "border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
    if (t.includes("indigo")) return "border-indigo-500/50 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400";
    if (t.includes("fuchsia")) return "border-fuchsia-500/50 bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400";
    return "";
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      {/* Header and Toggle Tabs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white">
            Leaderboard Standings
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-bold">
            See how you rank against other agents
          </p>
        </div>

        {/* Period selection */}
        <div className="bg-gray-100 dark:bg-gray-800/80 border border-gray-200/50 dark:border-gray-700/50 rounded-2xl p-1 flex gap-1 shadow-sm shrink-0">
          {["season", "weekly", "monthly", "all-time"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 ${
                activeTab === tab
                  ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              {tab.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-96 flex items-center justify-center">
          <span className="text-sm font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">
            Loading Rankings...
          </span>
        </div>
      ) : error ? (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 rounded-3xl p-6 text-center">
          <p className="text-sm font-bold text-red-600 dark:text-red-400">{error}</p>
          <button
            onClick={() => fetchLeaderboard(activeTab)}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded-2xl text-xs font-bold hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Season Details Banner if Active Season */}
          {seasonInfo && (
            <div className="bg-gradient-to-r from-violet-600/10 via-indigo-600/10 to-fuchsia-600/10 border border-indigo-500/20 rounded-3xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-[9px] font-black uppercase px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30 tracking-widest">
                  Active Season
                </span>
                <h3 className="text-lg font-black mt-2 text-gray-900 dark:text-white">
                  {seasonInfo.seasonName}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-bold mt-1">
                  Ends on: {new Date(seasonInfo.endDate).toLocaleDateString(undefined, { dateStyle: "long" })}
                </p>
              </div>

              {/* Reward rules */}
              <div className="flex flex-wrap gap-3">
                {seasonInfo.rewards?.map((reward) => (
                  <div
                    key={reward.rank}
                    className="bg-white/80 dark:bg-gray-950/40 border border-gray-200/50 dark:border-gray-800/50 rounded-2xl px-3.5 py-2 flex items-center gap-2 shadow-sm"
                  >
                    <span className="text-sm">
                      {reward.rank === 1 ? "🥇" : reward.rank === 2 ? "🥈" : "🥉"}
                    </span>
                    <div className="text-left">
                      <div className="text-[9px] font-black uppercase text-gray-400">Rank {reward.rank}</div>
                      <div className="text-xs font-black dark:text-white">+{reward.pointsReward} PTS</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Podium for top 3 */}
          {standings.length > 0 && <LeaderboardPodium topThree={topThree} />}

          {/* Leaderboard Table List */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 dark:bg-gray-950/50 border-b border-gray-200/50 dark:border-gray-800/50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <th className="py-4 px-6 text-center w-16">Rank</th>
                    <th className="py-4 px-6 text-left">Agent</th>
                    <th className="py-4 px-6 text-center w-24">Prod Score</th>
                    <th className="py-4 px-6 text-center w-24">Completion</th>
                    <th className="py-4 px-6 text-center w-24">SLA Compliance</th>
                    <th className="py-4 px-6 text-right px-6 w-32">Total Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150 dark:divide-gray-800/50">
                  {standings.map((item) => {
                    const isCurrentUser = currentUserId && item.agentId?.toString() === currentUserId.toString();
                    return (
                      <tr
                        key={item.agentId}
                        className={`transition-colors hover:bg-gray-50/40 dark:hover:bg-gray-950/20 ${
                          isCurrentUser
                            ? "bg-indigo-500/5 dark:bg-indigo-500/10 border-l-4 border-l-indigo-600 dark:border-l-indigo-500"
                            : ""
                        }`}
                      >
                        {/* Rank */}
                        <td className="py-4 px-6 text-center font-black">
                          <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs ${
                            item.rank === 1
                              ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-400"
                              : item.rank === 2
                              ? "bg-slate-100 text-slate-800 dark:bg-slate-500/20 dark:text-slate-400"
                              : item.rank === 3
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-400"
                              : "text-gray-500 dark:text-gray-400"
                          }`}>
                            {item.rank}
                          </span>
                        </td>

                        {/* Agent Info */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs font-black uppercase border border-gray-200/50 dark:border-gray-700/50 overflow-hidden relative shrink-0">
                              {item.profileImage ? (
                                <img src={item.profileImage} alt={item.name} className="w-full h-full object-cover" />
                              ) : (
                                <span>{item.name.charAt(0)}</span>
                              )}
                            </div>
                            <div className="flex flex-col min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-black tracking-tight truncate max-w-[150px] dark:text-white">
                                  {item.name}
                                </span>
                                {item.selectedTitle && (
                                  <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded bg-violet-100 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 tracking-wider">
                                    {item.selectedTitle}
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-gray-500 dark:text-gray-400 font-bold">
                                Level {item.level} • {item.currentStreak} day streak
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Productivity Score */}
                        <td className="py-4 px-6 text-center font-bold text-xs dark:text-white">
                          {item.productivityScore}
                        </td>

                        {/* Completion Rate */}
                        <td className="py-4 px-6 text-center font-bold text-xs dark:text-white">
                          {item.completionRate}%
                        </td>

                        {/* SLA Compliance */}
                        <td className="py-4 px-6 text-center font-bold text-xs dark:text-white">
                          {item.slaCompliance}%
                        </td>

                        {/* Composite Score */}
                        <td className="py-4 px-6 text-right pr-6 font-black text-xs text-indigo-600 dark:text-indigo-400">
                          {item.compositeScore}
                        </td>
                      </tr>
                    );
                  })}

                  {standings.length === 0 && (
                    <tr>
                      <td colSpan="6" className="py-8 px-6 text-center">
                        <span className="text-xs font-bold text-gray-400 dark:text-gray-500">
                          No standings recorded for this period yet.
                        </span>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default memo(SeasonLeaderboard);
