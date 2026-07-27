import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { REACT_NATIVE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "React Nativeの「ブリッジ」問題を解決するために導入されたNew Architectureの構成要素はどれ？",
    options: ["Fabric と TurboModules", "Redux と Saga", "Webpack と Babel", "Suspense と useTransition"],
    answer: 0,
    explanation: "旧アーキテクチャは非同期の「ブリッジ」でJSとネイティブ間の通信をJSON経由で行っていましたが、New ArchitectureはFabric（レンダラー）とTurboModulesで直接的・同期的な通信を可能にしました。",
  },
  {
    question: "JSI（JavaScript Interface）の役割として正しいものはどれ？",
    options: [
      "JavaScriptとネイティブコード（C++）が直接オブジェクトをやり取りできるようにする軽量なインターフェース",
      "JavaScriptをコンパイルするツール",
      "CSSをネイティブスタイルに変換するツール",
      "React NativeのUIコンポーネント集",
    ],
    answer: 0,
    explanation: "JSIはNew Architectureの基盤で、JSエンジンとネイティブ（C++）間の直接的な通信を可能にし、従来のブリッジのシリアライズコストを減らします。",
  },
  {
    question: "Expoの「マネージドワークフロー」の特徴として適切なものはどれ？",
    options: [
      "ネイティブのXcode/Android Studioプロジェクトを直接触らずに開発を進められる",
      "JavaScriptを一切使わない",
      "常にネイティブコードを手動でビルドする必要がある",
      "iOSアプリしか作れない",
    ],
    answer: 0,
    explanation: "Expoのマネージドワークフローでは、ネイティブプロジェクトを直接編集せずに、設定ファイルとExpo SDKだけで開発を進められます（必要ならプレーンなReact Nativeプロジェクトに“Prebuild”で書き出すこともできます）。",
  },
];

export default function RnIntroLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 mb-4">React Native レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">React Nativeの仕組み</h1>
        <p className="text-gray-400">New ArchitectureとExpoの位置づけを理解しよう</p>
      </div>

      {/* 仕組みの全体像 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">JavaScriptがネイティブUIを操作する仕組み</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          React Nativeのコードは<strong className="text-cyan-400">JavaScriptエンジン（Hermes）</strong>上で実行されます。
          しかし画面に表示されるのはWebViewではなく、iOSの<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">UIView</code>やAndroidの
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">View</code>そのものです。JS側で組み立てたコンポーネントツリーの指示を、
          ネイティブ側に伝えて実際のネイティブUI部品を生成・更新しています。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// 概念的なイメージ（実際のAPIではなく仕組みの説明）
//
// JavaScript側:              ネイティブ側:
// <View style={...}>    -->  UIView / android.view.View を生成
//   <Text>Hello</Text>  -->  UILabel / TextView にテキストを設定
// </View>
//
// JSで状態が変わって再レンダリングされると、
// 差分だけがネイティブ側のUIツリーに反映される`}</code>
        </pre>
      </section>

      {/* New Architecture */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">New Architecture（Fabric + TurboModules）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          従来のReact Nativeは「ブリッジ」と呼ばれる非同期の橋渡し層でJSとネイティブが通信していましたが、
          JSONへのシリアライズ・デシリアライズがボトルネックになりがちでした。現在デフォルトになっている
          <strong className="text-cyan-400">New Architecture</strong>は、この課題を解決するために設計されています。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// New Architectureの主な構成要素
//
// 1. Fabric（新しいレンダラー）
//    - C++で実装された共通のレンダリングコア
//    - UIツリーの差分計算をより高速に行う
//
// 2. TurboModules（新しいネイティブモジュール機構）
//    - ネイティブ機能（カメラ、位置情報など）をJSから呼び出す仕組み
//    - 必要なモジュールだけを遅延読み込みできる
//
// 3. JSI（JavaScript Interface）
//    - JSエンジンとC++が直接オブジェクト参照をやり取りできる基盤
//    - JSON経由のシリアライズを介さず、同期的な呼び出しも可能に`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          こうした内部実装の違いはアプリコードを書く上で意識することは少ないですが、
          「なぜReact Nativeが高速化されたか」を理解しておくと、パフォーマンス問題の切り分けに役立ちます。
        </p>
      </section>

      {/* Expoの位置づけ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Expoの位置づけ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-cyan-400">Expo</strong>は、React Native開発を効率化するツールチェーンとSDK群です。
          「Expoを使うか、プレーンなReact Nativeを使うか」はよくある悩みですが、実際にはExpoは
          <strong className="text-cyan-400">React Nativeの上に乗る開発体験の改善</strong>であり、対立するものではありません。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// Expoが提供する主な価値
//
// - CLIとテンプレート: npx create-expo-app で数分でプロジェクト開始
// - Expo Go: 実機にネイティブビルドなしでアプリを転送して確認できる
// - Expo SDK: カメラ、位置情報、通知などをクロスプラットフォームAPIとして提供
// - EAS Build/Submit: クラウドでのビルド・ストア申請の自動化
// - EAS Update: JSコード部分だけをストア審査なしで配信（OTA更新）
//
// 独自のネイティブコードを書く必要が出てきても、
// "expo prebuild" でネイティブプロジェクトを書き出して拡張できる`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          学習コースとしては、まずExpoでReact Nativeの基本パターンを学び、必要に応じてネイティブコードへ踏み込むのが現実的な進め方です。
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
          <li>React NativeはJSのコンポーネントツリーを実際のネイティブUI部品にマッピングする</li>
          <li>New ArchitectureはFabric・TurboModules・JSIでJS-ネイティブ間通信を効率化した</li>
          <li>ExpoはReact Nativeの開発体験を改善するツールチェーンで、対立するものではない</li>
          <li>Expo SDKでネイティブ機能を、EAS Buildでビルド・配布を効率化できる</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="react-native" lessonId="rn-intro" color="cyan" />
      <LessonNav lessons={REACT_NATIVE_LESSONS} currentId="rn-intro" basePath="/learn/react-native" color="cyan" />
    </div>
  );
}
