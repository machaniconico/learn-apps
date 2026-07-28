import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { REACT_NATIVE_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "カメラや位置情報などのハードウェア機能にアクセスする前に必ず行う必要があるのはどれ？",
    options: ["ユーザーへの権限（パーミッション）リクエストと許可の確認", "アプリの再起動", "デバイスの再起動", "ネットワーク接続の確認のみ"],
    answer: 0,
    explanation: "iOS・Androidともに、カメラ・位置情報・通知などのセンシティブな機能はユーザーの明示的な許可が必要です。許可が拒否された場合の処理も実装する必要があります。",
  },
  {
    question: "Expo SDKの位置情報モジュールで、継続的に位置を監視するのに使うAPIはどれ？",
    options: ["Location.getCurrentPositionAsync() のみ", "Location.watchPositionAsync()", "Location.requestOnce()", "Camera.watchAsync()"],
    answer: 1,
    explanation: "watchPositionAsync()はコールバックを登録して位置の変化を継続的に監視します。一度きりの取得にはgetCurrentPositionAsync()を使います。",
  },
  {
    question: "iOSでカメラを使用する際、Info.plistに設定が必要な理由はどれ？",
    options: [
      "OSがユーザーに許可を求めるダイアログに表示する説明文（利用目的）を必要とするため",
      "アプリのバージョン管理のため",
      "画像圧縮率を設定するため",
      "Info.plistはAndroidのみで使われる設定ファイルだから",
    ],
    answer: 0,
    explanation: "iOSはプライバシー保護のため、カメラなどの機能を使う理由をInfo.plist（NSCameraUsageDescription等）に記述させ、それを許可ダイアログに表示します。",
  },
];

export default function RnNativeFeaturesLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-400 mb-4">React Native レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">ネイティブ機能の利用</h1>
        <p className="text-gray-400">カメラ・位置情報・権限管理をExpo SDKで扱おう</p>
      </div>

      {/* 権限管理 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">権限（パーミッション）管理</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          カメラ・位置情報・通知などの機能は、OSレベルでユーザーの明示的な許可が必要です。
          許可が下りない・拒否されるケースを必ず考慮したUIを作る必要があります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`import * as Location from "expo-location";
import { useState } from "react";
import { View, Text, Button } from "react-native";

function LocationExample() {
  const [status, setStatus] = useState<"idle" | "granted" | "denied">("idle");

  async function requestPermission() {
    // OSの許可ダイアログを表示し、結果を待つ
    const { status: result } = await Location.requestForegroundPermissionsAsync();

    if (result !== "granted") {
      setStatus("denied");
      return; // 拒否された場合の代替UIを用意する
    }
    setStatus("granted");
  }

  return (
    <View>
      <Button title="位置情報を許可する" onPress={requestPermission} />
      {status === "denied" && (
        <Text>位置情報が許可されていません。設定アプリから有効にしてください。</Text>
      )}
    </View>
  );
}`}</code>
        </pre>
      </section>

      {/* 位置情報 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">位置情報の取得</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          許可が得られたら、一度だけの取得と継続的な監視の2パターンがあります。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`import * as Location from "expo-location";

// 一度だけ現在地を取得する
async function getCurrentLocation() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") return null;

  const location = await Location.getCurrentPositionAsync({});
  return location.coords; // { latitude, longitude, ... }
}

// 位置の変化を継続的に監視する（歩行・ドライブアプリ向け）
async function watchLocation(onUpdate: (coords: Location.LocationObjectCoords) => void) {
  const subscription = await Location.watchPositionAsync(
    { accuracy: Location.Accuracy.High, distanceInterval: 10 }, // 10m移動ごとに通知
    (loc) => onUpdate(loc.coords)
  );
  return () => subscription.remove(); // クリーンアップで監視を解除
}`}</code>
        </pre>
      </section>

      {/* カメラ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">カメラの利用</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Expo SDKの<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">expo-camera</code>や
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">expo-image-picker</code>を使うと、
          カメラ撮影やギャラリー選択をクロスプラットフォームなAPIで扱えます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`import * as ImagePicker from "expo-image-picker";
import { Alert } from "react-native";

async function pickImage() {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== "granted") {
    Alert.alert("写真ライブラリへのアクセスが許可されていません");
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"], // MediaTypeOptions.Imagesは非推奨、配列指定が現行API
    quality: 0.8, // 圧縮率（0〜1）
  });

  if (!result.canceled) {
    console.log("選択された画像:", result.assets[0].uri);
  }
}`}</code>
        </pre>
        <p className="text-gray-300 leading-relaxed mb-2 text-sm">
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">app.json</code> にiOS/Androidの権限説明文を設定します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSCameraUsageDescription": "プロフィール写真の撮影に使用します",
        "NSPhotoLibraryUsageDescription": "投稿画像の選択に使用します"
      }
    },
    "android": {
      "permissions": ["CAMERA", "READ_MEDIA_IMAGES"]
    }
  }
}`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          Expoを使うことで、Info.plistやAndroidManifest.xmlをネイティブプロジェクトで直接編集せず、
          <code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">app.json</code>の設定からビルド時に反映できます。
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
          <li>ネイティブ機能を使う前に必ず権限（パーミッション）をリクエストし、拒否時のUIも用意する</li>
          <li>位置情報は一度きりの取得と<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">watchPositionAsync</code>による継続監視がある</li>
          <li>カメラ・画像選択は<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">expo-image-picker</code>等のExpo SDKで手軽に扱える</li>
          <li>権限の説明文は<code className="text-cyan-400 bg-gray-800 px-1.5 py-0.5 rounded">app.json</code>経由でiOS/Androidの設定に反映される</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="react-native" lessonId="rn-native-features" color="cyan" />
      <LessonNav lessons={REACT_NATIVE_LESSONS} currentId="rn-native-features" basePath="/learn/react-native" color="cyan" />
    </div>
  );
}
