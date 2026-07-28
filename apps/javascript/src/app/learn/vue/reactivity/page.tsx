import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { VUE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "ref()で作った値を script 内で読み書きするときに必要なものはどれ？",
    options: [".value プロパティ", "get()メソッド", "何も不要、そのまま使える", "unwrap()関数"],
    answer: 0,
    explanation: "ref()はオブジェクトでラップした値を返すため、script内では .value 経由でアクセスします。テンプレート内では自動的にアンラップされるので .value は不要です。",
  },
  {
    question: "reactive()とref()の使い分けとして正しいものはどれ？",
    options: [
      "reactiveはオブジェクト・配列向け、refはプリミティブ値も含め何にでも使える",
      "refはオブジェクト専用、reactiveは数値専用",
      "reactiveとrefは完全に同じもの",
      "reactiveはテンプレートで使えない",
    ],
    answer: 0,
    explanation: "reactive()はオブジェクトや配列をリアクティブにします（プリミティブ値には使えません）。ref()はプリミティブ値・オブジェクトどちらにも使える汎用APIです。",
  },
  {
    question: "他の状態から自動的に再計算される値を作るAPIはどれ？",
    options: ["watch", "ref", "computed", "onMounted"],
    answer: 2,
    explanation: "computed()は依存する値が変わったときに自動的に再計算されるキャッシュ付きの値を作ります。",
  },
];

export default function ReactivityLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400 mb-4">Vue レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">リアクティビティシステム</h1>
        <p className="text-gray-400">ref、reactive、computed、watchでデータの変化に反応するUIを作ろう</p>
      </div>

      {/* ref */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ref() — プリミティブ値のリアクティビティ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-green-400">ref()</strong>は、数値や文字列のようなプリミティブ値をリアクティブにするためのAPIです。
          値は<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">.value</code>プロパティに包まれ、変更すると依存する画面が自動的に更新されます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`<script setup>
import { ref } from "vue";

const count = ref(0);

function increment() {
  // script内では .value でアクセスする
  count.value++;
}
</script>

<template>
  <!-- テンプレート内では .value は不要（自動アンラップ） -->
  <button @click="increment">カウント: {{ count }}</button>
</template>`}</code>
        </pre>
      </section>

      {/* reactive */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">reactive() — オブジェクトのリアクティビティ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-green-400">reactive()</strong>は、オブジェクトや配列全体をリアクティブにします。
          内部的には<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">Proxy</code>でオブジェクトをラップし、
          プロパティの読み取り・変更を検知しています。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`<script setup>
import { reactive } from "vue";

const form = reactive({
  name: "",
  email: "",
  agreed: false,
});

function submit() {
  console.log(\`\${form.name} (\${form.email}) が送信されました\`);
}
</script>

<template>
  <form @submit.prevent="submit">
    <input v-model="form.name" placeholder="名前" />
    <input v-model="form.email" placeholder="メール" />
    <label><input type="checkbox" v-model="form.agreed" /> 同意する</label>
    <button type="submit" :disabled="!form.agreed">送信</button>
  </form>
</template>`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          <code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">v-model</code> はフォーム要素の値とリアクティブな状態を双方向にバインドする糖衣構文です。
        </p>
      </section>

      {/* 内部の仕組み（Proxyシミュレーション） */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">リアクティビティの仕組みを純JSで再現する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Vueのreactive()は、ブラウザ標準の<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">Proxy</code>を使って
          「プロパティが読まれたら依存を記録し、書き換えられたら通知する」という仕組みを実現しています。
          このアイデアだけを取り出して、純粋なJavaScriptで最小限に再現すると次のようになります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// Vueのreactive()が内部で行っていることの簡易再現
function reactiveLike(target, onChange) {
  const tracked = new Set(); // 読まれた（依存として記録された）プロパティ名

  return new Proxy(target, {
    get(obj, key) {
      tracked.add(key); // 読まれたプロパティを依存として記録
      return obj[key];
    },
    set(obj, key, value) {
      const oldValue = obj[key];
      obj[key] = value;
      if (oldValue !== value && tracked.has(key)) {
        onChange(key, value); // 依存として記録済みのプロパティの変更だけ通知
      }
      return true;
    },
  });
}

const state = reactiveLike({ count: 0 }, (key, value) => {
  console.log(\`\${key} が \${value} に変わったので画面を再描画\`);
});

console.log(\`現在のcount: \${state.count}\`); // getが呼ばれ、countが依存として記録される
// 出力: 現在のcount: 0

state.count++; // 読み取り→書き込み。依存済みなのでonChangeが呼ばれる
// 出力: count が 1 に変わったので画面を再描画
state.count++;
// 出力: count が 2 に変わったので画面を再描画`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          実際のVueはこの上に「どのコンポーネントがどのプロパティに依存しているか」を追跡する仕組み（依存収集）を組み合わせて、
          変更があった値を使っている部分だけをピンポイントで再レンダリングします。
        </p>
      </section>

      {/* computed と watch */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">computed と watch</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-green-400">computed()</strong>は他の値から導出される値をキャッシュ付きで管理し、
          <strong className="text-green-400">watch()</strong>は値の変化に応じて副作用（APIコールなど）を実行します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`<script setup>
import { ref, computed, watch, watchEffect } from "vue";

const price = ref(1000);
const quantity = ref(2);

// computed: price か quantity が変わったときだけ再計算される
const total = computed(() => price.value * quantity.value);

// watch: quantity の変化を監視して副作用を実行
watch(quantity, (newVal, oldVal) => {
  console.log(\`数量が \${oldVal} から \${newVal} に変わりました\`);
});

// watchEffect: 参照している値の変化を自動追跡
watchEffect(() => {
  console.log(\`現在の合計: \${total.value}円\`);
});
</script>

<template>
  <p>合計: {{ total }}円</p>
</template>`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          computedは「値」、watchは「副作用」のためのAPIという使い分けが基本です。
          単に画面に表示する値が欲しいだけならcomputedを優先しましょう。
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
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">ref()</code>はプリミティブ値、<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">reactive()</code>はオブジェクト・配列向け</li>
          <li>内部実装はProxyでプロパティの読み書きを検知する仕組み</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">computed()</code>は導出された値、<code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">watch()</code>は副作用のためのAPI</li>
          <li><code className="text-green-400 bg-gray-800 px-1.5 py-0.5 rounded">v-model</code>はリアクティブな値とフォーム要素を双方向バインドする</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="vue" lessonId="reactivity" color="green" />
      <LessonNav lessons={VUE_LESSONS} currentId="reactivity" basePath="/learn/vue" color="green" />
    </div>
  );
}
