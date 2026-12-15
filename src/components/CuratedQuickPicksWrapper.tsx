"use client";

import { CuratedQuickPicks } from "./CuratedQuickPicks";

// Wrapper component to make CuratedQuickPicks work in Server Components
export function CuratedQuickPicksWrapper() {
  // For now, just pass a no-op function since we're not using the filter functionality yet
  const handleSelect = () => {
    // This will be implemented when we integrate with the table filters
  };

  return <CuratedQuickPicks onSelect={handleSelect} />;
}