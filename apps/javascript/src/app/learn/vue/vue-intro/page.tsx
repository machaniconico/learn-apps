import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { VUE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "Vueのテンプレートでテキストを埋め込むために使う構文はどれ？",
    options: ["{式}", "{{ 式 }}", "${式}", "<%= 式 %>"],
    answer: 1,
    explanation: "Vueのテンプレートでは二重波括弧 {{ }}（マスタッシュ構文）でJavaScriptの式を埋め込みます。",
  },
  {
    question: "属性に対して動的な値をバインドするために使うディレクティブはどれ？",
    options: ["v-bind（省略形は :）", "v-model のみ", "v-text のみ", "v-on"],
    answer: 0,
    explanation: "v-bind（省略形 :）は属性やpropsに動的な値をバインドします。v-onはイベント、v-modelは双方向バインディング用です。",
  },
  {
    question: "SFC（単一ファイルコンポーネント）に含まれない部分はどれ？",
    options: ["<template>", "<script>", "<style>", "<router>"],
    answer: 3,
    explanation: "SFCは <template>（見た目）、<script>（ロジック）、<style>（スタイル）の3ブロックで構成されます。<router>というブロックはありません。",
  },
];

export default function VueIntroLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400 mb-4">Vue レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Vueの基本とSFC</h1>
        <p className="text-gray-400">単一ファイルコンポーネントとテンプレート構文を理解しよう</p>
      </div>

      {/* SFCとは */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">SFC（単一ファイルコンポーネント）とは？</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Vueのコンポーネントは、<strong className="text-green-400">.vue</strong> という拡張子のファイルに、
          見た目（テンプレート）・ロジック（スクリプト）・スタイルの3つを1ファイルにまとめて書きます。
          これを<strong className="text-green-400">SFC（Single File Component）</strong>と呼びます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`<!-- Greeting.vue -->
<script setup>
import { ref } from "vue";

const name = ref("太郎");
</script>

<template>
  <div class="greeting">
    <h1>こんにちは、{{ name }}さん！</h1>
  </div>
</template>

<style scoped>
.greeting {
  color: #42b883; /* Vueのブランドカラー */
}
</style>`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;style scoped&gt;</code> を使うと、
          そのコンポーネント内だけにスタイルが適用され、他のコンポーネントに影響しません。
        </p>
      </section>

      {/* テンプレート構文 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">テンプレートの基本構文</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Vueのテンプレートは、ほぼ通常のHTMLです。そこに<strong className="text-green-400">マスタッシュ構文</strong>や
          <strong className="text-green-400">ディレクティブ</strong>（<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">v-</code>で始まる特殊属性）を加えることで動的な表現ができます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`<script setup>
import { ref } from "vue";

const items = ["りんご", "バナナ", "みかん"];
const isLoggedIn = ref(true);
const linkUrl = ref("https://example.com");
</script>

<template>
  <div>
    <!-- テキスト埋め込み -->
    <p>{{ items.length }} 種類のフルーツがあります</p>

    <!-- v-if / v-else による条件分岐 -->
    <p v-if="isLoggedIn">ようこそ！</p>
    <p v-else>ログインしてください</p>

    <!-- v-for によるリスト表示 -->
    <ul>
      <li v-for="item in items" :key="item">{{ item }}</li>
    </ul>

    <!-- v-bind（:）で属性をバインド -->
    <a :href="linkUrl">リンク</a>

    <!-- v-on（@）でイベントをバインド -->
    <button @click="isLoggedIn = !isLoggedIn">切り替え</button>
  </div>
</template>`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">v-bind:href</code> は
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">:href</code>、
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">v-on:click</code> は
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">@click</code> と省略記法で書くのが一般的です。
        </p>
      </section>

      {/* Reactとの違い */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">JSXとの見た目の違い</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Reactを学んだ人がまず驚くのは、Vueのテンプレートが<strong className="text-green-400">通常のHTMLにかなり近い</strong>点です。
          JSXのように「JavaScriptの中にHTMLを埋め込む」のではなく、「HTMLの中にディレクティブでロジックを埋め込む」発想です。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// React（JSX）の条件付きレンダリング
function Greeting({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? <p>ようこそ！</p> : <p>ログインしてください</p>}
    </div>
  );
}

// Vue（テンプレート）の条件付きレンダリング
// <template>
//   <div>
//     <p v-if="isLoggedIn">ようこそ！</p>
//     <p v-else>ログインしてください</p>
//   </div>
// </template>`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          どちらが優れているというより、「JavaScriptの表現力を活かす（React）」か「HTMLに近い読みやすさを重視する（Vue）」かという設計思想の違いです。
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
          <li>SFC（.vueファイル）は<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;template&gt;</code>・<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;script&gt;</code>・<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;style&gt;</code>で構成される</li>
          <li>マスタッシュ構文 <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">{"{{ }}"}</code> でテキストを埋め込む</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">v-if</code>、<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">v-for</code> などのディレクティブでロジックを表現する</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">:</code>（v-bind）と<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">@</code>（v-on）は省略記法として広く使われる</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="vue" lessonId="vue-intro" color="green" />
      <LessonNav lessons={VUE_LESSONS} currentId="vue-intro" basePath="/learn/vue" color="green" />
    </div>
  );
}
