"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Search } from "@/components/search";

const TOP_ITEMS = [
  { href: "/", label: "ホーム" },
  { href: "/dashboard", label: "ダッシュボード" },
  { href: "/freespace", label: "フリースペース" },
  { href: "/practice", label: "演習問題" },
  { href: "/glossary", label: "用語集" },
];

const NAV_GROUPS = [
  {
    label: "入門",
    items: [
      { href: "/learn/basics", label: "Rust基礎" },
      { href: "/learn/control", label: "制御構文" },
      { href: "/learn/functions", label: "関数" },
    ],
  },
  {
    label: "所有権・型",
    items: [
      { href: "/learn/ownership", label: "所有権と借用" },
      { href: "/learn/structs-enums", label: "構造体と列挙型" },
      { href: "/learn/collections", label: "コレクション" },
    ],
  },
  {
    label: "抽象化・安全性",
    items: [
      { href: "/learn/error-handling", label: "エラー処理" },
      { href: "/learn/generics-traits", label: "ジェネリクスとトレイト" },
      { href: "/learn/lifetimes", label: "ライフタイム" },
    ],
  },
  {
    label: "関数型・構成",
    items: [
      { href: "/learn/iterators-closures", label: "イテレータと関数型" },
      { href: "/learn/modules-cargo", label: "モジュールとCargo" },
      { href: "/learn/testing-macros", label: "テストとマクロ" },
    ],
  },
  {
    label: "高度なRust",
    items: [
      { href: "/learn/smart-pointers", label: "スマートポインタ" },
      { href: "/learn/concurrency", label: "並行・非同期処理" },
      { href: "/learn/ecosystem", label: "Rustエコシステム" },
    ],
  },
  {
    label: "フレームワーク",
    items: [
      { href: "/learn/tauri", label: "Tauriフレームワーク" },
    ],
  },
];

function DropdownGroup({ group, isActive }: { group: typeof NAV_GROUPS[number]; isActive: (href: string) => boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const hasActiveItem = group.items.some((item) => isActive(item.href));

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-colors ${
          hasActiveItem
            ? "bg-orange-500/20 text-orange-400"
            : "text-gray-400 hover:text-gray-100 hover:bg-gray-800"
        }`}
      >
        {group.label}
        <svg
          className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 bg-gray-800 border border-gray-700 rounded-lg shadow-xl py-1 min-w-[180px] z-50">
          {group.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block px-3 py-2 text-xs transition-colors ${
                isActive(item.href)
                  ? "bg-orange-500/20 text-orange-400"
                  : "text-gray-300 hover:text-gray-100 hover:bg-gray-700"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Navigation() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center font-bold text-lg shrink-0">
            <span className="text-orange-400">&lt;</span>
            <span className="text-gray-100">RustLearn</span>
            <span className="text-orange-400">/&gt;</span>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <Search />
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-100 hover:bg-gray-800 transition-colors"
              aria-label="メニューを開く"
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <nav className="hidden md:flex flex-wrap items-center gap-0.5 pb-2">
          {TOP_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-2.5 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-colors ${
                isActive(item.href)
                  ? "bg-orange-500/20 text-orange-400"
                  : "text-gray-400 hover:text-gray-100 hover:bg-gray-800"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <span className="mx-1 text-gray-700">|</span>
          {NAV_GROUPS.map((group) => (
            <DropdownGroup key={group.label} group={group} isActive={isActive} />
          ))}
        </nav>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-800 bg-gray-900 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {TOP_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-orange-500/20 text-orange-400"
                    : "text-gray-300 hover:text-gray-100 hover:bg-gray-800"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="border-t border-gray-800 px-4 py-4 space-y-4">
            {NAV_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                  {group.label}
                </p>
                <div className="space-y-0.5">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-3 py-1.5 rounded text-sm transition-colors ${
                        isActive(item.href)
                          ? "bg-orange-500/20 text-orange-400"
                          : "text-gray-400 hover:text-gray-100 hover:bg-gray-800"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
