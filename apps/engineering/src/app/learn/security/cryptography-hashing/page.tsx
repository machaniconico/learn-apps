import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("security");

export default function CryptographyHashingLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-red-500/20 text-red-400 text-xs font-semibold px-2 py-1 rounded">セキュリティ基礎 レッスン3</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">暗号化・ハッシュとパスワード管理</h1>
        <p className="text-gray-400">暗号化とハッシュ化の違い、HTTPS/TLS、ソルト付きパスワードハッシュの安全な扱い方を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">暗号化・ハッシュ化・エンコードの違い</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          実務で非常によく混同される3つの概念が<strong className="text-red-400">暗号化</strong>・
          <strong className="text-red-400">ハッシュ化</strong>・<strong className="text-red-400">エンコード</strong>です。
          「元に戻せるか」「鍵が必要か」で明確に区別しましょう。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-2">暗号化（Encryption）</h3>
            <p className="text-sm text-gray-300 mb-2"><strong>可逆（鍵があれば復号可能）</strong></p>
            <p className="text-xs text-gray-400">
              データを秘密に保つための変換。通信経路の保護（TLS）や、後で取り出して使う必要がある個人情報・トークンの保存に使う。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-red-400 mb-2">ハッシュ化（Hashing）</h3>
            <p className="text-sm text-gray-300 mb-2"><strong>不可逆（元に戻せない）</strong></p>
            <p className="text-xs text-gray-400">
              任意のデータを固定長の値（ハッシュ値）に変換する。パスワードの保存や、ファイルが改ざんされていないかの検証に使う。
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-gray-300 mb-2">エンコード（Encoding）</h3>
            <p className="text-sm text-gray-300 mb-2"><strong>可逆（鍵不要・誰でも戻せる）</strong></p>
            <p className="text-xs text-gray-400">
              Base64やURLエンコードなど、データ形式を変換するだけの処理。セキュリティ保護には一切ならない。
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">共通鍵暗号・公開鍵暗号とHTTPS/TLS</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          暗号化には大きく分けて2つの方式があり、Web通信を守る<strong className="text-red-400">HTTPS（TLS）</strong>では
          両方の長所を組み合わせた「ハイブリッド暗号」が使われています。
        </p>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">共通鍵暗号（対称暗号）</h3>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>&#8226; 暗号化と復号に<strong>同じ1つの鍵</strong>を使う（代表例：AES-GCM）</li>
              <li>&#8226; 処理が非常に高速で、大量のデータ暗号化に向く</li>
              <li>&#8226; 課題：通信相手にどうやって安全に鍵を渡すか（鍵配送問題）</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-2">公開鍵暗号（非対称暗号）</h3>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>&#8226; <strong>公開鍵</strong>と<strong>秘密鍵</strong>のペアを使う（代表例：RSA、楕円曲線暗号）</li>
              <li>&#8226; 公開鍵は誰でも知ってよく、安全に鍵交換や電子署名ができる</li>
              <li>&#8226; 課題：共通鍵暗号に比べて計算コストが高い</li>
            </ul>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">HTTPS（TLS）が守る3つの要素</p>
          <p className="text-sm text-gray-300">
            TLSは通信内容の<strong>暗号化（盗聴防止）</strong>だけでなく、通信データが途中で書き換えられていないことの保証（<strong>改ざん検知</strong>）と、
            証明書によって接続先が本物のサーバーであることの確認（<strong>なりすまし防止</strong>）を同時に実現しています。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">安全なパスワード保存の仕組み</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          データベースが万が一流出したとしても、ユーザーのパスワードが解読されないようにする設計が不可欠です。
          パスワードは平文保存はもちろん、暗号化保存（鍵が漏れると全員分が復号される）でもなく、
          <strong className="text-red-400">ソルト付きの専用ハッシュ関数</strong>で保存するのが業界標準です。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">ソルト（Salt）をユーザーごとにランダム生成する</p>
              <p className="text-gray-400 text-sm">
                パスワードにランダムな文字列（ソルト）を混ぜてハッシュ化します。
                これにより、同じパスワードを設定した別ユーザーでも異なるハッシュ値になり、事前計算済みの辞書（レインボーテーブル）攻撃を無効化できます。
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">わざと計算が遅い専用アルゴリズムを使う（ストレッチング）</p>
              <p className="text-gray-400 text-sm">
                SHA-256のような汎用ハッシュは高速すぎるため、GPUを使った総当たり攻撃（ブルートフォース）で高速に解析されてしまいます。
                パスワードには計算負荷を調整できる <strong className="text-red-400">Argon2id</strong>・<strong className="text-red-400">bcrypt</strong>・<strong className="text-red-400">scrypt</strong> を使います。
              </p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">MD5やSHA-1は使わない・暗号を自作しない</p>
              <p className="text-gray-400 text-sm">
                MD5やSHA-1はすでに安全性が破られています。また、独自の暗号アルゴリズムやハッシュ処理の自作は脆弱性の温床になるため、
                必ず実績ある標準ライブラリを使用します。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-red-500/10 border border-red-500/30">
        <h2 className="text-xl font-bold text-red-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; <strong className="text-red-400">暗号化</strong>は可逆（鍵あり）、<strong className="text-red-400">ハッシュ化</strong>は不可逆、<strong className="text-red-400">エンコード</strong>はセキュリティ目的ではない</li>
          <li>&#8226; HTTPS（TLS）は公開鍵暗号と共通鍵暗号を組み合わせ、盗聴・改ざん・なりすましを防ぐ</li>
          <li>&#8226; パスワードは復号できない<strong className="text-red-400">ソルト付きハッシュ</strong>（Argon2id / bcryptなど）で保存する</li>
          <li>&#8226; MD5・SHA-1・ソルトなしSHA-256でのパスワード保存は避け、標準ライブラリを使う</li>
        </ul>
      </section>

      <Quiz
        color="red"
        questions={[
          {
            question: "Base64エンコードに関する説明として正しいものはどれか？",
            options: [
              "秘密鍵がないと元に戻せない安全な暗号化方式である",
              "不可逆変換であり、パスワード保存に適している",
              "誰でもデコードして元のデータに戻せる形式変換であり、秘匿性の保護にはならない",
              "HTTPS通信の暗号化アルゴリズムとして使われている",
            ],
            answer: 2,
            explanation: "Base64はバイナリデータをテキスト表現に変換するエンコード方式であり、鍵なしで誰でも復元できるためセキュリティ保護にはなりません。",
          },
          {
            question: "パスワードのハッシュ化にユーザーごとのランダムな「ソルト」を使う主な目的はどれか？",
            options: [
              "パスワードを後から管理者が復号できるようにするため",
              "同じパスワードでも異なるハッシュ値にし、レインボーテーブル等の事前計算攻撃を防ぐため",
              "ハッシュ計算を極限まで高速化するため",
              "パスワードの文字数制限をなくすため",
            ],
            answer: 1,
            explanation: "ユーザーごとに固有のソルトを付与することで、同一パスワードでもハッシュ値が一致しなくなり、レインボーテーブル攻撃や同一パスワード利用者の特定を防げます。",
          },
          {
            question: "パスワード保存用アルゴリズムとして、SHA-256単体よりもArgon2idやbcryptが推奨される理由はどれか？",
            options: [
              "Argon2idやbcryptは暗号化なので復号できるから",
              "SHA-256は計算が高速すぎて総当たり攻撃に弱く、Argon2idやbcryptは意図的に計算コストを高く設定できるから",
              "SHA-256は英数字しかハッシュ化できないから",
              "Argon2idやbcryptはソルトが不要だから",
            ],
            answer: 1,
            explanation: "汎用ハッシュ関数（SHA-256等）は高速に計算できるためブルートフォース攻撃で大量試行されやすく、パスワード保存には計算時間やメモリ消費を意図的に増やせるArgon2idやbcryptを使います。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="security" lessonId="cryptography-hashing" color="red" />
      <LessonNav lessons={lessons} currentId="cryptography-hashing" basePath="/learn/security" color="red" />
    </div>
  );
}
