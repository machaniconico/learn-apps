import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { DESKTOP_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "フロントエンドからTauriのRustコマンドを呼び出すために使う関数はどれ？",
    options: ["fetch()", "invoke()", "require()", "postMessage()"],
    answer: 1,
    explanation: "@tauri-apps/api/core の invoke() 関数を使って、フロントエンドからRust側で定義したコマンドを呼び出します。",
  },
  {
    question: "Rust側でTauriのコマンドとして公開する関数に付ける属性はどれ？",
    options: ["#[tauri::command]", "#[wasm_bindgen]", "#[derive(Command)]", "@command"],
    answer: 0,
    explanation: "#[tauri::command] 属性を関数に付けることで、その関数をフロントエンドから invoke() で呼び出せるコマンドとして公開できます。",
  },
  {
    question: "Rust側からフロントエンドへ一方的に通知（進捗更新など）を送る仕組みはどれ？",
    options: ["invoke()の戻り値のみ", "Tauriのイベントシステム（emit / listen）", "console.logのみ", "WebSocketが必須"],
    answer: 1,
    explanation: "Tauriはコマンドの戻り値（1回限りのリクエスト・レスポンス）とは別に、イベントシステム（app.emit / window.emit と、フロント側のlisten）で継続的な通知を送れます。",
  },
];

export default function TauriCommandsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-400 mb-4">デスクトップ レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Tauriのコマンドとイベント</h1>
        <p className="text-gray-400">invoke、コマンド定義、イベントでフロントエンドとRustバックエンドが通信する方法を学ぼう</p>
      </div>

      {/* コマンドの基本 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">コマンド — フロントエンドからRustを呼び出す</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Tauriの<strong className="text-indigo-400">コマンド</strong>は、フロントエンドのJavaScriptからRustの関数を
          呼び出すための仕組みです。重要なポイントは、<strong className="text-indigo-400">アプリのロジックはRustで書きますが、それを呼び出す側は普段どおりのJavaScript/TypeScript</strong>だという点です。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// ① src-tauri/src/main.rs: Rust側でコマンドを定義
#[tauri::command]
fn greet(name: &str) -> String {
    format!("こんにちは、{}さん！ Rustからのメッセージです", name)
}

#[tauri::command]
async fn read_config() -> Result<String, String> {
    std::fs::read_to_string("config.json")
        .map_err(|e| e.to_string()) // エラーはStringに変換してフロントへ伝える
}

fn main() {
    tauri::Builder::default()
        // 定義したコマンドを登録する
        .invoke_handler(tauri::generate_handler![greet, read_config])
        .run(tauri::generate_context!())
        .expect("起動に失敗しました");
}`}</code>
        </pre>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`// ② src/App.tsx: フロントエンド（TypeScript）から呼び出す
import { invoke } from "@tauri-apps/api/core";
import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  async function handleGreet() {
    // Rust側のgreet関数を呼び出す。引数はキャメルケースで渡す
    const result = await invoke<string>("greet", { name: "太郎" });
    setMessage(result);
  }

  return (
    <div>
      <button onClick={handleGreet}>挨拶する</button>
      <p>{message}</p>
    </div>
  );
}

export default App;`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">invoke()</code>はPromiseを返すので、
          <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">async/await</code>で普段のfetch呼び出しと同じ感覚で扱えます。
        </p>
      </section>

      {/* イベント */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">イベント — Rustからフロントエンドへの通知</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          コマンドは「呼び出して結果を1回受け取る」仕組みですが、ファイルのダウンロード進捗のように
          <strong className="text-indigo-400">継続的に通知したい</strong>場合は、Tauriの<strong className="text-indigo-400">イベントシステム</strong>を使います。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// ① Rust側: 進捗をイベントとして送信する
#[tauri::command]
async fn download_file(app: tauri::AppHandle, url: String) -> Result<(), String> {
    for progress in [0, 25, 50, 75, 100] {
        // 少しずつ進捗をフロントエンドへemit
        app.emit("download-progress", progress).map_err(|e| e.to_string())?;
        // 実際にはここでダウンロード処理を行う
    }
    Ok(())
}`}</code>
        </pre>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`// ② フロントエンド: イベントをlistenで購読する
import { listen } from "@tauri-apps/api/event";
import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";

function DownloadButton() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const unlisten = listen<number>("download-progress", (event) => {
      setProgress(event.payload); // Rustから送られたペイロードを受け取る
    });
    return () => {
      unlisten.then((fn) => fn()); // クリーンアップで購読解除
    };
  }, []);

  return (
    <div>
      <button onClick={() => invoke("download_file", { url: "https://example.com/file.zip" })}>
        ダウンロード開始
      </button>
      <progress value={progress} max={100} />
    </div>
  );
}`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          「1回だけの呼び出し・応答」は<code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">invoke</code>、
          「継続的な通知」は<code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">emit / listen</code>という使い分けを覚えておきましょう。
        </p>
      </section>

      {/* クイズ */}
      <section className="mb-10">
        <Quiz questions={quizQuestions} color="indigo" />
      </section>

      {/* まとめ */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">まとめ</h2>
        <ul className="text-gray-300 list-disc list-inside space-y-2">
          <li>Rust側は<code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">#[tauri::command]</code>で関数をコマンドとして公開する</li>
          <li>フロントエンドは<code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">invoke()</code>でコマンドを呼び出す（普段のJS/TSと同じ書き方）</li>
          <li>継続的な通知にはRust側の<code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">emit</code>とフロント側の<code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">listen</code>を使う</li>
          <li>アプリのロジックはRustが担うが、UIとその呼び出しは普段どおりのWeb開発の延長線上にある</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="desktop" lessonId="tauri-commands" color="indigo" />
      <LessonNav lessons={DESKTOP_LESSONS} currentId="tauri-commands" basePath="/learn/desktop" color="indigo" />
    </div>
  );
}
