import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { VUE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "Composition APIが解決しようとした、Options APIの課題はどれ？",
    options: [
      "関連するロジックがdata・methods・computedなどオプションごとに分散してしまう問題",
      "テンプレートが使えなくなる問題",
      "TypeScriptが使えなくなる問題",
      "コンポーネントが作れなくなる問題",
    ],
    answer: 0,
    explanation: "Options APIでは1つの機能に関するコードが data・methods・computed に分散しがちでした。Composition APIは関数単位でロジックをまとめられます。",
  },
  {
    question: "慣習として、composable関数の名前の付け方はどれ？",
    options: ["camelCaseの動詞で始める", "useから始める", "PascalCaseにする", "アンダースコアで始める"],
    answer: 1,
    explanation: "composableは useCounter や useFetch のように use から始める命名が慣習です（Reactのカスタムフックと同じ考え方）。",
  },
  {
    question: "composable関数の中でrefやonMountedなどを呼び出せる理由として正しいものはどれ？",
    options: [
      "composableは普通のJavaScript関数として呼ばれるだけで、内部でVueのComposition API関数を呼べるから",
      "composableは特殊な構文でコンパイルされるから",
      "composableはクラスとして実装する必要があるから",
      "composableはslotの一種だから",
    ],
    answer: 0,
    explanation: "composableは単なる関数で、その中でref()やonMounted()などのComposition API関数を呼び出せます。呼び出し元のコンポーネントのライフサイクルに紐づきます。",
  },
];

export default function CompositionApiLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400 mb-4">Vue レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Composition API</h1>
        <p className="text-gray-400">setup構文と、ロジックを再利用可能にするcomposableの切り出し方を学ぼう</p>
      </div>

      {/* Options APIとの違い */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Options APIからComposition APIへ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Vue 2まで主流だった<strong className="text-green-400">Options API</strong>は、<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">data</code>、
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">methods</code>、<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">computed</code>という
          「種類」ごとにコードを書きます。Vue 3で導入された<strong className="text-green-400">Composition API</strong>は、
          「機能」単位でロジックをまとめて書けるようにしたものです。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// Options API（Vue 2スタイル、Vue 3でも使用可能）
export default {
  data() {
    return { count: 0 };
  },
  computed: {
    doubled() {
      return this.count * 2;
    },
  },
  methods: {
    increment() {
      this.count++;
    },
  },
};

// Composition API（<script setup>）
// <script setup>
// import { ref, computed } from "vue";
//
// const count = ref(0);
// const doubled = computed(() => count.value * 2);
// function increment() {
//   count.value++;
// }
// </script>`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          機能ごとの記述量はほぼ同じですが、機能が増えたときに「1つの関心事に関するコードがまとまる」のがComposition APIの利点です。
        </p>
      </section>

      {/* script setup */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">&lt;script setup&gt; 構文</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;script setup&gt;</code>は、Composition APIをさらに簡潔に書くためのコンパイル時の糖衣構文です。
          トップレベルで宣言した変数・関数は自動的にテンプレートへ公開されます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`<script setup lang="ts">
import { ref, onMounted } from "vue";

// トップレベルの変数・関数はテンプレートに自動で公開される
const count = ref(0);

function increment() {
  count.value++;
}

// ライフサイクルフック
onMounted(() => {
  console.log("コンポーネントがマウントされました");
});
</script>

<template>
  <button @click="increment">カウント: {{ count }}</button>
</template>`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          従来の<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">setup()</code>関数では
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">return {"{"} count, increment {"}"}</code>のように明示的に公開する必要がありましたが、
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;script setup&gt;</code>ではその手間がありません。
        </p>
      </section>

      {/* composable */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">composableでロジックを再利用する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Composition APIの真価は、状態とロジックを<strong className="text-green-400">composable</strong>という関数に切り出し、
          複数のコンポーネントで再利用できる点にあります。Reactのカスタムフックと非常によく似た考え方です。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// ① composables/useCounter.ts
import { ref, computed } from "vue";

export function useCounter(initial = 0) {
  const count = ref(initial);
  const doubled = computed(() => count.value * 2);

  function increment(step = 1) {
    count.value += step;
  }
  function reset() {
    count.value = initial;
  }

  return { count, doubled, increment, reset };
}`}</code>
        </pre>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`<!-- ② CounterWidget.vue: composableを利用する側 -->
<script setup>
import { useCounter } from "@/composables/useCounter";

// 複数のコンポーネントで同じロジックを使い回せる
const { count, doubled, increment, reset } = useCounter(10);
</script>

<template>
  <div>
    <p>カウント: {{ count }}（2倍: {{ doubled }}）</p>
    <button @click="increment()">+1</button>
    <button @click="reset">リセット</button>
  </div>
</template>`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          composableはVueの特別な構文ではなく<strong className="text-green-400">普通の関数</strong>です。
          その中でref・computed・ライフサイクルフックなどを組み合わせて、テストしやすい単位でロジックをまとめられます。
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
          <li>Composition APIは「種類」ではなく「機能」単位でロジックをまとめる</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;script setup&gt;</code>はComposition APIをさらに簡潔にする構文</li>
          <li>composableは<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">use</code>で始まる普通の関数で、複数コンポーネント間でロジックを共有できる</li>
          <li>Reactのカスタムフックと発想が近く、状態とロジックをテスト可能な単位に切り出せる</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="vue" lessonId="composition-api" color="green" />
      <LessonNav lessons={VUE_LESSONS} currentId="composition-api" basePath="/learn/vue" color="green" />
    </div>
  );
}
