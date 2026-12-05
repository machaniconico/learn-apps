"use client";

import { useState, useMemo } from "react";
import { GLOSSARY_TERMS } from "@/lib/glossary-data";

const ALL_CATEGORIES = ["すべて", "基礎", "所有権・型", "トレイト・関数", "並行処理", "ツール・エコシステム", "Tauri"] as const;

const CATEGORY_COLORS: Record<string, string> = {
  "基礎": "bg-orange-500/20 text-orange-400 border-orange-500/30",
  "所有権・型": "bg-red-500/20 text-red-400 border-red-500/30",
  "トレイト・関数": "bg-violet-500/20 text-violet-400 border-violet-500/30",
  "並行処理": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "ツール・エコシステム": "bg-green-500/20 text-green-400 border-green-500/30",
  "Tauri": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
};

export default function GlossaryPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("すべて");

  const filtered = useMemo(() => {
    return GLOSSARY_TERMS.filter((t) => {
      const matchesCategory =
        activeCategory === "すべて" || t.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        q === "" ||
        t.term.toLowerCase().includes(q) ||
        (t.reading?.toLowerCase().includes(q) ?? false) ||
        t.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <div className="min-h-screen bg-gray-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">📖</span>
            <h1 className="text-3xl font-bold text-gray-100">Rust &amp; Tauri用語集</h1>
          </div>
          <p className="text-gray-400">
            RustプログラミングとTauri開発で頻出する用語を、カテゴリ別にまとめました。
          </p>
          <p className="text-sm text-gray-600 mt-1">
            全{GLOSSARY_TERMS.length}件
          </p>
        </div>

        <div className="relative mb-5">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="用語・説明で検索..."
            className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-600 outline-none focus:border-orange-500/50 transition-colors text-sm"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
            >
              ✕
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                activeCategory === cat
                  ? "bg-orange-500/20 text-orange-400 border-orange-500/40"
                  : "bg-gray-900 text-gray-400 border-gray-700 hover:border-gray-600 hover:text-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            一致する用語が見つかりません。
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((item) => (
              <div
                key={item.term}
                className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h2 className="text-lg font-bold text-gray-100">{item.term}</h2>
                    {item.reading && (
                      <p className="text-xs text-gray-500">{item.reading}</p>
                    )}
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium border shrink-0 ${
                      CATEGORY_COLORS[item.category] ?? "bg-gray-800 text-gray-300 border-gray-700"
                    }`}
                  >
                    {item.category}
                  </span>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed mb-3">
                  {item.description}
                </p>
                {item.example && (
                  <pre className="bg-gray-950 border border-gray-800 rounded-lg p-3 text-xs text-orange-300 font-mono overflow-x-auto">
                    <code>{item.example}</code>
                  </pre>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
