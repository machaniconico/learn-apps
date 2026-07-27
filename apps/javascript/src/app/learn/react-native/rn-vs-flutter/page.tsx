import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { REACT_NATIVE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "Flutterの描画方式として正しいものはどれ？",
    options: [
      "Dartで書かれたUIを、独自の描画エンジン（Skia/Impeller）でピクセル単位に自前で描画する",
      "各OSのネイティブUIコンポーネントをそのまま利用する",
      "HTMLをWebViewでレンダリングする",
      "JavaScriptエンジン上でネイティブUIを操作する",
    ],
    answer: 0,
    explanation: "FlutterはSkia（新しいプロジェクトではImpeller）という描画エンジンを使い、ネイティブUIコンポーネントに頼らず全てのピクセルを自前で描画します。React Nativeとは対照的なアプローチです。",
  },
  {
    question: "既存のWeb（React）エンジニアがモバイル展開する際、React Nativeの方が有利になりやすい理由はどれ？",
    options: [
      "JavaScript/TypeScriptとReactのコンポーネント設計の知識・一部ロジックをそのまま転用できる",
      "Flutterより実行速度が常に速いから",
      "FlutterはiOSに対応していないから",
      "React Nativeはネイティブコードを一切使わないから",
    ],
    answer: 0,
    explanation: "React NativeはJavaScript/TypeScriptとReactの設計パターンを使うため、Webチームが持つスキルセット・場合によってはビジネスロジックの一部を転用しやすいという利点があります。",
  },
  {
    question: "FlutterがReact Nativeと比べて有利とされる点として挙げられるものはどれ？",
    options: [
      "自前描画によりプラットフォーム間の見た目の一貫性を保ちやすい",
      "常にアプリのファイルサイズが小さい",
      "JavaScriptエコシステムをそのまま使える",
      "Web版アプリを一切作れない",
    ],
    answer: 0,
    explanation: "Flutterは全てを自前で描画するため、iOS/Android間でのUIの見た目の一貫性を高く保ちやすいという特徴があります（ネイティブらしさより一貫性を重視する設計）。",
  },
];

export default function RnVsFlutterLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 mb-4">React Native レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">React Native vs Flutter</h1>
        <p className="text-gray-400">選定基準とWebスキル再利用の観点から、クロスプラットフォーム開発の選択肢を比較しよう</p>
      </div>

      {/* 描画方式の違い */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">根本的に異なる描画アプローチ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          React NativeとFlutterはどちらも「1つのコードベースでiOS/Androidアプリを作る」ことを目指していますが、
          実現方法が根本的に異なります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// ========== 描画方式の違い ==========
//
// React Native:
//   JavaScript/TypeScript --> JSブリッジ/JSI --> ネイティブUIコンポーネント
//   （iOSのUIKit/SwiftUI、AndroidのViewをそのまま使う）
//
// Flutter:
//   Dart --> Flutterエンジン（Skia/Impeller）--> 自前で全ピクセルを描画
//   （OSのUI部品は一切使わず、Flutter自身がボタンや文字を描く）`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          React Nativeは「ネイティブらしい見た目・挙動」になりやすく、Flutterは「プラットフォーム間で寸分違わぬ見た目」を実現しやすい、という違いにつながります。
        </p>
      </section>

      {/* 言語とエコシステム */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">言語とエコシステムの違い</h2>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// ========== 比較表 ==========
//
// 項目             | React Native              | Flutter
// ----------------|----------------------------|---------------------------
// 言語              | JavaScript / TypeScript    | Dart
// UI描画            | ネイティブUIコンポーネント    | 自前描画エンジン（Skia/Impeller）
// Webスキルの転用    | 高い（React・JS/TSがそのまま） | 低い（Dartを新たに習得）
// 見た目の一貫性      | プラットフォームらしさが出る   | OS間で統一されたデザイン
// パッケージ管理      | npm（巨大なエコシステム）      | pub.dev
// 開発元             | Meta                       | Google
// Web版展開          | React Native Web（限定的）    | Flutter Web（同一コードで展開しやすい）`}</code>
        </pre>
      </section>

      {/* 選定基準 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">選定基準：どちらを選ぶべきか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          技術的な優劣というより、チームのスキルセットとプロダクトの要件で選ぶのが現実的です。
        </p>
        <ul className="text-gray-300 list-disc list-inside space-y-2">
          <li>
            <strong className="text-cyan-400">React Nativeを選ぶ場面</strong> —
            既存のWeb（React）チームがそのままモバイル展開したい、ロジックの一部をWebとモバイルで共有したい、
            npmエコシステムを活用したいケース
          </li>
          <li>
            <strong className="text-cyan-400">Flutterを選ぶ場面</strong> —
            新規チームでプラットフォーム間の見た目を完全に統一したい、Dartの学習コストを許容できる、
            単一チームでWeb・モバイル・デスクトップまで幅広く展開したいケース
          </li>
        </ul>
        <p className="text-gray-300 leading-relaxed mt-4">
          このコースでReact・TypeScriptを学んできた人にとっては、React Nativeの方が
          <strong className="text-cyan-400">学習コストの再利用効率</strong>が高く、実務投入までの立ち上がりが早いというのが現実的な利点です。
        </p>
      </section>

      {/* クイズ */}
      <section className="mb-10">
        <Quiz questions={quizQuestions} color="cyan" />
      </section>

      {/* まとめ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">まとめ</h2>
        <ul className="text-gray-300 list-disc list-inside space-y-2">
          <li>React Nativeはネイティブコンポーネント、Flutterは自前描画エンジンという根本的な違いがある</li>
          <li>React NativeはJS/TypeScript、FlutterはDartを使用する</li>
          <li>Webからの移行しやすさではReact Native、見た目の統一性ではFlutterが優位になりやすい</li>
          <li>選定は技術優劣よりチームのスキルセットと要件に基づいて判断する</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="react-native" lessonId="rn-vs-flutter" color="cyan" />
      <LessonNav lessons={REACT_NATIVE_LESSONS} currentId="rn-vs-flutter" basePath="/learn/react-native" color="cyan" />
    </div>
  );
}
