"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Search } from "@/components/search";

const TOP_ITEMS = [
  { href: "/", label: "ホーム" },
  { href: "/dashboard", label: "ダッシュボード" },
  { href: "/final-exam", label: "最終試験" },
  { href: "/certificate", label: "修了証明書" },
];

const NAV_GROUPS = [
  {
    label: "設計",
    items: [
      { href: "/learn/requirements", label: "要件定義" },
      { href: "/learn/design-principles", label: "設計原則" },
      { href: "/learn/architecture", label: "アーキテクチャ" },
      { href: "/learn/system-design", label: "システムデザイン" },
    ],
  },
  {
    label: "基礎・インフラ",
    items: [
      { href: "/learn/networking", label: "ネットワーク・Web基礎" },
      { href: "/learn/linux-cli", label: "Linux・CLI・開発環境" },
      { href: "/learn/security", label: "セキュリティ基礎" },
      { href: "/learn/cloud-containers", label: "コンテナ・クラウド基礎" },
    ],
  },
  {
    label: "開発・チーム",
    items: [
      { href: "/learn/git-workflow", label: "Git運用" },
      { href: "/learn/code-quality", label: "コード品質" },
      { href: "/learn/testing-strategy", label: "テスト戦略" },
      { href: "/learn/cicd", label: "CI/CD" },
      { href: "/learn/team-agile", label: "チーム開発・アジャイル" },
    ],
  },
  {
    label: "運用・保守",
    items: [
      { href: "/learn/operations", label: "運用・監視" },
      { href: "/learn/maintenance", label: "保守" },
      { href: "/glossary", label: "用語帳" },
      { href: "/practice", label: "実践" },
    ],
  },
];

function DropdownGroup({ group, isActive }: { group: typeof NAV_GROUPS[number]; isActive: (href: string) => boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const hasActiveItem = group.items.some((item) => isActive(item.href));

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-colors ${
          hasActiveItem ? "bg-emerald-500/20 text-emerald-400" : "text-gray-400 hover:text-gray-100 hover:bg-gray-800"
        }`}
      >
        {group.label}
        <svg className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 bg-gray-800 border border-gray-700 rounded-lg shadow-xl py-1 min-w-[150px] z-50">
          {group.items.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
              className={`block px-3 py-2 text-xs transition-colors ${
                isActive(item.href) ? "bg-emerald-500/20 text-emerald-400" : "text-gray-300 hover:text-gray-100 hover:bg-gray-700"
              }`}
            >{item.label}</Link>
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
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg shrink-0">
            <span className="text-xl">⚙️</span>
            <span className="text-emerald-400">EngineerLearn</span>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-2 shrink-0">
            <Search />
            <ThemeToggle />
            {/* Mobile hamburger */}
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

        {/* Desktop nav - separate row, wraps */}
        <nav className="hidden md:flex flex-wrap items-center gap-0.5 pb-2">
          {TOP_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-2.5 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-colors ${
                isActive(item.href)
                  ? "bg-emerald-500/20 text-emerald-400"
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

      {/* Mobile menu */}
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
                    ? "bg-emerald-500/20 text-emerald-400"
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
                          ? "bg-emerald-500/20 text-emerald-400"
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
