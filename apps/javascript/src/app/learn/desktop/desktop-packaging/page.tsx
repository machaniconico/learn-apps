import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz, type QuizQuestion } from "@/components/quiz";
import { DESKTOP_LESSONS } from "@/lib/lessons-data";

const quizQuestions: QuizQuestion[] = [
  {
    question: "コード署名（Code Signing）の目的として正しいものはどれ？",
    options: [
      "バイナリが改ざんされておらず、正当な発行元由来であることを証明する",
      "アプリの実行速度を上げる",
      "ソースコードを難読化する",
      "アプリのファイルサイズを小さくする",
    ],
    answer: 0,
    explanation: "コード署名は証明書を使ってバイナリの完全性と発行元を保証する仕組みです。署名がないとOSが警告を表示したり、実行をブロックしたりします。",
  },
  {
    question: "macOSアプリの配布において、コード署名に加えてAppleが要求する追加の検証プロセスはどれ？",
    options: ["Notarization（公証）", "Linting", "Transpiling", "Minifying"],
    answer: 0,
    explanation: "macOSではコード署名済みのアプリをさらにAppleのサーバーに送って自動マルウェアスキャンを受ける「Notarization（公証）」が、Gatekeeperを通過するために必要です。",
  },
  {
    question: "自動更新の仕組みとして一般的なものはどれ？",
    options: [
      "アプリが定期的に更新サーバーへ問い合わせ、新バージョンがあればダウンロード・適用する",
      "ユーザーが毎回手動でGitHubからソースをビルドする",
      "OSが自動的に全アプリを更新するため実装不要",
      "自動更新はセキュリティ上禁止されている",
    ],
    answer: 0,
    explanation: "TauriのUpdaterプラグインやElectronのelectron-updaterのように、アプリが起動時などに更新サーバーへ問い合わせて差分・新バージョンを適用する仕組みが一般的です。",
  },
];

export default function DesktopPackagingLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-400 mb-4">デスクトップ レッスン5</span>
        <h1 className="text-3xl font-extrabold text-white mb-2">配布とパッケージング</h1>
        <p className="text-gray-400">コード署名、公証、自動更新の仕組みを概観しよう</p>
      </div>

      {/* パッケージング */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">インストーラーの生成</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          開発が終わったら、各OS向けのインストーラー（Windowsの.exe/.msi、macOSの.dmg、Linuxの.AppImage/.deb）を生成します。
          ElectronもTauriも、この工程を自動化するビルドツールを提供しています。
        </p>
        <p className="text-gray-500 text-xs font-mono mb-2">src-tauri/tauri.conf.json（bundle設定の抜粋）</p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`{
  "identifier": "com.example.myapp",
  "bundle": {
    "active": true,
    "targets": ["msi", "nsis", "dmg", "deb", "appimage"],
    "icon": ["icons/32x32.png", "icons/128x128.png", "icons/icon.icns", "icons/icon.ico"]
  }
}`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          コマンド1つで各OS向けインストーラーを生成できます（<code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">$ npm run tauri build</code>）。
          なお<code className="text-indigo-400 bg-gray-800 px-1.5 py-0.5 rounded">identifier</code>はTauri v2ではbundleの外側、設定ファイルのルート直下に置く必須フィールドです。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed mt-4">
          <code className="text-gray-300">{`// Electron: electron-builder の設定例（package.json抜粋）
{
  "build": {
    "appId": "com.example.myapp",
    "win": { "target": "nsis" },
    "mac": { "target": "dmg", "category": "public.app-category.productivity" },
    "linux": { "target": ["AppImage", "deb"] }
  }
}

// $ npx electron-builder`}</code>
        </pre>
      </section>

      {/* コード署名と公証 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">コード署名と公証（Notarization）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          未署名のアプリを配布すると、Windowsでは「発行元不明」の警告、macOSでは「開発元を確認できません」という
          Gatekeeperのブロックに遭遇します。安全に配布するには<strong className="text-indigo-400">コード署名</strong>が必須です。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// ========== 配布に必要な手続きの概観 ==========
//
// Windows:
//   1. コード署名証明書（EV証明書だとSmartScreenの警告が出にくい）を取得
//   2. signtoolやビルドツールの設定で自動的に署名される
//
// macOS:
//   1. Apple Developer Programに登録し、Developer ID証明書を取得
//   2. アプリに署名（codesign）
//   3. Appleに送信して自動マルウェアスキャンを受ける「Notarization（公証）」
//   4. 公証済みのチケットをアプリにステープル（staple）して配布
//
// Linux:
//   多くのディストリビューションは署名の強制がゆるいが、
//   AppImageやFlatpakのようなパッケージ形式ごとの配布慣習に従う`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          Tauri・Electronのどちらも、CI/CD（GitHub Actions等）上で証明書を使って自動的に署名・公証を行う設定がよく使われます。
        </p>
      </section>

      {/* 自動更新 */}
      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">自動更新の仕組み</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          デスクトップアプリはWebアプリと違い、ユーザーが自発的に更新しない限り古いバージョンを使い続けます。
          そのため<strong className="text-indigo-400">自動更新</strong>の仕組みを組み込むのが一般的です。
        </p>
        <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm leading-relaxed">
          <code className="text-gray-300">{`// Tauriの自動更新（概念的な流れ）
//
// 1. アプリ起動時、更新サーバー（またはGitHub Releases）に
//    現在のバージョンを問い合わせる
// 2. 新しいバージョンが公開されていれば、署名付きの更新パッケージをダウンロード
// 3. 署名を検証（改ざんされていないか確認）してから適用
// 4. アプリを再起動して新バージョンで起動する
//
// tauri.conf.json の設定例（抜粋）
// {
//   "plugins": {
//     "updater": {
//       "endpoints": ["https://releases.example.com/{{target}}/{{arch}}/{{current_version}}"],
//       "pubkey": "..." // 更新パッケージの署名検証に使う公開鍵
//     }
//   }
// }`}</code>
        </pre>
        <p className="text-gray-400 text-sm mt-3">
          自動更新は利便性が高い一方、悪意あるサーバーに差し替えられると攻撃経路にもなり得るため、
          <strong className="text-indigo-400">署名検証を必ず行う</strong>ことが重要です。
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
          <li>Tauri（tauri build）・Electron（electron-builder）でOSごとのインストーラーを生成できる</li>
          <li>コード署名でバイナリの正当性を証明し、Windows/macOSの警告を回避する</li>
          <li>macOSでは署名に加えてNotarization（公証）が必要</li>
          <li>自動更新は利便性が高い反面、署名検証を必ず伴わせて安全性を担保する</li>
        </ul>
      </section>

      <LessonCompleteButton categoryId="desktop" lessonId="desktop-packaging" color="indigo" />
      <LessonNav lessons={DESKTOP_LESSONS} currentId="desktop-packaging" basePath="/learn/desktop" color="indigo" />
    </div>
  );
}
