import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("team-agile");

export default function EngineerCareerLearningLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-1 rounded">チーム開発・アジャイル レッスン6</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">エンジニアの学び方とキャリア設計</h1>
        <p className="text-gray-400">公式ドキュメント(一次情報)の読み方、アウトプット習慣、実務で成長し続ける戦略を学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">一次情報（公式ドキュメント）を読む習慣</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ソフトウェアの世界では、フレームワークやクラウドサービスが数か月単位で進化します。
          検索で見つかる日本語の解説ブログやQ&amp;Aサイトは入門の助けになりますが、
          古いバージョン前提だったり、特定の環境だけで動くワークアラウンドだったりすることが少なくありません。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          実務で信頼されるエンジニアに共通するのが、
          <strong className="text-orange-400">公式ドキュメント・リリースノート・仕様書・ソースコードといった一次情報にあたる習慣</strong>です。
          最初から隅々まで通読する必要はありません。次の手順で読むと負担が減ります。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">Getting Started / Overview で全体像と概念を掴む</p>
              <p className="text-gray-400 text-sm">その技術が「どんな課題をどう解決する設計思想か」を最初に理解する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">API Reference や Guides は必要な箇所を辞書のように引く</p>
              <p className="text-gray-400 text-sm">オプションの意味・制約・非推奨（Deprecated）の警告を確認する</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">バージョン番号を必ず確認する</p>
              <p className="text-gray-400 text-sm">自分が使っているバージョンとドキュメントのバージョンが一致しているかを見る</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">インプットを定着させるアウトプット習慣</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          記事や本を読んだだけでは「分かったつもり」になりやすく、数週間後には忘れてしまいます。
          学びを自分の武器に変える最も確実な方法は、<strong className="text-orange-400">小さく作って試す・自分の言葉で書く・人に説明する</strong>という
          アウトプットをセットにすることです。
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-1">小さく動かして検証</h3>
            <p className="text-sm text-gray-400">ドキュメントの例をそのまま写すだけでなく、あえて壊したり条件を変えたりして挙動を確かめる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-1">学びメモ・技術記事</h3>
            <p className="text-sm text-gray-400">ハマった原因と解決策を社内WikiやZenn・Qiitaに残すと、自分の知識整理にもチームの資産にもなる</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-1">LT・勉強会・レビュー</h3>
            <p className="text-sm text-gray-400">5分のライトニングトーク（LT）やPRレビューで他者に説明しようとすると、理解の曖昧な箇所が一気に見える</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">普遍的な基礎とトレンド技術のバランス</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          技術トレンドをすべて追いかけようとすると疲弊してしまいます。
          長く活躍するエンジニアは、学びを<strong className="text-orange-400">「賞味期限の長い基礎」</strong>と
          <strong className="text-orange-400">「今すぐ役立つ実践技術」</strong>の2層に分けて投資しています。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-orange-400 mb-2">賞味期限の長い基礎（陳腐化しにくい）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; HTTP・TCP/IP・DNSなどのネットワーク基礎</li>
              <li>&#8226; リレーショナルDB・SQL・トランザクション</li>
              <li>&#8226; Linux・OS・セキュリティ・テスト設計</li>
              <li>&#8226; 設計原則・要件定義・コミュニケーション力</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-gray-300 mb-2">移り変わりの速い技術（必要時に集中学習）</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 特定のUIフレームワークやビルドツール</li>
              <li>&#8226; 特定クラウドの個別マネージドサービス</li>
              <li>&#8226; AI開発ツールや最新ライブラリのAPI</li>
              <li>&#8226; 基礎があればキャッチアップ速度が劇的に上がる</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">実務でキャリアを広げる考え方（T型・キャリアパス）</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          キャリアの初期は、まず1つの得意領域（例：フロントエンドやバックエンド）を深掘りしつつ、
          隣接領域（DB・インフラ・デザイン・ビジネス）の基礎を広く知る<strong className="text-orange-400">T型人材</strong>を目指すと、
          チーム内での連携力と問題解決力が大きく伸びます。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          中長期的には、技術力を極めて設計や難題解決を牽引する<strong className="text-orange-400">スペシャリスト（テックリード／スタッフエンジニア）</strong>、
          チームづくりや採用・育成を担う<strong className="text-orange-400">エンジニアリングマネージャー（EM）</strong>、
          事業や顧客課題に踏み込む<strong className="text-orange-400">プロダクトエンジニア／PdM</strong>など、多様な道があります。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">1on1とフィードバックを活かす</p>
          <p className="text-sm text-gray-300">
            キャリアは一人で閉じこもって考えるより、上司や先輩との1on1で「次に挑戦したい領域」「今の強みと課題」を
            定期的にすり合わせることで、実務の中で成長機会（ストレッチアサイン）を得やすくなります。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <h2 className="text-xl font-bold text-orange-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 正確で最新の仕様を掴むため、<strong className="text-orange-400">公式ドキュメント（一次情報）</strong>にあたる習慣をつける</li>
          <li>&#8226; 学んだことは「小さく試す・書く・説明する」のアウトプットで定着させる</li>
          <li>&#8226; ネットワーク・DB・設計・セキュリティなど<strong className="text-orange-400">陳腐化しにくい基礎</strong>への投資が長期的に効く</li>
          <li>&#8226; 1つの軸を深めつつ隣接領域も広く知る「T型」を意識するとチームでの価値が高まる</li>
          <li>&#8226; 1on1やレビューのフィードバックを活かし、日々の実務を最大の学習機会に変える</li>
        </ul>
      </section>

      <Quiz
        color="orange"
        questions={[
          {
            question: "新しいライブラリやフレームワークを学ぶ際の公式ドキュメント（一次情報）の読み方として最も適切なものはどれか？",
            options: [
              "すべてのAPIリファレンスを1ページ目から丸暗記してからコードを書き始める",
              "まずOverviewやGetting Startedで概念と全体像を掴み、細かなAPIはバージョンを確認しながら必要に応じて引く",
              "公式ドキュメントは英語が多いので一切読まず、SNSの要約だけを見る",
              "古いバージョンの解説本だけを頼りに最新バージョンを開発する",
            ],
            answer: 1,
            explanation: "最初に設計思想と全体像を押さえ、詳細は必要に応じて参照する読み方が、効率よく正確な理解につながります。",
          },
          {
            question: "長期的なエンジニアの成長戦略として「賞味期限の長い基礎」を重視する理由は何か？",
            options: [
              "新しいフレームワークは仕事では一切使われないから",
              "ネットワーク・DB・OS・設計原則などの基礎は時代が変わっても通用し、新技術の習得も速くなるから",
              "基礎知識は一度覚えればアップデートが不要だから",
              "トレンド技術を学ぶことが禁止されているから",
            ],
            answer: 1,
            explanation: "個別ツールは入れ替わりますが、その土台となるコンピュータサイエンスや設計の原理原則は共通しているため、基礎力があるほど新技術も素早く吸収できます。",
          },
          {
            question: "学んだ知識を実務で使えるレベルまで定着させるために最も効果的な習慣はどれか？",
            options: [
              "動画教材を倍速で流し見して満足する",
              "小さく手を動かして検証し、メモや記事・LT・レビューなどで自分の言葉としてアウトプットする",
              "完璧に理解できるまで誰にも質問も共有もしない",
              "エラーが出たら理由を考えずに別のライブラリへ乗り換える",
            ],
            answer: 1,
            explanation: "手を動かして挙動を確かめ、自分の言葉で説明するアウトプットを通じて、曖昧だった理解が確かなスキルとして定着します。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="team-agile" lessonId="engineer-career-learning" color="orange" />
      <LessonNav lessons={lessons} currentId="engineer-career-learning" basePath="/learn/team-agile" color="orange" />
    </div>
  );
}
