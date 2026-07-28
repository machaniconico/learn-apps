import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { VUE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "Vueの公式ルーティングライブラリはどれ？",
    options: ["React Router", "Vue Router", "TanStack Router", "Nuxt Router"],
    answer: 1,
    explanation: "Vue RouterはVue公式のルーティングライブラリです（Nuxtを使う場合はNuxtのファイルベースルーティングが代わりを担います）。",
  },
  {
    question: "Piniaの特徴として正しいものはどれ？",
    options: [
      "mutationの概念がなく、actionから直接stateを変更できるシンプルなAPI",
      "Reduxと完全に同じAPI",
      "TypeScriptと組み合わせられない",
      "Composition APIでは使用できない",
    ],
    answer: 0,
    explanation: "Piniaは旧Vuexと違いmutationが廃止され、actionの中で直接stateを変更できるシンプルなAPIです。TypeScriptとの相性も良好です。",
  },
  {
    question: "既存の開発チームがReactの経験しかない場合の判断材料として適切なものはどれ？",
    options: [
      "学習コストとチームの慣れを考慮し、Reactの経験が活きるならReactを選ぶのも合理的な判断",
      "常にVueを選ぶべきである",
      "常にReactを選ぶべきである",
      "技術選定にチームのスキルセットは関係ない",
    ],
    answer: 0,
    explanation: "技術選定では技術的な優劣だけでなく、チームの経験・採用のしやすさ・既存資産との親和性も重要な判断材料です。",
  },
];

export default function VueEcosystemLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400 mb-4">Vue レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Vueのエコシステム</h1>
        <p className="text-gray-400">Pinia、Vue Router、そしてReactとの使い分けの基準を学ぼう</p>
      </div>

      {/* Vue Router */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Vue Router</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Nuxtを使わずVue単体でSPAを構築する場合、公式の<strong className="text-green-400">Vue Router</strong>でルーティングを設定します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// router/index.ts
import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import UserView from "../views/UserView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: HomeView },
    { path: "/users/:id", component: UserView, props: true },
  ],
});

export default router;

// UserView.vue
// <script setup>
// defineProps<{ id: string }>(); // props: true で route.params が props になる
// </script>`}</code>
        </pre>
      </section>

      {/* Pinia */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Pinia — Vueの状態管理ライブラリ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-green-400">Pinia</strong>は現在のVue公式推奨の状態管理ライブラリです。
          旧来のVuexにあった「mutation」の概念が廃止され、よりシンプルなAPIになっています。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// stores/counter.ts
import { defineStore } from "pinia";
import { ref, computed } from "vue";

// Composition API スタイルのストア定義
export const useCounterStore = defineStore("counter", () => {
  const count = ref(0);
  const doubled = computed(() => count.value * 2);

  function increment() {
    count.value++; // mutationを経由せず直接変更できる
  }

  return { count, doubled, increment };
});`}</code>
        </pre>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`<!-- CounterWidget.vue: ストアを使う側 -->
<script setup>
import { useCounterStore } from "@/stores/counter";
import { storeToRefs } from "pinia";

const store = useCounterStore();
// リアクティビティを保ったまま値を分割代入するには storeToRefs を使う
const { count, doubled } = storeToRefs(store);
</script>

<template>
  <p>{{ count }}（2倍: {{ doubled }}）</p>
  <button @click="store.increment">+1</button>
</template>`}</code>
        </pre>
      </section>

      {/* Reactとの使い分け */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Reactとの使い分け</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          どちらも本番運用に耐える成熟したフレームワークです。技術的な優劣よりも、状況に応じた判断が重要です。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// ========== 選定の目安 ==========
//
// 項目            | Vue                     | React
// ---------------|--------------------------|---------------------------
// 学習コスト       | 低い（HTMLに近い）        | JSXの発想に慣れが必要
// 記法の自由度     | ディレクティブで規約寄り    | JavaScriptの表現力を活かせる
// 状態管理         | Pinia（シンプル）          | Redux Toolkit / Zustand 等
// メタフレームワーク | Nuxt                     | Next.js
// モバイル展開      | NativeScript-Vue 等（少数派）| React Native（主流）
// エコシステム規模  | 中規模                    | 非常に大きい
//
// Vueを選ぶ場面：
// - チームにHTML/CSSが得意なメンバーが多い
// - 学習コストを抑えて素早く立ち上げたい
// - 日本語圏を含むアジア圏での採用実績・情報量を重視する
//
// Reactを選ぶ場面：
// - React Nativeでモバイルアプリも展開する計画がある
// - 大規模なエコシステム・求人市場の広さを重視する
// - JavaScriptそのものの表現力でUIを組み立てたい`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          このコースでReactも学んでいれば、両方の設計思想を比較できる強みになります。実務では「どちらが優れているか」より
          「そのプロジェクト・チームにどちらが合うか」で選ばれることがほとんどです。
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
          <li>Vue Routerは単体SPA向けの公式ルーティングライブラリ（NuxtはこれをNuxt自身の仕組みに内包）</li>
          <li>Piniaは現在のVue公式推奨の状態管理ライブラリで、mutationがなくシンプル</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">storeToRefs</code>でリアクティビティを保ったままストアの値を分割代入できる</li>
          <li>VueとReactの選定は技術的優劣よりチーム・要件との相性で判断する</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="vue" lessonId="vue-ecosystem" color="green" />
      <LessonNav lessons={VUE_LESSONS} currentId="vue-ecosystem" basePath="/learn/vue" color="green" />
    </div>
  );
}
