import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { VUE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "propsの流れの説明として正しいものはどれ？",
    options: [
      "親から子への一方向の読み取り専用データフロー",
      "子から親への一方向のデータフロー",
      "親子間で自動的に双方向同期される",
      "propsはコンポーネント間で共有されない",
    ],
    answer: 0,
    explanation: "propsは親から子への一方向データフローです。子コンポーネント内でpropsを直接書き換えることは推奨されません。",
  },
  {
    question: "子コンポーネントから親コンポーネントへイベントを伝えるために使うのはどれ？",
    options: ["props", "emit", "provide", "reactive"],
    answer: 1,
    explanation: "defineEmits() で定義したイベントを emit() で発火し、親は @イベント名 でリッスンします。",
  },
  {
    question: "親コンポーネントが子コンポーネントの特定の場所にコンテンツを差し込む仕組みはどれ？",
    options: ["slot", "props", "emit", "ref"],
    answer: 0,
    explanation: "slotは子コンポーネントが「ここにコンテンツを差し込んでほしい」という穴を用意し、親がその中身を指定できる仕組みです。",
  },
];

export default function VueComponentsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400 mb-4">Vue レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">コンポーネント間の連携</h1>
        <p className="text-gray-400">props、emit、slotでコンポーネント同士がデータをやり取りする方法を学ぼう</p>
      </div>

      {/* props */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">props — 親から子へデータを渡す</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-green-400">props</strong>は親コンポーネントが子コンポーネントにデータを渡すための仕組みです。
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">defineProps()</code>マクロで型を宣言します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`<!-- ① UserCard.vue（子コンポーネント） -->
<script setup lang="ts">
interface Props {
  name: string;
  age: number;
  isOnline?: boolean; // ?で省略可能なpropsを表現
}

// defineProps はコンパイラマクロなので import 不要
const props = defineProps<Props>();
</script>

<template>
  <div class="user-card">
    <h3>{{ props.name }}（{{ props.age }}歳）</h3>
    <span v-if="props.isOnline" class="online">オンライン</span>
  </div>
</template>`}</code>
        </pre>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`<!-- ② App.vue（親コンポーネント） -->
<script setup>
import UserCard from "./UserCard.vue";
</script>

<template>
  <UserCard name="太郎" :age="25" :is-online="true" />
</template>`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          propsは<strong className="text-green-400">読み取り専用</strong>として扱うのが原則です。子コンポーネント内で直接書き換えると警告が出ます。
        </p>
      </section>

      {/* emit */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">emit — 子から親へイベントを伝える</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          子コンポーネントから親コンポーネントに何かを伝えたいときは、propsとは逆方向の
          <strong className="text-green-400">emit（イベント発火）</strong>を使います。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`<!-- ① CounterButton.vue（子コンポーネント） -->
<script setup lang="ts">
const props = defineProps<{ count: number }>();

// 発火できるイベントを型付きで宣言
const emit = defineEmits<{
  increment: [amount: number];
}>();

function handleClick() {
  emit("increment", 1); // "increment" イベントを引数1で発火
}
</script>

<template>
  <button @click="handleClick">+1（現在: {{ props.count }}）</button>
</template>`}</code>
        </pre>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`<!-- ② App.vue（親コンポーネント） -->
<script setup>
import { ref } from "vue";
import CounterButton from "./CounterButton.vue";

const count = ref(0);

function onIncrement(amount) {
  count.value += amount;
}
</script>

<template>
  <CounterButton :count="count" @increment="onIncrement" />
</template>`}</code>
        </pre>
      </section>

      {/* slot */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">slot — コンテンツを差し込む</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-green-400">slot</strong>を使うと、子コンポーネントの構造を維持したまま、
          親が中身のマークアップを自由に指定できます。ReactでいうところのchildrenやComposition Patternに近い考え方です。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`<!-- ① Card.vue（子コンポーネント） -->
<template>
  <div class="card">
    <header class="card-header">
      <!-- 名前付きslot: 親がheaderの中身を指定できる -->
      <slot name="header">デフォルトのタイトル</slot>
    </header>
    <div class="card-body">
      <!-- デフォルトslot: 親が本文を指定できる -->
      <slot />
    </div>
  </div>
</template>`}</code>
        </pre>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`<!-- ② App.vue（親コンポーネント） -->
<script setup>
import Card from "./Card.vue";
</script>

<template>
  <Card>
    <template #header>
      <h2>お知らせ</h2>
    </template>

    <p>今日は良い天気ですね。</p>
  </Card>
</template>`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">#header</code>は<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">v-slot:header</code>の省略記法です。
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
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">props</code>は親→子の一方向データフロー（読み取り専用）</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">emit</code>は子→親へイベントを伝える手段</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">slot</code>は子コンポーネントの構造に親がコンテンツを差し込む仕組み</li>
          <li>名前付きslotで複数の差し込み場所を用意できる</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="vue" lessonId="vue-components" color="green" />
      <LessonNav lessons={VUE_LESSONS} currentId="vue-components" basePath="/learn/vue" color="green" />
    </div>
  );
}
