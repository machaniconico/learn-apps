import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { DESKTOP_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "Electronのmainプロセスの役割として正しいものはどれ？",
    options: [
      "アプリのライフサイクル管理とウィンドウ生成、Node.js/OS機能へのフルアクセス",
      "UIの描画のみを担当する",
      "CSSのみを解釈する",
      "各ウィンドウごとに複数存在する",
    ],
    answer: 0,
    explanation: "mainプロセスはアプリ全体で1つだけ存在し、ウィンドウの生成・アプリの終了処理・Node.js/OS機能へのフルアクセスを担います。",
  },
  {
    question: "セキュリティ上の理由から、rendererプロセスからNode.js APIへの直接アクセスを禁止し、必要な機能だけを安全に橋渡しする仕組みはどれ？",
    options: ["contextBridge（preloadスクリプト経由）", "直接require()する", "グローバル変数を共有する", "iframeで分離する"],
    answer: 0,
    explanation: "preloadスクリプト内でcontextBridge.exposeInMainWorld()を使い、必要な機能だけを安全にrenderer側へ公開するのが推奨パターンです。",
  },
  {
    question: "rendererプロセスからmainプロセスへ何かを要求し、結果を非同期で受け取る仕組みはどれ？",
    options: ["ipcRenderer.invoke() と ipcMain.handle()", "window.location.hrefの変更", "同期的な関数呼び出しのみ", "CSSのメディアクエリ"],
    answer: 0,
    explanation: "ipcRenderer.invoke()でリクエストを送り、main側のipcMain.handle()で処理して結果を返す、Promiseベースの非同期IPCパターンが現在推奨されています。",
  },
];

export default function ElectronIntroLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-400 mb-4">デスクトップ レッスン4</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">Electron入門</h1>
        <p className="text-gray-400">main/rendererプロセスとIPC（プロセス間通信）の仕組みを学ぼう</p>
      </div>

      {/* main と renderer */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">mainプロセスとrendererプロセス</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Electronアプリは複数のプロセスで構成されます。<strong className="text-indigo-400">mainプロセス</strong>はアプリ全体で1つだけ存在し、
          ウィンドウの生成やOS機能へのアクセスを担当します。各ウィンドウは<strong className="text-indigo-400">rendererプロセス</strong>として動作し、
          セキュリティ上の理由からNode.js APIへの直接アクセスは制限されます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// ① main.js: mainプロセス（Node.jsのフル機能が使える）
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("node:path");

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"), // rendererへの橋渡し役
      contextIsolation: true, // セキュリティのため必須（デフォルトで有効）
      nodeIntegration: false, // rendererでrequireを直接使わせない
    },
  });
  win.loadFile("index.html");
}

app.whenReady().then(createWindow);

// rendererからのリクエストを受け付けるハンドラ
ipcMain.handle("read-app-version", () => {
  return app.getVersion();
});`}</code>
        </pre>
      </section>

      {/* preloadとcontextBridge */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">preloadスクリプトとcontextBridge</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          rendererに直接Node.js機能を渡すとセキュリティリスクになるため、<strong className="text-indigo-400">preload</strong>スクリプトで
          「必要な機能だけ」を安全な形でWebページ側に公開します。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// ② preload.js: mainとrendererの橋渡し役
const { contextBridge, ipcRenderer } = require("electron");

// window.electronAPI としてWebページ（renderer）から使える関数だけを公開
contextBridge.exposeInMainWorld("electronAPI", {
  getAppVersion: () => ipcRenderer.invoke("read-app-version"),
});`}</code>
        </pre>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`<!-- ③ renderer.js: 普通のWebページとして書く（DOM操作、fetch等も通常通り使える） -->
<script>
async function showVersion() {
  // preloadで公開されたAPIだけが使える。requireやprocessには直接アクセスできない
  const version = await window.electronAPI.getAppVersion();
  document.getElementById("version").textContent = \`バージョン: \${version}\`;
}
showVersion();
</script>`}</code>
        </pre>
      </section>

      {/* IPCの仕組みを純JSで再現 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">IPCの仕組みを純JSで再現する</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ElectronのIPC（プロセス間通信）は複雑に見えますが、本質は「イベント名をキーにしたメッセージのやり取り」です。
          Node.jsの<code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">EventEmitter</code>だけで、その仕組みの核となる部分を再現できます。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// IPCの"handle / invoke"パターンを純JSのEventEmitterで再現する
const { EventEmitter } = require("node:events");

class SimpleIpc extends EventEmitter {
  handlers = new Map();

  // mainプロセス側: ipcMain.handle(channel, fn) 相当
  handle(channel, fn) {
    this.handlers.set(channel, fn);
  }

  // rendererプロセス側: ipcRenderer.invoke(channel, ...args) 相当
  async invoke(channel, ...args) {
    const fn = this.handlers.get(channel);
    if (!fn) throw new Error(\`チャンネル "\${channel}" にハンドラが登録されていません\`);
    return await fn(...args); // 非同期で結果を返す
  }
}

const ipc = new SimpleIpc();

// mainプロセス側の登録
ipc.handle("read-app-version", () => "1.2.3");

// rendererプロセス側の呼び出し
ipc.invoke("read-app-version").then((version) => {
  console.log(\`バージョン: \${version}\`);
});
// 出力: バージョン: 1.2.3`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          実際のElectronはこれにプロセス境界を越えるシリアライズや、contextIsolationによる隔離を組み合わせていますが、
          「チャンネル名でハンドラを引いて非同期に結果を返す」という核となる考え方は同じです。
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
          <li>mainプロセスはアプリ全体の管理とOSアクセス、rendererプロセスは各ウィンドウのUIを担当する</li>
          <li>preload + contextBridgeで、必要な機能だけを安全にrendererへ公開する</li>
          <li><code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">ipcRenderer.invoke</code> / <code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">ipcMain.handle</code>で非同期のプロセス間通信を行う</li>
          <li>IPCの本質はチャンネル名をキーにしたメッセージのやり取り</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="desktop" lessonId="electron-intro" color="indigo" />
      <LessonNav lessons={DESKTOP_LESSONS} currentId="electron-intro" basePath="/learn/desktop" color="indigo" />
    </div>
  );
}
