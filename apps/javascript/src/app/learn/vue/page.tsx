import { DifficultyBadge } from "@/components/difficulty-badge";
import { LessonList } from "@/components/lesson-list";
import { ProgressBar } from "@/components/progress-bar";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { VUE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "Vueのコンポーネントを1ファイルにテンプレート・スクリプト・スタイルとしてまとめる形式を何と呼ぶ？",
    options: ["JSX", "SFC（単一ファイルコンポーネント）", "MDX", "TSX"],
    answer: 1,
    explanation: "SFC（Single File Component）は .vue ファイルに <template>、<script>、<style> をまとめて書く形式です。",
  },
  {
    question: "Vue 3のリアクティビティシステムの内部実装として使われているJavaScriptの機能はどれ？",
    options: ["Object.defineProperty のみ", "Proxy", "WeakMap のみ", "Reflect.construct"],
    answer: 1,
    explanation: "Vue 3はES2015の Proxy を使ってオブジェクト全体のプロパティアクセス・変更を検知します（Vue 2はObject.definePropertyベースでした）。",
  },
  {
    question: "プリミティブな値（数値や文字列）をリアクティブにするために使うAPIはどれ？",
    options: ["reactive", "ref", "computed", "toRef"],
    answer: 1,
    explanation: "ref() はプリミティブ値を .value 経由でリアクティブにします。オブジェクトには reactive() を使います。",
  },
  {
    question: "親コンポーネントから子コンポーネントへデータを渡す仕組みはどれ？",
    options: ["emit", "props", "provide/inject のみ", "slot のみ"],
    answer: 1,
    explanation: "props は親から子への一方向のデータフローです。子から親へは emit でイベントを発火します。",
  },
  {
    question: "Composition APIで <script setup> を使う主な利点はどれ？",
    options: [
      "returnで公開する変数を書かなくてよい",
      "TypeScriptが使えなくなる",
      "リアクティビティが不要になる",
      "テンプレートが書けなくなる",
    ],
    answer: 0,
    explanation: "<script setup> ではトップレベルの変数・関数が自動的にテンプレートへ公開されるため、returnによる明示的な公開が不要になります。",
  },
  {
    question: "Nuxtが提供する主な機能はどれ？",
    options: [
      "ファイルベースルーティングとSSR/SSGのサポート",
      "CSSプリプロセッサの代替",
      "Vue自体のリアクティビティ実装",
      "npmパッケージマネージャの代替",
    ],
    answer: 0,
    explanation: "NuxtはVueのメタフレームワークで、ファイルベースルーティング、SSR/SSG、データ取得の統一APIなどを提供します（Next.jsのVue版に近い立ち位置）。",
  },
  {
    question: "Vueの公式状態管理ライブラリはどれ？",
    options: ["Redux", "Vuex（新規プロジェクトではPiniaが推奨）", "Zustand", "MobX"],
    answer: 1,
    explanation: "VuexはVueの初期からの公式状態管理ライブラリですが、現在はよりシンプルなAPIを持つPiniaが公式推奨になっています。",
  },
  {
    question: "ReactとVueの設計思想の違いとしてよく挙げられるものはどれ？",
    options: [
      "Vueはテンプレート構文＋リアクティブなオブジェクトを中心に据え、Reactは関数の再実行と仮想DOM差分を中心に据える",
      "Vueは仮想DOMを一切使わない",
      "ReactはJSXを使用できない",
      "VueはTypeScriptに対応していない",
    ],
    answer: 0,
    explanation: "Vueはテンプレート＋リアクティブなデータ変更検知（きめ細かい依存追跡）、Reactは関数コンポーネントの再実行と差分計算（Virtual DOM）というアプローチの違いがあります。",
  },
];

export default function VueLearnPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-green-400 mb-2">Vue入門</h1>
        <DifficultyBadge difficulty="beginner" />
        <p className="text-gray-400">親しみやすいテンプレート構文とリアクティビティで、宣言的なUIを構築しよう</p>
      </div>

      <ProgressBar categoryId="vue" totalLessons={6} color="green" />

      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4">全6レッスン</h2>
        <LessonList lessons={VUE_LESSONS} basePath="/learn/vue" color="green" />
      </section>

      {/* Vueとは */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Vueとは？</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-green-400">Vue</strong>（Vue.js）は、Evan Youが開発したプログレッシブJavaScriptフレームワークです。
          「プログレッシブ（漸進的）」という言葉の通り、既存のHTMLページに1タグ追加するだけの小さな導入から、
          Nuxtを使った大規模SPA・SSRアプリケーションまで、段階的にスケールできる設計になっています。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          HTMLに近い<strong className="text-green-400">テンプレート構文</strong>と、値の変更を自動検知する
          <strong className="text-green-400">リアクティビティシステム</strong>が特徴で、Reactに比べて学習コストが低いとよく言われます。
          このコースではVue 3（Composition API）とNuxtを前提に学びます。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128221;</div>
            <h3 className="font-semibold text-white mb-1">直感的なテンプレート</h3>
            <p className="text-sm text-gray-400">HTMLに近い構文でディレクティブを使ってロジックを埋め込む</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9889;</div>
            <h3 className="font-semibold text-white mb-1">きめ細かいリアクティビティ</h3>
            <p className="text-sm text-gray-400">Proxyベースで、変更されたデータに依存する部分だけ更新</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#127760;</div>
            <h3 className="font-semibold text-white mb-1">Nuxtエコシステム</h3>
            <p className="text-sm text-gray-400">SSR/SSG、ファイルベースルーティングを標準サポート</p>
          </div>
        </div>
      </section>

      {/* Vueの基本概念 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Vueの基本概念</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Vueを学ぶ前に、主要な概念を押さえましょう。
        </p>
        <ul className="text-gray-300 list-disc list-inside space-y-2">
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">SFC</code> — テンプレート・スクリプト・スタイルを1ファイルにまとめる単位</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">ref / reactive</code> — 値をリアクティブにする2つの基本API</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">Composition API</code> — ロジックを関数単位で組み立てる書き方</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">props / emit</code> — 親子コンポーネント間のデータのやり取り</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">Nuxt</code> — SSR/SSGやルーティングを提供するVueのメタフレームワーク</li>
        </ul>
      </section>

      {/* 最初のVueコンポーネント */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">最初のVueコンポーネント</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Vueでは、単一ファイルコンポーネント（.vue）で見た目とロジックをまとめて記述します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`<!-- App.vue -->
<script setup>
import { ref } from "vue";

const message = ref("こんにちは、Vue！");
</script>

<template>
  <div>
    <h1>{{ message }}</h1>
    <p>はじめてのVueコンポーネントです。</p>
  </div>
</template>`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          各レッスンで、この基本構造の上にリアクティビティ・コンポーネント連携・Nuxtの知識を積み上げていきます。
        </p>
      </section>

      {/* クイズ */}
      <section className="mb-10">
        <Quiz questions={quizQuestions} color="green" />
      </section>
    </div>
  );
}
