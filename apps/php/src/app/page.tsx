import Link from "next/link";

const learningPaths = [
  {
    id: "basics",
    name: "PHP基礎",
    icon: "🐘",
    tagline: "プログラミングの基礎を学ぶ",
    description:
      "変数、データ型、制御構文、関数、配列など、PHPプログラミングの基礎をしっかりと身につけましょう。",
    gradient: "from-indigo-500 to-blue-600",
    bgGradient: "from-indigo-500/10 to-blue-600/10",
    borderColor: "border-indigo-500/30",
    href: "/learn/basics",
    topics: [
      "変数とデータ型",
      "制御構文・ループ",
      "関数とスコープ",
      "配列操作",
      "文字列処理",
      "エラー処理",
    ],
    code: `<?php
// PHPの基本
$name = "太郎";
$age = 25;

echo "{$name}さん（{$age}歳）\\n";

// 配列操作
$numbers = [1, 2, 3, 4, 5];
$squares = array_map(fn($n) => $n ** 2, $numbers);
print_r($squares);

// match式（PHP 8）
$grade = match(true) {
    $age >= 18 => "成人",
    $age >= 13 => "中高生",
    default    => "子ども",
};
echo $grade;`,
  },
  {
    id: "practical",
    name: "実践PHP",
    icon: "⚡",
    tagline: "Web開発の実践スキルを磨く",
    description:
      "フォーム処理、データベース操作、セッション管理、API開発など実践的なPHPスキルを学びましょう。",
    gradient: "from-green-500 to-emerald-600",
    bgGradient: "from-green-500/10 to-emerald-600/10",
    borderColor: "border-green-500/30",
    href: "/learn/forms",
    topics: [
      "フォーム・HTTP",
      "PDOデータベース",
      "セッション・クッキー",
      "REST API開発",
      "セキュリティ対策",
      "テスト",
    ],
    code: `<?php
// PDOでデータベース操作
$pdo = new PDO('sqlite:app.db');

$stmt = $pdo->prepare(
    "SELECT * FROM users WHERE age > :age"
);
$stmt->execute(['age' => 20]);
$users = $stmt->fetchAll(PDO::FETCH_ASSOC);

// パスワードハッシュ
$hash = password_hash('secret', PASSWORD_DEFAULT);
$ok = password_verify('secret', $hash);

// JSONレスポンス
header('Content-Type: application/json');
echo json_encode(['users' => $users]);`,
  },
  {
    id: "advanced",
    name: "応用スキル",
    icon: "🚀",
    tagline: "モダンPHPを使いこなす",
    description:
      "OOP応用、デザインパターン、Composer、PHP 8新機能など高度なPHPスキルを学びましょう。",
    gradient: "from-pink-500 to-rose-600",
    bgGradient: "from-pink-500/10 to-rose-600/10",
    borderColor: "border-pink-500/30",
    href: "/learn/classes",
    topics: [
      "OOP・デザインパターン",
      "名前空間・Composer",
      "PHP 8新機能",
      "ジェネレータ",
      "Fiber",
      "フレームワーク入門",
    ],
    code: `<?php
// PHP 8 モダン機能
enum Status: string {
    case Active = 'active';
    case Inactive = 'inactive';

    public function label(): string {
        return match($this) {
            self::Active   => '有効',
            self::Inactive => '無効',
        };
    }
}

// readonly + コンストラクタプロモーション
readonly class User {
    public function __construct(
        public string $name,
        public int $age,
        public Status $status = Status::Active,
    ) {}
}

$user = new User(name: '花子', age: 30);
echo "{$user->name}: {$user->status->label()}";`,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/30 via-gray-950 to-blue-950/20 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full px-4 py-1.5 text-sm text-indigo-400 mb-8">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            ブラウザだけで学習できる
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
              PHPを学ぼう
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            PHPの基礎からWeb開発、オブジェクト指向まで。
            ブラウザ上でコードを書きながら学びましょう。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/learn/basics"
              className="inline-flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              無料で始める
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/freespace"
              className="inline-flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-100 font-semibold px-8 py-3 rounded-lg transition-colors border border-gray-700"
            >
              フリースペースを試す
            </Link>
          </div>
        </div>
      </section>

      {/* Learning Roadmap */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-100 mb-3">学習ロードマップ</h2>
            <p className="text-gray-400">あなたの目標に合わせて学習パスを選ぼう</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {learningPaths.map((path) => (
              <div
                key={path.id}
                className={`relative flex flex-col rounded-2xl border ${path.borderColor} bg-gradient-to-b ${path.bgGradient} from-opacity-10 overflow-hidden`}
              >
                <div className="p-6 pb-4">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{path.icon}</span>
                    <div>
                      <h3 className="text-xl font-bold text-gray-100">{path.name}</h3>
                      <p className={`text-sm bg-gradient-to-r ${path.gradient} bg-clip-text text-transparent font-medium`}>
                        {path.tagline}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{path.description}</p>
                </div>

                <div className="px-6 pb-4">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    学べること
                  </h4>
                  <ul className="space-y-1.5">
                    {path.topics.map((topic) => (
                      <li key={topic} className="flex items-center gap-2 text-sm text-gray-300">
                        <svg className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-6 pb-4 flex-1">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    コード例
                  </h4>
                  <pre className="bg-gray-950 rounded-lg p-4 text-xs text-gray-300 overflow-x-auto border border-gray-800 font-mono leading-relaxed">
                    <code>{path.code}</code>
                  </pre>
                </div>

                <div className="p-6 pt-2">
                  <Link
                    href={path.href}
                    className={`flex items-center justify-center gap-2 w-full bg-gradient-to-r ${path.gradient} text-white font-semibold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity`}
                  >
                    学習を始める
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gradient-to-br from-indigo-500/10 to-blue-600/10 border border-indigo-500/20 rounded-2xl p-10">
            <h2 className="text-3xl font-bold text-gray-100 mb-4">準備はできた？</h2>
            <p className="text-gray-400 mb-8">
              まずはPHP基礎から始めて、着実にスキルを積み上げていきましょう。
            </p>
            <Link
              href="/learn/basics"
              className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              PHP基礎から始める
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 他の言語も学ぼう */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-100 mb-2">他のアプリでも学ぼう</h2>
            <p className="text-gray-400">同じシリーズの学習アプリで他の分野もマスターしよう</p>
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
            <a href="https://dart-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-teal-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🎯</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-teal-400 transition-colors">Dart</span>
            </a>
            <a href="https://sql-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-sky-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🗄️</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-sky-400 transition-colors">SQL</span>
            </a>
            <a href="https://engineering-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-emerald-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🛠️</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-emerald-400 transition-colors">エンジニアリング</span>
            </a>
            <a href="https://rust-learn-app.pages.dev/" className="group block bg-gray-900 border border-gray-800 hover:border-orange-500/50 rounded-xl p-5 text-center transition-colors">
              <span className="text-3xl mb-2 block">🦀</span>
              <span className="text-sm font-semibold text-gray-200 group-hover:text-orange-400 transition-colors">Rust</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
