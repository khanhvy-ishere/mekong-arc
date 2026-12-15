"use client";

import { useState } from "react";
import { CuratedQuickPicks } from "./CuratedQuickPicks";

// Wrapper component to make CuratedQuickPicks work in Server Components
export function CuratedQuickPicksWrapper() {
  const [selectedFundIds, setSelectedFundIds] = useState<string[]>([]);

  const handleSelect = (fundIds: string[]) => {
    setSelectedFundIds(fundIds);
    // Dispatch custom event to notify DirectoryTable to filter
    const event = new CustomEvent("curatedPicksSelect", {
      detail: { fundIds },
    });
    window.dispatchEvent(event);
  };

  const handleReset = () => {
    setSelectedFundIds([]);
    // Dispatch reset event
    const event = new CustomEvent("curatedPicksReset");
    window.dispatchEvent(event);
  };

  return (
    <div className="mb-8">
      <CuratedQuickPicks onSelect={handleSelect} />
      {selectedFundIds.length > 0 && (
        <button
          type="button"
          onClick={handleReset}
          className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-crimson/30 bg-crimson/5 px-4 py-2 text-xs font-semibold text-crimson transition hover:bg-crimson/10"
        >
          <span>✕</span>
          Đặt lại bộ lọc / Reset filter
        </button>
      )}
    </div>
  );
}