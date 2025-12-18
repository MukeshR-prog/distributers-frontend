"use client";

import React, { memo } from "react";

function RewardCard({
  id,
  title = "",
  description = "",
  costPoints = 0,
  itemType = "title",
  themeColor = "",
  badgeIcon = "",
  isOwned = false,
  isSelected = false,
  currentPoints = 0,
  onRedeem,
  onEquip,
  actionLoading = false
}) {
  const canAfford = currentPoints >= costPoints;

  const getThemeClass = (color) => {
    const c = (color || "").toLowerCase();
    if (c === "emerald") return "border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";
    if (c === "indigo") return "border-indigo-500/50 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400";
    if (c === "fuchsia") return "border-fuchsia-500/50 bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400";
    return "";
  };

  const getIcon = () => {
    if (itemType === "title") return "🏷️";
    if (itemType === "theme") return "🎨";
    return "🎖️";
  };

  return (
    <div className={`bg-white dark:bg-gray-900 border rounded-3xl p-5 shadow-sm transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-full ${
      isSelected
        ? "border-indigo-500 ring-2 ring-indigo-500/20"
        : isOwned
        ? "border-emerald-500/30"
        : "border-gray-200/60 dark:border-gray-800/60 hover:border-gray-300 dark:hover:border-gray-700"
    }`}>
      {/* Type Tag & Premium Indicator */}
      <div className="flex justify-between items-center gap-2 mb-3">
        <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded tracking-widest border border-gray-200 dark:border-gray-800 bg-gray-55/30 dark:bg-gray-85/40 text-gray-500 dark:text-gray-400`}>
          {getIcon()} {itemType}
        </span>

        {isOwned ? (
          <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
            isSelected
              ? "bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30"
              : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
          }`}>
            {isSelected ? "Equipped" : "Owned"}
          </span>
        ) : (
          <div className="flex items-center gap-1 text-[10px] font-black text-amber-600 dark:text-amber-500">
            <span>🪙</span>
            <span>{costPoints} PTS</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="text-left flex-1">
        <h4 className="text-sm font-black tracking-tight text-gray-900 dark:text-white leading-tight">
          {title}
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-bold mt-1 leading-snug">
          {description}
        </p>

        {/* Visual Preview */}
        {itemType === "theme" && themeColor && (
          <div className="mt-3 w-full h-8 rounded-xl border flex items-center justify-center text-[9px] font-black uppercase tracking-wider bg-gray-50/50 dark:bg-gray-95/20 border-gray-25/30">
            <span className={`px-2.5 py-1 rounded-lg border ${getThemeClass(themeColor)}`}>
              Preview Area
            </span>
          </div>
        )}
        {itemType === "title" && (
          <div className="mt-3 w-full h-8 rounded-xl border border-dashed border-gray-200/50 dark:border-gray-800/50 flex items-center justify-center">
            <span className="text-[10px] font-black uppercase text-violet-600 dark:text-violet-400 bg-violet-100/50 dark:bg-violet-950/20 px-2 py-0.5 rounded">
              {title}
            </span>
          </div>
        )}
      </div>

      {/* Actions Footer */}
      <div className="mt-5 pt-3 border-t border-gray-100 dark:border-gray-800">
        {isOwned ? (
          itemType === "badge" ? (
            <button
              disabled
              className="w-full py-2 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 text-xs font-black uppercase rounded-2xl cursor-not-allowed"
            >
              Badge Unlocked
            </button>
          ) : (
            <button
              onClick={() => onEquip(id, isSelected ? "" : title, itemType)}
              disabled={actionLoading}
              className={`w-full py-2 text-xs font-black uppercase rounded-2xl transition-all duration-200 ${
                isSelected
                  ? "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-750"
                  : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-500/10"
              }`}
            >
              {actionLoading ? "Processing..." : isSelected ? "Unequip" : "Equip"}
            </button>
          )
        ) : (
          <button
            onClick={() => onRedeem(id, costPoints)}
            disabled={actionLoading || !canAfford}
            className={`w-full py-2 text-xs font-black uppercase rounded-2xl transition-all duration-200 ${
              canAfford
                ? "bg-amber-500 text-amber-950 hover:bg-amber-600 shadow-sm shadow-amber-500/10"
                : "bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed"
            }`}
          >
            {actionLoading
              ? "Redeeming..."
              : canAfford
              ? "Redeem Item"
              : `Need ${costPoints - currentPoints} PTS`}
          </button>
        )}
      </div>
    </div>
  );
}

export default memo(RewardCard);
