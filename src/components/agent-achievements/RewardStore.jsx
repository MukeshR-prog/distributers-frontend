"use client";

import React, { useState, useEffect, memo } from "react";
import axios from "axios";
import RewardCard from "./RewardCard";
import RewardHistory from "./RewardHistory";

function RewardStore({ onProfileUpdate }) {
  const [activeSubTab, setActiveSubTab] = useState("store"); // 'store' | 'history'
  const [catalog, setCatalog] = useState([]);
  const [unlockedTitles, setUnlockedTitles] = useState([]);
  const [unlockedThemes, setUnlockedThemes] = useState([]);
  const [selectedTitle, setSelectedTitle] = useState("");
  const [selectedTheme, setSelectedTheme] = useState("");
  const [currentPoints, setCurrentPoints] = useState(0);

  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState({});
  const [error, setError] = useState("");

  const fetchCatalog = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      // Get points profile detail
      const profileRes = await axios.get("/api/gamification/profile", { headers });
      if (profileRes.data.success) {
        setCurrentPoints(profileRes.data.points || 0);
      }

      const response = await axios.get("/api/gamification/rewards/catalog", { headers });
      if (response.data.success) {
        setCatalog(response.data.catalog || []);
        setUnlockedTitles(response.data.unlockedTitles || []);
        setUnlockedThemes(response.data.unlockedThemes || []);
        setSelectedTitle(response.data.selectedTitle || "");
        setSelectedTheme(response.data.selectedTheme || "");
      } else {
        setError("Failed to load rewards catalog.");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to load store.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatalog();
  }, []);

  const handleRedeem = async (catalogId, cost) => {
    setActionLoading((prev) => ({ ...prev, [catalogId]: true }));
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const response = await axios.post(
        "/api/gamification/rewards/redeem",
        { catalogId },
        { headers }
      );

      if (response.data.success) {
        // Refresh catalog state
        await fetchCatalog();
        if (onProfileUpdate) {
          onProfileUpdate(); // Triggers re-render in main dashboard parent
        }
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to redeem reward.");
    } finally {
      setActionLoading((prev) => ({ ...prev, [catalogId]: false }));
    }
  };

  const handleEquip = async (catalogId, equipValue, itemType) => {
    setActionLoading((prev) => ({ ...prev, [catalogId]: true }));
    try {
      const token = localStorage.getItem("token") || "";
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      let url = "/api/gamification/rewards/equip-title";
      const payload = {};
      if (itemType === "title") {
        payload.title = equipValue;
      } else {
        url = "/api/gamification/rewards/equip-theme";
        payload.theme = equipValue;
      }

      const response = await axios.post(url, payload, { headers });

      if (response.data.success) {
        await fetchCatalog();
        if (onProfileUpdate) {
          onProfileUpdate();
        }
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update equip status.");
    } finally {
      setActionLoading((prev) => ({ ...prev, [catalogId]: false }));
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      {/* Upper header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white">
            Virtual Rewards Store
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-bold">
            Spend your hard-earned points on custom titles, profile themes, and prestige medals
          </p>
        </div>

        {/* Current Points Balance & Switch Sub-tabs */}
        <div className="flex items-center gap-3 self-stretch sm:self-auto justify-between sm:justify-start">
          <div className="flex items-center gap-1.5 bg-amber-500/10 dark:bg-amber-500/20 border border-amber-500/20 rounded-2xl px-4 py-2 shrink-0">
            <span className="text-base">🪙</span>
            <div className="text-left leading-none">
              <span className="text-xs font-bold text-amber-700 dark:text-amber-400 block">Balance</span>
              <span className="text-sm font-black text-amber-800 dark:text-amber-300 tracking-tight">
                {currentPoints} <span className="text-[10px] font-bold">PTS</span>
              </span>
            </div>
          </div>

          <div className="bg-gray-100 dark:bg-gray-800/80 border border-gray-200/50 dark:border-gray-700/50 rounded-2xl p-1 flex gap-1 shadow-sm shrink-0">
            {["store", "history"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 ${
                  activeSubTab === tab
                    ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {tab === "store" ? "Store Catalog" : "Redemption Logs"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 4].map((n) => (
            <div
              key={n}
              className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-6 shadow-sm animate-pulse h-56"
            />
          ))}
        </div>
      ) : error ? (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 rounded-3xl p-6 text-center">
          <p className="text-sm font-bold text-red-600 dark:text-red-400">{error}</p>
          <button
            onClick={fetchCatalog}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded-2xl text-xs font-bold hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      ) : activeSubTab === "history" ? (
        <RewardHistory />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {catalog.map((reward) => {
            const isOwned =
              reward.itemType === "title"
                ? unlockedTitles.includes(reward.title)
                : reward.itemType === "theme"
                ? unlockedThemes.includes(reward.title)
                : unlockedTitles.includes(reward.title); // Fallback / default
            
            const isSelected =
              reward.itemType === "title"
                ? selectedTitle === reward.title
                : reward.itemType === "theme"
                ? selectedTheme === reward.title
                : false;

            return (
              <div key={reward._id}>
                <RewardCard
                  id={reward._id}
                  title={reward.title}
                  description={reward.description}
                  costPoints={reward.costPoints}
                  itemType={reward.itemType}
                  themeColor={reward.themeColor}
                  badgeIcon={reward.badgeIcon}
                  isOwned={isOwned}
                  isSelected={isSelected}
                  currentPoints={currentPoints}
                  onRedeem={handleRedeem}
                  onEquip={handleEquip}
                  actionLoading={actionLoading[reward._id] || false}
                />
              </div>
            );
          })}

          {catalog.length === 0 && (
            <div className="col-span-full bg-white dark:bg-gray-900 border border-gray-200/50 dark:border-gray-800/50 rounded-3xl p-8 text-center shadow-sm">
              <span className="text-xs font-bold text-gray-400 dark:text-gray-500">
                No items listed in the store catalog at this time.
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default memo(RewardStore);
