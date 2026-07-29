import { LessonNav } from "@/components/lesson-nav";
import { LessonCompleteButton } from "@/components/lesson-complete-button";
import { Quiz } from "@/components/quiz";
import { getAllLessons } from "@/lib/lessons-data";

const lessons = getAllLessons("requirements");

export default function WhatIsRequirementsLesson() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-2 py-1 rounded">要件定義 レッスン1</span>
        <h1 className="text-3xl font-extrabold text-white mb-2 mt-2">要件定義とは</h1>
        <p className="text-gray-400">要件定義がプロジェクトの成否を左右する理由と、ビジネス要求をシステム要件に落とし込む基本の流れを学ぶ</p>
      </div>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">なぜ要件定義が重要なのか</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          <strong className="text-emerald-400">要件定義</strong>とは、ステークホルダーが抱える
          ビジネス上の課題や要望（ビジネス要求）を、開発チームが設計・実装できる粒度の
          <strong className="text-emerald-400">システム要件</strong>に変換する工程です。
          「何を作るか」を関係者全員で合意する、プロジェクトの土台となる作業です。
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          要件定義の段階で認識のズレが生まれると、そのズレは設計・実装・テストの
          すべての後工程に持ち越されます。工程が進むほど手戻りのコストは大きくなるため、
          「早い段階でどれだけ認識をそろえられるか」が、プロジェクト全体の効率を大きく左右します。
        </p>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-400 font-semibold mb-1">ポイント</p>
          <p className="text-sm text-gray-300">
            要件定義は「一度書いたら終わり」の作業ではありません。プロジェクトの理解が深まるにつれて、
            要件そのものを見直し続ける継続的なプロセスとして捉えることが現代の開発では一般的です。
          </p>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">ビジネス要求からシステム要件への流れ</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          要求はいきなり実装可能な仕様になるわけではなく、段階的に具体化されていきます。
          代表的な流れは次のようになります。
        </p>
        <div className="space-y-3">
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold shrink-0">1</span>
            <div>
              <p className="text-white font-semibold">ビジネス要求</p>
              <p className="text-gray-400 text-sm">「解約率を下げたい」「問い合わせ対応の工数を減らしたい」など、事業側の課題や目標</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold shrink-0">2</span>
            <div>
              <p className="text-white font-semibold">ユーザー要求</p>
              <p className="text-gray-400 text-sm">その課題を解決するために、利用者が実際に何をできるようになる必要があるか</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold shrink-0">3</span>
            <div>
              <p className="text-white font-semibold">機能要件・非機能要件</p>
              <p className="text-gray-400 text-sm">システムが「何をするか」「どう動作すべきか」を具体的に定義したもの</p>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold shrink-0">4</span>
            <div>
              <p className="text-white font-semibold">仕様</p>
              <p className="text-gray-400 text-sm">設計・実装チームが着手できるレベルまで詳細化されたドキュメント</p>
            </div>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          この変換をヒアリングやワークショップだけで一気に終わらせようとせず、
          「なぜその要求が生まれたのか」という背景（Why）を都度確認しながら進めることが、
          後工程での手戻りを防ぐコツです。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">アジャイル開発における要件定義</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          ウォーターフォール型の開発では、要件をプロジェクト開始時にすべて確定させ、
          以降は変更しないことを前提とすることが多くありました。
          一方、現在主流のアジャイル開発では、要件は
          <strong className="text-emerald-400">プロダクトバックログ</strong>として管理され、
          スプリントごとに優先度の高いものから継続的に磨き込まれていきます。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-emerald-400 mb-2">アジャイルの要件定義</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 要件は最初から完璧である必要はない</li>
              <li>&#8226; 実装しながら学んだことを次のスプリントの要件に反映する</li>
              <li>&#8226; バックログリファインメントで継続的に詳細化する</li>
              <li>&#8226; 変化するビジネス状況に追従しやすい</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-gray-300 mb-2">ウォーターフォール型の要件定義</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>&#8226; 上流工程で要件を確定し、以降の変更を極力避ける</li>
              <li>&#8226; 大規模な契約・法規制対応など計画の確実性が重視される場面で有効</li>
              <li>&#8226; 要件変更のコストが後工程ほど大きくなりやすい</li>
              <li>&#8226; 不確実性の高いプロダクト開発には不向きな場合がある</li>
            </ul>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed mt-4">
          どちらが絶対的に優れているというわけではなく、プロジェクトの不確実性や契約形態に応じて
          使い分けられますが、Webサービス開発の現場では要件を段階的に磨き込むアジャイルの考え方が
          主流になっています。
        </p>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-gray-900 border border-gray-800">
        <h2 className="text-xl font-bold text-white mb-3">要件定義に関わる役割</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          要件定義は特定の職種だけの仕事ではなく、複数の役割が協力して進めます。
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">プロダクトオーナー（PO）</h3>
            <p className="text-sm text-gray-400">ビジネス価値の観点から優先順位を決め、要求の背景を説明する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">プロジェクトマネージャー（PM）</h3>
            <p className="text-sm text-gray-400">スケジュール・予算・リスクの観点からスコープを調整する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">エンジニア</h3>
            <p className="text-sm text-gray-400">実現可能性や技術的な制約、非機能要件の観点を提供する</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h3 className="font-semibold text-white mb-1">デザイナー・QA</h3>
            <p className="text-sm text-gray-400">利用者体験の観点、品質保証の観点から要件の抜け漏れを指摘する</p>
          </div>
        </div>
      </section>

      <section className="mb-10 p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
        <h2 className="text-xl font-bold text-emerald-400 mb-3">ポイント</h2>
        <ul className="text-gray-300 text-sm space-y-2">
          <li>&#8226; 要件定義は<strong className="text-emerald-400">ビジネス要求とシステム要件の橋渡し</strong>をする工程</li>
          <li>&#8226; 早い段階の認識齟齬ほど、後工程で大きな手戻りコストになる</li>
          <li>&#8226; 要件はビジネス要求 &#8594; ユーザー要求 &#8594; 機能/非機能要件 &#8594; 仕様、と段階的に具体化される</li>
          <li>&#8226; アジャイル開発では要件をバックログとして継続的に磨き込む</li>
          <li>&#8226; 要件定義はPO・PM・エンジニア・デザイナー・QAなど複数の役割で協力して進める</li>
        </ul>
      </section>

      <Quiz
        color="emerald"
        questions={[
          {
            question: "要件定義の本質的な役割を最もよく表しているのはどれか？",
            options: [
              "ビジネス要求を、開発チームが実装できるシステム要件に変換すること",
              "テストコードを自動生成すること",
              "本番環境のインフラ構成を決めること",
              "開発が終わった後にドキュメントを整備すること",
            ],
            answer: 0,
            explanation: "要件定義は、事業側の課題や要望を整理し、実装可能な粒度のシステム要件に変換する工程です。",
          },
          {
            question: "要件定義の段階で認識のズレが起きた場合に一般的に言えることはどれか？",
            options: [
              "テスト工程では一切影響しない",
              "要件定義のズレは実装には影響しない",
              "工程が進むほど手戻りのコストが小さくなる",
              "工程が進むほど手戻りのコストが大きくなりやすい",
            ],
            answer: 3,
            explanation: "要件定義段階のズレは設計・実装・テストへと持ち越され、発見が遅れるほど修正コストが膨らみやすくなります。",
          },
          {
            question: "アジャイル開発における要件の扱いとして適切なものはどれか？",
            options: [
              "プロジェクト開始時にすべての要件を確定し、以降は一切変更しない",
              "要件はエンジニアだけで決定し、他の役割は関与しない",
              "プロダクトバックログとして管理し、スプリントごとに継続的に詳細化・見直しする",
              "要件定義という工程自体を省略する",
            ],
            answer: 2,
            explanation: "アジャイル開発では要件をバックログとして扱い、学びを得ながら継続的にリファインメントしていくのが基本的な進め方です。",
          },
        ]}
      />

      <LessonCompleteButton categoryId="requirements" lessonId="what-is-requirements" color="emerald" />
      <LessonNav lessons={lessons} currentId="what-is-requirements" basePath="/learn/requirements" color="emerald" />
    </div>
  );
}
