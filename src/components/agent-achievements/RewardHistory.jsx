"use client";

import React, { useState, useEffect, memo } from "react";
import axios from "axios";

function RewardHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const response = await axios.get("/api/gamification/rewards/history", { headers });
      if (response.data.success) {
        setHistory(response.data.history || []);
      } else {
        setError("Failed to fetch redemption logs.");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to load redemption logs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="w-full flex flex-col gap-4 text-left">
      <div>
        <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2">
          Redemption History
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-bold">
          A log of all items you have unlocked in the rewards store
        </p>
      </div>

      {loading ? (
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-48 flex items-center justify-center">
          <span className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">
            Loading History...
          </span>
        </div>
      ) : error ? (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 rounded-3xl p-6 text-center">
          <p className="text-sm font-bold text-red-600 dark:text-red-400">{error}</p>
          <button
            onClick={fetchHistory}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded-2xl text-xs font-bold hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/60 rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50/50 dark:bg-gray-950/50 border-b border-gray-200/50 dark:border-gray-800/50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                  <th className="py-3 px-6 text-left">Item Name</th>
                  <th className="py-3 px-6 text-center w-28">Type</th>
                  <th className="py-3 px-6 text-center w-36">Redeemed At</th>
                  <th className="py-3 px-6 text-right w-28">Points Spent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-150 dark:divide-gray-800/50">
                {history.map((log) => {
                  const reward = log.rewardId || {};
                  return (
                    <tr key={log._id} className="transition-colors hover:bg-gray-50/40 dark:hover:bg-gray-950/20">
                      {/* Name */}
                      <td className="py-3.5 px-6 font-bold text-xs text-gray-900 dark:text-white">
                        {reward.title || "Unknown Item"}
                      </td>

                      {/* Type */}
                      <td className="py-3.5 px-6 text-center font-black text-[10px] uppercase text-gray-400">
                        {reward.itemType || "-"}
                      </td>

                      {/* Timestamp */}
                      <td className="py-3.5 px-6 text-center text-xs text-gray-500 dark:text-gray-400">
                        {new Date(log.redeemedAt || log.createdAt).toLocaleDateString(undefined, {
                          dateStyle: "medium"
                        })}
                      </td>

                      {/* Points spent */}
                      <td className="py-3.5 px-6 text-right font-black text-xs text-amber-600 dark:text-amber-500">
                        🪙 -{log.pointsSpent} PTS
                      </td>
                    </tr>
                  );
                })}

                {history.length === 0 && (
                  <tr>
                    <td colSpan="4" className="py-8 px-6 text-center">
                      <span className="text-xs font-bold text-gray-400 dark:text-gray-500">
                        You haven't redeemed any rewards yet.
                      </span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default memo(RewardHistory);
