import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { REACT_NATIVE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "React Nativeの<View>のデフォルトのflexDirectionはどれ？",
    options: ["row", "column", "row-reverse", "指定必須で既定値はない"],
    answer: 1,
    explanation: "Webの<div>（display: flex時）はflex-direction: rowがデフォルトですが、React Nativeの<View>はcolumn（縦並び）がデフォルトです。",
  },
  {
    question: "StyleSheet.create()を使う主な利点はどれ？",
    options: [
      "スタイルオブジェクトにIDを割り当て、参照渡しで再利用・パフォーマンス最適化できる",
      "CSSファイルを直接インポートできるようになる",
      "アニメーションが自動的に付与される",
      "flexboxではなくgridが使えるようになる",
    ],
    answer: 0,
    explanation: "StyleSheet.create()はスタイルオブジェクトを内部的にID化し、ネイティブ側との橋渡しのシリアライズコストを減らします。単なるオブジェクトリテラルでも動作しますが、慣習として推奨されます。",
  },
  {
    question: "余ったスペースを埋めるように子要素を伸ばしたいときに使うプロパティはどれ？",
    options: ["flex: 1（主軸方向に伸長）", "position: absolute", "display: block", "float: left"],
    answer: 0,
    explanation: "React NativeのFlexboxではflex: 1を指定すると、残りのスペースを埋めるように子要素が拡大します。position:absoluteやfloatは限定的な用途向けです。",
  },
];

export default function RnStylingLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 mb-4">React Native レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">スタイリングとレイアウト</h1>
        <p className="text-gray-400">StyleSheetとFlexboxレイアウトでモバイルUIの見た目を組み立てよう</p>
      </div>

      {/* StyleSheet */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">StyleSheet.create()</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          React NativeにはCSSファイルがなく、スタイルはJavaScriptオブジェクトとして<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">StyleSheet.create()</code>で定義します。
          プロパティ名はキャメルケース、単位（px）は書かず数値をそのまま指定します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`import { View, Text, StyleSheet } from "react-native";

function Card() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>タイトル</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,          // pxは書かない。数値=論理ピクセル（dp/pt）
    borderRadius: 12,
    backgroundColor: "#1f2937",
    shadowColor: "#000",                     // iOS向けの影
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,                            // Android向けの影
  },
  title: {
    fontSize: 18,
    fontWeight: "600",     // font-weightは文字列で指定
    color: "#fff",
  },
});`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          単一のスタイルオブジェクトではなく<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">{"style={[styles.a, styles.b]}"}</code>のように
          配列を渡すと、複数のスタイルをマージできます（後ろのオブジェクトが優先されます）。
        </p>
      </section>

      {/* Flexbox */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Flexboxレイアウト</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          React NativeのレイアウトはFlexboxがベースです。Webと共通する概念が多い一方、
          <strong className="text-cyan-400">デフォルトのflexDirectionがcolumn（縦並び）</strong>である点がWebと逆になっています。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`import { View, Text, StyleSheet } from "react-native";

function Toolbar() {
  return (
    <View style={styles.row}>
      <Text style={styles.icon}>&#9776;</Text>
      <Text style={styles.title}>マイページ</Text>
      <Text style={styles.icon}>&#9881;</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",       // Webのdefaultはrowだが、Viewはcolumnがデフォルト
    justifyContent: "space-between", // 主軸方向の配置
    alignItems: "center",            // 交差軸方向の配置
    padding: 12,
  },
  title: {
    flex: 1,          // 残りのスペースをすべて占有
    textAlign: "center",
    fontWeight: "bold",
  },
  icon: {
    fontSize: 20,
  },
});`}</code>
        </pre>
      </section>

      {/* Flexboxの計算を純JSで再現 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Flexboxの幅計算を純JSで再現する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">flex: n</code>を指定した子要素は、
          親の余ったスペースをflex値の比率で分け合います。この計算ロジックだけを取り出すと次のようになります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// flex: n が余白スペースをどう分け合うかの簡易シミュレーション
function distributeFlexSpace(containerWidth, children) {
  // 固定幅を持つ子要素の合計を引いて、残りの空間を求める
  const fixedWidth = children
    .filter((c) => c.width != null)
    .reduce((sum, c) => sum + c.width, 0);
  const remaining = containerWidth - fixedWidth;

  const totalFlex = children
    .filter((c) => c.flex != null)
    .reduce((sum, c) => sum + c.flex, 0);

  return children.map((c) => {
    if (c.width != null) return { ...c, resolvedWidth: c.width };
    const share = totalFlex > 0 ? c.flex / totalFlex : 0;
    return { ...c, resolvedWidth: Math.round(remaining * share) };
  });
}

const result = distributeFlexSpace(360, [
  { name: "アイコン", width: 40 },
  { name: "タイトル", flex: 2 },
  { name: "バッジ", flex: 1 },
]);

console.log(result);
// [
//   { name: "アイコン", width: 40, resolvedWidth: 40 },
//   { name: "タイトル", flex: 2, resolvedWidth: 213 },  // (360-40) * 2/3
//   { name: "バッジ",   flex: 1, resolvedWidth: 107 },  // (360-40) * 1/3
// ]`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          実際のFlexboxエンジン（YogaというC++実装がReact Nativeで使われています）はもっと多くのケース
          （flex-wrap、min/max幅、marginなど）を扱いますが、「余白をflex比率で分配する」という核となる考え方はこの通りです。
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
          <li>スタイルは<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">StyleSheet.create()</code>でキャメルケースのJSオブジェクトとして定義する</li>
          <li><code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;View&gt;</code>のデフォルトflexDirectionはcolumn（Webのrowと逆）</li>
          <li><code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">flex: n</code>で余ったスペースを比率に応じて分配する</li>
          <li>影はiOS（shadow系）とAndroid（elevation）でプロパティが異なる</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="react-native" lessonId="rn-styling" color="cyan" />
      <LessonNav lessons={REACT_NATIVE_LESSONS} currentId="rn-styling" basePath="/learn/react-native" color="cyan" />
    </div>
  );
}
