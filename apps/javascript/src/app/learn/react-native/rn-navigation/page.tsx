import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { REACT_NATIVE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "React Navigationで新しい画面をスタックに積んで遷移するメソッドはどれ？",
    options: ["navigation.push() または navigation.navigate()", "navigation.redirect()", "window.location.href", "history.pushState()"],
    answer: 0,
    explanation: "React Navigationでは navigation.navigate(\"画面名\") や navigation.push(\"画面名\") で画面をスタックに積んで遷移します。",
  },
  {
    question: "Stack Navigatorが提供する典型的なUIはどれ？",
    options: [
      "画面が積み重なり、戻るボタンやスワイプで前の画面に戻れる遷移",
      "画面下部に並ぶタブ切り替え",
      "左からスライドして出てくるメニュー",
      "モーダルダイアログのみ",
    ],
    answer: 0,
    explanation: "Stack Navigatorは画面をスタック（積み重ね）状に管理し、戻る操作で前の画面に戻れるという、モバイルで最も一般的な遷移パターンを提供します。",
  },
  {
    question: "画面遷移時に前の画面からデータを渡す方法はどれ？",
    options: [
      "navigation.navigate(\"Detail\", { id: 123 }) のようにパラメータを渡す",
      "グローバル変数を使うしかない",
      "URLクエリパラメータは使えない",
      "画面間でデータを渡すことはできない",
    ],
    answer: 0,
    explanation: "navigate関数の第2引数にオブジェクトを渡すと、遷移先の画面で route.params として受け取れます。",
  },
];

export default function RnNavigationLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 mb-4">React Native レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">画面遷移</h1>
        <p className="text-gray-400">React Navigationで複数画面のアプリを組み立てよう</p>
      </div>

      {/* React Navigationとは */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">React Navigationとは？</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Webのようなブラウザ履歴が存在しないモバイルアプリでは、画面遷移を自前の仕組みで管理する必要があります。
          <strong className="text-cyan-400">React Navigation</strong>は、その定番ライブラリで、
          <strong className="text-cyan-400">Stack</strong>（積み重ね）、<strong className="text-cyan-400">Tab</strong>（タブ切り替え）、
          <strong className="text-cyan-400">Drawer</strong>（引き出しメニュー）などのナビゲーションパターンを提供します。
        </p>
      </section>

      {/* Stack Navigator */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Stack Navigator</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          最も基本的なパターンです。画面が積み重なっていき、戻る操作（Androidのバックボタンやスワイプ）で前の画面に戻ります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// ① App.tsx: Navigatorのセットアップ
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./screens/HomeScreen";
import DetailScreen from "./screens/DetailScreen";

export type RootStackParamList = {
  Home: undefined;
  Detail: { id: number }; // Detail画面はidパラメータを要求する
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "ホーム" }} />
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: "詳細" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}`}</code>
        </pre>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`// ② screens/HomeScreen.tsx: 画面遷移とパラメータの受け渡し
import { View, Text, Pressable } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../App";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  return (
    <View>
      <Pressable onPress={() => navigation.navigate("Detail", { id: 123 })}>
        <Text>詳細を見る</Text>
      </Pressable>
    </View>
  );
}

// ③ screens/DetailScreen.tsx: パラメータの受け取り
type DetailProps = NativeStackScreenProps<RootStackParamList, "Detail">;

export function DetailScreen({ route, navigation }: DetailProps) {
  const { id } = route.params; // { id: 123 }

  return (
    <View>
      <Text>商品ID: {id}</Text>
      <Pressable onPress={() => navigation.goBack()}>
        <Text>戻る</Text>
      </Pressable>
    </View>
  );
}`}</code>
        </pre>
      </section>

      {/* Tab Navigator */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">Tab Navigator</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          画面下部にタブを表示し、主要な機能間を並列に切り替えるパターンです。SNSアプリなどでよく見る構成です。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./screens/HomeScreen";
import SearchScreen from "./screens/SearchScreen";
import ProfileScreen from "./screens/ProfileScreen";

const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="ホーム" component={HomeScreen} />
      <Tab.Screen name="検索" component={SearchScreen} />
      <Tab.Screen name="マイページ" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// StackとTabは組み合わせて使うのが一般的
// 例: Tab.Navigatorの各タブの中に、それぞれStack.Navigatorをネストする`}</code>
        </pre>
      </section>

      {/* クイズ */}
      <section className="mb-10">
        <Quiz questions={quizQuestions} color="cyan" />
      </section>

      {/* まとめ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">まとめ</h2>
        <ul className="text-gray-300 list-disc list-inside space-y-2">
          <li>React Navigationは画面遷移を管理する定番ライブラリ</li>
          <li>Stack Navigatorは画面を積み重ね、戻る操作で前の画面に戻れる</li>
          <li><code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">navigation.navigate(名前, パラメータ)</code>で遷移とデータ受け渡しを行う</li>
          <li>Tab NavigatorとStack Navigatorは組み合わせて使うのが一般的</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="react-native" lessonId="rn-navigation" color="cyan" />
      <LessonNav lessons={REACT_NATIVE_LESSONS} currentId="rn-navigation" basePath="/learn/react-native" color="cyan" />
    </div>
  );
}
