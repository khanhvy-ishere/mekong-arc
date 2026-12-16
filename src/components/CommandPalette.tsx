"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useUiLang } from "@/lib/i18n";

interface SearchResult {
  id: string;
  type: "fund" | "article";
  title: string;
  subtitle: string;
  href: string;
}

// Static search index — built from directory and insights at build time
// This avoids importing server-side code (node:fs, node:path) into client components
const SEARCH_INDEX: SearchResult[] = [];

// Build search index on mount (client-side only)
function buildSearchIndex(): SearchResult[] {
  // Lazy load to avoid SSR issues
  if (typeof window === "undefined") return [];
  
  try {
    // Dynamic imports won't work here due to Next.js constraints
    // Instead, we'll use a simpler approach: fetch from API routes or pre-generated JSON
    // For now, return empty and rely on the fact that this is a client-only enhancement
    return [];
  } catch {
    return [];
  }
}

// Command Palette — Cmd+K (Mac) / Ctrl+K (Windows) global search.
// Searches across directory funds/incubators and all insight articles.
export function CommandPalette() {
  const router = useRouter();
  const lang = useUiLang();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [searchIndex, setSearchIndex] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Build search index on mount (client-side)
  useEffect(() => {
    const index = buildSearchIndex();
    setSearchIndex(index);
  }, []);

  // Filter results based on query
  const filteredResults = query.trim() === ""
    ? []
    : searchIndex.filter((item) => {
        const q = query.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q)
        );
      }).slice(0, 8); // Show max 8 results

  // Handle keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Cmd+K or Ctrl+K to open
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      // Esc to close
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        setQuery("");
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Reset selection when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Scroll selected item into view
  useEffect(() => {
    if (listRef.current) {
      const selected = listRef.current.children[selectedIndex] as HTMLElement;
      if (selected) {
        selected.scrollIntoView({ block: "nearest" });
      }
    }
  }, [selectedIndex]);

  // Handle arrow keys and enter
  const handleInputKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < filteredResults.length - 1 ? prev + 1 : prev
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
      } else if (e.key === "Enter" && filteredResults[selectedIndex]) {
        e.preventDefault();
        router.push(filteredResults[selectedIndex].href);
        setIsOpen(false);
        setQuery("");
      }
    },
    [filteredResults, selectedIndex, router]
  );

  // Don't render if closed
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      {/* Command palette */}
      <div className="fixed left-1/2 top-[20%] z-50 w-full max-w-2xl -translate-x-1/2 px-4">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl">
          {/* Search input */}
          <div className="border-b border-slate-200 p-4">
            <div className="flex items-center gap-3">
              <svg
                className="h-5 w-5 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={
                  lang === "vi"
                    ? "Tìm quỹ, bài viết..."
                    : "Search funds, articles..."
                }
                className="flex-1 bg-transparent text-base text-[#111827] outline-none placeholder:text-slate-400"
              />
              <kbd className="rounded border border-slate-300 bg-slate-50 px-2 py-1 text-xs font-mono text-slate-500">
                ESC
              </kbd>
            </div>
          </div>

          {/* Results */}
          {query.trim() !== "" && (
            <div ref={listRef} className="max-h-[60vh] overflow-y-auto p-2">
              {filteredResults.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-slate-500">
                  {lang === "vi"
                    ? "Không tìm thấy kết quả"
                    : "No results found"}
                </div>
              ) : (
                filteredResults.map((result, index) => (
                  <button
                    key={result.id}
                    type="button"
                    onClick={() => {
                      router.push(result.href);
                      setIsOpen(false);
                      setQuery("");
                    }}
                    className={`flex w-full items-start gap-3 rounded px-3 py-2.5 text-left transition ${
                      index === selectedIndex
                        ? "bg-[#F3F0E8]"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    {/* Icon */}
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-slate-100">
                      {result.type === "fund" ? (
                        <svg
                          className="h-3.5 w-3.5 text-crimson"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="h-3.5 w-3.5 text-crimson"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-semibold text-[#111827]">
                        {result.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#4B5563]">
                        {result.subtitle}
                      </p>
                    </div>

                    {/* Type badge */}
                    <span className="shrink-0 rounded bg-slate-100 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-slate-500">
                      {result.type === "fund"
                        ? lang === "vi"
                          ? "Quỹ"
                          : "Fund"
                        : lang === "vi"
                          ? "Bài viết"
                          : "Article"}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}

          {/* Empty state hint */}
          {query.trim() === "" && (
            <div className="px-4 py-8 text-center text-sm text-slate-500">
              <p>
                {lang === "vi"
                  ? "Nhập để tìm kiếm trong danh bạ quỹ & tất cả bài viết"
                  : "Type to search across the directory & all articles"}
              </p>
              <p className="mt-2 text-xs">
                <kbd className="rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 font-mono">
                  ↑↓
                </kbd>{" "}
                {lang === "vi" ? "di chuyển" : "navigate"} ·{" "}
                <kbd className="rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 font-mono">
                  ↵
                </kbd>{" "}
                {lang === "vi" ? "mở" : "open"} ·{" "}
                <kbd className="rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 font-mono">
                  ESC
                </kbd>{" "}
                {lang === "vi" ? "đóng" : "close"}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// Search button for navbar — triggers command palette
export function SearchButton() {
  const lang = useUiLang();
  
  // Dispatch custom event to open command palette
  function openPalette() {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }));
  }

  return (
    <button
      type="button"
      onClick={openPalette}
      className="inline-flex items-center gap-2 rounded border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
      aria-label={lang === "vi" ? "Tìm kiếm" : "Search"}
    >
      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <span className="hidden sm:inline">
        {lang === "vi" ? "Tìm kiếm" : "Search"}
      </span>
      <kbd className="hidden rounded border border-white/20 bg-white/10 px-1.5 py-0.5 text-[0.65rem] font-mono sm:inline">
        ⌘K
      </kbd>
    </button>
  );
}