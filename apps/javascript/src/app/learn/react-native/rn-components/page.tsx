import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { REACT_NATIVE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "React Nativeでテキストを表示するときに必ず使う必要があるコンポーネントはどれ？",
    options: ["<View>", "<Text>", "<span>", "<p>"],
    answer: 1,
    explanation: "React Nativeでは文字列を直接<View>の中に置くことはできず、必ず<Text>コンポーネントで囲む必要があります。",
  },
  {
    question: "大量の配列データを効率よく（画面外の要素を描画せずに）一覧表示するために使うコンポーネントはどれ？",
    options: ["<ScrollView>", "<FlatList>", "<View>", "<Image>"],
    answer: 1,
    explanation: "<FlatList>は表示領域内のアイテムだけを描画する仮想化リストで、大量データの一覧表示に適しています。<ScrollView>は全アイテムを一度に描画するため大量データには不向きです。",
  },
  {
    question: "リモート画像をReact Nativeで表示する際に必要なものはどれ？",
    options: [
      "source プロップに { uri: \"https://...\" } を渡す",
      "src属性に直接URL文字列を渡す",
      "画像は表示できない",
      "必ずローカルファイルを使う必要がある",
    ],
    answer: 0,
    explanation: "リモート画像は <Image source={{ uri: \"https://...\" }} /> のように、source プロップにuriを含むオブジェクトを渡します。ローカル画像は require() を使います。",
  },
];

export default function RnComponentsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 mb-4">React Native レッスン2</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">基本コンポーネント</h1>
        <p className="text-gray-400">View、Text、Image、FlatListでモバイルUIの基本部品を組み立てよう</p>
      </div>

      {/* View と Text */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">View と Text</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;View&gt;</code>はレイアウト用のコンテナで、Webの
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;div&gt;</code>に相当します。
          重要な違いとして、React Nativeでは<strong className="text-cyan-400">文字列を直接Viewの中に置けません</strong>。必ず
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;Text&gt;</code>で囲む必要があります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`import { View, Text, Pressable } from "react-native";

function ProfileCard({ name, bio }: { name: string; bio: string }) {
  return (
    <View style={{ padding: 16, borderRadius: 12, backgroundColor: "#fff" }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>{name}</Text>
      <Text style={{ fontSize: 14, color: "#666" }}>{bio}</Text>

      {/* Webのbuttonに相当。onPressでタップを扱う */}
      <Pressable
        onPress={() => console.log("フォローしました")}
        style={({ pressed }) => ({
          marginTop: 8,
          padding: 8,
          opacity: pressed ? 0.6 : 1, // 押下中のフィードバック
        })}
      >
        <Text>フォロー</Text>
      </Pressable>
    </View>
  );
}`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          クリックイベントは<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">onClick</code>ではなく
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">onPress</code>を使います。<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">Pressable</code>は
          押下状態に応じてスタイルを変えられる、タップ操作向けの汎用コンポーネントです。
        </p>
      </section>

      {/* Image */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Image</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          画像はローカルファイルとリモートURLで指定方法が異なります。サイズは明示的に指定する必要があります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`import { Image } from "react-native";

function Avatar() {
  return (
    <>
      {/* ローカル画像: requireでバンドルする */}
      <Image
        source={require("../assets/avatar.png")}
        style={{ width: 64, height: 64, borderRadius: 32 }}
      />

      {/* リモート画像: uriを含むオブジェクトを渡す */}
      <Image
        source={{ uri: "https://example.com/avatar.jpg" }}
        style={{ width: 64, height: 64, borderRadius: 32 }}
        resizeMode="cover"
      />
    </>
  );
}`}</code>
        </pre>
      </section>

      {/* FlatList */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">FlatList — 大量データの一覧表示</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;FlatList&gt;</code>は、画面に表示されている部分だけを描画する
          <strong className="text-cyan-400">仮想化リスト</strong>です。数千件のデータでも滑らかにスクロールできます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`import { FlatList, Text, View } from "react-native";

interface Message {
  id: string;
  body: string;
}

function MessageList({ messages }: { messages: Message[] }) {
  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={{ padding: 12, borderBottomWidth: 1, borderColor: "#eee" }}>
          <Text>{item.body}</Text>
        </View>
      )}
      // 画面外に出たアイテムは自動的にアンマウントされ、メモリを節約する
      ListEmptyComponent={<Text>メッセージはありません</Text>}
      onEndReached={() => console.log("末尾に到達 → 追加読み込み")}
      onEndReachedThreshold={0.5}
    />
  );
}`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          Webの<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">{"list.map()"}</code>に慣れていると
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">&lt;ScrollView&gt;</code>で全件描画したくなりますが、
          件数が多い場合は必ず<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">FlatList</code>を使いましょう。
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
          <li><code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">View</code>はコンテナ、テキストは必ず<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">Text</code>で囲む</li>
          <li>タップ操作は<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">onPress</code>、押下フィードバックには<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">Pressable</code></li>
          <li>画像はローカルなら<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">require()</code>、リモートなら<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">{"{ uri }"}</code></li>
          <li>大量データの一覧は<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">FlatList</code>で仮想化して描画する</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="react-native" lessonId="rn-components" color="cyan" />
      <LessonNav lessons={REACT_NATIVE_LESSONS} currentId="rn-components" basePath="/learn/react-native" color="cyan" />
    </div>
  );
}
