import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { REACT_NATIVE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "React Nativeが最終的にレンダリングするものはどれ？",
    options: [
      "各プラットフォームのネイティブUIコンポーネント",
      "WebViewの中のHTML",
      "Canvasに描画されたピクセル画像",
      "PDFファイル",
    ],
    answer: 0,
    explanation: "React NativeはWebViewではなく、iOSのUIKit/SwiftUIやAndroidのViewといった各プラットフォームのネイティブUIコンポーネントにマッピングされて描画されます。",
  },
  {
    question: "React NativeのNew Architectureに含まれる仕組みはどれ？",
    options: [
      "Fabric（新しいレンダラー）とTurboModules（新しいネイティブモジュール機構）",
      "Reduxの内蔵",
      "CSSのフルサポート",
      "サーバーサイドレンダリング専用エンジン",
    ],
    answer: 0,
    explanation: "New Architectureの中心はFabric（レンダラー）とTurboModules（ネイティブモジュール呼び出し）で、JSとネイティブ間の通信をより効率化します。",
  },
  {
    question: "Web開発でいう<div>に最も近いReact Nativeのコンポーネントはどれ？",
    options: ["<Text>", "<View>", "<Image>", "<ScrollView>"],
    answer: 1,
    explanation: "<View>はレイアウトのためのコンテナで、Web開発の<div>に相当します。テキストは<Text>で囲む必要がある点が特徴です。",
  },
  {
    question: "React Nativeのスタイリングで使われる主なレイアウトモデルはどれ？",
    options: ["CSS Grid", "Flexbox（デフォルトでflexDirection: columnが基本）", "テーブルレイアウト", "float"],
    answer: 1,
    explanation: "React NativeはFlexboxベースのレイアウトを採用しており、Webと異なりデフォルトのflexDirectionはcolumn（縦並び）です。",
  },
  {
    question: "画面遷移の管理によく使われるライブラリはどれ？",
    options: ["React Router", "React Navigation", "Vue Router", "TanStack Router"],
    answer: 1,
    explanation: "React NavigationはReact Nativeで最も広く使われる画面遷移ライブラリで、Stack・Tab・Drawerなど複数のナビゲーションパターンを提供します。",
  },
  {
    question: "Expoの位置づけとして正しいものはどれ？",
    options: [
      "React Native開発を効率化するツールチェーン・SDK群（ビルドサービスやOTA更新なども提供）",
      "React Nativeを置き換える別のフレームワーク",
      "iOS専用の開発ツール",
      "Web専用のバンドラー",
    ],
    answer: 0,
    explanation: "ExpoはReact Native開発を効率化するツールチェーンで、カメラや位置情報などのネイティブ機能をSDKとして提供し、ビルド・配布・OTA更新も支援します。",
  },
  {
    question: "React NativeとFlutterの実装アプローチの違いとして正しいものはどれ？",
    options: [
      "React NativeはJavaScript+ネイティブUIコンポーネント、FlutterはDart+独自レンダリングエンジンで描画",
      "両方ともHTMLをレンダリングする",
      "FlutterはJavaScriptで書く",
      "React NativeはDartで書く",
    ],
    answer: 0,
    explanation: "React NativeはJavaScript/TypeScriptでネイティブUIコンポーネントを操作し、FlutterはDart言語で自前の描画エンジン（Skia/Impeller）を使って全てを描画します。",
  },
  {
    question: "既存のWeb（React）チームがモバイルアプリを作る際、React Nativeを選ぶ主な利点はどれ？",
    options: [
      "JavaScript/TypeScriptとReactのコンポーネント設計の知識をそのまま活かせる",
      "CSSを一切使わなくてよくなる",
      "サーバーが不要になる",
      "デザインの知識が不要になる",
    ],
    answer: 0,
    explanation: "React Nativeの大きな利点は、Web開発で培ったJavaScript/TypeScriptやReactのコンポーネント指向の知識をモバイル開発に転用できる点です。",
  },
];

export default function ReactNativeLearnPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-cyan-400 mb-2">React Native入門</h1>
        <DifficultyBadge difficulty="intermediate" />
        <p className="text-gray-400">JavaScript/TypeScriptの知識でiOS・Androidのネイティブアプリを作ろう</p>
      </div>

      <ProgressBar categoryId="react-native" totalLessons={6} color="cyan" />

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={REACT_NATIVE_LESSONS} basePath="/learn/react-native" color="cyan" />
      </section>

      {/* React Nativeとは */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">React Nativeとは？</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-cyan-400">React Native</strong>は、Metaが開発したモバイルアプリ開発フレームワークです。
          JavaScript/TypeScriptとReactのコンポーネントモデルを使いながら、iOS・Android両方の
          <strong className="text-cyan-400">ネイティブUIコンポーネント</strong>にレンダリングされる点が最大の特徴です。
          WebViewでHTMLを表示しているわけではなく、実際のプラットフォームのUI部品が使われます。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          現在のReact Nativeは<strong className="text-cyan-400">New Architecture</strong>（Fabric + TurboModules）がデフォルトで有効になっており、
          JavaScriptとネイティブコードの間の通信がより高速・型安全になっています。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128241;</div>
            <h3 className="font-semibold text-white mb-1">真のネイティブUI</h3>
            <p className="text-sm text-gray-400">各OSのネイティブコンポーネントを描画し、見た目も操作感もネイティブアプリ</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9989;</div>
            <h3 className="font-semibold text-white mb-1">Webスキルの転用</h3>
            <p className="text-sm text-gray-400">React・JavaScript/TypeScriptの知識をそのままモバイル開発に活かせる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128736;</div>
            <h3 className="font-semibold text-white mb-1">Expoエコシステム</h3>
            <p className="text-sm text-gray-400">カメラ・位置情報などのネイティブ機能をSDKとして手軽に利用</p>
          </div>
        </div>
      </section>

      {/* 基本概念 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">React Nativeの基本概念</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          React Nativeを学ぶ前に、主要な概念を押さえましょう。
        </p>
        <ul className="text-gray-300 list-disc list-inside space-y-2">
          <li><code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">View / Text</code> — Webの&lt;div&gt;・&lt;span&gt;に相当する基本コンポーネント</li>
          <li><code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">StyleSheet</code> — CSSに似たJavaScriptオブジェクトでスタイルを定義</li>
          <li><code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">React Navigation</code> — 画面遷移を管理する定番ライブラリ</li>
          <li><code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">Expo</code> — 開発・ビルド・ネイティブ機能アクセスを簡略化するツールチェーン</li>
          <li><code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">New Architecture</code> — Fabric（レンダラー）とTurboModulesによる新しい基盤</li>
        </ul>
      </section>

      {/* 最初のReact Nativeコード */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">最初のReact Nativeコンポーネント</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Reactのコンポーネントの書き方はほぼそのまま、使うタグだけがネイティブ向けに変わります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`import { View, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>こんにちは、React Native！</Text>
      <Text style={styles.subtitle}>はじめてのモバイルアプリです。</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    color: "gray",
  },
});`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;div&gt;</code>の代わりに
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;View&gt;</code>、
          文字列は必ず<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;Text&gt;</code>で囲む必要がある点がWeb開発との違いです。
        </p>
      </section>

      {/* クイズ */}
      <section className="mb-10">
        <Quiz questions={quizQuestions} color="cyan" />
      </section>
    </div>
  );
}
