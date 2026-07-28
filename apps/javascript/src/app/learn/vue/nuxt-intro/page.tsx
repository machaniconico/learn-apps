import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { VUE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "NuxtとVueの関係を正しく表しているのはどれ？",
    options: [
      "NuxtはVueとは無関係の別のフレームワーク",
      "Nuxtは、Vueの上にルーティングやSSR/SSGを載せたメタフレームワーク",
      "NuxtはVueを置き換えるものである",
      "NuxtはVueのテスティングライブラリである",
    ],
    answer: 1,
    explanation: "NuxtはVueをベースに、ファイルベースルーティングやSSR/SSGなどアプリ構築に必要な機能を統合したメタフレームワークです（Vueに対するNext.jsのような立ち位置）。",
  },
  {
    question: "Nuxtのファイルベースルーティングで、pages/users/[id].vue が対応するURLパターンはどれ？",
    options: ["/users/id", "/users/[id]", "/users/:id 形式の動的ルート（例: /users/123）", "/pages/users/id"],
    answer: 2,
    explanation: "角括弧で囲まれたファイル名は動的ルートパラメータになり、pages/users/[id].vue は /users/123 のようなURLにマッチします。",
  },
  {
    question: "NuxtでSSR（サーバーサイドレンダリング）を使う利点として適切なものはどれ？",
    options: [
      "初回表示の高速化とSEOの向上",
      "クライアント側のJavaScriptが完全に不要になる",
      "ビルドが不要になる",
      "常にCSRより低速になる",
    ],
    answer: 0,
    explanation: "SSRはサーバー側でHTMLを生成してから返すため、初回表示が速くなりSEOにも有利です。ハイドレーション後はクライアント側でもインタラクティブに動作します。",
  },
];

export default function NuxtIntroLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400 mb-4">Vue レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Nuxtの役割</h1>
        <p className="text-gray-400">SSR、SSG、ファイルベースルーティングを提供するVueのメタフレームワーク</p>
      </div>

      {/* Nuxtとは */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Nuxtとは？</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Vue単体はUIライブラリであり、ルーティングやサーバーサイドレンダリングは含まれていません。
          <strong className="text-green-400">Nuxt</strong>（Nuxt 3以降）は、Vueの上にこれらの機能を統合した
          「メタフレームワーク」です。React陣営における<strong className="text-green-400">Next.js</strong>に近い立ち位置だと考えると理解しやすいでしょう。
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#128194;</div>
            <h3 className="font-semibold text-white mb-1">ファイルベースルーティング</h3>
            <p className="text-sm text-gray-400">pages/ 配下のファイル構造がそのままURLになる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#127760;</div>
            <h3 className="font-semibold text-white mb-1">SSR / SSG</h3>
            <p className="text-sm text-gray-400">サーバーサイドレンダリングと静的サイト生成を標準サポート</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <div className="text-2xl mb-2">&#9881;</div>
            <h3 className="font-semibold text-white mb-1">自動インポート</h3>
            <p className="text-sm text-gray-400">composablesやコンポーネントをimport文なしで使える</p>
          </div>
        </div>
      </section>

      {/* ファイルベースルーティング */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ファイルベースルーティング</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Nuxtでは<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">pages/</code>ディレクトリの構造がそのままルーティングになります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`pages/
├── index.vue           → GET /
├── about.vue            → GET /about
├── users/
│   ├── index.vue        → GET /users
│   └── [id].vue         → GET /users/123（動的ルート）
└── blog/
    └── [...slug].vue     → GET /blog/2024/07/hello（キャッチオールルート）`}</code>
        </pre>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`<!-- pages/users/[id].vue -->
<script setup>
const route = useRoute(); // Nuxtが自動インポートしてくれる
const userId = route.params.id;

// サーバー・クライアント両方で動くデータ取得コンポーザブル
const { data: user } = await useFetch(\`/api/users/\${userId}\`);
</script>

<template>
  <div>
    <h1>{{ user?.name }}</h1>
  </div>
</template>`}</code>
        </pre>
      </section>

      {/* レンダリングモード */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">SSR・SSG・SPAの使い分け</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Nuxtは1つの設定でレンダリング戦略を切り替えられます。ページやサイトの性質に応じて選びましょう。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// nuxt.config.ts
export default defineNuxtConfig({
  // ssr: true（デフォルト）— リクエストごとにサーバーでHTMLを生成
  // ssr: false            — SPAとして動作（初回はほぼ空のHTML）
  ssr: true,

  nitro: {
    prerender: {
      // ビルド時にHTMLを事前生成（SSG）したいルートを指定
      routes: ["/", "/about"],
    },
  },

  // ルート単位でもレンダリングモードを制御できる
  routeRules: {
    "/dashboard/**": { ssr: false }, // 管理画面配下だけSPA的に動作させる
  },
});`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          初回表示速度とSEOを重視するなら<strong className="text-green-400">SSR</strong>や<strong className="text-green-400">SSG</strong>、
          管理画面のようにSEOが不要でインタラクティブ性を重視するなら<strong className="text-green-400">SPA</strong>が向いています。
        </p>
      </section>

      {/* クイズ */}
      <section className="mb-10">
        <Quiz questions={quizQuestions} color="green" />
      </section>

      {/* まとめ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">まとめ</h2>
        <ul className="text-gray-300 list-disc list-inside space-y-2">
          <li>NuxtはVueの上にルーティング・SSR/SSGを載せたメタフレームワーク（Next.jsのVue版）</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">pages/</code>ディレクトリの構造がそのままURLになる</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">[id].vue</code>で動的ルート、<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">[...slug].vue</code>でキャッチオールルートを表現</li>
          <li>SSR・SSG・SPAをページ単位・サイト単位で使い分けられる</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="vue" lessonId="nuxt-intro" color="green" />
      <LessonNav lessons={VUE_LESSONS} currentId="nuxt-intro" basePath="/learn/vue" color="green" />
    </div>
  );
}
