import Link from "next/link";
import { CATEGORIES, getDifficultyLabel, getDifficultyColor } from "@/lib/lessons-data";

const CATEGORY_ICON: Record<string, string> = {
  requirements: "📋",
  "design-principles": "🧩",
  architecture: "🏛️",
  "system-design": "🌐",
  "git-workflow": "🌿",
  "code-quality": "🔍",
  "testing-strategy": "🧪",
  cicd: "🔄",
  operations: "📡",
  maintenance: "🔧",
  security: "🛡️",
  networking: "🔗",
  "linux-cli": "💻",
  "cloud-containers": "🐳",
  "team-agile": "🤝",
};

const CATEGORY_TAGLINE: Record<string, string> = {
  requirements: "ビジネス要求をシステム要件に変換する入り口",
  "design-principles": "変更に強いコードを支えるSOLID原則",
  architecture: "システム全体の骨格を設計する",
  "system-design": "大規模システムを支える技術",
  "git-workflow": "チーム開発を支えるバージョン管理",
  "code-quality": "読みやすく保守しやすいコードへ",
  "testing-strategy": "壊れないソフトウェアを作るテスト設計",
  cicd: "自動化で安全に素早くリリースする",
  operations: "動き続けるシステムを支える運用",
  maintenance: "育てながら長く使えるシステムに",
  security: "安全なシステムを守る認証・脆弱性対策",
  networking: "HTTP・DNS・CORSなどWeb通信の仕組み",
  "linux-cli": "ターミナル操作・ログ調査・デバッグの基礎",
  "cloud-containers": "Dockerとクラウドで再現性の高い環境を作る",
  "team-agile": "スクラム・質問術・合意形成など現場の仕事術",
};

const CARD_COLOR: Record<string, { border: string; bg: string; text: string; icon: string }> = {
  emerald: { border: "border-emerald-500/30", bg: "from-emerald-500/10 to-emerald-600/5", text: "text-emerald-400", icon: "text-emerald-500" },
  violet: { border: "border-violet-500/30", bg: "from-violet-500/10 to-violet-600/5", text: "text-violet-400", icon: "text-violet-500" },
  purple: { border: "border-purple-500/30", bg: "from-purple-500/10 to-purple-600/5", text: "text-purple-400", icon: "text-purple-500" },
  cyan: { border: "border-cyan-500/30", bg: "from-cyan-500/10 to-cyan-600/5", text: "text-cyan-400", icon: "text-cyan-500" },
  orange: { border: "border-orange-500/30", bg: "from-orange-500/10 to-orange-600/5", text: "text-orange-400", icon: "text-orange-500" },
  blue: { border: "border-blue-500/30", bg: "from-blue-500/10 to-blue-600/5", text: "text-blue-400", icon: "text-blue-500" },
  pink: { border: "border-pink-500/30", bg: "from-pink-500/10 to-pink-600/5", text: "text-pink-400", icon: "text-pink-500" },
  teal: { border: "border-teal-500/30", bg: "from-teal-500/10 to-teal-600/5", text: "text-teal-400", icon: "text-teal-500" },
  red: { border: "border-red-500/30", bg: "from-red-500/10 to-red-600/5", text: "text-red-400", icon: "text-red-500" },
  yellow: { border: "border-yellow-500/30", bg: "from-yellow-500/10 to-yellow-600/5", text: "text-yellow-400", icon: "text-yellow-500" },
  green: { border: "border-green-500/30", bg: "from-green-500/10 to-green-600/5", text: "text-green-400", icon: "text-green-500" },
  indigo: { border: "border-indigo-500/30", bg: "from-indigo-500/10 to-indigo-600/5", text: "text-indigo-400", icon: "text-indigo-500" },
};

export default function HomePage() {
  const totalLessons = CATEGORIES.reduce((sum, cat) => sum + cat.lessons.length, 0);

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/30 via-gray-950 to-teal-950/20 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-1.5 text-sm text-emerald-400 mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            実務で通用するエンジニアリング力を身につける
          </div>
          <div className="text-6xl mb-6">⚙️</div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              ソフトウェアエンジニアリングを学ぼう
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-6 leading-relaxed">
            要件定義から設計原則、アーキテクチャ、テスト、CI/CD、運用まで。
            特定の言語やフレームワークによらない、エンジニアリングの土台を体系的に学びましょう。
          </p>
          {/* Stats */}
          <div className="flex justify-center gap-8 mb-10">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400">{CATEGORIES.length}</div>
              <div className="text-sm text-gray-500">カテゴリ</div>
            </div>
            <div className="w-px bg-gray-800" />
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-400">{totalLessons}</div>
              <div className="text-sm text-gray-500">レッスン</div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`${CATEGORIES[0].path}/${CATEGORIES[0].lessons[0]?.id ?? ""}`}
              className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              無料で始める
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <a
              href="#curriculum"
              className="inline-flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors border border-gray-700"
            >
              カリキュラムを見る
            </a>
          </div>
        </div>
      </section>

      {/* Curriculum: dynamic from CATEGORIES */}
      <section id="curriculum" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-100 mb-3">学習カリキュラム</h2>
            <p className="text-gray-400">10カテゴリ・{totalLessons}レッスンでエンジニアリングの全体像を学ぶ</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => {
              const c = CARD_COLOR[cat.color] ?? CARD_COLOR.emerald;
              const { bg: diffBg, text: diffText } = getDifficultyColor(cat.difficulty);
              const firstLessonId = cat.lessons[0]?.id ?? "";

              return (
                <Link
                  key={cat.id}
                  href={`${cat.path}/${firstLessonId}`}
                  className={`group flex flex-col rounded-2xl border ${c.border} bg-gradient-to-b ${c.bg} p-6 transition-transform hover:-translate-y-0.5`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className={`text-3xl ${c.icon}`}>{CATEGORY_ICON[cat.id] ?? "📘"}</span>
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${diffBg} ${diffText}`}>
                      {getDifficultyLabel(cat.difficulty)}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-100 mb-1">{cat.name}</h3>
                  <p className={`text-sm font-medium mb-3 ${c.text}`}>{CATEGORY_TAGLINE[cat.id]}</p>
                  <p className="text-gray-400 text-sm leading-relaxed flex-1">
                    {cat.lessons.length}レッスンで学ぶ: {cat.lessons.slice(0, 3).map((l) => l.title).join("・")} など
                  </p>
                  <div className={`mt-4 flex items-center gap-2 text-sm font-semibold ${c.text} group-hover:underline`}>
                    学習を始める
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 他のアプリも学ぼう */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-100 mb-2">他のアプリでも学ぼう</h2>
            <p className="text-gray-400">同じシリーズの学習アプリでプログラミング言語もマスターしよう</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            <a href="https://code-study-7bg.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-indigo-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🌐</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-indigo-400 transition-colors">JS / TS</span>
            </a>
            <a href="https://python-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-green-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🐍</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-green-400 transition-colors">Python</span>
            </a>
            <a href="https://csharp-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-purple-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🔷</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-purple-400 transition-colors">C#</span>
            </a>
            <a href="https://cpp-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-blue-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">⚡</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-blue-400 transition-colors">C++</span>
            </a>
            <a href="https://java-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-orange-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">☕</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-orange-400 transition-colors">Java</span>
            </a>
            <a href="https://go-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-cyan-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🐹</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-cyan-400 transition-colors">Go</span>
            </a>
            <a href="https://ruby-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-red-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">💎</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-red-400 transition-colors">Ruby</span>
            </a>
            <a href="https://c-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-slate-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🔧</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-slate-400 transition-colors">C</span>
            </a>
            <a href="https://swift-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-amber-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🐦</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-amber-400 transition-colors">Swift</span>
            </a>
            <a href="https://kotlin-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-violet-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🟣</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-violet-400 transition-colors">Kotlin</span>
            </a>
            <a href="https://php-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-indigo-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🐘</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-indigo-400 transition-colors">PHP</span>
            </a>
            <a href="https://dart-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-teal-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🎯</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-teal-400 transition-colors">Dart</span>
            </a>
            <a href="https://sql-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-sky-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🗄️</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-sky-400 transition-colors">SQL</span>
            </a>
            <a href="https://rust-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-orange-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🦀</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-orange-400 transition-colors">Rust</span>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gradient-to-br from-emerald-500/10 to-teal-600/10 border border-emerald-500/20 rounded-2xl p-10">
            <h2 className="text-3xl font-bold text-gray-100 mb-4">準備はできた？</h2>
            <p className="text-gray-400 mb-8">
              まずは要件定義から始めて、設計・実装・運用まで一気通貫の視点を身につけましょう。
            </p>
            <Link
              href={`${CATEGORIES[0].path}/${CATEGORIES[0].lessons[0]?.id ?? ""}`}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              要件定義から始める
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
